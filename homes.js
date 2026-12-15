'use strict';
(() => {
  const $ = (q,root=document) => root.querySelector(q);
  const all = (q,root=document) => [...root.querySelectorAll(q)];
  const cards = all('.listing');
  const filters = all('#communityFilters button');
  const label = card => card.querySelector('h2 span').textContent;
  const mapBox = $('#homesMap');
  const fallback = $('#mapMessage');
  let map, pins;
  function createMap() {
    if (!window.L) {
      fallback.hidden = false;
      mapBox.hidden = true;
      return;
    }
    map = L.map(mapBox,{scrollWheelZoom:false, minZoom:12, maxZoom:19});
    const imagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom:19, attribution:'Imagery &copy; Esri, Maxar, Earthstar Geographics'
    }).addTo(map);
    imagery.on('tileerror', () => fallback.hidden = false);
    imagery.on('tileload', () => fallback.hidden = true);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom:19, opacity:.9 }).addTo(map);
    pins = L.featureGroup().addTo(map);
    map.on('focus',() => map.scrollWheelZoom.enable());
    map.on('blur',() => map.scrollWheelZoom.disable());
  }
  function updateMap(visible) {
    const directions = $('.directions');
    directions.replaceChildren();
    if (!visible.length) return;
    if (!map) createMap();
    if (map) {
      map.invalidateSize();
      pins.clearLayers();
    }
    visible.forEach(card => {
      const street = label(card);
      const address = $('h2',card).textContent;
      const link = document.createElement('a');
      link.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', 'Open ' + address + ' in Google Maps');
      link.textContent = street;
      directions.append(link);
      if (!map) return;
      const price = $('.price',card).textContent;
      const pending = card.dataset.status === 'pending';
      const pinText = pending ? 'Under contract' : '$' + Number(price.replace(/[^0-9]/g,''))/1000 + 'K';
      const iconLabel = document.createElement('span');
      iconLabel.textContent = pinText;
      const icon = L.divIcon({className:'pin',html:iconLabel,iconSize:[0,0],popupAnchor:[0,-34]});
      const marker = L.marker([Number(card.dataset.lat),Number(card.dataset.lng)],{icon,title:street+' · '+pinText}).addTo(pins);
      const labelMarker = () => marker.getElement().setAttribute('aria-label', street+' · '+pinText);
      if (marker.getElement()) labelMarker();
      else marker.once('add', labelMarker);
      const popup = document.createElement('div');
      popup.className = 'popup';
      const image = $('.photo img',card).cloneNode();
      image.loading = 'eager';
      const details = document.createElement('div');
      const value = document.createElement('b');
      value.textContent = (pending ? 'Under contract · ' : '') + price;
      const specs = document.createElement('span');
      specs.textContent = all('.specs li',card).slice(0,3).map(el => el.textContent).join(' · ');
      const zillow = $('.zillow',card).cloneNode(true);
      zillow.className = '';
      const local = document.createElement('a');
      local.href = '#' + card.id;
      local.textContent = 'View home details';
      details.append(value,address,specs,local,zillow);
      popup.append(image,details);
      marker.bindPopup(popup,{maxWidth:232,autoPanPaddingTopLeft:[14,20],autoPanPaddingBottomRight:[14,40]});
      marker.on('popupopen', () => marker.getElement().classList.add('selected'));
      marker.on('popupclose', () => marker.getElement()?.classList.remove('selected'));
    });
    if (map) map.fitBounds(pins.getBounds(), {padding:[64,64], maxZoom:17, animate:false});
  }
  function apply(value, update) {
    const choice = filters.find(b => b.dataset.community === value) || filters[0];
    value = choice.dataset.community;
    filters.forEach(b => b.setAttribute('aria-pressed',b === choice));
    cards.forEach(c => c.hidden = value !== 'all' && value !== c.dataset.community);
    const visible = cards.filter(c => !c.hidden);
    const pending = visible.filter(c => c.dataset.status === 'pending').length;
    const count = visible.length - pending;
    $('#homeCount').textContent = count + (count === 1 ? ' home' : ' homes') + ' available' + (pending ? ' · ' + pending + ' under contract' : '');
    $('#emptyState').hidden = !!visible.length;
    $('#emptyCommunity').textContent = choice.textContent;
    for (const q of ['.disc','.map-link','#map-view','.listings']) $(q).hidden = !visible.length;
    if (update) {
      const url = new URL(location.href);
      if (value === 'all') url.searchParams.delete('community');
      else url.searchParams.set('community',value);
      url.hash = '';
      try { history.replaceState(null,'',url); } catch { /* Local file previews may disallow URL changes. */ }
    }
    updateMap(visible);
  }
  filters.forEach(b => b.addEventListener('click', () => apply(b.dataset.community, true)));
  $('#resetHomes').addEventListener('click', () => {
    apply('all',true);
    filters[0].focus();
  });
  apply(new URLSearchParams(location.search).get('community'),false);
})();
