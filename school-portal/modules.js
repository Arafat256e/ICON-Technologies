export const roles = { super_admin: 'Super Admin', school_admin: 'School Admin', head_teacher: 'Head Teacher', teacher: 'Teacher', accountant: 'Accountant / Bursar', parent: 'Parent', student: 'Student', librarian: 'Librarian' };
const f = (name, label, type = 'text') => ({ name, label, type });
const ref = (name,label,table,optional=false) => ({name,label,ref:table,optional});
export const modules = {
    schools: { title: 'Schools', table: 'schools', fields: [f('name', 'School name')], columns: ['name', 'code', 'status', 'currency'], autoId: 'School code', create: 'platform' },
    memberships: { title: 'User memberships', table: 'memberships', tenant: true, fields: [ref('user_id', 'User account', 'accounts'), { name: 'role', label: 'Role', options: Object.keys(roles).filter(r => r !== 'super_admin') }], columns: ['user_id', 'role', 'suspended'], create: 'platform' },
    students: { title: 'Students', table: 'students', tenant: true, fields: [f('full_name', 'Full name'), ref('user_id', 'Student login (optional)', 'accounts', true)], columns: ['full_name', 'admission_no', 'status'], autoId: 'Admission number', create: 'manager' },
    teachers: { title: 'Teachers', table: 'teachers', tenant: true, fields: [f('full_name', 'Full name'), ref('user_id', 'Teacher login (optional)', 'accounts', true)], columns: ['full_name', 'staff_no'], autoId: 'Staff number', create: 'manager' },
    parents: { title: 'Parents', table: 'parents', tenant: true, fields: [f('full_name', 'Full name'), ref('user_id', 'Parent login (optional)', 'accounts', true)], columns: ['full_name', 'parent_no', 'created_at'], autoId: 'Parent number', create: 'manager' },
    classes: { title: 'Classes', table: 'classes', tenant: true, fields: [f('name', 'Class name'), f('stream', 'Stream')], columns: ['name', 'stream'], create: 'manager' },
    subjects: { title: 'Subjects', table: 'subjects', tenant: true, fields: [f('name', 'Subject name')], columns: ['name', 'code'], autoId: 'Subject code', create: 'manager' },
    academic_years: { title: 'Academic years', table: 'academic_years', tenant: true, fields: [f('label', 'Academic year'), f('starts_on', 'Starts on', 'date'), f('ends_on', 'Ends on', 'date')], columns: ['label', 'starts_on', 'ends_on'], create: 'manager' },
    announcements: { title: 'Announcements', table: 'announcements', tenant: true, fields: [f('title', 'Title'), f('body', 'Message'), { name: 'published', label: 'Publication status', options: ['false', 'true'] }], columns: ['title', 'body', 'published'], create: 'manager' },
    school_events: { title: 'School calendar', table: 'school_events', tenant: true, fields: [f('title', 'Event title'), f('starts_at', 'Start (local date/time)', 'datetime-local'), f('ends_at', 'End (local date/time)', 'datetime-local')], columns: ['title', 'starts_at', 'ends_at'], create: 'manager' },
    audit_logs: { title: 'Audit history', table: 'audit_logs', tenant: true, fields: [], columns: ['action', 'table_name', 'record_id', 'created_at'] },
    enrollments: { title: 'Enrollments', table: 'enrollments', tenant: true, fields: [ref('student_id', 'Student', 'students'), ref('class_id', 'Class', 'classes'), ref('year_id', 'Academic year', 'academic_years')], columns: ['student_id', 'class_id', 'year_id'], create: 'manager' },
    teacher_assignments: { title: 'Teaching assignments', table: 'teacher_assignments', tenant: true, fields: [ref('teacher_id', 'Teacher', 'teachers'), ref('class_id', 'Class', 'classes'), ref('subject_id', 'Subject', 'subjects'), ref('year_id', 'Academic year', 'academic_years')], columns: ['teacher_id', 'class_id', 'subject_id', 'year_id'], create: 'manager' },
    terms: { title: 'Terms', table: 'terms', tenant: true, fields: [ref('year_id', 'Academic year', 'academic_years'), f('name', 'Term name'), f('starts_on', 'Starts on', 'date'), f('ends_on', 'Ends on', 'date')], columns: ['year_id', 'name', 'starts_on', 'ends_on'], create: 'manager' },
    student_parents: { title: 'Parent-child links', table: 'student_parents', tenant: true, fields: [ref('student_id', 'Student', 'students'), ref('parent_id', 'Parent', 'parents'), f('relationship', 'Relationship')], columns: ['student_id', 'parent_id', 'relationship'], create: 'manager' },
};
export const nav = {
    super_admin: ['schools', 'memberships', 'students', 'teachers', 'parents', 'student_parents', 'classes', 'subjects', 'academic_years', 'terms', 'enrollments', 'teacher_assignments', 'announcements', 'school_events', 'audit_logs'],
    school_admin: ['students', 'teachers', 'parents', 'student_parents', 'classes', 'subjects', 'academic_years', 'terms', 'enrollments', 'teacher_assignments', 'announcements', 'school_events'],
    head_teacher: ['students', 'teachers', 'classes', 'subjects', 'academic_years', 'terms', 'teacher_assignments', 'announcements', 'school_events'],
    teacher: ['students', 'teacher_assignments', 'classes', 'subjects', 'announcements', 'school_events'],
    accountant: ['students', 'announcements', 'school_events'], parent: ['students', 'enrollments', 'announcements', 'school_events'], student: ['students', 'enrollments', 'subjects', 'announcements', 'school_events'], librarian: ['announcements', 'school_events']
};
export const future = ['Attendance and examinations', 'Report cards and digital learning', 'Manual fees and double-entry accounting', 'Library management', 'Website studio and admissions', 'HR and payroll', 'Inventory and procurement', 'Boarding and transport', 'WhatsApp, SMS and email', 'Subscriptions and commercial tools', 'ICON AI', 'Backups and production readiness'];

// Extended ERP module catalogue.
modules["staff"]={"title": "Staff", "table": "staff", "tenant": true, "fields": [{"name": "full_name", "label": "Full name", "type": "text"}, {"name": "job_title", "label": "Job title", "type": "text"}], "columns": ["full_name", "staff_no", "job_title"], "writeRoles": ["school_admin"], "autoId": "Staff ID"};
nav.super_admin.push("staff");
nav["school_admin"].push("staff");
nav["head_teacher"].push("staff");
modules["admissions"]={"title": "Admissions", "table": "admissions", "tenant": true, "fields": [{"name": "full_name", "label": "Full name", "type": "text"}, {"name": "class_id", "label": "Class", "ref": "classes", "optional": true}, {"name": "status", "label": "Status", "options": ["pending", "accepted", "rejected"]}], "columns": ["full_name", "class_id", "status"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("admissions");
nav["school_admin"].push("admissions");
nav["head_teacher"].push("admissions");
modules["attendance"]={"title": "Student attendance", "table": "attendance", "tenant": true, "fields": [{"name": "enrollment_id", "label": "Enrollment id", "ref": "enrollments"}, {"name": "attendance_date", "label": "Attendance date", "type": "date"}, {"name": "status", "label": "Status", "options": ["present", "absent", "late", "excused"]}], "columns": ["enrollment_id", "attendance_date", "status"], "writeRoles": ["school_admin", "head_teacher", "teacher"]};
nav.super_admin.push("attendance");
nav["school_admin"].push("attendance");
nav["head_teacher"].push("attendance");
nav["teacher"].push("attendance");
nav["parent"].push("attendance");
nav["student"].push("attendance");
modules["staff_attendance"]={"title": "Staff attendance", "table": "staff_attendance", "tenant": true, "fields": [{"name": "staff_id", "label": "Staff id", "ref": "staff"}, {"name": "attendance_date", "label": "Attendance date", "type": "date"}, {"name": "status", "label": "Status", "options": ["present", "absent", "late", "excused"]}], "columns": ["staff_id", "attendance_date", "status"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("staff_attendance");
nav["school_admin"].push("staff_attendance");
nav["head_teacher"].push("staff_attendance");
modules["exams"]={"title": "Examinations", "table": "exams", "tenant": true, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "term_id", "label": "Term", "ref": "terms"}, {"name": "class_id", "label": "Class", "ref": "classes"}, {"name": "subject_id", "label": "Subject id", "ref": "subjects"}, {"name": "max_marks", "label": "Max marks", "type": "number"}], "columns": ["name", "term_id", "class_id", "subject_id", "max_marks"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("exams");
nav["school_admin"].push("exams");
nav["head_teacher"].push("exams");
nav["teacher"].push("exams");
modules["results"]={"title": "Marks and results", "table": "results", "tenant": true, "fields": [{"name": "exam_id", "label": "Exam id", "ref": "exams"}, {"name": "enrollment_id", "label": "Enrollment id", "ref": "enrollments"}, {"name": "marks", "label": "Marks", "type": "number"}, {"name": "published", "label": "Published", "options": ["false", "true"]}], "columns": ["exam_id", "enrollment_id", "marks", "published"], "writeRoles": ["school_admin", "head_teacher", "teacher"]};
nav.super_admin.push("results");
nav["school_admin"].push("results");
nav["head_teacher"].push("results");
nav["teacher"].push("results");
nav["parent"].push("results");
nav["student"].push("results");
modules["grading_scales"]={"title": "Grading scales", "table": "grading_scales", "tenant": true, "fields": [{"name": "grade", "label": "Grade", "type": "text"}, {"name": "min_percent", "label": "Min percent", "type": "number"}, {"name": "max_percent", "label": "Max percent", "type": "number"}], "columns": ["grade", "min_percent", "max_percent"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("grading_scales");
nav["school_admin"].push("grading_scales");
nav["head_teacher"].push("grading_scales");
nav["teacher"].push("grading_scales");
modules["report_cards"]={"title": "Report cards", "table": "report_cards", "tenant": true, "fields": [{"name": "enrollment_id", "label": "Enrollment id", "ref": "enrollments"}, {"name": "term_id", "label": "Term", "ref": "terms"}, {"name": "comments", "label": "Comments", "type": "textarea", "optional": true}, {"name": "published", "label": "Published", "options": ["false", "true"]}], "columns": ["enrollment_id", "term_id", "comments", "published"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("report_cards");
nav["school_admin"].push("report_cards");
nav["head_teacher"].push("report_cards");
nav["parent"].push("report_cards");
nav["student"].push("report_cards");
modules["assignments"]={"title": "Assignments", "table": "assignments", "tenant": true, "fields": [{"name": "teacher_assignment_id", "label": "Teacher assignment id", "ref": "teacher_assignments"}, {"name": "title", "label": "Title", "type": "text"}, {"name": "instructions", "label": "Instructions", "type": "textarea", "optional": true}, {"name": "due_at", "label": "Due at", "type": "datetime-local", "optional": true}], "columns": ["teacher_assignment_id", "title", "instructions", "due_at"], "writeRoles": ["school_admin", "head_teacher", "teacher"]};
nav.super_admin.push("assignments");
nav["school_admin"].push("assignments");
nav["head_teacher"].push("assignments");
nav["teacher"].push("assignments");
nav["parent"].push("assignments");
nav["student"].push("assignments");
modules["submissions"]={"title": "Assignment submissions", "table": "submissions", "tenant": true, "fields": [{"name": "assignment_id", "label": "Assignment id", "ref": "assignments"}, {"name": "enrollment_id", "label": "Enrollment id", "ref": "enrollments"}, {"name": "content", "label": "Content", "type": "textarea"}], "columns": ["assignment_id", "enrollment_id", "content"], "writeRoles": ["student"]};
nav.super_admin.push("submissions");
nav["school_admin"].push("submissions");
nav["head_teacher"].push("submissions");
nav["teacher"].push("submissions");
nav["parent"].push("submissions");
nav["student"].push("submissions");
modules["timetables"]={"title": "Timetables", "table": "timetables", "tenant": true, "fields": [{"name": "teacher_assignment_id", "label": "Teacher assignment id", "ref": "teacher_assignments"}, {"name": "weekday", "label": "Weekday", "type": "number"}, {"name": "starts_at", "label": "Starts at", "type": "time"}, {"name": "ends_at", "label": "Ends at", "type": "time"}], "columns": ["teacher_assignment_id", "weekday", "starts_at", "ends_at"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("timetables");
nav["school_admin"].push("timetables");
nav["head_teacher"].push("timetables");
nav["teacher"].push("timetables");
nav["parent"].push("timetables");
nav["student"].push("timetables");
modules["fee_structures"]={"title": "Fee structures", "table": "fee_structures", "tenant": true, "fields": [{"name": "class_id", "label": "Class", "ref": "classes"}, {"name": "term_id", "label": "Term", "ref": "terms"}, {"name": "description", "label": "Description", "type": "text"}, {"name": "amount", "label": "Amount (UGX)", "type": "number"}], "columns": ["class_id", "term_id", "description", "amount"], "writeRoles": ["accountant"]};
nav.super_admin.push("fee_structures");
nav["school_admin"].push("fee_structures");
nav["accountant"].push("fee_structures");
modules["invoices"]={"title": "Fee invoices", "table": "invoices", "tenant": true, "fields": [{"name": "student_id", "label": "Student id", "ref": "students"}, {"name": "term_id", "label": "Term", "ref": "terms"}, {"name": "amount", "label": "Amount", "type": "number"}, {"name": "due_date", "label": "Due date", "type": "date", "optional": true}], "columns": ["invoice_no", "student_id", "term_id", "amount", "due_date"], "writeRoles": ["accountant"], "autoId": "Invoice number"};
nav.super_admin.push("invoices");
nav["school_admin"].push("invoices");
nav["accountant"].push("invoices");
nav["parent"].push("invoices");
nav["student"].push("invoices");
modules["payments"]={"title": "Manual payments & receipts", "table": "payments", "tenant": true, "fields": [{"name": "invoice_id", "label": "Invoice id", "ref": "invoices"}, {"name": "amount", "label": "Amount", "type": "number"}, {"name": "paid_at", "label": "Paid at", "type": "datetime-local"}, {"name": "method", "label": "Method", "options": ["cash", "bank", "cheque", "external_mobile_money", "other"]}, {"name": "external_reference", "label": "External reference", "type": "text", "optional": true}], "columns": ["receipt_no", "invoice_id", "amount", "paid_at", "method", "external_reference"], "writeRoles": ["accountant"], "autoId": "Receipt number"};
nav.super_admin.push("payments");
nav["school_admin"].push("payments");
nav["accountant"].push("payments");
nav["parent"].push("payments");
nav["student"].push("payments");
modules["invoice_discounts"]={"title": "Discounts & bursaries", "table": "invoice_discounts", "tenant": true, "fields": [{"name": "invoice_id", "label": "Invoice id", "ref": "invoices"}, {"name": "amount", "label": "Amount", "type": "number"}, {"name": "reason", "label": "Reason", "type": "text"}], "columns": ["invoice_id", "amount", "reason"], "writeRoles": ["accountant"]};
nav.super_admin.push("invoice_discounts");
nav["school_admin"].push("invoice_discounts");
nav["accountant"].push("invoice_discounts");
modules["fee_balances"]={"title": "Fee balances", "table": "invoice_balances", "tenant": true, "fields": [], "columns": ["invoice_no", "student_id", "amount", "paid", "discount", "balance"], "writeRoles": []};
nav.super_admin.push("fee_balances");
nav["school_admin"].push("fee_balances");
nav["accountant"].push("fee_balances");
nav["parent"].push("fee_balances");
nav["student"].push("fee_balances");
modules["expenses"]={"title": "Expenses", "table": "expenses", "tenant": true, "fields": [{"name": "description", "label": "Description", "type": "text"}, {"name": "amount", "label": "Amount", "type": "number"}, {"name": "incurred_on", "label": "Incurred on", "type": "date"}], "columns": ["description", "amount", "incurred_on"], "writeRoles": ["accountant"]};
nav.super_admin.push("expenses");
nav["school_admin"].push("expenses");
nav["accountant"].push("expenses");
modules["financial_locks"]={"title": "Financial period locks", "table": "financial_locks", "tenant": true, "fields": [{"name": "starts_on", "label": "Starts on", "type": "date"}, {"name": "ends_on", "label": "Ends on", "type": "date"}, {"name": "reason", "label": "Reason", "type": "text"}], "columns": ["starts_on", "ends_on", "reason"], "writeRoles": []};
nav.super_admin.push("financial_locks");
nav["school_admin"].push("financial_locks");
nav["accountant"].push("financial_locks");
modules["ledger_accounts"]={"title": "Chart of accounts", "table": "ledger_accounts", "tenant": true, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "kind", "label": "Kind", "options": ["asset", "liability", "equity", "income", "expense"]}], "columns": ["code", "name", "kind"], "writeRoles": ["accountant"], "autoId": "Account code"};
nav.super_admin.push("ledger_accounts");
nav["school_admin"].push("ledger_accounts");
nav["accountant"].push("ledger_accounts");
modules["journal_entries"]={"title": "Double-entry journal", "table": "journal_entries", "tenant": true, "fields": [{"name": "entry_date", "label": "Entry date", "type": "date"}, {"name": "description", "label": "Description", "type": "text"}, {"name": "debit_account", "label": "Debit account", "ref": "ledger_accounts"}, {"name": "credit_account", "label": "Credit account", "ref": "ledger_accounts"}, {"name": "amount", "label": "Amount", "type": "number"}], "columns": ["reference", "entry_date", "description", "debit_account", "credit_account", "amount"], "writeRoles": ["accountant"], "autoId": "Journal reference"};
nav.super_admin.push("journal_entries");
nav["school_admin"].push("journal_entries");
nav["accountant"].push("journal_entries");
modules["ledger_balances"]={"title": "Trial balance", "table": "ledger_balances", "tenant": true, "fields": [], "columns": ["code", "name", "kind", "debit", "credit"], "writeRoles": []};
nav.super_admin.push("ledger_balances");
nav["school_admin"].push("ledger_balances");
nav["accountant"].push("ledger_balances");
modules["books"]={"title": "Library books", "table": "books", "tenant": true, "fields": [{"name": "title", "label": "Title", "type": "text"}, {"name": "author", "label": "Author", "type": "text", "optional": true}, {"name": "isbn", "label": "Isbn", "type": "text", "optional": true}, {"name": "copies", "label": "Copies", "type": "number"}], "columns": ["title", "author", "isbn", "copies"], "writeRoles": ["school_admin", "librarian"]};
nav.super_admin.push("books");
nav["school_admin"].push("books");
nav["head_teacher"].push("books");
nav["teacher"].push("books");
nav["parent"].push("books");
nav["student"].push("books");
nav["librarian"].push("books");
modules["book_loans"]={"title": "Library loans", "table": "book_loans", "tenant": true, "fields": [{"name": "book_id", "label": "Book id", "ref": "books"}, {"name": "student_id", "label": "Student id", "ref": "students"}, {"name": "borrowed_on", "label": "Borrowed on", "type": "date"}, {"name": "due_on", "label": "Due on", "type": "date"}], "columns": ["book_id", "student_id", "borrowed_on", "due_on", "returned_on"], "writeRoles": ["school_admin", "librarian"]};
nav.super_admin.push("book_loans");
nav["school_admin"].push("book_loans");
nav["librarian"].push("book_loans");
nav["parent"].push("book_loans");
nav["student"].push("book_loans");
modules["assets"]={"title": "Assets & inventory", "table": "assets", "tenant": true, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "category", "label": "Category", "type": "text"}, {"name": "location", "label": "Location", "type": "text", "optional": true}, {"name": "quantity", "label": "Quantity", "type": "number"}, {"name": "purchase_cost", "label": "Purchase cost", "type": "number"}, {"name": "status", "label": "Status", "options": ["active", "damaged", "disposed", "lost"]}], "columns": ["asset_code", "name", "category", "location", "quantity", "purchase_cost", "status"], "writeRoles": ["school_admin"], "autoId": "Asset ID"};
nav.super_admin.push("assets");
nav["school_admin"].push("assets");
nav["accountant"].push("assets");
modules["hr_contracts"]={"title": "Employment contracts", "table": "hr_contracts", "tenant": true, "fields": [{"name": "staff_id", "label": "Staff id", "ref": "staff"}, {"name": "job_title", "label": "Job title", "type": "text"}, {"name": "starts_on", "label": "Starts on", "type": "date"}, {"name": "ends_on", "label": "Ends on", "type": "date", "optional": true}, {"name": "status", "label": "Status", "options": ["active", "ended", "draft"]}], "columns": ["staff_id", "job_title", "starts_on", "ends_on", "status"], "writeRoles": ["school_admin"]};
nav.super_admin.push("hr_contracts");
nav["school_admin"].push("hr_contracts");
modules["hr_leave"]={"title": "Staff leave", "table": "hr_leave", "tenant": true, "fields": [{"name": "staff_id", "label": "Staff id", "ref": "staff"}, {"name": "starts_on", "label": "Starts on", "type": "date"}, {"name": "ends_on", "label": "Ends on", "type": "date"}, {"name": "reason", "label": "Reason", "type": "text"}, {"name": "status", "label": "Status", "options": ["pending", "approved", "rejected"]}], "columns": ["staff_id", "starts_on", "ends_on", "reason", "status"], "writeRoles": ["school_admin"]};
nav.super_admin.push("hr_leave");
nav["school_admin"].push("hr_leave");
modules["payroll"]={"title": "Staff payroll", "table": "payroll", "tenant": true, "fields": [{"name": "staff_id", "label": "Staff id", "ref": "staff", "optional": true}, {"name": "teacher_id", "label": "Teacher id", "ref": "teachers", "optional": true}, {"name": "period", "label": "Period", "type": "date"}, {"name": "basic_pay", "label": "Basic pay", "type": "number"}, {"name": "allowances", "label": "Allowances", "type": "number"}, {"name": "deductions", "label": "Deductions", "type": "number"}], "columns": ["staff_id", "teacher_id", "period", "basic_pay", "allowances", "deductions", "net_pay"], "writeRoles": ["accountant"]};
nav.super_admin.push("payroll");
nav["school_admin"].push("payroll");
nav["accountant"].push("payroll");
modules["curriculum_records"]={"title": "Curriculum & competencies", "table": "curriculum_records", "tenant": true, "fields": [{"name": "subject_id", "label": "Subject id", "ref": "subjects"}, {"name": "level", "label": "Level", "type": "text"}, {"name": "competency", "label": "Competency", "type": "text"}, {"name": "assessment_type", "label": "Assessment type", "type": "text"}, {"name": "guidance", "label": "Guidance", "type": "textarea", "optional": true}], "columns": ["subject_id", "level", "competency", "assessment_type", "guidance"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("curriculum_records");
nav["school_admin"].push("curriculum_records");
nav["head_teacher"].push("curriculum_records");
nav["teacher"].push("curriculum_records");
modules["document_templates"]={"title": "Document templates", "table": "document_templates", "tenant": true, "fields": [{"name": "title", "label": "Title", "type": "text"}, {"name": "body", "label": "Body", "type": "textarea"}], "columns": ["title", "body"], "writeRoles": ["school_admin", "head_teacher"]};
nav.super_admin.push("document_templates");
nav["school_admin"].push("document_templates");
nav["head_teacher"].push("document_templates");
modules["online_applications"]={"title": "Admissions application register", "table": "online_applications", "tenant": true, "fields": [{"name": "applicant_name", "label": "Applicant name", "type": "text"}, {"name": "guardian_contact", "label": "Guardian contact", "type": "text"}, {"name": "requested_class", "label": "Requested class", "type": "text"}, {"name": "status", "label": "Status", "options": ["pending", "accepted", "rejected"]}], "columns": ["applicant_name", "guardian_contact", "requested_class", "status"], "writeRoles": ["school_admin"]};
nav.super_admin.push("online_applications");
nav["school_admin"].push("online_applications");
nav["head_teacher"].push("online_applications");
modules["subscriptions"]={"title": "School subscriptions", "table": "school_subscriptions", "tenant": true, "fields": [{"name": "plan", "label": "Plan", "type": "text"}, {"name": "status", "label": "Status", "options": ["trial", "active", "expired", "suspended"]}, {"name": "starts_on", "label": "Starts on", "type": "date"}, {"name": "ends_on", "label": "Ends on", "type": "date"}, {"name": "amount", "label": "Amount", "type": "number"}], "columns": ["plan", "status", "starts_on", "ends_on", "amount"], "writeRoles": []};
nav.super_admin.push("subscriptions");
nav["school_admin"].push("subscriptions");
nav["accountant"].push("subscriptions");
modules["subscription_payments"]={"title": "Manual subscription records", "table": "subscription_payments", "tenant": true, "fields": [{"name": "subscription_id", "label": "Subscription id", "ref": "school_subscriptions"}, {"name": "reference", "label": "Reference", "type": "text"}, {"name": "amount", "label": "Amount", "type": "number"}, {"name": "paid_on", "label": "Paid on", "type": "date"}], "columns": ["subscription_id", "reference", "amount", "paid_on"], "writeRoles": []};
nav.super_admin.push("subscription_payments");
nav["school_admin"].push("subscription_payments");
nav["accountant"].push("subscription_payments");
modules["support_tickets"]={"title": "Support tickets", "table": "support_tickets", "tenant": true, "fields": [{"name": "subject", "label": "Subject", "type": "text"}, {"name": "description", "label": "Description", "type": "textarea"}], "columns": ["subject", "description", "status"], "writeRoles": ["school_admin"]};
nav.super_admin.push("support_tickets");
nav["school_admin"].push("support_tickets");
modules["integration_requests"]={"title": "Integration setup register", "table": "integration_requests", "tenant": true, "fields": [{"name": "channel", "label": "Channel", "options": ["sms", "whatsapp", "email", "ai"]}, {"name": "purpose", "label": "Purpose", "type": "textarea"}], "columns": ["channel", "purpose", "status"], "writeRoles": ["school_admin"]};
nav.super_admin.push("integration_requests");
nav["school_admin"].push("integration_requests");
modules["student_private_details"]={"title": "Restricted student details", "table": "student_private_details", "tenant": true, "fields": [{"name": "student_id", "label": "Student id", "ref": "students"}, {"name": "emergency_contact", "label": "Emergency contact", "type": "text", "optional": true}, {"name": "emergency_phone", "label": "Emergency phone", "type": "tel", "optional": true}, {"name": "medical_notes", "label": "Medical notes", "type": "textarea", "optional": true}], "columns": ["student_id", "emergency_contact", "emergency_phone", "medical_notes"], "writeRoles": ["school_admin"]};
nav.super_admin.push("student_private_details");
nav["school_admin"].push("student_private_details");
modules["hostels"]={"title": "Hostels", "table": "hostels", "tenant": true, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "capacity", "label": "Capacity", "type": "number"}], "columns": ["name", "capacity"], "writeRoles": ["school_admin"]};
nav.super_admin.push("hostels");
nav["school_admin"].push("hostels");
modules["boarding_allocations"]={"title": "Boarding allocations", "table": "boarding_allocations", "tenant": true, "fields": [{"name": "hostel_id", "label": "Hostel id", "ref": "hostels"}, {"name": "student_id", "label": "Student id", "ref": "students"}, {"name": "bed", "label": "Bed", "type": "text"}], "columns": ["hostel_id", "student_id", "bed"], "writeRoles": ["school_admin"]};
nav.super_admin.push("boarding_allocations");
nav["school_admin"].push("boarding_allocations");
modules["vehicles"]={"title": "School vehicles", "table": "vehicles", "tenant": true, "fields": [{"name": "registration_plate", "label": "Registration plate", "type": "text"}, {"name": "capacity", "label": "Capacity", "type": "number"}, {"name": "driver_name", "label": "Driver name", "type": "text"}], "columns": ["registration_plate", "capacity", "driver_name"], "writeRoles": ["school_admin"]};
nav.super_admin.push("vehicles");
nav["school_admin"].push("vehicles");
modules["transport_routes"]={"title": "Transport routes", "table": "transport_routes", "tenant": true, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "vehicle_id", "label": "Vehicle id", "ref": "vehicles"}, {"name": "description", "label": "Description", "type": "text"}], "columns": ["name", "vehicle_id", "description"], "writeRoles": ["school_admin"]};
nav.super_admin.push("transport_routes");
nav["school_admin"].push("transport_routes");
modules["student_transport_allocations"]={"title": "Student transport allocation", "table": "student_transport_allocations", "tenant": true, "fields": [{"name": "route_id", "label": "Route id", "ref": "transport_routes"}, {"name": "student_id", "label": "Student id", "ref": "students"}, {"name": "pickup_point", "label": "Pickup point", "type": "text"}], "columns": ["route_id", "student_id", "pickup_point"], "writeRoles": ["school_admin"]};
nav.super_admin.push("student_transport_allocations");
nav["school_admin"].push("student_transport_allocations");
modules["message_templates"]={"title": "Communication templates", "table": "message_templates", "tenant": true, "fields": [{"name": "channel", "label": "Channel", "options": ["email", "sms", "whatsapp", "in_app"]}, {"name": "title", "label": "Title", "type": "text"}, {"name": "body", "label": "Body", "type": "textarea"}], "columns": ["channel", "title", "body"], "writeRoles": ["school_admin"]};
nav.super_admin.push("message_templates");
nav["school_admin"].push("message_templates");
modules["commercial_plans"]={"title": "Commercial plans", "table": "commercial_plans", "tenant": false, "fields": [{"name": "name", "label": "Name", "type": "text"}, {"name": "monthly_price", "label": "Monthly price", "type": "number"}, {"name": "student_limit", "label": "Student limit", "type": "number"}, {"name": "storage_mb", "label": "Storage mb", "type": "number"}], "columns": ["name", "monthly_price", "student_limit", "storage_mb"], "writeRoles": []};
nav.super_admin.push("commercial_plans");
modules["branding"]={"title": "School branding & profile", "table": "school_settings", "tenant": true, "fields": [], "columns": ["motto", "address", "phone", "email", "brand_color"], "writeRoles": []};
nav.super_admin.push("branding");
nav["school_admin"].push("branding");
modules["website_studio"]={"title": "Website Studio", "table": "school_website_drafts", "tenant": true, "fields": [], "columns": ["title", "about", "academics", "admissions", "contact"], "writeRoles": []};
nav.super_admin.push("website_studio");
nav["school_admin"].push("website_studio");
modules["identity_cards"]={"title": "Student & teacher identity cards", "special": true};
nav.super_admin.push("identity_cards");
nav["school_admin"].push("identity_cards");
nav["head_teacher"].push("identity_cards");
modules["student_directory"]={"title": "Student directory", "special": true};
nav.super_admin.push("student_directory");
nav["school_admin"].push("student_directory");
nav["head_teacher"].push("student_directory");
modules["verify_id"]={"title": "Verify student / staff ID", "special": true};
nav.super_admin.push("verify_id");
nav["school_admin"].push("verify_id");
nav["head_teacher"].push("verify_id");
modules["report_builder"]={"title": "Report builder", "special": true};
nav.super_admin.push("report_builder");
nav["school_admin"].push("report_builder");
nav["head_teacher"].push("report_builder");
modules["excel_tools"]={"title": "Excel / CSV data tools", "special": true};
nav.super_admin.push("excel_tools");
nav["school_admin"].push("excel_tools");
modules["bulk_marks"]={"title": "Bulk marks entry", "special": true};
nav.super_admin.push("bulk_marks");
nav["school_admin"].push("bulk_marks");
nav["head_teacher"].push("bulk_marks");
modules["promotion"]={"title": "Student promotion", "special": true};
nav.super_admin.push("promotion");
nav["school_admin"].push("promotion");
nav["head_teacher"].push("promotion");
modules["finance"]={"title": "Manual finance reports", "special": true};
nav.super_admin.push("finance");
nav["school_admin"].push("finance");
nav["accountant"].push("finance");
modules["network_report"]={"title": "Network reports", "special": true};
nav.super_admin.push("network_report");
modules["account_controls"]={"title": "Account controls", "special": true};
nav.super_admin.push("account_controls");
modules["subscription_controls"]={"title": "Subscription controls", "special": true};
nav.super_admin.push("subscription_controls");
modules["documents"]={"title": "Private documents", "special": true};
nav.super_admin.push("documents");
nav["school_admin"].push("documents");
modules["backup_tools"]={"title": "Backup tools", "special": true};
nav.super_admin.push("backup_tools");
modules["system_info"]={"title": "System & support", "special": true};
nav.super_admin.push("system_info");
modules["icon_ai"]={"title": "ICON AI", "special": true};
nav.super_admin.push("icon_ai");
nav["school_admin"].push("icon_ai");
nav["head_teacher"].push("icon_ai");
nav["teacher"].push("icon_ai");
modules["whatsapp"]={"title": "WhatsApp communication", "special": true};
nav.super_admin.push("whatsapp");
nav["school_admin"].push("whatsapp");

modules.students.fields.splice(1,0,{name:'birth_date',label:'Date of birth',type:'date',optional:true},{name:'gender',label:'Gender',type:'text',optional:true},{name:'admission_date',label:'Admission date',type:'date',optional:true},{name:'previous_school',label:'Previous school',type:'text',optional:true});
modules.parents.fields.splice(1,0,{name:'phone',label:'Phone',type:'tel',optional:true});
export const groups = [
 ['Workspace',['schools','network_report']],['Admissions & students',['admissions','online_applications','students','student_directory','student_private_details','parents','student_parents','enrollments','promotion','identity_cards','verify_id']],['Academic administration',['academic_years','terms','classes','subjects','teacher_assignments','timetables','curriculum_records']],['Teaching & assessment',['attendance','exams','results','bulk_marks','grading_scales','report_cards','report_builder','assignments','submissions']],['Staff & HR',['teachers','staff','staff_attendance','hr_contracts','hr_leave','payroll']],['Fees & accounting',['fee_structures','invoices','payments','fee_balances','invoice_discounts','finance','expenses','ledger_accounts','journal_entries','ledger_balances','financial_locks']],['Library & inventory',['books','book_loans','assets']],['Boarding & transport',['hostels','boarding_allocations','vehicles','transport_routes','student_transport_allocations']],['Website & communication',['website_studio','branding','announcements','school_events','document_templates','message_templates','whatsapp','icon_ai']],['Administration',['memberships','account_controls','documents','excel_tools','audit_logs','subscriptions','subscription_payments','support_tickets']],['Platform controls',['commercial_plans','subscription_controls','integration_requests','backup_tools','system_info']]];

// Professional workspaces: each screen uses the database, never mock records.
const roleList=s=>s.split(',').filter(Boolean);
const field=(name,label,type='text',optional=false)=>({name,label,type,optional});
const rel=(name,label,ref,optional=false)=>({name,label,ref,optional});
const choice=(name,label,options)=>({name,label,options:options.split('|')});
const add=(key,title,fields,columns,read,write=read,group='Academic administration',table=key)=>{
 modules[key]={title,table,tenant:true,fields,columns,writeRoles:roleList(write)};
 for(const r of ['super_admin',...roleList(read)])if(!nav[r].includes(key))nav[r].push(key);
 let g=groups.find(x=>x[0]===group);if(!g){g=[group,[]];groups.push(g);}g[1].push(key);
};
const F=field,R=rel,C=choice;
add('departments','Departments',[F('name','Department name'),F('description','Description','textarea',true)],['name','description'],'school_admin,head_teacher,teacher','school_admin');
add('lesson_plans','Lesson planning',[R('teacher_assignment_id','Teaching assignment','teacher_assignments'),F('lesson_date','Lesson date','date'),F('title','Topic'),F('objectives','Learning objectives','textarea'),F('activities','Teaching activities','textarea'),F('resources','Resources','textarea',true),C('review_status','Review status','draft|submitted')],['teacher_assignment_id','lesson_date','title','objectives','review_status'],'school_admin,head_teacher,teacher','school_admin,head_teacher,teacher','Teaching & assessment');
add('learning_materials','Learning materials',[R('teacher_assignment_id','Teaching assignment','teacher_assignments'),F('title','Title'),F('content','Learning content','textarea')],['teacher_assignment_id','title','content'],'school_admin,head_teacher,teacher,parent,student','school_admin,head_teacher,teacher','Teaching & assessment');
add('teacher_attendance','Teacher attendance',[R('teacher_id','Teacher','teachers'),F('attendance_date','Date','date'),C('status','Status','present|absent|late|excused')],['teacher_id','attendance_date','status'],'school_admin,head_teacher','school_admin,head_teacher','Staff & HR');
add('installment_schedules','Fee installments',[R('invoice_id','Invoice','invoices'),F('due_on','Due date','date'),F('amount','Amount','number'),F('note','Note','text',true)],['invoice_id','due_on','amount','note'],'school_admin,accountant,parent,student','accountant','Fees & accounting');
add('budgets','Budgets',[F('name','Budget name'),F('starts_on','Start date','date'),F('ends_on','End date','date')],['name','starts_on','ends_on'],'school_admin,accountant','accountant','Fees & accounting');
add('budget_items','Budget allocations',[R('budget_id','Budget','budgets'),R('account_id','Ledger account','ledger_accounts'),F('amount','Budget amount','number')],['budget_id','account_id','amount'],'school_admin,accountant','accountant','Fees & accounting');
add('bank_accounts','Bank accounts',[F('name','Account label'),F('bank_name','Bank'),F('last_four','Last four digits only','text',true)],['name','bank_name','last_four'],'school_admin,accountant','accountant','Fees & accounting');
add('bank_statement_lines','Bank statement records',[R('bank_account_id','Bank account','bank_accounts'),F('transaction_date','Transaction date','date'),F('reference','Bank reference'),F('amount','Amount (negative for debit)','number'),F('description','Description','text',true)],['bank_account_id','transaction_date','reference','amount','description'],'school_admin,accountant','accountant','Fees & accounting');
add('bank_reconciliations','Bank reconciliation',[R('statement_line_id','Bank statement record','bank_statement_lines'),R('payment_id','Recorded bank receipt','payments')],['statement_line_id','payment_id','created_at'],'school_admin,accountant','accountant','Fees & accounting');
add('accounting_summary','Financial statements',[],['kind','debit','credit','net'],'school_admin,accountant','','Fees & accounting');
add('suppliers','Suppliers',[F('name','Supplier'),F('contact','Contact','text',true)],['name','contact'],'school_admin,accountant','school_admin,accountant','Library & inventory');
add('procurement_requests','Procurement requests',[R('supplier_id','Supplier','suppliers',true),F('description','Description','textarea'),F('quantity','Quantity','number'),F('estimated_cost','Estimated cost','number')],['supplier_id','description','quantity','estimated_cost','status'],'school_admin,accountant','school_admin,accountant','Library & inventory');
add('inventory_items','Stock catalogue',[F('name','Item name'),F('unit','Unit'),F('reorder_level','Reorder level','number')],['name','unit','reorder_level'],'school_admin,accountant','school_admin','Library & inventory');
add('stock_movements','Stock movement',[R('item_id','Stock item','inventory_items'),C('direction','Movement','in|out'),F('quantity','Quantity','number'),F('note','Reference or note')],['item_id','direction','quantity','note','created_at'],'school_admin,accountant','school_admin','Library & inventory');
add('stock_balances','Stock balances',[],['name','unit','quantity','reorder_level'],'school_admin,accountant','','Library & inventory');
add('asset_maintenance','Asset maintenance',[R('asset_id','Asset','assets'),F('maintenance_date','Date','date'),F('description','Work performed','textarea'),F('cost','Cost','number')],['asset_id','maintenance_date','description','cost'],'school_admin,accountant','school_admin','Library & inventory');
add('boarding_attendance','Hostel roll call',[R('allocation_id','Boarding allocation','boarding_allocations'),F('attendance_date','Date','date'),C('status','Status','present|absent|excused')],['allocation_id','attendance_date','status'],'school_admin','school_admin','Boarding & transport');
add('boarding_leave_requests','Boarding leave',[R('allocation_id','Boarding allocation','boarding_allocations'),F('starts_on','Leave begins','date'),F('ends_on','Expected return','date'),F('reason','Reason','textarea')],['allocation_id','starts_on','ends_on','reason','status'],'school_admin','school_admin','Boarding & transport');
add('boarding_visitors','Visitor register',[R('student_id','Student','students'),F('visitor_name','Visitor name'),F('visited_at','Visit time','datetime-local'),F('purpose','Purpose')],['student_id','visitor_name','visited_at','purpose'],'school_admin','school_admin','Boarding & transport');
add('boarding_incidents','Boarding incidents',[R('student_id','Student','students'),F('incident_date','Date','date'),F('description','Incident','textarea'),F('action_taken','Action taken','textarea',true)],['student_id','incident_date','description','action_taken'],'school_admin','school_admin','Boarding & transport');
add('transport_attendance','Transport attendance',[R('allocation_id','Transport allocation','student_transport_allocations'),F('attendance_date','Date','date'),C('direction','Journey','pickup|dropoff'),C('status','Status','present|absent')],['allocation_id','attendance_date','direction','status'],'school_admin','school_admin','Boarding & transport');
add('vehicle_maintenance','Vehicle maintenance',[R('vehicle_id','Vehicle','vehicles'),F('maintenance_date','Date','date'),F('description','Maintenance','textarea'),F('cost','Cost','number')],['vehicle_id','maintenance_date','description','cost'],'school_admin,accountant','school_admin','Boarding & transport');
add('fuel_records','Fuel records',[R('vehicle_id','Vehicle','vehicles'),F('fuel_date','Date','date'),F('litres','Litres','number'),F('cost','Cost','number')],['vehicle_id','fuel_date','litres','cost'],'school_admin,accountant','school_admin','Boarding & transport');
add('student_discipline_records','Discipline records',[R('student_id','Student','students'),F('incident_date','Date','date'),F('description','Incident','textarea'),F('action_taken','Action taken','textarea',true)],['student_id','incident_date','description','action_taken'],'school_admin,head_teacher','school_admin,head_teacher','Admissions & students');
add('student_transfers','Student transfers',[R('student_id','Student','students'),F('transfer_date','Transfer date','date'),F('destination','Destination school'),F('reason','Reason','text',true)],['student_id','transfer_date','destination','reason'],'school_admin','school_admin','Admissions & students');
add('recruitment_vacancies','Recruitment',[F('title','Vacancy'),F('closes_on','Closing date','date'),F('description','Description','textarea'),C('status','Status','open|closed|filled')],['title','closes_on','description','status'],'school_admin','school_admin','Staff & HR');
add('staff_evaluations','Staff evaluation',[R('staff_id','Staff member','staff'),F('evaluated_on','Evaluation date','date'),F('comments','Comments','textarea'),F('rating','Rating (1–5)','number')],['staff_id','evaluated_on','rating','comments'],'school_admin','school_admin','Staff & HR');
add('communication_consents','Communication consent',[R('parent_id','Parent','parents'),C('channel','Channel','whatsapp|sms|email'),F('destination','Email or +256 phone'),C('consented','Consent recorded','true|false'),F('evidence','Consent evidence / date','textarea')],['parent_id','channel','destination','consented','evidence'],'school_admin','school_admin','Website & communication');
add('communication_deliveries','Message delivery history',[],['channel','template_name','status','provider_reference','created_at'],'school_admin','','Website & communication');
add('ai_usage_logs','AI usage and costs',[],['purpose','status','tokens','created_at'],'school_admin,head_teacher,teacher','','Website & communication');
add('in_app_messages','Internal inbox',[R('recipient_id','Recipient','accounts'),F('subject','Subject'),F('body','Message','textarea')],['subject','body','created_at'],'school_admin,head_teacher,teacher,accountant,parent,student,librarian','school_admin','Website & communication');
add('school_contact_messages','Website contact inbox',[],['sender_name','email','body','status','created_at'],'school_admin','','Website & communication');
add('quiz_attempts','Online assessment results',[],['started_at','deadline','submitted_at','score','maximum'],'school_admin,head_teacher,teacher,student','','Teaching & assessment');
const specialAdd=(k,title,read,g)=>{modules[k]={title,special:true};for(const r of ['super_admin',...roleList(read)])if(!nav[r].includes(k))nav[r].push(k);groups.find(x=>x[0]===g)[1].push(k);};
specialAdd('assessment_studio','Assessment builder','school_admin,head_teacher,teacher','Teaching & assessment');
specialAdd('take_assessment','My online assessments','student','Teaching & assessment');
specialAdd('bulk_import','Excel import & export','school_admin,head_teacher,accountant,librarian','Administration');
specialAdd('verify_receipt','Verify receipts','school_admin,accountant,parent,student','Fees & accounting');
specialAdd('budget_report','Budget performance','school_admin,accountant','Fees & accounting');
specialAdd('bill_term','Generate term invoices','accountant','Fees & accounting');
specialAdd('plan_settings','Plan entitlements','','Platform controls');
for(const k of ['boarding_allocations','student_transport_allocations'])for(const r of ['parent','student'])if(!nav[r].includes(k))nav[r].push(k);
if(!nav.teacher.includes('payroll'))nav.teacher.push('payroll');
modules.expenses.fields.push(R('debit_account','Expense account (optional)','ledger_accounts',true),R('credit_account','Cash / bank / liability account (optional)','ledger_accounts',true));
modules.journal_entries.columns.push('source_type');
modules.schools.columns.push('enforce_subscription');
modules.submissions.columns.push('grade','feedback');
modules.ledger_accounts.fields=modules.ledger_accounts.fields.filter(x=>x.name!=='code');
modules.journal_entries.fields=modules.journal_entries.fields.filter(x=>x.name!=='reference');
modules.accounting_summary.noId=true;
// Role navigation is grouped by responsibilities instead of one endless sidebar.
for(const r of Object.keys(nav))nav[r]=[...new Set(nav[r])];
modules.platform_broadcast={title:'Platform announcements',special:true};nav.super_admin.push('platform_broadcast');
const ordered=[['Platform',['schools','network_report','commercial_plans','plan_settings','subscription_controls','system_info']],['People',['admissions','online_applications','students','student_directory','student_private_details','parents','student_parents','enrollments','promotion','identity_cards','verify_id','student_discipline_records','student_transfers','teachers','staff']],['Academics',['departments','academic_years','terms','classes','subjects','teacher_assignments','timetables','curriculum_records','lesson_plans','attendance','exams','results','bulk_marks','grading_scales','report_cards','report_builder','assignments','submissions','learning_materials','assessment_studio','take_assessment','quiz_attempts']],['Finance',['fee_structures','bill_term','invoices','payments','fee_balances','invoice_discounts','installment_schedules','verify_receipt','finance','expenses','ledger_accounts','journal_entries','ledger_balances','accounting_summary','budgets','budget_items','budget_report','bank_accounts','bank_statement_lines','bank_reconciliations','financial_locks']],['Operations',['books','book_loans','assets','asset_maintenance','suppliers','procurement_requests','inventory_items','stock_movements','stock_balances','hostels','boarding_allocations','boarding_attendance','boarding_leave_requests','boarding_visitors','boarding_incidents','vehicles','transport_routes','student_transport_allocations','transport_attendance','vehicle_maintenance','fuel_records']],['HR & payroll',['staff_attendance','teacher_attendance','hr_contracts','hr_leave','payroll','recruitment_vacancies','staff_evaluations']],['Website Studio',['website_studio','branding','school_contact_messages','document_templates']],['Communications',['platform_broadcast','announcements','school_events','message_templates','communication_consents','whatsapp','communication_deliveries','in_app_messages','icon_ai','ai_usage_logs']],['Administration',['memberships','account_controls','documents','excel_tools','bulk_import','audit_logs','subscriptions','subscription_payments','support_tickets','integration_requests','backup_tools']]];
const used=new Set(ordered.flatMap(g=>g[1]));const extra=Object.keys(modules).filter(k=>!used.has(k));if(extra.length)ordered.push(['More tools',extra]);groups.splice(0,groups.length,...ordered);

// Advanced school tasks: existing database policies continue to enforce access.
for (const [key,title,group,rs] of [
 ['photo_manager','Private student & staff photographs','People',['super_admin','school_admin']],
 ['fee_review','School fees center','Finance',['super_admin','school_admin','accountant']],
 ['exam_workbench','Examination workbench','Academics',['super_admin','school_admin','head_teacher']],
 ['timetable_draft','Timetable generator (draft)','Academics',['super_admin','school_admin','head_teacher']],
 ['performance_review','School performance analytics','Academics',['super_admin','school_admin','head_teacher']],
 ['document_generator','School document generator','Administration',['super_admin','school_admin','head_teacher']],
 ['help_center','iCON Help Center','Administration',Object.keys(roles)]
]) { modules[key]={title,special:true};groups.find(g=>g[0]===group)[1].unshift(key);for(const r of rs)nav[r].push(key); }

// Unified routes inherit the same underlying module visibility.
for(const [key,title,group,test] of [
 ['student_profiles','Student profiles','People',r=>nav[r].includes('students')],
 ['staff_profiles','Staff profiles','People',r=>nav[r].includes('teachers')||nav[r].includes('staff')],
 ['school_profile','School profile','Administration',r=>['super_admin','school_admin'].includes(r)],
 ['workflow_center','Guided tasks','Administration',r=>['super_admin','school_admin','head_teacher','accountant'].includes(r)],
 ['attendance_register','Class attendance register','Academics',r=>['super_admin','school_admin','head_teacher','teacher'].includes(r)&&nav[r].includes('attendance')],
 ['weekly_timetable','Weekly timetable','Academics',r=>nav[r].includes('timetables')],
 ['message_center','My inbox','Communications',r=>nav[r].includes('in_app_messages')]
]){modules[key]={title,special:true};groups.find(g=>g[0]===group)[1].unshift(key);for(const r of Object.keys(nav))if(test(r))nav[r].push(key);}
