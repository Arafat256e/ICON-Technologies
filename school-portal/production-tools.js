// UI helpers only. Database policies remain the authorization boundary.
export async function readPages(fetchPage,check,{pageSize=500,maxRows=10000}={}){
 const rows=[];
 for(let from=0;from<=maxRows;from+=pageSize){
  const next=check(await fetchPage(from,from+pageSize-1))||[];
  if(rows.length+next.length>maxRows)throw Error('Too many related records to load safely. Narrow the register before continuing.');
  rows.push(...next);if(next.length<pageSize)return rows;
 }
 throw Error('Record limit reached. Narrow the register before continuing.');
}
export function referenceControl(el,title,select,note){
 if(select.options.length<31)return el('label',{},title,el('div',{},select,note?el('small',{class:'muted'},note):null));
 const all=Array.from(select.options).map(o=>({value:o.value,text:o.textContent}));
 const search=el('input',{type:'search',placeholder:'Find by name or ID…','aria-label':'Filter '+title,autocomplete:'off'});
 const status=el('small',{class:'muted','aria-live':'polite'});
 function render(){const value=select.value,needle=search.value.trim().toLowerCase();const matches=all.filter(o=>!o.value||o.value===value||o.text.toLowerCase().includes(needle)||o.value.toLowerCase().includes(needle));select.replaceChildren(...matches.map(o=>el('option',{value:o.value},o.text)));select.value=value;status.textContent=(matches.length-(matches.some(o=>!o.value)?1:0))+' options shown · '+(all.length-(all.some(o=>!o.value)?1:0))+' total';}
 search.addEventListener('input',render);search.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault();});render();
 return el('div',{class:'icon-reference-control'},el('label',{},title,select),search,status,note?el('small',{class:'muted'},note):null);
}
export const roleTasks={
 super_admin:['Platform overview','Manage school clients and platform operations.',[['schools','Manage schools'],['school_onboarding','Set up a school'],['customer_center','Review applications'],['commercial_center','Sales & billing'],['enterprise_security','Security center']]],
 school_admin:['School administration','Complete routine school work without searching through long registers.',[['smart_admission','Admit a student'],['smart_teacher','Register a teacher'],['smart_parent','Register a guardian'],['setup_templates','Set up classes & terms'],['fee_review','Review school fees']]],
 head_teacher:['Academic leadership','Review teaching, assessment and academic progress.',[['exam_workbench','Review examinations'],['performance_review','School performance'],['attendance_register','Attendance'],['report_cards','Report cards']]],
 teacher:['Teaching workspace','Open your classwork and authorized academic records.',[['teacher_assignments','My assignments'],['attendance_register','Take attendance'],['assignments','Learning tasks'],['results','Marks & results']]],
 student:['My learning','Find your own published academic information.',[['weekly_timetable','Timetable'],['assignments','Assignments'],['report_cards','My reports'],['message_center','Messages']]],
 parent:['My children','Find authorized child records, published reports and fees.',[['student_profiles','Children’s profiles'],['report_cards','Academic reports'],['fee_balances','Fee balances'],['message_center','Messages']]],
 accountant:['Finance workspace','Record and review authorized financial transactions.',[['fee_review','Student fee review'],['payments','Payments'],['invoices','Invoices'],['accounting_summary','Accounts summary']]],
 librarian:['Library workspace','Manage books and authorized borrowing records.',[['books','Book catalogue'],['book_loans','Borrowing & returns']]]
};
export function roleFocus({target,state,el,p,button,icon,canRoute,canCreateModule,modules,go}){
 const data=roleTasks[state.role];if(!data)return;const [title,description,tasks]=data;
 const eligible=tasks.filter(([route])=>canRoute(route));if(!eligible.length)return;
 const createRoutes=new Set(['payments','invoices']);
 const section=el('section',{class:'panel icon-role-focus','aria-label':title},el('div',{class:'icon-role-heading'},el('div',{},el('small',{},'DAILY TASKS'),el('h2',{},title),p(description))),el('div',{class:'icon-role-actions'},eligible.map(([route,name])=>el('button',{type:'button',class:'icon-role-action',on:{click:()=>{if(canRoute(route))go(route,createRoutes.has(route)&&canCreateModule(modules[route]));}}},el('span',{class:'tileicon'},icon('arrow')),el('span',{},name),icon('chevron')))));
 target.prepend(section);
}
