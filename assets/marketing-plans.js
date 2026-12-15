(() => {
  'use strict';
  const target = document.querySelector('#public-plans');
  if (!target) return;
  const status = document.querySelector('#plan-status');
  const toggle = document.querySelector('.price-switch');
  const buttons = [...toggle.querySelectorAll('button[data-cycle]')];
  const plans = [
    {name:'Starter', audience:'For small schools and nurseries.', label:'Essential school administration', topics:['Student and staff records','Attendance and academics','School fees and reporting']},
    {name:'Professional', audience:'For growing primary and secondary schools.', label:'For growing schools', topics:['Parent and student portals','School website requirements','Staff and operational workflows']},
    {name:'Enterprise', audience:'For larger schools and institutions.', label:'For larger institutions', topics:['Advanced finance requirements','Boarding and transport needs','Training and support requirements']}
  ];
  const periods = {monthly:'month', termly:'term', annual:'year'};
  const fmt = new Intl.NumberFormat('en-UG');
  let selected = 'monthly';
  let offers = [];
  const make = (tag,text,cls) => {const el=document.createElement(tag); if(text) el.textContent=text; if(cls) el.className=cls; return el;};
  function render() {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cycle === selected)));
    target.replaceChildren(...plans.map((plan,i) => {
      const offer = offers.find(o=>o && typeof o.name==='string' && o.name.trim().toLowerCase()===plan.name.toLowerCase() && o.cycle===selected);
      const amount = offer?.amount;
      const numeric = typeof amount==='number' || (typeof amount==='string' && /^\d+$/.test(amount));
      const hasPrice = numeric && Number.isSafeInteger(Number(amount)) && Number(amount)>=0;
      const card=make('article','', 'price-card'+(i===1?' price-featured':''));
      card.append(make('span',plan.label,'price-kicker'),make('h3',plan.name),make('p',plan.audience,'price-audience'));
      const price=make('p','','price-amount');
      price.append(make('span',hasPrice?'UGX '+fmt.format(Number(amount)):'Request a quote'));
      if(hasPrice) price.append(make('small',' / '+periods[selected]));
      card.append(price,make('p','Discuss your requirements:','price-list-label'));
      const ul=make('ul','','price-topics'); plan.topics.forEach(t=>ul.append(make('li',t))); card.append(ul);
      const link=make('a','Request quotation','btn primary price-cta');
      link.href='/demo?'+new URLSearchParams({kind:'quotation',plan:plan.name+' — '+selected,source:'pricing'}).toString();
      card.append(link); return card;
    }));
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.cycle;render();status.textContent='Showing '+selected+' subscription options.';}));
  (async()=>{
    try {
      const r=await fetch('https://dktrogxdqqhutsfivpag.supabase.co/functions/v1/icon-marketing-lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'plans'}),signal:AbortSignal.timeout(15000),cache:'no-store'});
      if(!r.ok) throw new Error('Unavailable');
      const data=await r.json(); if(!Array.isArray(data.plans)) throw new Error('Invalid response');
      offers=data.plans; toggle.hidden=false; render();
      status.textContent=offers.length?'Showing monthly subscription options.':'Request a quotation for your school.';
    } catch { render(); status.textContent='Live prices are temporarily unavailable. Please request a quotation.'; }
  })();
})();
