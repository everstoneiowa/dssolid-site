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

/*! BSD 3-Clause License

Copyright (c) 2021 EmailJS. https://www.emailjs.com
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. */
var emailjs=function(e){"use strict";class t{constructor(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Network Error";this.status=e,this.text=t}}const i={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:(()=>{if("undefined"!=typeof localStorage)return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}})()},r=e=>e?"string"==typeof e?{publicKey:e}:"[object Object]"===e.toString()?e:{}:{},o=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"https://api.emailjs.com";if(!e)return;const o=r(e);i.publicKey=o.publicKey,i.blockHeadless=o.blockHeadless,i.storageProvider=o.storageProvider,i.blockList=o.blockList,i.limitRate=o.limitRate,i.origin=o.origin||t},a=async function(e,r){let o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};const a=await fetch(i.origin+e,{method:"POST",headers:o,body:r}),s=await a.text(),n=new t(a.status,s);if(a.ok)return n;throw n},s=(e,t,i)=>{if(!e||"string"!=typeof e)throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||"string"!=typeof t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!i||"string"!=typeof i)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},n=e=>e.webdriver||!e.languages||0===e.languages.length,l=()=>new t(451,"Unavailable For Headless Browser"),c=(e,t)=>{if((e=>!e.list?.length||!e.watchVariable)(e))return!1;((e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if("string"!=typeof t)throw"The BlockList watchVariable has to be a string"})(e.list,e.watchVariable);const i=(r=t,o=e.watchVariable,r instanceof FormData?r.get(o):r[o]);var r,o;return"string"==typeof i&&e.list.includes(i)},d=()=>new t(403,"Forbidden"),m=async(e,t,i)=>{if(!t.throttle||!i)return!1;((e,t)=>{if("number"!=typeof e||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&"string"!=typeof t)throw"The LimitRate ID has to be a non-empty string"})(t.throttle,t.id);const r=t.id||e,o=await(async(e,t,i)=>{const r=Number(await i.get(e)||0);return t-Date.now()+r})(r,t.throttle,i);return o>0||(await i.set(r,Date.now().toString()),!1)},h=()=>new t(429,"Too Many Requests"),p=async(e,t,o,p)=>{const u=r(p),b=u.publicKey||i.publicKey,g=u.blockHeadless||i.blockHeadless,f=u.storageProvider||i.storageProvider,w={...i.blockList,...u.blockList},y={...i.limitRate,...u.limitRate};if(g&&n(navigator))return Promise.reject(l());if(s(b,e,t),(e=>{if(e&&"[object Object]"!==e.toString())throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"})(o),o&&c(w,o))return Promise.reject(d());if(await m(location.pathname,y,f))return Promise.reject(h());const v={lib_version:"4.4.1",user_id:b,service_id:e,template_id:t,template_params:o};return a("/api/v1.0/email/send",JSON.stringify(v),{"Content-type":"application/json"})},u=async(e,t,o,p)=>{const u=r(p),b=u.publicKey||i.publicKey,g=u.blockHeadless||i.blockHeadless,f=i.storageProvider||u.storageProvider,w={...i.blockList,...u.blockList},y={...i.limitRate,...u.limitRate};if(g&&n(navigator))return Promise.reject(l());const v=(e=>"string"==typeof e?document.querySelector(e):e)(o);s(b,e,t),(e=>{if(!e||"FORM"!==e.nodeName)throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"})(v);const j=new FormData(v);return c(w,j)?Promise.reject(d()):await m(location.pathname,y,f)?Promise.reject(h()):(j.append("lib_version","4.4.1"),j.append("service_id",e),j.append("template_id",t),j.append("user_id",b),a("/api/v1.0/email/send-form",j))};var b={init:o,send:p,sendForm:u,EmailJSResponseStatus:t};return e.EmailJSResponseStatus=t,e.default=b,e.init=o,e.send=p,e.sendForm=u,Object.defineProperty(e,"__esModule",{value:!0}),e}({});
