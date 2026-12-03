export type IntegrationStatus = 'Available' | 'Beta' | 'Planned' | 'Custom';

export interface IntegrationItem {
  id: string;
  name: string;
  category: 'Payments' | 'Communication' | 'Identity & Workspace' | 'Learning & Video' | 'Accounting' | 'Campus Hardware';
  description: string;
  defaultStatus: IntegrationStatus;
}

export const MINDGEEK_INTEGRATIONS: IntegrationItem[] = [
  { id: 'razorpay', name: 'Razorpay', category: 'Payments', description: 'Online fee checkout, payment links, and verified webhook reconciliation.', defaultStatus: 'Planned' },
  { id: 'upi', name: 'UPI & QR Invoices', category: 'Payments', description: 'Invoice-specific QR codes for fast fee collection and automated receipting.', defaultStatus: 'Planned' },
  { id: 'stripe', name: 'Stripe', category: 'Payments', description: 'International card and recurring tuition billing with idempotent webhooks.', defaultStatus: 'Planned' },
  { id: 'whatsapp', name: 'WhatsApp Business', category: 'Communication', description: 'Template-based parent circulars, fee reminders, and absence alerts.', defaultStatus: 'Planned' },
  { id: 'sms-email', name: 'Email & SMS Gateways', category: 'Communication', description: 'Configurable SMTP/API email and regional SMS delivery adapters.', defaultStatus: 'Planned' },
  { id: 'google-workspace', name: 'Google Workspace & Classroom', category: 'Identity & Workspace', description: 'Google SSO, directory sync, and classroom assignment interoperability.', defaultStatus: 'Planned' },
  { id: 'microsoft-365', name: 'Microsoft 365 & Teams', category: 'Identity & Workspace', description: 'Entra ID SSO, calendar sync, and Teams live-class links.', defaultStatus: 'Planned' },
  { id: 'zoom', name: 'Zoom', category: 'Learning & Video', description: 'Scheduled virtual classes and parent-teacher meeting links.', defaultStatus: 'Planned' },
  { id: 'tally', name: 'Tally', category: 'Accounting', description: 'Structured voucher, ledger, and fee collection exports for school accountants.', defaultStatus: 'Planned' },
  { id: 'zoho-books', name: 'Zoho Books', category: 'Accounting', description: 'Automated journal and invoice sync with tax configuration.', defaultStatus: 'Planned' },
  { id: 'biometric-rfid', name: 'Biometric & RFID Attendance', category: 'Campus Hardware', description: 'Optional gate/classroom hardware feeds with manual fallback.', defaultStatus: 'Custom' },
  { id: 'gps-fleet', name: 'GPS Fleet Adapters', category: 'Campus Hardware', description: 'School bus route telemetry with authorized parent-only access.', defaultStatus: 'Custom' }
];
