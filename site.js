'use strict';
(() => {
  const $ = (q, root = document) => root.querySelector(q);
  const all = (q, root = document) => [...root.querySelectorAll(q)];
  const two = n => String(n).padStart(2, '0');
  $('#yr').textContent = new Date().getFullYear();
  const menu = $('#mobile'), openMenu = $('.menu-open');
  openMenu.addEventListener('click', () => {
    menu.showModal();
    openMenu.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('click', e => {
    if (e.target.closest('a,button') || e.clientY > menu.getBoundingClientRect().bottom) menu.close();
  });
  menu.addEventListener('close', () => openMenu.setAttribute('aria-expanded', 'false'));
  matchMedia('(min-width:1041px)').addEventListener('change', event => {
    if (event.matches && menu.open) menu.close();
  });

  // All carousels wait for input so visitors can read at their own pace.
  function swipe(el, move) {
    let start;
    el.addEventListener('touchstart', e => {
      start = e.touches.length === 1 && !e.target.closest('a,button') ? e.touches[0] : null;
    }, {passive:true});
    el.addEventListener('touchend', e => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.6) move(dx > 0 ? -1 : 1);
      start = null;
    }, {passive:true});
  }
  function controls(el, move) {
    $('.next',el).addEventListener('click', () => move(1));
    $('.prev',el).addEventListener('click', () => move(-1));
    el.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.metaKey) return;
      e.preventDefault();
      move(e.key === 'ArrowLeft' ? -1 : 1);
    });
    swipe(el, move);
  }
  const quotes = $('.quotes');
  if (quotes) {
    const items = all('figure',quotes);
    let index = 0;
    controls(quotes, step => {
      index = (index + step + items.length) % items.length;
      items.forEach((item,i) => item.hidden = i !== index);
    });
  }
  const gallery = $('.gallery-page');
  if (gallery) {
    const photos = all('.photo',gallery);
    $('.filters',gallery).addEventListener('click', e => {
      const target = e.target.closest('[data-filter]');
      if (!target) return;
      const value = target.dataset.filter;
      all('[data-filter]',gallery).forEach(b => b.setAttribute('aria-pressed', b === target));
      $('.mosaic',gallery).classList.toggle('filtered',value !== 'all');
      photos.forEach(p => p.hidden = value !== 'all' && value !== p.dataset.group);
      const count = photos.filter(p => !p.hidden).length;
      $('.result-count',gallery).textContent = count + (count === 1 ? ' photo' : ' photos');
    });
  }
  const viewer = $('#lightbox');
  if (viewer) {
    const screen = $('.stage img',viewer);
    let set = [], index = 0;
    function render(next) {
      index = (next + set.length) % set.length;
      const image = $('img',set[index]);
      screen.src = image.src;
      screen.alt = image.alt;
      $('.caption',viewer).textContent = image.alt;
      $('.counter',viewer).textContent = two(index + 1) + ' / ' + two(set.length);
      $('.arrows',viewer).hidden = set.length < 2;
    }
    document.addEventListener('click', e => {
      const photo = e.target.closest('button.photo');
      if (!photo) return;
      set = all('.photo',photo.closest('.gallery,.listings')).filter(el => !el.closest('[hidden]'));
      render(set.indexOf(photo));
      viewer.showModal();
    });
    $('.close',viewer).addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => screen.removeAttribute('src'));
    controls(viewer, step => render(index + step));
  }
  const sort = $('#planSort');
  if (sort) {
    const cards = all('.plan-card');
    const sortCards = () => {
      const copy = [...cards];
      if (sort.value === 'large') copy.sort((a,b) => b.dataset.size - a.dataset.size);
      if (sort.value === 'small') copy.sort((a,b) => a.dataset.size - b.dataset.size);
      if (sort.value === 'name') copy.sort((a,b) => $('h2',a).textContent.localeCompare($('h2',b).textContent));
      $('#plans').replaceChildren(...copy);
    };
    sort.addEventListener('change', sortCards);
    sortCards();
  }
})();

