// Guided read-only setup checks. Existing authorized forms handle every write.
export const checks=[
 {title:'School profile',table:'school_settings',route:'branding',detail:'Add the official address, phone, email, motto and brand colour.',example:'Use the school’s approved contact information.',group:'School details'},
 {title:'School administrator',table:'memberships',filter:[['role','school_admin'],['suspended',false]],route:'account_controls',detail:'Invite the school’s authorized administrator, or link an existing account.',example:'For an approved public application, use Customer experience instead. Verify the invitation and login separately.',group:'School details',platform:true},
 {title:'Academic year',table:'academic_years',route:'academic_years',create:true,detail:'Create the academic year before adding terms or enrollments.',example:'Example label: 2027. Use the school’s confirmed dates.',group:'Academic setup'},
 {title:'Terms',table:'terms',route:'terms',create:true,detail:'Choose the academic year and add each term with its start and end dates.',example:'Example name: Term One. Create every required term.',group:'Academic setup'},
 {title:'Classes and streams',table:'classes',route:'classes',create:true,detail:'Create each class and stream used by the school.',example:'Example: S1, stream A. Repeat for all required classes.',group:'Academic setup'},
 {title:'Subjects',table:'subjects',route:'subjects',create:true,detail:'Add the subjects taught in the school. Codes are generated for you.',example:'Examples: Mathematics, English. Use the actual curriculum.',group:'Academic setup'},
 {title:'Teacher records',table:'teachers',route:'teachers',create:true,detail:'Add teacher profiles; link accounts only when authorized.',example:'For testing, use a fictional teacher. Assign classes and subjects separately.',group:'People and fees'},
 {title:'Fee structures',table:'fee_structures',route:'fee_structures',create:true,detail:'Set the approved fee amount for each class and term.',example:'Example test item: Tuition, UGX 150,000. Do not use fictional amounts in live accounts.',group:'People and fees'},
 {title:'Subscription',table:'school_subscriptions',route:'subscriptions',create:true,detail:'Record the agreed plan, service dates and status.',example:'Only record actual agreements and payments; a record does not prove payment.',group:'Finish setup',platform:true},
 {title:'Website draft',table:'school_website_drafts',route:'website_studio',detail:'Prepare and review a private school website draft before publishing.',example:'Add approved school information, logo and contact details. Publishing is optional.',group:'Finish setup'}
];
export async function inspectSetup(db,schoolId,steps=checks){return Promise.all(steps.map(async c=>{try{let q=db.from(c.table).select('*',{count:'exact',head:true}).eq('school_id',schoolId);for(const [key,value] of c.filter||[])q=q.eq(key,value);const r=await q;return {...c,count:r.error||!Number.isInteger(r.count)?null:r.count};}catch{return {...c,count:null};}}));}
const manual=[
 'Signed service agreement and school authorization; agreed subscription and support contacts.',
 'Data protection registration and controller/processor responsibilities verified; child-data handling and cross-border hosting reviewed.',
 'School administrator receives invite, sets password, signs in and recovers account successfully.',
 'Test all eight roles using fictional records and two test schools; confirm cross-school access is denied.',
 'Enable appropriate password protection and MFA; review privileged access and all server functions.',
 'Test backup recovery in a separate environment; agree recovery, incident and escalation procedures.',
 'Confirm report cards, attendance, fees, receipts, exports and announcements with school leadership.',
 'Review public site for personal information; publish only approved content.',
 'Obtain signed acceptance before importing actual student, parent or staff records.'
];
export async function openOnboarding({db,state,el,p,panel,button,go,target,visible=[],openStep}){
 const platform=state.platform&&state.role==='super_admin';
 const allowed=()=>platform?state.platform&&state.role==='super_admin':state.role==='school_admin'&&state.members.some(m=>!m.suspended&&m.role==='school_admin'&&m.school_id===state.school)&&state.schools.some(s=>s.id===state.school&&s.status==='active');
 if(!allowed()){target.replaceChildren(panel(p('Administrator access required.')));return;}
 const school=state.schools.find(s=>s.id===state.school),role=state.role;
 const top=panel(el('div',{class:'easy-heading'},el('div',{},el('span',{class:'easy-kicker'},'GUIDED SCHOOL SETUP'),el('h2',{},'Set up your school, one step at a time'),p('Select the correct school at the top. Follow the suggested step, save it in the existing tool, then return to this guide.')),platform?button('＋ Register new school',()=>openStep({title:'Register school',route:'schools'},true)):null),platform?el('div',{class:'actions'},button('Review applications & invitations',()=>go('customer_center'),'secondary'),button('View all schools',()=>go('schools'),'secondary')):null);
 if(!school){target.replaceChildren(top,panel(p('Choose or register a school to begin.')));return;}
 const body=panel(el('h2',{},school.name+' · '+school.code),el('div',{class:'easy-wait',role:'status'},'Checking school setup…'));
 const manualPanel=panel(el('details',{class:'easy-hint'},el('summary',{},'Before importing real school data — acceptance checklist'),p('Manual acceptance checks. Record presence is not security, legal or operational approval.','muted'),el('ol',{},manual.map(t=>el('li',{},t)))));
 target.replaceChildren(top,body,manualPanel);
 const steps=checks.filter(c=>(!c.platform||platform)&&visible.includes(c.route));
 const rows=await inspectSetup(db,school.id,steps);
 if(!body.isConnected||state.school!==school.id||state.role!==role||!allowed())return;
 const complete=rows.filter(r=>r.count>0).length,unavailable=rows.filter(r=>r.count===null).length;
 const initial=rows.findIndex(r=>r.count===0),fallback=rows.findIndex(r=>r.count===null);
 let selected=initial>=0?initial:fallback>=0?fallback:0;
 const detail=el('div',{class:'easy-step-detail'}),rail=el('div',{class:'easy-step-rail'});
 function draw(){if(!body.isConnected||state.school!==school.id||state.role!==role||!allowed())return;
  rail.replaceChildren(...rows.map((r,i)=>el('button',{type:'button',class:'easy-step-link'+(i===selected?' current':''),'aria-current':i===selected?'step':null,on:{click:()=>{selected=i;draw();}}},el('span',{class:'easy-step-num'+(r.count>0?' found':'')},r.count>0?'✓':i+1),el('span',{},el('strong',{},r.title),el('small',{},r.count===null?'Unable to check':r.count>0?'Records found ('+r.count+')':'Not started')))));
  const r=rows[selected];if(!r){detail.replaceChildren(p('No setup tools are available for this account.'));return;}
  const readOnly=r.route==='fee_structures'&&!platform;
  detail.replaceChildren(el('span',{class:'easy-kicker'},'STEP '+(selected+1)+' OF '+rows.length+' · '+r.group),el('h2',{},r.title),p(r.detail),el('div',{class:'easy-example'},el('strong',{},'What to enter'),p(r.example)),p(r.count===null?'The record check was unavailable. Open the tool or ask support; do not assume this step is complete.':r.count>0?'Records already exist. Open the tool to review completeness.':'No records found yet. Open the tool to begin.','muted'),readOnly?p('Your School Admin role can view fee structures. Ask the Accountant or Super Admin to set them up.','muted'):null,el('div',{class:'actions'},button(readOnly?'View fee structures':r.count===0?'Open and set up':'Open and review',()=>openStep(r,!!r.create&&r.count===0&&!readOnly)),r.route==='account_controls'&&platform?button('Use existing membership',()=>openStep({title:r.title,route:'memberships'}),'secondary'):null),el('div',{class:'easy-step-nav'},button('← Previous',()=>{selected--;draw();},'secondary',selected===0),button('Next step →',()=>{selected++;draw();},'secondary',selected===rows.length-1)));
 }
 body.replaceChildren(el('div',{class:'easy-heading'},el('div',{},el('h2',{},school.name+' · '+school.code),p('School status: '+school.status)),button('Refresh progress',()=>go('school_onboarding'),'secondary')),el('div',{class:'easy-progress-label'},el('strong',{},complete+' of '+rows.length+' setup areas have records'),el('span',{},rows.length?Math.round(complete/rows.length*100)+'%':'—')),el('progress',{value:complete,max:Math.max(1,rows.length),'aria-label':'Setup areas with records',class:'easy-progress'}),p((unavailable?unavailable+' checks unavailable. ':'')+'Counts show record presence only, not full completion. Review each area before going live.','muted'),el('div',{class:'easy-wizard'},rail,detail));draw();
 const after=panel(el('h2',{},'After basic setup'),p('Use these tools after the relevant classes, year and account permissions are ready. Only import real data after acceptance.'),el('div',{class:'actions'},['students','parents','enrollments','teacher_assignments','attendance','exams','website_studio'].filter(k=>visible.includes(k)).map(k=>button(({students:'Student records',parents:'Parent records',enrollments:'Enroll students',teacher_assignments:'Assign teachers',attendance:'Attendance',exams:'Examinations',website_studio:'Website Studio'}[k]),()=>openStep({title:'After basic setup',route:k}),'secondary'))));target.append(after);
}
