'use strict';
const EMAILJS_PUBLIC_KEY  = "oGlJzgUIiEpxCpUN9";
  const EMAILJS_SERVICE_ID  = "service_3sqraio";
  const EMAILJS_TEMPLATE_ID = "template_7pvwz7z";

(() => {
  const form = document.querySelector('#contactForm');
  const fields = form.elements;
  const output = document.querySelector('#formStatus');
  const send = document.querySelector('#submitBtn');
  const params = new URLSearchParams(location.search);
  const names = {'azalea-i':'Azalea I','azalea-ii':'Azalea II','azalea-iv':'Azalea IV',bismarck:'Bismarck','lilly-ii':'Lilly II',poppe:'Poppe'};
  const homes = {'1603-ne-19th-st':'1603 NE 19th St','1611-ne-threshold-dr':'1611 NE Threshold Dr','1613-ne-24th-st':'1613 NE 24th St','1615-ne-threshold-dr':'1615 NE Threshold Dr'};
  const plan = params.get('plan'), home = params.get('home');
  if (Object.hasOwn(names,plan)) {
    fields.interest.selectedIndex = 2;
    fields.message.value = 'I’d like more information about the ' + names[plan] + ' floor plan.';
  } else if (Object.hasOwn(homes,home)) {
    fields.message.value = 'I’d like more information about ' + homes[home] + ' in Ankeny.';
  } else if (params.get('community') === 'deer-creek') {
    fields.message.value = 'Please let me know about upcoming homes in The Crossings at Deer Creek.';
  } else if (params.get('interest') === 'custom') {
    fields.interest.selectedIndex = 1;
  } else {
    fields.interest.selectedIndex = 3;
  }

  form.noValidate = true;
  let dirty = false;
  function status(type,text) {
    output.className = 'form-status ' + type;
    output.textContent = text;
  }
  function validate(key) {
    const el = fields[key];
    let error = '';
    if (key === 'name' && !el.value.trim()) error = 'Please enter your name.';
    if (key === 'email' && (!el.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))) error = 'Please enter a valid email address.';
    if (key === 'message' && !el.value.trim()) error = 'Please enter a message.';
    document.getElementById('err-'+key).textContent = error;
    if (error) el.setAttribute('aria-invalid','true');
    else el.removeAttribute('aria-invalid');
    return !error;
  }
  form.addEventListener('input',e => {
    dirty = true;
    if (e.target.hasAttribute('aria-invalid')) validate(e.target.name);
    if (!form.querySelector('[aria-invalid]')) status('','');
  });
  window.addEventListener('beforeunload', e => {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (fields.botcheck.value || send.disabled) return;
    const invalid = ['name','email','message'].filter(k => !validate(k));
    if (invalid.length) {
      status('err','Please check the highlighted fields.');
      fields[invalid[0]].focus();
      return;
    }
    send.disabled = true;
    send.textContent = 'Sending…';
    status('','');
    try {
      await window.emailjs.sendForm(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,form,{publicKey:EMAILJS_PUBLIC_KEY});
      dirty = false;
      form.reset();
      fields.interest.selectedIndex = 3;
      status('ok','Thanks. Your message has been sent and we will be in touch soon.');
    } catch {
      status('err','We couldn’t send your message. Please try again or ');
      const email = document.createElement('a');
      email.href = 'mailto:dssolidconstruction@gmail.com?subject=' + encodeURIComponent(fields.interest.value)
        + '&body=' + encodeURIComponent([fields.message.value,'',fields.name.value,fields.email.value,fields.phone.value].join('\n'));
      email.textContent = 'email us directly';
      output.append(email,'.');
    } finally {
      send.disabled = false;
      send.textContent = 'Send message';
    }
  });
})();
