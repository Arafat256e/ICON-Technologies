(() => {
 'use strict';
 const bar=document.getElementById('icon-site-load');
 let timer;const finish=()=>{clearTimeout(timer);if(bar){bar.classList.add('is-done');setTimeout(()=>{bar.hidden=true;},250);}};
 if(document.readyState==='complete')finish();else {window.addEventListener('load',finish,{once:true});timer=setTimeout(finish,3500);}
 window.addEventListener('pageshow',finish);
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.querySelectorAll('.herocopy,.pageintro .wrap').forEach(x=>x.classList.add('icon-enter'));
 document.querySelectorAll('.heroart').forEach(x=>x.classList.add('icon-hero-art'));
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('icon-reveal');observer.unobserve(item.target);}}),{threshold:.12});document.querySelectorAll('main .feature,main .sectionhead,main .cta-panel').forEach(x=>observer.observe(x));}
})();
