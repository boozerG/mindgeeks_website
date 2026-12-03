export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const MINDGEEK_FAQS: FaqItem[] = [
  {
    category: 'Suitability',
    question: 'What types of schools is Mindgeek designed for?',
    answer: 'Mindgeek is designed for preschools, primary and secondary schools (K-12), international schools, residential campuses, and multi-campus school networks.'
  },
  {
    category: 'Curricula',
    question: 'Which academic boards and grading systems are supported?',
    answer: 'The platform architecture supports CBSE, ICSE, State Boards, IB, Cambridge, and custom competency or rubric-based frameworks.'
  },
  {
    category: 'Migration',
    question: 'How does data migration from spreadsheets or legacy ERPs work?',
    answer: 'Mindgeek includes a staged CSV/XLSX migration workflow with field mapping, dry-run validation, duplicate detection, and safe rollback before committing records.'
  },
  {
    category: 'AI',
    question: 'Does Mindgeek AI make automated decisions on admissions or grading?',
    answer: 'No. Mindgeek AI generates editable drafts (summaries, lesson plans, circulars, timetable suggestions) that require explicit human review. It never makes autonomous admission, discipline, or grading decisions.'
  },
  {
    category: 'Security',
    question: 'How is student and financial data isolated between schools?',
    answer: 'Mindgeek is architected with strict multi-tenant data isolation, role- and field-level access controls, isolated safeguarding/medical records, and immutable financial audit logs.'
  },
  {
    category: 'Mobile',
    question: 'Are mobile apps available for parents, teachers, and students?',
    answer: 'Mindgeek provides mobile-first responsive portals and offline-capable PWA workflows. Native app store links will be published only after official store releases.'
  },
  {
    category: 'Pricing',
    question: 'How is Mindgeek priced?',
    answer: 'Pricing is structured around Essential, Professional, and Enterprise tiers with optional add-on modules. Request a tailored proposal via our pricing or demo page.'
  },
  {
    category: 'Integrations',
    question: 'Can Mindgeek integrate with our existing payment gateway or accounting software?',
    answer: 'Yes. The integration layer is designed around extensible adapters for payment gateways (Razorpay, UPI, Stripe), Google Workspace, Microsoft 365, WhatsApp Business, and accounting exports (Tally, Zoho Books).'
  }
];
