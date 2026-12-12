'use strict';
const menu=document.querySelector('.menu');
const nav=document.querySelector('#navigation');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});}
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const form=document.querySelector('#enquiry');
if(form){const status=document.querySelector('#form-status');const makeDraft=()=>{const f=new FormData(form);const subject=String(f.get('topic'));const body=`Name: ${f.get('name')}\nEmail: ${f.get('email')}\nOrganization: ${f.get('organization')||'Not provided'}\n\n${f.get('message')}`;return {subject,body}};form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const {subject,body}=makeDraft();const uri=`mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;if(uri.length>1800){status.textContent='Your draft is long. Use Copy enquiry and paste it into your email application.';return}status.textContent='Your email application should open. Review and send the draft there; no message has been sent by this website.';window.location.href=uri;});document.querySelector('#copy-draft').addEventListener('click',async()=>{if(!form.reportValidity())return;const {subject,body}=makeDraft();try{await navigator.clipboard.writeText(`To: ${form.dataset.email}\nSubject: ${subject}\n\n${body}`);status.textContent='Enquiry copied. Paste it into your email application and send it when ready.'}catch{status.textContent='Clipboard unavailable. Use Open email draft or copy the details manually.'}})}

// Local combined preview, or an explicitly configured external HTTPS portal.
(()=>{let target=null;const configured=window.ICON_PORTAL_URL;
 if(configured==='school-portal/index.html'){target=configured;}
 else if(typeof configured==='string'&&configured.trim()){try{const u=new URL(configured);if(u.protocol==='https:'&&!u.username&&!u.password&&!u.hash&&!u.search)target=u.href;}catch{}}
 if(!target&&['localhost','127.0.0.1','[::1]'].includes(location.hostname))target='school-portal/index.html';
 if(!target)return;
 document.querySelectorAll('[data-portal-link]').forEach(a=>a.href=target);
 const notice=document.querySelector('#portal-notice');if(notice){if(configured==='school-portal/index.html'&&location.protocol==='https:'&&(window.ICON_BRAND?.productionHosts||[]).includes(location.hostname))notice.remove();else notice.textContent=configured==='school-portal/index.html'?'Development preview only. Do not use real school records or personal credentials on GitHub Pages.':'Continue to the separate ICON school portal to sign in.';}
 const open=document.querySelector('#portal-open');if(open)open.hidden=false;
})();

const brandSettings=window.ICON_BRAND;
if(brandSettings){document.querySelectorAll('[data-icon-contact="phone"]').forEach(a=>{a.href='tel:'+brandSettings.phone;a.textContent=brandSettings.phoneDisplay});document.querySelectorAll('[data-icon-contact="whatsapp"]').forEach(a=>{a.href='https://wa.me/'+brandSettings.whatsapp;a.textContent=brandSettings.whatsappDisplay});}
