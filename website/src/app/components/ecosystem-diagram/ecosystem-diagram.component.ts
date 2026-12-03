import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SuiteNode {
  id: string;
  name: string;
  role: string;
  description: string;
  targetSlug: string;
}

const SUITES: SuiteNode[] = [
  { id: 'core', name: 'Core', role: 'SIS, Admissions, Attendance & Workflows', description: 'The central student and academic record shared cleanly across every department.', targetSlug: 'sis' },
  { id: 'learn', name: 'Learn', role: 'Academics, LMS & Examinations', description: 'Curricula, lesson plans, homework, rubrics, and branded report cards.', targetSlug: 'academics' },
  { id: 'ai', name: 'AI', role: 'Mindgeek AI Assistant', description: 'Permission-aware drafts, summaries, lesson plans, and translations with human review.', targetSlug: 'mindgeek-ai' },
  { id: 'pay', name: 'Pay', role: 'Fees, Ledgers & Commerce', description: 'Installments, concessions, online receipts, reconciliation, and accounting exports.', targetSlug: 'finance' },
  { id: 'connect', name: 'Connect', role: 'Portals, Circulars & Mobile', description: 'Parent, teacher, and student portals with multi-channel messaging and read receipts.', targetSlug: 'communication' },
  { id: 'people', name: 'People', role: 'HR, Leave & Payroll', description: 'Staff directory, attendance, salary structures, payslips, and leave approvals.', targetSlug: 'hr-payroll' },
  { id: 'studio', name: 'Studio', role: 'No-Code Configuration', description: 'Custom fields, conditional forms, templates, and versioned workflows.', targetSlug: 'no-code-studio' },
  { id: 'sites', name: 'Sites', role: 'School Website & CMS', description: 'Public school pages and admission landing forms connected directly to CRM.', targetSlug: 'website-cms' },
  { id: 'insights', name: 'Insights', role: 'Reports & Command Centre', description: 'Cross-module KPIs, scheduled exports, and campus comparisons.', targetSlug: 'analytics' },
  { id: 'transit', name: 'Transit', role: 'Transport & Fleet Safety', description: 'Routes, vehicle compliance, boarding logs, and authorized parent tracking.', targetSlug: 'transport' },
  { id: 'campus', name: 'Campus', role: 'Library, Hostel, Health & Assets', description: 'Day-to-day campus operations including infirmary, cafeteria, and gate security.', targetSlug: 'hostel' },
  { id: 'cloud', name: 'Cloud', role: 'Multi-Campus & Developer APIs', description: 'Multi-tenant isolation, migration studio, OAuth/webhooks, and SaaS admin.', targetSlug: 'franchise' }
];

@Component({
  selector: 'mg-ecosystem-diagram',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="eco-wrap">
      <div class="eco-grid" role="group" aria-label="Mindgeek connected ecosystem suites">
        @for (suite of suites; track suite.id) {
          <button
            type="button"
            class="suite-node"
            [class.is-active]="selectedId() === suite.id"
            (click)="selectedId.set(suite.id)">
            <span class="suite-tag">Mindgeek</span>
            <strong>{{ suite.name }}</strong>
            <span class="suite-role">{{ suite.role }}</span>
          </button>
        }
      </div>

      <div class="eco-detail mg-card">
        <div class="eco-detail-left">
          <span class="mg-badge">Proposed Suite Name</span>
          <h3>Mindgeek {{ activeSuite().name }}</h3>
          <p>{{ activeSuite().description }}</p>
        </div>
        <a [routerLink]="['/features', activeSuite().targetSlug]" class="mg-btn mg-btn-secondary">
          Explore {{ activeSuite().name }} module
        </a>
      </div>
    </div>
  `,
  styles: [`
    .eco-wrap {
      display: grid;
      gap: 1.5rem;
    }
    .eco-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
    .suite-node {
      text-align: left;
      padding: 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out), transform 160ms var(--ease-out);
    }
    .suite-node:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
    }
    .suite-node.is-active {
      border-color: var(--accent-primary);
      background: var(--accent-soft);
    }
    .suite-tag {
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
    }
    .suite-node strong {
      font-family: var(--font-display);
      font-size: 1.15rem;
      color: var(--text-primary);
    }
    .suite-role {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
    .eco-detail {
      padding: 1.25rem 1.5rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .eco-detail-left h3 {
      font-size: 1.35rem;
      margin-top: 0.4rem;
    }
    .eco-detail-left p {
      margin-top: 0.25rem;
      color: var(--text-secondary);
      font-size: 0.94rem;
    }
    @media (min-width: 640px) {
      .eco-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .eco-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
  `]
})
export class EcosystemDiagramComponent {
  readonly suites = SUITES;
  readonly selectedId = signal(SUITES[0].id);
  readonly activeSuite = computed(
    () => this.suites.find((s) => s.id === this.selectedId()) ?? this.suites[0]
  );
}
