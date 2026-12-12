// Read-only onboarding dashboard; all mutations use existing authorized workflows.
export const checks = [
 {title:'School profile',table:'school_settings',route:'branding',detail:'Add the school address, contact details, motto and colours.'},
 {title:'School administrator',table:'memberships',filter:[['role','school_admin'],['suspended',false]],route:'account_controls',detail:'Invite an authorized administrator. Existing accounts can be linked in User memberships.'},
 {title:'Academic year',table:'academic_years',route:'academic_years',detail:'Set the academic year and dates.'},
 {title:'Terms',table:'terms',route:'terms',detail:'Create the terms for the selected academic year.'},
 {title:'Classes',table:'classes',route:'classes',detail:'Create classes and streams.'},
 {title:'Subjects',table:'subjects',route:'subjects',detail:'Set up the school curriculum.'},
 {title:'Teacher records',table:'teachers',route:'teachers',detail:'Prepare teacher profiles and link approved logins.'},
 {title:'Fee structures',table:'fee_structures',route:'fee_structures',detail:'Configure school-approved fee amounts per class and term.'},
 {title:'Subscription',table:'school_subscriptions',route:'subscriptions',detail:'Record the agreed plan, amount and service dates. A record is not proof of payment.'},
 {title:'Website draft',table:'school_website_drafts',route:'website_studio',detail:'Prepare and review public website content before publishing.'},
];
export async function inspectSetup(db,schoolId){
 return Promise.all(checks.map(async c=>{
  try {let q=db.from(c.table).select('*',{count:'exact',head:true}).eq('school_id',schoolId);for(const [key,value] of c.filter||[])q=q.eq(key,value);const r=await q;return {...c,count:r.error||!Number.isInteger(r.count)?null:r.count};}
  catch{return {...c,count:null};}
 }));
}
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
export async function openOnboarding({db,state,el,p,panel,button,go,target}){
 if(!state.platform||state.role!=='super_admin'){target.replaceChildren(panel(p('Platform administrator required.')));return;}
 const school=state.schools.find(s=>s.id===state.school);
 const top=panel(el('h2',{},'Register and prepare a school'),p('Use the school selector at the top to switch institutions. This workspace uses existing iCON records and does not change permissions or activate subscriptions.'),el('div',{class:'actions'},button('+ Register new school',()=>go('schools',true)),button('All schools',()=>go('schools'),'secondary')));
 const manualPanel=panel(el('h2',{},'Before authorizing real data'),p('Manual acceptance checks — not automatically verified or stored. A complete setup score is not security or legal approval.'),el('ol',{},manual.map(t=>el('li',{},t))));
 if(!school){target.replaceChildren(top,panel(p('Select or register a school to view its onboarding progress.')),manualPanel);return;}
 const body=panel(el('h2',{},school.name+' · '+school.code),p('School status: '+school.status+' | Checking existing setup records…'));
 target.replaceChildren(top,body,manualPanel);
 const rows=await inspectSetup(db,school.id);
 if(!body.isConnected||state.school!==school.id||state.role!=='super_admin'||!state.platform)return;
 const complete=rows.filter(r=>r.count>0).length;
 const unavailable=rows.filter(r=>r.count===null).length;
 body.replaceChildren(el('div',{class:'section-title'},el('h2',{},school.name+' · '+school.code),button('Refresh progress',()=>go('school_onboarding'),'secondary')),p('School status: '+school.status+' | '+complete+' of '+rows.length+' setup areas have records'+(unavailable?' · '+unavailable+' unavailable':'')),el('progress',{value:complete,max:rows.length,'aria-label':'Setup areas with records',style:'width:100%;height:14px;accent-color:#10367d'}),p('Record presence only. Review dates, completeness, account activation and payment separately.','muted'),...rows.map(r=>el('div',{class:'activity',style:'display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #dce3eb'},el('div',{style:'flex:1;min-width:180px'},el('strong',{},r.title),p(r.detail,'muted')),el('span',{class:'role-tag'},r.count===null?'Unavailable':r.count>0?r.count+' found':'Not started'),button('Open',()=>go(r.route),'secondary'))),el('h3',{},'After acceptance'),p('Only import real data after all manual checks are signed off.'),el('div',{class:'actions'},button('Students',()=>go('students')),button('Parents',()=>go('parents'),'secondary'),button('Enrollments',()=>go('enrollments'),'secondary'),button('User memberships',()=>go('memberships'),'secondary')));
}
