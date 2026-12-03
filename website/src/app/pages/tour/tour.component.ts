import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CheckCircle2, LucideAngularModule } from 'lucide-angular';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

interface TourStep {
  id: string;
  title: string;
  summary: string;
  actionLabel: string;
  completedText: string;
  sampleData: Array<{ k: string; v: string }>;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'add-student',
    title: '1. Add Student',
    summary: 'Create a fictional student profile in Greenwood International School and link guardian details.',
    actionLabel: 'Simulate admit student',
    completedText: 'Student ADM1049 (Neha Verma, Class VII-B) added to simulated directory.',
    sampleData: [{ k: 'Admission No.', v: 'ADM1049' }, { k: 'Class & Section', v: 'Class VII - B' }, { k: 'Guardian', v: 'Priya Verma' }]
  },
  {
    id: 'admissions',
    title: '2. Review Admissions',
    summary: 'Inspect the enquiry-to-merit pipeline and advance an applicant.',
    actionLabel: 'Simulate merit offer',
    completedText: 'Offer letter draft queued for applicant #ENQ-204 (pending approval).',
    sampleData: [{ k: 'Active Applications', v: '48' }, { k: 'Stage', v: 'Interview Scored' }, { k: 'Status', v: 'Ready for Offer' }]
  },
  {
    id: 'attendance',
    title: '3. Mark Attendance',
    summary: 'Submit morning roll call for Class X-A and trigger absence notifications.',
    actionLabel: 'Simulate submit roll',
    completedText: 'Class X-A attendance saved (33/34 Present · 97.1%).',
    sampleData: [{ k: 'Class', v: 'Class X - A' }, { k: 'Present', v: '33 / 34' }, { k: 'Rate', v: '97.1%' }]
  },
  {
    id: 'timetable',
    title: '4. Assign Substitute',
    summary: 'Resolve a Period 3 teacher absence with zero room or workload conflicts.',
    actionLabel: 'Simulate assign substitute',
    completedText: 'Ms. Kavitha R. assigned to Class IX-B Period 3 (no conflicts).',
    sampleData: [{ k: 'Slot', v: 'Period 3 · Room 204' }, { k: 'Suggested', v: 'Ms. Kavitha R.' }, { k: 'Conflicts', v: '0 detected' }]
  },
  {
    id: 'fees',
    title: '5. Record Fee Receipt',
    summary: 'Record a Term II tuition installment and generate an immutable ledger entry.',
    actionLabel: 'Simulate generate receipt',
    completedText: 'Receipt RCPT-7845 (₹15,000) recorded in simulated ledger.',
    sampleData: [{ k: 'Receipt', v: 'RCPT-7845' }, { k: 'Amount', v: '₹15,000' }, { k: 'Mode', v: 'UPI / Online' }]
  },
  {
    id: 'results',
    title: '6. Moderate Exam Results',
    summary: 'Verify Term II marks and preview a branded report card before publishing.',
    actionLabel: 'Simulate approve results',
    completedText: 'Term II Class X-A results approved for Parent Portal publishing.',
    sampleData: [{ k: 'Exam', v: 'Term II Assessment' }, { k: 'Moderation', v: 'Completed' }, { k: 'Report Card', v: 'PDF Ready' }]
  },
  {
    id: 'announcement',
    title: '7. Send Announcement',
    summary: 'Schedule the Dec 5 PTM circular across Parent Portal and Email.',
    actionLabel: 'Simulate dispatch circular',
    completedText: 'Circular queued for 1,248 student guardians with read-receipt tracking.',
    sampleData: [{ k: 'Title', v: 'PTM — Saturday Dec 5' }, { k: 'Audience', v: 'All Parents' }, { k: 'Tracking', v: 'Read Receipts On' }]
  },
  {
    id: 'ai',
    title: '8. Review AI Draft',
    summary: 'Inspect a Mindgeek AI attendance summary draft with human-review confirmation.',
    actionLabel: 'Simulate approve draft',
    completedText: 'AI draft reviewed and edited by human coordinator.',
    sampleData: [{ k: 'Scope', v: 'Principal / Admin' }, { k: 'Guardrail', v: 'Human Review Required' }, { k: 'Output', v: 'Editable Summary' }]
  }
];

@Component({
  selector: 'mg-tour',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div class="tour-head">
          <div style="display: flex; align-items: center; gap: 1rem;">
            <img src="/assets/gifs/rocket-launch.gif" alt="Animated rocket" width="76" height="76" style="object-fit: contain; flex-shrink: 0;" />
            <div>
              <span class="mg-eyebrow">Interactive Product Tour · Fictional Data Only</span>
              <h1>Walk through a day in Mindgeek.</h1>
              <p>Step through 8 core workflows using fictional Greenwood International School records.</p>
            </div>
          </div>
          <span class="mg-badge">{{ completed().size }} / {{ steps.length }} steps tried</span>
        </div>

        <div class="tour-layout">
          <div class="tour-nav" role="tablist" aria-label="Product tour steps">
            @for (s of steps; track s.id) {
              <button
                type="button"
                role="tab"
                class="tour-step-btn"
                [attr.aria-selected]="activeId() === s.id"
                [class.is-active]="activeId() === s.id"
                (click)="activeId.set(s.id)">
                <span>{{ s.title }}</span>
                @if (completed().has(s.id)) {
                  <lucide-icon [img]="CheckCircle2" [size]="16" class="done-icon"></lucide-icon>
                }
              </button>
            }
          </div>

          <div class="tour-stage mg-card" role="tabpanel">
            <h2>{{ currentStep().title }}</h2>
            <p class="stage-summary">{{ currentStep().summary }}</p>

            <div class="stage-data">
              @for (row of currentStep().sampleData; track row.k) {
                <div class="sd-row">
                  <span>{{ row.k }}</span>
                  <strong class="tabular-nums">{{ row.v }}</strong>
                </div>
              }
            </div>

            <div class="stage-actions">
              <button type="button" class="mg-btn mg-btn-primary" (click)="markDone(currentStep().id)">
                {{ currentStep().actionLabel }}
              </button>
              <a routerLink="/demo" class="mg-btn mg-btn-secondary">{{ biz.demoCtaLabel() }}</a>
            </div>

            @if (completed().has(currentStep().id)) {
              <div class="sim-toast" role="status">
                <lucide-icon [img]="CheckCircle2" [size]="16"></lucide-icon>
                <span>{{ currentStep().completedText }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .tour-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; margin-bottom: 2rem; }
    .tour-head h1 { font-size: clamp(2rem, 4vw, 2.85rem); margin-top: 0.45rem; }
    .tour-head p { margin-top: 0.45rem; color: var(--text-secondary); }
    .tour-layout { display: grid; gap: 1.5rem; align-items: start; }
    .tour-nav { display: grid; gap: 0.45rem; }
    .tour-step-btn {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.75rem 1rem; border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle); background: var(--bg-surface);
      color: var(--text-primary); font-weight: 500; font-size: 0.9rem; cursor: pointer; text-align: left;
    }
    .tour-step-btn.is-active { border-color: var(--accent-primary); background: var(--accent-soft); color: var(--accent-text); }
    .done-icon { color: var(--status-success); }
    .tour-stage { padding: clamp(1.5rem, 3vw, 2.25rem); }
    .tour-stage h2 { font-size: 1.6rem; }
    .stage-summary { margin-top: 0.5rem; color: var(--text-secondary); }
    .stage-data { display: grid; gap: 0.65rem; margin-top: 1.5rem; }
    .sd-row { display: flex; justify-content: space-between; padding: 0.75rem 0.95rem; border-radius: var(--radius-sm); background: var(--bg-canvas); border: 1px solid var(--border-subtle); font-size: 0.9rem; }
    .stage-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }
    .sim-toast {
      display: flex; align-items: center; gap: 0.5rem; margin-top: 1.25rem;
      padding: 0.8rem 1rem; border-radius: var(--radius-sm);
      background: var(--status-success-bg); color: var(--status-success); font-size: 0.88rem; font-weight: 500;
    }
    @media (min-width: 860px) { .tour-layout { grid-template-columns: 300px 1fr; } }
  `]
})
export class TourComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);
  readonly CheckCircle2 = CheckCircle2;

  readonly steps = TOUR_STEPS;
  readonly activeId = signal(TOUR_STEPS[0].id);
  readonly completed = signal<Set<string>>(new Set());

  readonly currentStep = computed(
    () => this.steps.find((s) => s.id === this.activeId()) ?? this.steps[0]
  );

  ngOnInit(): void {
    this.seo.setPage('Interactive Product Tour', 'Try 8 simulated school management workflows in Mindgeek.', '/tour');
  }

  markDone(id: string): void {
    this.completed.update((set) => {
      const next = new Set(set);
      next.add(id);
      return next;
    });
  }
}
