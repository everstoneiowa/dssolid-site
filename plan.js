'use strict';
(() => {
  const key = (new URLSearchParams(location.search).get('plan') || '').toLowerCase();
  if (!Object.hasOwn(PLANS, key)) {
    document.querySelector("#missing").hidden = false;
    return;
  }
  const plan = PLANS[key];
  const page = document.querySelector('#chosenPlan');
  page.hidden = false;
  document.querySelector('#missing').hidden = true;
  document.title = plan.name + ' | DS Solid Construction';
  document.querySelector('#crumb').textContent = plan.name;
  document.querySelector('#series').textContent = plan.type;
  page.querySelector('h1').textContent = plan.name;
  page.querySelectorAll('a[href="contact.html"]').forEach(a => a.href = 'contact.html?plan=' + encodeURIComponent(key) + '#inquiry');
  page.querySelectorAll('.specs b').forEach((el,i) => el.textContent = plan.specs[['beds','baths','sqft','garage'][i]]);
  plan.images.forEach((src, i) => {
    const button = document.querySelector('#photoTemplate').content.firstElementChild.cloneNode(true);
    const img = button.querySelector('img');
    img.loading = i < 3 ? 'eager' : 'lazy';
    if (!i) img.fetchPriority = 'high';
    img.src = src;
    img.alt = plan.name + ' · ' + (plan.alt[i] || 'Photo ' + (i+1));
    page.querySelector('#pgallery').append(button);
  });
  if (plan.blurb) {
    page.querySelector('#blurb').textContent = plan.blurb;
    page.querySelector('#blurb').hidden = false;
  }
  plan.features.forEach(feature => {
    const item = document.querySelector('#itemTemplate').content.firstElementChild.cloneNode(true);
    item.querySelector('span').textContent = feature;
    page.querySelector('.checklist').append(item);
  });
})();
