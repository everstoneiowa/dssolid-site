'use strict';
(() => {
  const $ = (q, root = document) => root.querySelector(q);
  const all = (q, root = document) => [...root.querySelectorAll(q)];
  const two = n => String(n).padStart(2, '0');
  $('#yr').textContent = new Date().getFullYear();
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const glide = 'cubic-bezier(.22,1,.36,1)';
  const running = new WeakMap();
  function play(node, frames, duration, delay = 0) {
    if (!motion.matches || !node.animate) return;
    running.get(node)?.cancel();
    const animation = node.animate(frames, {duration, delay, easing:glide, fill:'backwards'});
    running.set(node, animation);
    return animation;
  }

  // No link interception, waiting screens or delayed navigation. The simple
  // entry effect also covers file previews and browsers without page snapshots.
  if (!('CSSViewTransitionRule' in window) || location.protocol === 'file:') {
    document.documentElement.classList.add('enter-page');
  }
  window.addEventListener('pagereveal', event => {
    if (!motion.matches) event.viewTransition?.skipTransition();
  });
  let observer;
  function reveal(nodes, distance = 14, duration = 510) {
    if (!motion.matches) return;
    let i = 0;
    for (const el of nodes) {
      const rect = el.getBoundingClientRect();
      if (!rect.height || rect.top > innerHeight || rect.bottom < 0) continue;
      observer?.unobserve(el);
      play(el, [
        {opacity:.12, transform:'translateY('+distance+'px)'},
        {opacity:1, transform:'none'}
      ], duration, Math.min(i++, 3) * 48);
    }
  }
  document.addEventListener('resultschange', e => reveal(e.detail, 7, 380));
  document.addEventListener('DOMContentLoaded', () => {
    if (!motion.matches || !('IntersectionObserver' in window)) return;
    // Content always starts visible. Only animate new sections as they enter
    // from below, never restored scroll positions or content with focus.
    observer = new IntersectionObserver(entries => {
      const entering = [];
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top >= innerHeight * .56 &&
            !entry.target.matches(':focus-within')) entering.push(entry.target);
      }
      reveal(entering);
    });
    const targets = all('.services article,.story .twin > *,.work .section-head,.values article,.process li,.quotes .twin,.invite .wrap,.listing,.plan-card,.gallery .photo,.plan-info,.form-card');
    targets.forEach(el => {
      if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
    });
    motion.addEventListener('change', () => {
      if (!motion.matches) {
        observer.disconnect();
        all('main *').forEach(el => running.get(el)?.cancel());
      }
    });
  });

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
    const reviews = $('.reviews',quotes);
    let index = 0;
    controls(quotes, step => {
      const prevHeight = reviews.getBoundingClientRect().height;
      index = (index + step + items.length) % items.length;
      items.forEach((item,i) => item.hidden = i !== index);
      const current = items[index];
      play(reviews,[{height:prevHeight+'px'},{height:current.offsetHeight+'px'}],400);
      play(current,[{opacity:0, transform:'translateX('+step*12+'px)'},{opacity:1,transform:'none'}],430);
    });
  }
  const gallery = $('.gallery-page');
  if (gallery) {
    const photos = all('.photo',gallery);
    $('.filters',gallery).addEventListener('click', e => {
      const target = e.target.closest('[data-filter]');
      if (!target || target.getAttribute('aria-pressed') === 'true') return;
      const value = target.dataset.filter;
      all('[data-filter]',gallery).forEach(b => b.setAttribute('aria-pressed', b === target));
      $('.mosaic',gallery).classList.toggle('filtered',value !== 'all');
      photos.forEach(p => p.hidden = value !== 'all' && value !== p.dataset.group);
      const shown = photos.filter(p => !p.hidden);
      const count = shown.length;
      // Keep the final row balanced at both two- and three-column breakpoints.
      photos.forEach(photo => photo.classList.remove('paired','lead'));
      if (value !== 'all') {
        const pairs = count % 3 === 1 ? 4 : count % 3;
        if (pairs) shown.slice(-pairs).forEach(photo => photo.classList.add('paired'));
        if (count % 2 === 1) shown[0]?.classList.add('lead');
      }
      reveal(shown, 9, 385);
      $('.result-count',gallery).textContent = count + (count === 1 ? ' photo' : ' photos');
    });
  }
  const viewer = $('#lightbox');
  if (viewer) {
    const stage = $('.stage',viewer);
    let screen = $('img',stage);
    let request = 0;
    let set = [], index = 0;
    function render(next) {
      index = (next + set.length) % set.length;
      const image = $('img',set[index]);
      const token = ++request;
      if (viewer.open && motion.matches && screen.complete) {
        // Keep the previous photograph in place until the new image is decoded.
        const nextImage = new Image();
        nextImage.alt = image.alt;
        nextImage.src = image.src;
        nextImage.decode().then(() => {
          if (token !== request || !viewer.open) return;
          const old = screen;
          old.alt = '';
          old.setAttribute('aria-hidden','true');
          screen = nextImage;
          stage.replaceChildren(old, screen);
          const fade = play(old, [{opacity:1},{opacity:0}], 240);
          if (fade) fade.finished.then(() => old.remove(), () => old.remove());
          else old.remove();
          play(screen, [{opacity:0, transform:'scale(.992)'},{opacity:1,transform:'none'}], 320);
        }).catch(() => {
          if (token === request) stage.replaceChildren(screen = nextImage);
        });
      } else {
        stage.replaceChildren(screen);
        screen.src = image.src;
        screen.alt = image.alt;
      }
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
    viewer.addEventListener('close', () => { request++; });
    controls(viewer, step => render(index + step));
  }
  const sort = $('#planSort');
  if (sort) {
    const cards = all('.plan-card');
    const sortCards = event => {
      const copy = [...cards];
      if (sort.value === 'large') copy.sort((a,b) => b.dataset.size - a.dataset.size);
      if (sort.value === 'small') copy.sort((a,b) => a.dataset.size - b.dataset.size);
      if (sort.value === 'name') copy.sort((a,b) => $('h2',a).textContent.localeCompare($('h2',b).textContent));
      $('#plans').replaceChildren(...copy);
      if (event) reveal(copy, 10, 420);
    };
    sort.addEventListener('change', sortCards);
    sortCards();
  }
})();

