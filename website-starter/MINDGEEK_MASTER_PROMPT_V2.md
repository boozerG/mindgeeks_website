# MINDGEEK — Master Product and Implementation Prompt

**Tagline:** Smarter schools. Brighter minds.

## 1. Project objective
Build Mindgeek, a production-ready, multi-tenant school ERP, SIS, LMS, finance, HR and communication SaaS for preschool through higher secondary, international, residential and multi-campus schools. Create a premium, coherent product rather than a generic admin dashboard. Start with a navigable high-fidelity prototype before implementing the backend.

## 2. Branding and visual identity
Use the supplied brain-and-glasses Mindgeek logo, preserving its proportions, pink and navy identity. Remove its white background where necessary. Use Claude-inspired warmth without copying Claude branding. Use the supplied visual mockup as a layout reference; the following tokens are authoritative if the mockup differs.

| Token | Hex |
|---|---|
| Primary terracotta | #C96F50 |
| Primary hover | #B85E42 |
| Main background | #F5F2EB |
| Surface | #FFFDF8 |
| Primary text | #292724 |
| Secondary text | #827C72 |
| Borders | #E5DFD5 |
| Brand pink | #FF6384 |
| Brand navy | #071E2B |
| Success | #64866B |
| Warning | #C59A4B |
| Error | #BD5555 |
| Information | #65839D |

Use Lora or Source Serif 4 for display headings, Inter for interface text, Lucide outline icons, 8–12px radii, subtle borders and shadows, generous whitespace and restrained animation. Avoid heavy gradients and glassmorphism. Reserve pink for brand accents; terracotta for actions and active navigation. Support light, dark and system themes, desktop/tablet/mobile layouts, reduced motion and WCAG 2.2 AA; adjust foreground tokens where contrast requires it.

## 3. Architecture and technology stack
Angular latest stable supported release, strict TypeScript, standalone components, Signals, RxJS, Angular CDK, Tailwind with centralized tokens, reactive forms, lazy routes, reusable components, Apache ECharts and PWA support. NestJS, REST/OpenAPI, TypeORM, PostgreSQL, Redis, BullMQ, WebSockets, S3-compatible storage, email/SMS/push adapters. Monorepo with shared contracts, validation and utilities. Begin with a modular monolith and clear domain boundaries. Docker Compose, CI/CD, migrations, environment configuration, structured logs, monitoring, backups and cloud deployment readiness.

## 4. Multi-tenancy and school organization
Isolate school data, users, configuration and branding. Support school registration, branches/campuses, academic years, terms, semesters, curriculum/boards (CBSE, ICSE, State Board, IB, Cambridge and custom), grades, classes, sections, batches, departments, custom domains, locale/timezone/currency, numbering, policies, subscriptions, feature flags, entitlements and tenant usage monitoring.

## 5. Roles and access control
Platform super admin, owner, principal, vice principal, school admin, academic coordinator, department head, teacher, class teacher, substitute, accountant, finance manager, admission officer, receptionist, HR manager, librarian, transport manager, driver, warden, nurse, counsellor, IT admin, security, student, parent/guardian, alumni and auditor. Custom roles, multiple roles per user, multiple children per parent, resource/action-level permissions enforced server-side.

## 6. Authentication and security
Email/password and username login, reset, OTP, MFA, Google/Microsoft SSO, optional SAML/OIDC, refresh rotation, session management, idle timeout and lock screen, device/login history, invitations, activation/deactivation, suspicious login alerts, recovery, rate limits, CSRF/XSS/injection defenses, upload validation, encryption in transit/at rest, tenant isolation and audit trails. Consent, retention and privacy controls; design for applicable India DPDP, GDPR and FERPA obligations. Never claim compliance without verification.

## 7. Application shell and navigation
Collapsible searchable sidebar with logo, campus/school and academic-year switchers, grouped role-specific menus, active states, settings/help and profile. Header: breadcrumbs, global search, Ctrl/Cmd+K command palette, quick-create, notifications, messages, calendar, theme and profile. Content: title, contextual action, filters, saved views, tables, charts, drawers and loading/empty/error/success states. Group navigation into Overview; Academics (Students, Admissions, Academics, Timetable, Attendance, Examinations, Learning); Management (Finance, HR, Library, Transport, Hostel, Inventory); Workspace (Communication, Events, Reports, Mindgeek AI, Settings). Reveal supporting modules contextually.

## 8. Administrator dashboard
KPIs: students, teachers/staff, student/staff attendance, new/pending admissions, fee collection/outstanding, exams, events, approvals, transport status, announcements and activity. Charts: attendance, monthly fees, admissions, class distribution, academic performance, revenue/expenses. Date/campus filters, customizable widgets and drilldowns. Quick actions: add/admit student, attendance, collect fees, announcement, schedule exam, add employee.

## 9. Admissions and enrollment
Online portal, enquiries, leads/follow-ups, custom forms, uploads, application fees, eligibility, entrance exams, interviews, scoring, merit lists, waitlists, approvals/rejections, offers, capacity, enrollment, admission numbers, bulk imports, funnel analytics, cancellations/refunds and configurable stages.

## 10. Student information system
Central profile: personal/photo/admission data, class/section/roll, guardians, emergency contacts, address, prior school, academics, attendance, results, fees, scholarships/concessions, medical/allergies, transport/hostel, library, certificates/documents, behaviour, activities, achievements, accommodations, individual education plans, notes and timeline. Promotion, transfers, withdrawal, graduation, alumni conversion, archive, bulk actions and QR ID cards.

## 11. Academics
Years/terms, grades/classes/sections, subjects/groups, curriculum, syllabus, objectives, chapters/topics, teacher allocation, electives, lesson plans, completion tracking, calendar, workload, remedial classes, special education, approvals, curriculum mapping and competency-based education.

## 12. Timetable
Drag/drop editor, automatic generation, availability, room/lab allocation, periods/breaks, frequency constraints, workload balancing, conflict detection, substitutes, exam/special classes, room booking, version history, print and individual timetables. Validated manual overrides.

## 13. Attendance
Daily/period-wise student and staff attendance, present/absent/late/half-day/excused, bulk marking, QR, optional biometric/RFID with manual alternatives, corrections, leave, holidays, percentages, low-attendance alerts, parent notifications, registers and class/student trends.

## 14. Examinations and assessments
Types/groups, scheduling, hall tickets, seating, invigilators, question papers/banks, online/practical/internal/assignment assessments, marks entry/import, grading, weights, GPA/CGPA, moderation, approvals, publishing, branded report cards, subject/class analytics, supplementary exams, revaluation, progress reports, competency/rubric assessments.

## 15. LMS
Virtual classrooms, courses/modules, videos, documents, interactive materials, homework, assignments/submissions/deadlines, quizzes, question banks, grading/feedback, forums, announcements, live classes, progress, portfolios, rubrics, controlled peer assessment, plagiarism integration, resource library/downloads, learning paths. Google Classroom, Teams, Zoom and compatible learning standards where practical.

## 16. Fees and finance
Fee structures by class/student, admission/tuition/exam/transport/hostel/activity fees, installments, recurring invoices, due dates, discounts, scholarships, sibling concessions, late fees, online/cash/cheque/bank payments, partial payments, reconciliation, refunds, credit notes, receipts, reminders, outstanding balances, income/expenses, chart of accounts, journals, ledgers, bank reconciliation, budgets, approvals, cash flow, P&L, balance sheets, tax configuration and year closing. Razorpay/UPI/Stripe as applicable; verified webhooks, idempotency and reconciliation.

## 17. HR and payroll
Employee directory/profiles, recruitment/vacancies/applicants, onboarding, documents/contracts, departments/designations, attendance, leave, shifts, workload, salaries, allowances/deductions, payroll, payslips, reimbursements, loans/advances, reviews, training, professional development, self-service, resignation/offboarding and configurable jurisdiction-specific statutory components.

## 18. Communication
School/class announcements, direct/group messaging, parent-teacher communication, email/SMS/WhatsApp Business/push, templates, scheduling, emergency alerts, circulars, notice board, read receipts, acknowledgement, surveys/polls, feedback, PTM scheduling, translation, preferences and delivery logs. Consent, moderation and safeguarding for minors.

## 19. Library
Catalogue, ISBN/barcodes, categories/authors/publishers, physical/digital resources, copies, issue/return/renewal/reservation, overdue reminders, fines, lost/damaged books, borrowing history, membership, stock verification, analytics and recommendations.

## 20. Transport
Vehicles, drivers/attendants, routes/stops, pickup/drop schedules, allocations/capacity, GPS, authorized parent tracking, boarding/drop-off records, attendance, fees, maintenance, fuel, insurance/permit alerts, driver verification and emergency notifications. Restrict live location access.

## 21. Hostel
Buildings/floors/rooms/beds, occupancy, check-in/out, attendance, visitors, leave/gate passes, fees, meal/mess management, maintenance, transfers, inventory, warden dashboard and emergency contacts.

## 22. Health, wellbeing and safeguarding
Medical profiles, allergies, emergency information, checkups, vaccinations, clinic visits, medication administration, injuries/incidents, counselling appointments/referrals, consent, safeguarding incidents, confidential notes and emergency workflows. Strict access and auditing; exclude confidential details from general dashboards.

## 23. Inventory and assets
Catalogue/categories, QR/barcodes, classroom/lab/IT/furniture assets, stock, purchase requests/orders, vendors, goods receipt, assignment/transfers, maintenance, warranty, depreciation, damage, stock audits and procurement approvals.

## 24. Front office and security
Visitor registration/passes/QR check-in, reception dashboard, enquiries, appointments, gate passes, authorized pickup, early dismissal, lost and found, correspondence, security incidents, campus entry/exit and emergency directory.

## 25. Events and extracurriculars
Calendar, events/registration, sports, clubs, competitions, cultural programmes, trips, consent, participants, activity fees, teams, tournaments, achievements, awards, certificates, volunteers, attendance and analytics.

## 26. Cafeteria
Daily/weekly menus, subscriptions, preferences, dietary restrictions/allergy alerts, meal attendance, prepaid balances, cashless payments, food inventory, vendors and consumption reports.

## 27. Documents and certificates
Repository, student/staff documents, verification, categories, versions, expiry alerts, template builder, bonafide/transfer/conduct/study/achievement/experience certificates, ID cards, QR verification, digital signatures, bulk generation and printable PDFs.

## 28. Alumni and careers
Directory, graduation, registration, events, communication, mentorship, higher education tracking, career counselling, internships, scholarships, donations and engagement analytics.

## 29. Parent portal
Mobile-first multiple-child switcher, attendance, timetable, homework, assignments, performance/results/report cards, fees/payments/receipts, teacher messaging, leave, announcements, transport, PTMs, consent, events, document requests and preferences.

## 30. Student portal
Personal dashboard, timetable, assignments/homework, materials/classes, exams/results/progress, attendance, library, events/clubs, achievements, digital ID, goals, study planner, announcements, feedback and age-appropriate AI tutoring.

## 31. Teacher portal
Today's classes, class/subject management, attendance, lesson plans, syllabus progress, homework, evaluation, marks/exams, student progress, analytics, parent communication, leave, timetable, substitutes, payslips, resources, collaboration and professional development.

## 32. Mindgeek AI
Optional contextual drawer and dedicated workspace: natural-language authorized data queries, reports, lesson plans, worksheets, quizzes, question papers, rubrics, announcements, parent message drafts, timetable suggestions, curriculum assistance, performance/attendance/fee summaries, translation, age-appropriate tutoring, document search and policy assistance. Label editable AI output, require human review for consequential actions; no autonomous admission, discipline or grading decisions. Enforce tenant/role boundaries, minimization and privacy.

## 33. Reports and analytics
Admissions, enrollment, attendance, exams, academics, fees/outstanding, financial statements, staff/payroll, library, transport, hostel, inventory, retention and operational reports. Filters/date ranges, campus comparisons, drilldowns, custom builder, saved configurations, scheduled reports, PDF/Excel/CSV, print, permission-aware access and configurable charts.

## 34. Workflow automation
Configurable multi-level approvals for admission, leave, expense, procurement, concessions, results, attendance corrections and certificates; document expiry, fee reminders, attendance alerts, scheduled reports, task assignment, escalation, history and notification triggers. No code required for routine workflow configuration.

## 35. SaaS super administrator
Tenant onboarding/management, subscriptions/trials/billing, entitlements, flags, limits, storage, health, revenue, support tickets, announcements, integrations, background jobs, audits, maintenance, suspension/reactivation, export/deletion. Explicitly authorized, time-limited, audited support access.

## 36. Shared UI components
Buttons, inputs/search, select/multiselect/autocomplete, date/time/range pickers, checkbox/radio/toggle, validation, tables, pagination, filters, saved views, badges, tabs, accordions, breadcrumbs, tooltips/popovers/dropdowns, modals/drawers, toasts, confirmations, uploads, rich text, calendar, Kanban, timeline, charts, stepper, skeletons, empty/error states, command palette and permission-aware actions. Tables: server-side pagination/sort/filter, column visibility/resizing, sticky headers, selection, bulk actions and export.

## 37. UX requirements
Preserve filters on navigation, contextual help, consistent forms, inline validation, unsaved-change warnings, destructive confirmations, undo where appropriate, skeleton loaders, meaningful errors, keyboard navigation, visible focus, reduced motion, WCAG AA, responsive tables and server-side large-data processing.

## 38. Database and APIs
Normalized relational schema, constraints, indexes, relationships. Core entities: Tenant, Campus, AcademicYear, Term, User, Role, Permission, Student, Guardian, Employee, Department, Class, Section, Subject, Enrollment, Attendance, Timetable, Examination, Assessment, Result, Assignment, Course, Invoice, Payment, Refund, Ledger, Payroll, LeaveRequest, Announcement, Message, Notification, Document, Certificate, LibraryBook, BookLoan, Vehicle, TransportRoute, HostelRoom, Asset, Event, Workflow, AuditLog, Subscription. UUIDs, tenant-aware queries, timestamps, appropriate soft deletion and immutable financial audit records. Versioned REST, DTO validation, consistent responses/errors, pagination/filtering, idempotency, transactions, OpenAPI, guards, migrations, seeds, unit/integration tests. Never expose secrets, stack traces or unauthorized data.

## 39. Integrations
Extensible adapters for payments, email, SMS, WhatsApp Business, Google Workspace, Microsoft 365, video conferencing, biometric/RFID/GPS, accounting, cloud storage, AI, signatures, SIS/LMS and applicable government reporting. Secure credentials, webhook verification and health monitoring.

## 40. Initial mockup and interactive prototype
Build these screens first with realistic fictional data: login/onboarding, admin dashboard, student directory/profile, admission pipeline, attendance, timetable, exams, fees, teacher/parent/student dashboards, LMS classroom, HR/payroll, communication, calendar/events, reports, AI workspace, school settings and SaaS admin. Maintain consistent navigation, typography, spacing and tokens. Implement working prototype navigation, search, filters, sort, tabs, forms, dialogs, drawers and theme switching. Label simulated data and integrations. Show desktop and responsive layouts for review before backend expansion.

## 41. Sample dashboard data
Fictional Greenwood International School, academic year 2026–2027. Students 1,248; teaching staff 86; attendance 96.4%; monthly fees ₹24.8 lakh; outstanding ₹3.2 lakh; applications 48; upcoming exams 3; pending approvals 12. Use fictional student names, sections, payment statuses, events and records. Dashboard: four KPI cards, attendance chart, fee collection donut (88.6% collected), upcoming events and AI assistant panel. Include quick actions and campus/date filters. Example events: Dec 5 PTM, Dec 10 Term II exams, Dec 18 sports day.

## 42. Implementation phases
1. Design system, navigation and interactive prototype.
2. Authentication, multi-tenancy, RBAC and school configuration.
3. Admissions, students, academics, attendance and timetable.
4. Examinations, fees, communication and parent portal.
5. LMS, HR/payroll, teacher/student portals.
6. Library, transport, hostel, inventory and supporting modules.
7. Analytics, automation, AI and SaaS administration.
8. Security hardening, performance, accessibility, tests and production deployment.
Complete each phase with acceptance tests and review; do not attempt all modules in one unstructured generation.

## 43. Deliverables
PRD, information architecture, design system, high-fidelity mockups, interactive prototype, responsive layouts, reusable Angular components, NestJS architecture, ER diagram, migrations, API docs, authentication/authorization flows, seed/mock data, automated tests, Docker configuration, deployment docs, developer setup and user documentation.

## 44. Acceptance criteria and execution instructions
Mindgeek must be scalable, secure, responsive, accessible, multi-tenant, modular, maintainable, configurable, internationalization-ready and commercially deployable after verification. All modules share a consistent identity. Begin with design tokens, navigation architecture and polished interactive dashboard; prioritize visual consistency before expanding backend. Inspect any existing repository before changing files. Identify assumptions, dependencies and incomplete integrations; never represent placeholders as production features. Validate tenant isolation, permissions, financial integrity and accessibility with tests. Present the prototype for review before proceeding to the next phase.

**Reference assets:** Attach the original Mindgeek logo and generated desktop design mockup separately when providing this Markdown file to an AI coding agent. The mockup is illustrative; its sample numbers and colors may differ from the authoritative specification above.


# Advanced product expansion --- Version 2

Treat the following as additional requirements, not replacements for sections 1--44. Enable optional modules per tenant and subscription. Implement in phases after core workflows are validated.

## 45. Advanced academics

Interactive whiteboards, collaborative projects, digital notebooks, reading logs, skill portfolios, curriculum versioning, classroom observations, laboratory practicals and equipment reservations, differentiated learning paths, remedial intervention plans, question paper blueprints and teacher substitution suggestions. Track learning objectives and intervention outcomes without automated high-stakes decisions.

## 46. Student lifecycle and engagement

House points, student council elections, achievement timelines, mentoring and buddy programmes, digital hall passes, verified pickup codes, confidential grievances, student goals, secure document lockers, ID replacement, inter-school record transfer with authorization, bulk promotion preview and rollback, participation tracking without intrusive surveillance.

## 47. Advanced Mindgeek AI

Permission-aware natural-language reports, school policy retrieval with citations, document extraction with verification, worksheet and presentation drafts, assessment feedback suggestions, curriculum-aligned tutoring, timetable optimization, translation, consented meeting summaries, financial forecasts, voice input, form and workflow drafts. Provide provider adapters, prompt versioning, usage budgets, output feedback, evaluation suites, redaction and human review. Treat retrieved documents as untrusted data; prevent prompt injection and unauthorized tool execution. No autonomous grading, admission, discipline or wellbeing decisions.

## 48. Public website and CMS

Drag-and-drop pages, custom domains, themes, blogs, consent-approved galleries, admission landing pages, enquiry forms linked to CRM, approved staff directory, public calendar, virtual tours, SEO metadata, sitemap, multilingual content, publishing approval, revisions and rollback, accessible templates and privacy-conscious analytics.

## 49. Finance and commerce expansion

School store, uniforms and textbooks, POS, prepaid balances through appropriate regulated payment arrangements, parent spending controls, invoice-specific QR codes, payment links, scholarships, donations, fundraising, petty cash, departmental budgets, vendor invoice matching, fee disputes, accounting exports and Tally/Zoho Books adapters. Require reconciliation, segregation of duties, immutable ledger entries and refund approvals.

## 50. Mobile ecosystem and offline operation

Role-specific PWA and optional native applications for parents, students, teachers, administrators, drivers, security and librarians. Push notifications, deep links, accessible mobile navigation, secure local storage, offline attendance and homework drafts, synchronization queue, conflict resolution, retry indicators, remote session revocation and limited cached sensitive data. Never imply live tracking when offline.

## 51. No-code configuration studio

Custom fields, conditional forms, calculated fields, visual workflow designer, report and dashboard builders, certificate and ID templates, notification templates, custom statuses, role-specific menus and controlled custom entities. Validate schemas, sandbox expressions, version configurations, preview changes, support approvals and rollback; enforce tenant and field permissions throughout.

## 52. Facilities and maintenance

Room and equipment booking, work orders, preventive maintenance, inspections, cleaning schedules, utility readings, energy and water dashboards, contractor access, service-level tracking, maintenance budgets, fire drill records and emergency readiness checklists.

## 53. Helpdesk and service requests

Parent and staff ticket portal, categories, priority, assignment, SLA timers, escalation, internal notes, attachments, knowledge base, satisfaction surveys, duplicate detection and service analytics. Restrict confidential safeguarding tickets to designated teams.

## 54. Governance and compliance

School board meeting agendas, minutes, resolutions, policy register, policy acknowledgements, accreditation evidence, compliance calendar, inspection readiness, risk register, incident reviews, configurable statutory reporting, consent lifecycle and retention schedules. Validate regional requirements before claiming compliance.

## 55. Inclusive education and accessibility

Individual education plans, accommodations, accessible assessment variants, assistive technology support, captions, transcripts, screen-reader navigation, dyslexia-friendly reading options, language support, accessible document exports and restricted specialist collaboration. Do not infer disabilities from behavioral analytics.

## 56. Preschool and daycare

Guardian check-in/out, authorized pickup, daily activity logs, meals, naps, care routines, developmental observations, consented photo updates, incident reports, caregiver ratios and emergency contacts. Limit sensitive child data and sharing.

## 57. Career guidance and alumni expansion

Career exploration, counselling appointments, college application tracking, recommendation letters, scholarship deadlines, internship placements, mentor matching, alumni events and opt-in networking. Provide guidance without automated eligibility judgments.

## 58. School network and franchise management

Regional administration, branch comparisons, consolidated finance, shared curriculum templates, central procurement, inter-campus transfers, delegated administration and configurable local overrides. Enforce explicit cross-campus access and tenant boundaries.

## 59. Integration marketplace and developer platform

Scoped API keys, OAuth clients, webhook subscriptions, sandbox tenants, integration catalogue, connector health, retry and replay controls, schema versioning, rate limits, developer documentation and audit logs. Support standard SIS/LMS interoperability where practical.

## 60. Data migration and onboarding studio

CSV/XLSX mapping, dry runs, duplicate detection, validation reports, staged imports, resumable background jobs, import history, rollback where safe, legacy ERP migration, onboarding checklist and sample-data reset. Never overwrite production records silently.

## 61. Operational command centre

Role-specific task inbox, approval queues, calendar aggregation, saved searches, bookmarks, recent records, cross-module activity timeline, keyboard shortcuts, notification digest and configurable operational dashboards. Each metric must have a defined source, period and drill-down.

## 62. Enterprise reliability and security

Tenant isolation tests, field-level authorization, export controls, audit integrity, backup restoration drills, disaster recovery objectives, observability, health checks, load testing, dependency scanning, secret rotation, incident response, data residency configuration and retention-aware deletion. Use synthetic data in nonproduction environments.

## 63. Product commercialization

Subscription tiers, optional add-ons, trial onboarding, usage metering, invoice history, plan changes, entitlement checks, customer support, release notes, feature feedback, tenant configuration templates and white-label options. Do not expose one school's information to another.

## 64. Advanced prototype and delivery gates

Add mock screens for AI workspace, CMS editor, no-code studio, school store, mobile portals, helpdesk, facilities, governance and franchise analytics. Use the existing Mindgeek design tokens. Every screen must include realistic fictional data, loading/empty/error states, permission-aware actions and responsive layouts. Prioritize core ERP first, then operational extensions, then commerce and AI, then enterprise ecosystem. Document dependencies and feature flags. Require acceptance tests, accessibility review, security review and explicit approval before production activation. External integrations remain simulated until configured and verified.
