import {premiumIcon,taskIcon} from '../assets/premium-icons.js?v=premium1';
// Task descriptions and links are presentation only; app.go still checks each permission.
const tools={
 schools:['Register or view schools','Register a new institution using its official name. iCON generates its school code. Then complete the school setup guide.','register institution create school'],
 account_controls:['Invite a school user','Select the correct school, enter an authorized email and select the role. For an approved public school application use Customer experience; for existing accounts use User memberships.','login account password invitation'],
 memberships:['Manage existing user access','Link an existing authorized account to the correct school and role. Do not create a second account for the same user.','user role permissions'],
 branding:['Set school profile','Enter the school contact information, address, motto and brand colour. Save settings.','school logo address phone email'],
 academic_years:['Set academic years','Add the year label, start and end dates from the approved school calendar before creating terms.','year calendar setup'],
 terms:['Set school terms','Choose an academic year first, then enter each term name and its approved dates.','semester term calendar'],
 classes:['Set up classes','Add each class and stream. Use the school’s own class names. Create classes before enrolling students or setting fees.','class grade stream'],
 subjects:['Set up subjects','Add each subject name. Subject codes are generated automatically. Assign teachers separately.','curriculum subject'],
 students:['Manage student records','Add or view a student profile. iCON assigns the student identifier. For class placement, use Enrollments after creating classes and the academic year.','add register pupil learner student'],
 admissions:['Manage admissions','Review or record applications. Create student and enrollment records through their respective tools when authorized.','admit applicants'],
 enrollments:['Enroll students in classes','Create the student, class and academic year before linking them in an enrollment.','class assign pupil enrollment'],
 teachers:['Manage teachers','Create teacher profiles. Link an eligible teacher account if one already exists. Use Teacher assignments for class and subject duties.','teacher staff add'],
 parents:['Manage parents & guardians','Create a guardian profile, then link the guardian and student through Student parents.','parent guardian family'],
 student_parents:['Link parents to students','Create the student and parent profiles first, then select both records.','guardian child parent'],
 fee_structures:['Set school fees','Create a fee item for a class and term using the school-approved amount in UGX. School Admin can view; an Accountant or Super Admin can add fee items under current permissions.','tuition fee structure amount school fees'],
 bill_term:['Bill students for a term','Review the academic term, enrollments and approved fee structures before generating charges. Avoid duplicate billing.','generate invoices fees term'],
 invoices:['View school fee invoices','Review charges and student balances. Use approved billing workflows to create invoices.','bill invoice fees'],
 payments:['Record fee payments','Use the actual received amount, method and correct invoice. Record only confirmed payments; this is not an online payment service.','receipt fees money cash payment'],
 fee_balances:['Check outstanding fees','Review remaining student balances and reconcile against approved invoices and recorded payments.','balance arrears owing debt'],
 attendance:['Take or view attendance','Select the appropriate class, date and student records. Only mark attendance within your authorized role.','roll call attendance present absent'],
 exams:['Set up examinations','Create the exam and select its term before entering marks.','test assessment exam'],
 results:['Enter or view marks','Choose the authorized examination, student and subject records. Confirm marks before saving.','results grade scores marks'],
 bulk_marks:['Enter marks in bulk','Choose the exam and class and verify the selected students and subjects before submitting marks.','marks grade exam scores'],
 report_cards:['View report cards','Review the relevant student, term and results before printing or issuing a report.','report grades print'],
 website_studio:['Build the school website','Edit the private draft, preview the design, save, then publish approved content. Keep student information off public pages unless specifically authorized.','publish website edit template design'],
 subscriptions:['Manage subscription records','Use the agreed plan, service dates and actual status. A record alone is not proof of payment.','school subscription renewal billing'],
 announcements:['Share school announcements','Write an appropriate announcement, review its audience and publish only approved information.','notice message news'],
 assignments:['Manage assignments','Create or view assignments in your authorized classes; review due dates and submissions.','homework coursework'],
 books:['Manage library books','Create book records before using book loans.','library book catalogue'],
 book_loans:['Manage library loans','Choose a book and authorized borrower, then record the lending details.','borrow return library'],
 support_tickets:['Get technical support','Create or view a support ticket. Describe the problem without sharing passwords or sensitive pupil records.','help support issue']
};
export const friendlyTitle=(key,fallback)=>tools[key]?.[0]||fallback;
export const taskHint=key=>tools[key]?.[1]||'';
export const searchText=(key,group,title)=>[group,title,...(tools[key]||[]),key.replaceAll('_',' ')].join(' ').toLowerCase();
const byRole={super_admin:['schools','account_controls','students','classes','website_studio','subscriptions'],school_admin:['students','teachers','classes','subjects','enrollments','fee_structures','website_studio','announcements','report_cards'],head_teacher:['attendance','teacher_assignments','exams','results','report_cards'],teacher:['attendance','assignments','results','lesson_plans'],accountant:['fee_structures','bill_term','payments','fee_balances'],parent:['report_cards','fee_balances','attendance','announcements'],student:['assignments','report_cards','take_assessment','attendance'],librarian:['books','book_loans']};
export function taskCards({state,visible,modules,el,p,panel,button,go,setupAllowed}){
 const cards=(byRole[state.role]||[]).filter(k=>visible.includes(k)&&modules[k]);
 const setup=setupAllowed?el('div',{class:'easy-start'},el('div',{},el('strong',{},'Setting up a school?'),p('Follow one guided journey from profile to classes, fees and website.')),button('Continue school setup',()=>go('school_onboarding'))):null;
 const app=state.role==='super_admin'&&setupAllowed?el('div',{class:'easy-start'},el('div',{},el('strong',{},'New school application?'),p('Review applications, approve the correct school and send administrator invitations.')),button('Review applications',()=>go('customer_center'),'secondary')):null;
 if(!setup&&!cards.length)return el('div');
 return panel(el('div',{class:'easy-heading'},el('div',{},el('h2',{},'What would you like to do?'),p('Choose a task instead of searching through departments.','muted')),button('All tools',()=>go('catalogue'),'secondary')),setup,app,el('div',{class:'easy-task-grid'},cards.map(k=>el('button',{type:'button',class:'easy-task',on:{click:()=>go(k)}},el('span',{class:'premium-tile'},premiumIcon(taskIcon(k))),el('strong',{},friendlyTitle(k,modules[k].title)),el('small',{},taskHint(k)||'Open '+modules[k].title.toLowerCase()),el('span',{'aria-hidden':'true'},'Open →')))));
}
