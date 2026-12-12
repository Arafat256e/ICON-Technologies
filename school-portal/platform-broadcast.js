// Uses the existing announcements table and its server-enforced school policies.
// No external provider, privileged browser key, or database migration is required.
export async function openBroadcast({db,state,el,p,label,button,check,fail,show}){
 if(!state.platform||state.role!=='super_admin'){show(p('Platform administrator required.'));return;}
 const schools=[];for(let start=0;;start+=500){const rows=check(await db.from('schools').select('id,name,code,status').eq('status','active').order('id').range(start,start+499))||[];schools.push(...rows);if(rows.length<500)break;}
 schools.sort((a,b)=>a.name.localeCompare(b.name));
 const title=el('input',{required:true,maxlength:160,placeholder:'Announcement title'}),body=el('textarea',{required:true,maxlength:4000,placeholder:'Write a platform update…',rows:6});
 const mode=el('select',{},el('option',{value:'all'},'All active schools'),el('option',{value:'selected'},'Selected schools'));
 const list=el('div',{class:'broadcast-schools'}),summary=p(''),result=el('div',{'role':'status','aria-live':'polite'}),checks=schools.map(s=>[s,el('input',{type:'checkbox',checked:true})]);
 for(const [s,c] of checks){list.append(el('label',{},c,s.name+' · '+s.code));c.addEventListener('change',refresh);}
 function selected(){return schools.filter((s,i)=>mode.value==='all'||checks[i][1].checked);}
 function refresh(){list.hidden=mode.value==='all';summary.textContent=selected().length+' active school(s) will receive this announcement.';}
 mode.addEventListener('change',refresh);refresh();let sending=false;
 const send=button('Publish announcement',async()=>{if(sending)return;const t=title.value.trim(),b=body.value.trim(),recipients=selected();if(!t||!b||t.length>160||b.length>4000||!recipients.length){result.textContent='Enter a title, message and at least one recipient.';return;}if(!confirm('Publish this message to '+recipients.length+' active school(s)? It will be visible to authorized members in those schools.'))return;sending=true;send.disabled=true;result.textContent='Publishing…';try{
 const verified=check(await db.auth.getUser());const user=verified?.user;if(!user)throw Error('Sign in again.');const admin=check(await db.from('platform_admins').select('user_id').eq('user_id',user.id).maybeSingle());if(!admin)throw Error('Platform administrator required.');
 // One bulk INSERT is atomic. Existing RLS permits platform administrators and isolates school readers.
 check(await db.from('announcements').insert(recipients.map(s=>({school_id:s.id,title:t,body:b,published:true}))));
 result.textContent='Published to '+recipients.length+' school(s). These are in-app announcements, not SMS or WhatsApp delivery receipts.';title.value='';body.value='';
 }catch(e){result.textContent='Publication could not be confirmed. Check school announcements before retrying to avoid duplicates.';fail(e);}finally{sending=false;send.disabled=false;} });
 show(el('div',{class:'broadcast-panel'},el('h2',{},'Send a platform announcement'),p('Publish notices across iCON. Messages appear in the existing school Announcements area and dashboard. Only active schools are included.'),label('Audience',mode),list,summary,label('Title',title),label('Message',body),send,result));
}
