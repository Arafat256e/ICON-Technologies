// Public metadata only: uses the same browser-safe key and published-site RLS as the portal.
import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from '../school-portal/config.js';
export const ORIGIN='https://icontech.site';
const DEFAULT_IMAGE=ORIGIN+'/assets/seo-share.png';
export const validSlug=s=>typeof s==='string'&&/^[a-z0-9]{3,16}$/.test(s);
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=(s,n)=>typeof s==='string'?s.replace(/\s+/g,' ').trim().slice(0,n):'';
const headingTypes={hero:'Welcome',text:'About',features:'Academics',admissions:'Admissions',contact:'Contact',faq:'FAQ',gallery:'Gallery',leadership:'Leadership',news:'News',events:'Events'};
export const publicBlocks=site=>Array.isArray(site.design?.blocks)?site.design.blocks.slice(0,20).filter(b=>b&&Object.hasOwn(headingTypes,b.type)):[{type:'hero',title:site.title,body:''},{type:'text',title:'About our school',body:site.about},{type:'features',title:'Academics',body:site.academics},{type:'admissions',title:'Admissions',body:site.admissions},{type:'contact',title:'Contact us',body:site.contact}];
export function media(value,school){if(typeof school!=='string'||! /^[0-9a-f-]{36}$/i.test(school)||typeof value!=='string')return null;const prefix=SUPABASE_URL+'/storage/v1/object/public/icon2-public-media/'+school+'/';return value.startsWith(prefix)&&/^[a-zA-Z0-9._-]+$/.test(value.slice(prefix.length))?value:null;}
function pics(block,school){return [...(block.image?[{url:block.image,alt:block.alt}]:[]),...(Array.isArray(block.images)?block.images.slice(0,12):[])].filter(x=>media(x?.url,school));}
export function details(site,slug){const d=site.design||{},blocks=publicBlocks(site),hero=blocks.find(b=>b.type==='hero');const name=clean(site.title,150)||'School website';const title=clean(d.seoTitle,70)||name;const description=clean(d.seoDescription,160)||clean(site.about,160)||clean(blocks.find(b=>b.type==='text')?.body,160)||clean(hero?.body,160)||name+' — school information and admissions.';const image=media(d.seoSocialImage,site.school_id)||pics(hero||{},site.school_id)[0]?.url||media(d.logo,site.school_id)||DEFAULT_IMAGE;return {name,title,description,url:ORIGIN+'/schools/'+slug,socialTitle:clean(d.seoSocialTitle,70)||title,socialDescription:clean(d.seoSocialDescription,160)||description,image,index:d.seoIndex===true};}
const meta=(n,v,property=false)=>`<meta ${property?'property':'name'}="${escapeHTML(n)}" content="${escapeHTML(v)}">`;
const ld=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
export function metadata(site,slug,allowIndex){const d=details(site,slug);return [
`<title>${escapeHTML(d.title)}</title>`,meta('icon-server-seo','1'),meta('description',d.description),meta('robots',allowIndex&&d.index?'index, follow':'noindex, follow'),`<link rel="canonical" href="${escapeHTML(d.url)}">`,...Object.entries({'og:type':'website','og:site_name':d.name,'og:title':d.socialTitle,'og:description':d.socialDescription,'og:url':d.url,'og:image':d.image,'og:image:alt':d.name,'og:locale':'en_UG'}).map(([k,v])=>meta(k,v,true)),...Object.entries({'twitter:card':'summary_large_image','twitter:title':d.socialTitle,'twitter:description':d.socialDescription,'twitter:image':d.image,'twitter:image:alt':d.name}).map(([k,v])=>meta(k,v)),`<script type="application/ld+json">${ld({'@context':'https://schema.org','@graph':[{'@type':'School','@id':d.url+'#school','name':d.name,'url':d.url,'description':d.description,...(media(site.design?.logo,site.school_id)?{logo:site.design.logo}:{})},{'@type':'WebSite','@id':d.url+'#website','name':d.name,'url':d.url,'publisher':{'@id':d.url+'#school'},'inLanguage':'en'}]})}</script>`].join('\n');}
export function fallback(site){const d=site.design||{},blocks=publicBlocks(site);const html=blocks.map((b,i)=>{const tag=b.type==='hero'?'h1':'h2';return `<section class="site-block" id="section-${i}"><${tag}>${escapeHTML(clean(b.title,150)||headingTypes[b.type])}</${tag}>${b.body?`<p>${escapeHTML(String(b.body).slice(0,6000))}</p>`:''}${pics(b,site.school_id).map(x=>`<img src="${escapeHTML(x.url)}" alt="${escapeHTML(clean(x.alt,150))}" loading="lazy" decoding="async">`).join('')}</section>`;}).join('');return `<article class="site-page pro-site theme-modern font-sans layout-wide"><header class="site-nav"><strong>${escapeHTML(site.title)}</strong>${d.login!==false?'<a href="/school-portal/">School portal</a>':''}</header>${blocks.some(b=>b.type==='hero')?'':`<h1>${escapeHTML(site.title)}</h1>`}${html}<footer class="site-footer"><a href="/">Powered by iCON Technologies</a></footer></article>`;}
// Use a manual redirect policy (no credential forwarding) and a broadly supported timer.
export async function published(params,range){
 const url=new URL(SUPABASE_URL+'/rest/v1/school_public_sites');
 for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
 url.searchParams.set('published','eq.true');
 const headers={apikey:SUPABASE_PUBLISHABLE_KEY,Accept:'application/json'};
 if(range){headers.Range=range;headers['Range-Unit']='items';}
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),8000);
 try{
  const r=await fetch(url.toString(),{method:'GET',headers,redirect:'manual',signal:controller.signal});
  if(!r.ok){console.warn('iCON public site lookup HTTP status:',r.status);throw Error('Published school lookup failed');}
  const data=await r.json();
  if(!Array.isArray(data))throw Error('Invalid published school response');
  return data;
 }finally{clearTimeout(timer);}
}
export const securityHeaders={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()','Content-Security-Policy':"default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://dktrogxdqqhutsfivpag.supabase.co; connect-src 'self' https://dktrogxdqqhutsfivpag.supabase.co https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",'Cache-Control':'no-store'};
export function schoolPage(site,slug,allowIndex){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${metadata(site,slug,allowIndex)}<link rel="icon" href="/assets/favicon.png?v=2" type="image/png"><link rel="stylesheet" href="/school-portal/public.css"><link rel="stylesheet" href="/school-portal/site-pro.css?v=brand1"><script defer src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4"></script><script type="module" src="/school-portal/public.js?v=domain1"></script></head><body><main id="site">${fallback(site)}</main></body></html>`;}
