// ICON document studio: untrusted AI text is rendered as text nodes, never HTML.
export function blocks(source){
 return String(source).replace(/\r\n?/g,'\n').split('\n').map(line=>{
 const s=line.trim(); if(!s)return {kind:'space',text:''};
 let m=s.match(/^(#{1,6})\s+(.+)$/);if(m)return {kind:m[1].length===1?'h1':'h2',text:m[2]};
 m=s.match(/^\*\*(.+?)\*\*\s*:?$/);if(m)return {kind:'h2',text:m[1]};
 m=s.match(/^[-*+]\s+(.+)$/);if(m)return {kind:'bullet',text:m[1]};
 m=s.match(/^(\d+[.)])\s+(.+)$/);if(m)return {kind:'number',text:m[1]+' '+m[2]};
 if(/^[-*_]{3,}$/.test(s))return {kind:'space',text:''};
 return {kind:'p',text:s};
 });
}
function spans(s){return String(s).split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g).filter(Boolean).map(t=>t.startsWith('**')&&t.endsWith('**')?{t:t.slice(2,-2),b:true}:t.startsWith('`')&&t.endsWith('`')?{t:t.slice(1,-1),code:true}:t.startsWith('*')&&t.endsWith('*')?{t:t.slice(1,-1),i:true}:{t});}
const plain=s=>spans(s).map(x=>x.t).join('');
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
export function renderDocument(target,d){
 const paper=node('article',undefined,'ai-paper');const head=node('header',undefined,'ai-paper-head');head.append(node('div','ICON 2.0  /  '+d.school,'ai-kicker'),node('h1',d.title),node('p',d.purpose+'  •  AI-assisted draft — review required','ai-meta'));paper.append(head);
 let list=null;for(const b of blocks(d.body)){if(b.kind==='space'){list=null;continue;}let e;if(b.kind==='bullet'){if(!list){list=node('ul');paper.append(list);}e=node('li');list.append(e);}else{list=null;e=node(b.kind==='h1'?'h2':b.kind==='h2'?'h3':'p');paper.append(e);}for(const s of spans(b.text)){const n=s.b?node('strong',s.t):s.i?node('em',s.t):s.code?node('code',s.t):document.createTextNode(s.t);e.append(n);}}
 paper.append(node('footer','Generated with ICON AI • Review before distribution.','ai-paper-foot'));target.replaceChildren(paper);return paper;
}
const xml=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
function wRun(s){return '<w:r><w:rPr>'+(s.b?'<w:b/>':'')+(s.i?'<w:i/>':'')+'</w:rPr><w:t xml:space="preserve">'+xml(s.t)+'</w:t></w:r>';}
function wPara(text,style='Normal'){return '<w:p><w:pPr><w:pStyle w:val="'+style+'"/></w:pPr>'+spans(text).map(wRun).join('')+'</w:p>';}
export async function wordBlob(d){
 if(!window.JSZip)throw Error('Word export library unavailable. Refresh and try again.');const z=new window.JSZip();
 z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
 z.file('_rels/.rels','<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 z.file('word/_rels/document.xml.rels','<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
 const style=(id,name,size,color,bold,before,after)=>`<w:style w:type="paragraph" w:styleId="${id}"${id==='Normal'?' w:default="1"':''}><w:name w:val="${name}"/><w:pPr><w:spacing w:before="${before}" w:after="${after}" w:line="290" w:lineRule="auto"/>${['Title','Heading1','Heading2'].includes(id)?'<w:keepNext/>':''}</w:pPr><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="${color}"/><w:sz w:val="${size}"/>${bold?'<w:b/>':''}</w:rPr></w:style>`;
 z.file('word/styles.xml','<?xml version="1.0" encoding="UTF-8"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'+style('Normal','Normal',22,'243247',false,0,100)+style('Title','Title',38,'10367D',true,0,150)+style('Heading1','heading 1',29,'10367D',true,200,100)+style('Heading2','heading 2',25,'10367D',true,160,80)+style('Meta','Document metadata',19,'53647B',false,0,160)+'</w:styles>');
 const content=wPara('ICON 2.0 / '+d.school,'Meta')+wPara(d.title,'Title')+wPara(d.purpose+' • AI-assisted draft — review required','Meta')+blocks(d.body).filter(b=>b.kind!=='space').map(b=>wPara((b.kind==='bullet'?'• ':'')+b.text,b.kind==='h1'?'Heading1':b.kind==='h2'?'Heading2':'Normal')).join('')+wPara('Generated with ICON AI • Review before distribution.','Meta');
 z.file('word/document.xml','<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+content+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>');return z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',compression:'DEFLATE'});
}
// Self-contained downloadable PDF. Raster pages preserve Unicode and avoid external services.
export async function pdfBlob(d){
 const pages=[];let c,x,y;const W=1190,H=1684,L=100,R=1090,B=1510;
 function start(){c=document.createElement('canvas');c.width=W;c.height=H;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#10367d';x.fillRect(L,75,R-L,8);y=116;line('ICON 2.0 / '+d.school,22,true,'#10367d');line(d.title,38,true,'#10367d');line(d.purpose+' • AI-assisted draft — review required',22,false,'#53647b');y+=20;}
 function finish(){x.fillStyle='#53647b';x.font='20px Arial';x.fillText('ICON AI • Review before distribution',L,1590);x.textAlign='right';x.fillText('Page '+(pages.length+1),R,1590);x.textAlign='left';pages.push(c.toDataURL('image/jpeg',0.92).split(',')[1]);}
 function wrap(text,size,bold,width){x.font=`${bold?'bold ':''}${size}px Arial`;const lines=[];let cur='';for(const w of text.split(/\s+/)){if(!w)continue;const next=cur?cur+' '+w:w;if(x.measureText(next).width<=width){cur=next;continue;}if(cur){lines.push(cur);cur='';}for(const ch of w){if(cur&&x.measureText(cur+ch).width>width){lines.push(cur);cur='';}cur+=ch;}}if(cur)lines.push(cur);return lines;}
 function line(text,size,bold,color,indent=0,allowBreak=false){const rows=wrap(text,size,bold,R-L-indent);for(const row of rows){if(allowBreak&&y+size*1.5>B){finish();start();}x.font=`${bold?'bold ':''}${size}px Arial`;x.fillStyle=color;x.fillText(row,L+indent,y);y+=size*1.48;}}
 start();for(const b of blocks(d.body)){if(b.kind==='space'){y+=12;continue;}const heading=b.kind==='h1'||b.kind==='h2';if(heading&&y+110>B){finish();start();}line((b.kind==='bullet'?'• ':'')+plain(b.text),heading?29:24,heading,heading?'#10367d':'#243247',b.kind==='bullet'?24:0,true);y+=heading?12:8;}finish();
 const enc=new TextEncoder(),chunks=[];let len=0;const offsets=[0];const push=v=>{const a=typeof v==='string'?enc.encode(v):v;chunks.push(a);len+=a.length;};const obj=(id,s)=>{offsets[id]=len;push(`${id} 0 obj\n${s}\nendobj\n`);};push('%PDF-1.4\n%ICON\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`);
 pages.forEach((p,i)=>{const id=3+i*3,raw=Uint8Array.from(atob(p),a=>a.charCodeAt(0)),s='q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n';obj(id,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`);offsets[id+1]=len;push(`${id+1} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${raw.length} >>\nstream\n`);push(raw);push('\nendstream\nendobj\n');obj(id+2,`<< /Length ${enc.encode(s).length} >>\nstream\n${s}endstream`);});const at=len;push(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);for(let i=1;i<offsets.length;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n');push(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${at}\n%%EOF\n`);return new Blob(chunks,{type:'application/pdf'});
}
export function printDocument(d){const holder=node('div',undefined,'icon-ai-print');renderDocument(holder,d);document.body.append(holder);document.body.classList.add('icon-ai-printing');try{window.print();}finally{holder.remove();document.body.classList.remove('icon-ai-printing');}}
export const filename=(d,ext)=>((d.title||'ICON AI draft').replace(/[^\p{L}\p{N} -]/gu,'').trim().replace(/\s+/g,'-').slice(0,80)||'ICON-AI-draft')+'.'+ext;
