export interface SolutionProfile {
  slug: string;
  kind: 'role' | 'institution';
  title: string;
  subtitle: string;
  summary: string;
  painPoints: string[];
  outcomes: string[];
  featuredModules: string[];
  previewHeadline: string;
  previewItems: Array<{ label: string; value: string }>;
}

export const MINDGEEK_SOLUTIONS: SolutionProfile[] = [
  {
    slug: 'owners',
    kind: 'role',
    title: 'School Owners & Trustees',
    subtitle: 'Clarity across admissions, cash flow, and campus health.',
    summary: 'Replace delayed end-of-month spreadsheets with real-time visibility into enrollment pipelines, fee collection, and multi-campus operations.',
    painPoints: ['Waiting days for consolidated fee and attendance reports', 'No early visibility into admission funnel drop-offs', 'Inconsistent processes across campuses'],
    outcomes: ['Live fee collection and outstanding tracking', 'Branch-by-branch comparison with strict tenant boundaries', 'Audit trails on approvals, refunds, and concessions'],
    featuredModules: ['analytics', 'finance', 'franchise', 'admissions'],
    previewHeadline: 'Executive Snapshot (Demo)',
    previewItems: [
      { label: 'Active Enrollment', value: '1,248 students' },
      { label: 'Monthly Fee Collected', value: '₹24.8L (88.6%)' },
      { label: 'Pending Approvals', value: '12 items' }
    ]
  },
  {
    slug: 'principals',
    kind: 'role',
    title: 'Principals & Academic Heads',
    subtitle: 'Lead teaching quality instead of chasing paperwork.',
    summary: 'Monitor daily attendance, syllabus completion, exam moderation, and parent communication from one calm command centre.',
    painPoints: ['Morning scramble to cover teacher absences', 'Disconnected lesson plans and exam schedules', 'Manual approval bottlenecks for circulars and certificates'],
    outcomes: ['Instant morning substitute suggestions', 'Syllabus progress across grades and boards', 'One-click approval queues for exams and circulars'],
    featuredModules: ['academics', 'timetable', 'examinations', 'mindgeek-ai'],
    previewHeadline: 'Principal Command View (Demo)',
    previewItems: [
      { label: 'Today Attendance', value: '96.4%' },
      { label: 'Upcoming Exams', value: 'Term II · Dec 10' },
      { label: 'Teaching Staff', value: '86 active' }
    ]
  },
  {
    slug: 'administrators',
    kind: 'role',
    title: 'School Administrators',
    subtitle: 'Connected records from enquiry to alumni.',
    summary: 'Eliminate duplicate data entry across admissions, student profiles, transport, front office, and certificates.',
    painPoints: ['Re-entering admitted student details into multiple tools', 'Manual bonafide and transfer certificate drafting', 'Tracking visitor entries and authorized pickups on paper'],
    outcomes: ['Single student record updated once across modules', 'QR-verifiable certificates and bulk ID generation', 'Digital visitor check-in and pickup verification'],
    featuredModules: ['sis', 'admissions', 'documents', 'front-office'],
    previewHeadline: 'Operations Queue (Demo)',
    previewItems: [
      { label: 'New Enquiries', value: '48 active' },
      { label: 'Certificate Templates', value: 'QR-Verified PDF' },
      { label: 'Migration Studio', value: 'CSV/XLSX Dry-Run' }
    ]
  },
  {
    slug: 'teachers',
    kind: 'role',
    title: 'Teachers & Educators',
    subtitle: 'Less admin overhead. More time with students.',
    summary: 'Mark attendance in seconds, publish homework, grade with rubrics, and draft lesson plans or parent updates with human-reviewed AI.',
    painPoints: ['Repetitive attendance and marksheet entry', 'Fragmented homework and parent messaging tools', 'Hours spent formatting question papers and lesson plans'],
    outcomes: ['Today-focused teacher workspace on web and mobile', 'Streamlined marks entry and rubric feedback', 'Editable AI drafts for lesson plans and circulars'],
    featuredModules: ['attendance', 'lms', 'examinations', 'mindgeek-ai'],
    previewHeadline: 'Teacher Daily Workspace (Demo)',
    previewItems: [
      { label: 'Class X-A Attendance', value: '33 / 34 Present' },
      { label: 'Lesson Plans', value: 'Synced to Syllabus' },
      { label: 'AI Assistant', value: 'Drafts with Human Review' }
    ]
  },
  {
    slug: 'parents',
    kind: 'role',
    title: 'Parents & Guardians',
    subtitle: 'Stay connected to every milestone—without app clutter.',
    summary: 'Switch between multiple children in one mobile-first portal for attendance alerts, homework, fee receipts, transport, and PTMs.',
    painPoints: ['Important circulars buried in noisy chat groups', 'No clear view of fee due dates and past receipts', 'Switching apps for multiple children in the same school'],
    outcomes: ['Single login with multi-child switcher', 'Instant fee payment and downloadable receipts', 'Structured, safeguarded parent-teacher messaging'],
    featuredModules: ['portals', 'communication', 'finance', 'transport'],
    previewHeadline: 'Parent Portal View (Demo)',
    previewItems: [
      { label: 'Multi-Child Switcher', value: 'Grade 10 & Grade 6' },
      { label: 'Attendance Alert', value: 'Present · 08:15 AM' },
      { label: 'Next Event', value: 'PTM · Dec 5' }
    ]
  },
  {
    slug: 'students',
    kind: 'role',
    title: 'Students',
    subtitle: 'A calm, organized home for classes, goals, and feedback.',
    summary: 'View daily timetables, submit assignments, track exam results, borrow library books, and access age-appropriate study support.',
    painPoints: ['Missed assignment deadlines across scattered links', 'No unified view of timetable, exams, and library loans'],
    outcomes: ['Personal dashboard with timetable and study planner', 'Digital ID, achievements, and portfolio tracking', 'Age-appropriate AI tutoring with guardrails'],
    featuredModules: ['lms', 'portals', 'library', 'events'],
    previewHeadline: 'Student Workspace (Demo)',
    previewItems: [
      { label: 'Today Classes', value: '6 periods' },
      { label: 'Pending Homework', value: '2 due this week' },
      { label: 'Digital ID', value: 'QR-enabled' }
    ]
  },
  {
    slug: 'accountants',
    kind: 'role',
    title: 'Accountants & Finance Teams',
    subtitle: 'Audit-ready ledgers, concessions, and reconciliation.',
    summary: 'Manage fee installments, scholarships, partial payments, refunds, budgets, and Tally/Zoho accounting exports in one system.',
    painPoints: ['Reconciling online gateway settlements with cash/cheque receipts', 'Tracking sibling concessions and partial payments manually'],
    outcomes: ['Immutable financial ledger and receipt history', 'Automated due reminders and credit notes', 'Segregation of duties and refund approvals'],
    featuredModules: ['finance', 'hr-payroll', 'analytics', 'workflows'],
    previewHeadline: 'Finance Ledger Snapshot (Demo)',
    previewItems: [
      { label: 'Collected YTD', value: '₹28,50,000' },
      { label: 'Outstanding', value: '₹3,20,000' },
      { label: 'Reconciliation', value: 'Bank & Gateway Ready' }
    ]
  },
  {
    slug: 'preschool',
    kind: 'institution',
    title: 'Preschools & Daycare',
    subtitle: 'Built for early-years care, safety, and parent reassurance.',
    summary: 'Guardian check-in/out, authorized pickup verification, daily meal/nap/activity logs, caregiver ratios, and consented photo updates.',
    painPoints: ['Paper daily sheets and manual pickup verification', 'Sensitive child data shared without strict controls'],
    outcomes: ['Verified pickup codes at the gate', 'Structured daily care logs for parents', 'Strict privacy limits on child records'],
    featuredModules: ['governance', 'front-office', 'health-safeguarding', 'communication'],
    previewHeadline: 'Early Years Care Log (Demo)',
    previewItems: [
      { label: 'Pickup Security', value: 'Verified Guardian Codes' },
      { label: 'Daily Log', value: 'Meals · Naps · Activities' },
      { label: 'Media Sharing', value: 'Consent-Gated' }
    ]
  },
  {
    slug: 'primary-secondary',
    kind: 'institution',
    title: 'Primary & Secondary Schools (K-12)',
    subtitle: 'Complete academic and operational backbone from Grade 1 to 12.',
    summary: 'Supports CBSE, ICSE, and State Board structures with admissions, attendance, timetables, exams, fees, library, and transport.',
    painPoints: ['Cobbling together separate vendors for fees, LMS, and transport', 'Manual board-format report card generation'],
    outcomes: ['Unified SIS, Academics, Exams, and Finance', 'Board-aligned grading and branded report cards', 'Parent and teacher portals included'],
    featuredModules: ['sis', 'academics', 'examinations', 'finance'],
    previewHeadline: 'K-12 Operations (Demo)',
    previewItems: [
      { label: 'Curricula', value: 'CBSE · ICSE · State Board' },
      { label: 'Core Suite', value: 'Admissions to Alumni' },
      { label: 'Report Cards', value: 'Configurable Templates' }
    ]
  },
  {
    slug: 'international',
    kind: 'institution',
    title: 'International Schools',
    subtitle: 'Flexible curricula, competencies, and multilingual families.',
    summary: 'Designed for IB, Cambridge, and custom frameworks with rubric assessments, skill portfolios, multilingual communication, and college counselling.',
    painPoints: ['Rigid percentage-only ERPs that fail competency and rubric grading', 'Communicating clearly with diverse, multilingual parent communities'],
    outcomes: ['Competency, rubric, and GPA/CGPA grading', 'AI-assisted multilingual parent communication drafts', 'College application and career counselling tracking'],
    featuredModules: ['academics', 'lms', 'alumni', 'mindgeek-ai'],
    previewHeadline: 'International Curriculum (Demo)',
    previewItems: [
      { label: 'Frameworks', value: 'IB · Cambridge · Custom' },
      { label: 'Assessment', value: 'Rubrics & Portfolios' },
      { label: 'Translation', value: 'Human-Reviewed Drafts' }
    ]
  },
  {
    slug: 'residential',
    kind: 'institution',
    title: 'Residential & Boarding Schools',
    subtitle: 'Round-the-clock campus care, hostels, mess, and safeguarding.',
    summary: 'Unifies academics with hostel room allocation, mess management, gate passes, clinic visits, and confidential safeguarding workflows.',
    painPoints: ['Disconnected warden logs, infirmary notes, and parent leave approvals', 'Lack of real-time bed occupancy and gate-pass tracking'],
    outcomes: ['Unified warden, infirmary, and gate-pass workflows', 'Allergy-linked cafeteria and clinic profiles', 'Isolated safeguarding records with strict access'],
    featuredModules: ['hostel', 'health-safeguarding', 'cafeteria', 'front-office'],
    previewHeadline: 'Residential Campus (Demo)',
    previewItems: [
      { label: 'Hostel Ops', value: 'Rooms · Gate Passes · Mess' },
      { label: 'Infirmary', value: 'Isolated Medical Profiles' },
      { label: 'Cafeteria', value: 'Allergy-Linked Menus' }
    ]
  },
  {
    slug: 'multi-campus',
    kind: 'institution',
    title: 'Multi-Campus & School Networks',
    subtitle: 'Central governance with strict campus-level isolation.',
    summary: 'Manage multiple branches, trusts, or franchises from one control plane—with shared curriculum templates, consolidated finance, and scoped access.',
    painPoints: ['No standardized view across branches', 'Risk of cross-campus data leaks when sharing tools'],
    outcomes: ['Tenant-isolated campus data with explicit cross-campus roles', 'Shared curriculum and workflow templates', 'Inter-campus student transfers and consolidated analytics'],
    featuredModules: ['franchise', 'analytics', 'no-code-studio', 'saas-admin'],
    previewHeadline: 'Network Control Plane (Demo)',
    previewItems: [
      { label: 'Isolation', value: 'Strict Tenant Boundaries' },
      { label: 'Rollout', value: 'Shared Templates' },
      { label: 'Transfers', value: 'Inter-Campus Workflow' }
    ]
  }
];
