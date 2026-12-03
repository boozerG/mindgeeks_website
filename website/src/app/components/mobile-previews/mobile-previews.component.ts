import { Component, computed, signal } from '@angular/core';

interface MobileRoleView {
  id: 'parent' | 'teacher' | 'student' | 'admin';
  label: string;
  header: string;
  sub: string;
  cards: Array<{ title: string; detail: string; badge: string }>;
}

const MOBILE_VIEWS: MobileRoleView[] = [
  {
    id: 'parent',
    label: 'Parent',
    header: 'Aarav & Diya · Parent Portal',
    sub: 'Multi-child switcher active',
    cards: [
      { title: 'Morning Attendance', detail: 'Aarav (X-A) marked Present at 08:15 AM', badge: 'On time' },
      { title: 'Term II Fee Invoice', detail: '₹15,000 due Dec 15 · UPI / Card ready', badge: 'Receipt PDF' },
      { title: 'PTM Slot Booking', detail: 'Saturday, Dec 5 · 10:30 AM confirmed', badge: 'Calendar' }
    ]
  },
  {
    id: 'teacher',
    label: 'Teacher',
    header: 'Ms. Kavitha · Teacher Workspace',
    sub: 'Today: 5 periods · 2 homework checks',
    cards: [
      { title: 'Period 1 · Class X-A', detail: '33 Present, 1 Absent · Offline draft ready', badge: 'Synced' },
      { title: 'Algebra Assignment #4', detail: '31 / 34 submitted · Rubric grading', badge: 'Review' },
      { title: 'Mindgeek AI Draft', detail: 'Lesson plan draft for Force & Pressure', badge: 'Editable' }
    ]
  },
  {
    id: 'student',
    label: 'Student',
    header: 'Aarav Menon · Class X-A',
    sub: 'Digital QR ID & Study Planner',
    cards: [
      { title: 'Next Class · 10:15 AM', detail: 'Science Lab · Room 204', badge: 'Timetable' },
      { title: 'Homework Due Friday', detail: 'English Essay Outline · 400 words', badge: 'Pending' },
      { title: 'Library Loan', detail: 'A Brief History of Time · Due Dec 14', badge: 'Active' }
    ]
  },
  {
    id: 'admin',
    label: 'Admin',
    header: 'Campus Command · Mobile',
    sub: 'Greenwood International (Demo)',
    cards: [
      { title: 'Approval Queue', detail: '12 requests awaiting sign-off', badge: 'Action' },
      { title: 'Today Attendance', detail: '96.4% across 24 classes', badge: 'Live view' },
      { title: 'Gate Visitor Pass', detail: '3 scheduled parent visits today', badge: 'Front Office' }
    ]
  }
];

@Component({
  selector: 'mg-mobile-previews',
  standalone: true,
  template: `
    <div class="mobile-showcase">
      <div class="mobile-copy">
        <span class="mg-eyebrow">Mobile-First &amp; Offline-Capable PWA</span>
        <h2>Every role in your pocket—without app bloat.</h2>
        <p class="mobile-lead">
          Role-specific mobile views for parents, teachers, students, and administrators, with offline attendance drafts and sync queues for low-connectivity campuses.
        </p>

        <div class="role-tabs" role="tablist" aria-label="Mobile preview role">
          @for (v of views; track v.id) {
            <button
              type="button"
              role="tab"
              class="m-tab"
              [attr.aria-selected]="selectedId() === v.id"
              [class.is-active]="selectedId() === v.id"
              (click)="selectedId.set(v.id)">
              {{ v.label }}
            </button>
          }
        </div>

        <p class="store-note">
          Mobile-first web &amp; PWA architecture. Native app store links will be published only after official store releases.
        </p>
        <div class="owl-row">
          <img src="/assets/gifs/owl-scholar.gif" alt="Animated owl scholar" width="88" height="88" loading="eager" />
          <span>Built for calm, everyday use by parents, teachers, and students.</span>
        </div>
      </div>

      <div class="phone-stage">
        <div class="phone-frame mg-card" aria-label="Simulated mobile app preview">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-head">
            <strong>{{ activeView().header }}</strong>
            <span>{{ activeView().sub }}</span>
          </div>
          <div class="phone-cards">
            @for (card of activeView().cards; track card.title) {
              <div class="phone-card">
                <div class="pc-top">
                  <strong>{{ card.title }}</strong>
                  <span class="mg-badge">{{ card.badge }}</span>
                </div>
                <p>{{ card.detail }}</p>
              </div>
            }
          </div>
          <div class="phone-foot">Simulated mobile preview</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .mobile-showcase {
      display: grid;
      gap: 2.5rem;
      align-items: center;
    }
    .mobile-copy h2 {
      font-size: clamp(1.85rem, 3.5vw, 2.5rem);
      margin-top: 0.5rem;
    }
    .mobile-lead {
      margin-top: 0.85rem;
      color: var(--text-secondary);
      max-width: 500px;
    }
    .role-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
    .m-tab {
      padding: 0.5rem 1rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-weight: 500;
      cursor: pointer;
    }
    .m-tab.is-active {
      background: var(--accent-primary);
      border-color: var(--accent-primary);
      color: #FFFFFF;
    }
    .store-note {
      margin-top: 1.25rem;
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .owl-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-top: 1.25rem;
      font-size: 0.86rem;
      color: var(--text-secondary);
    }
    .owl-row img {
      flex-shrink: 0;
      object-fit: contain;
    }
    .phone-stage {
      display: flex;
      justify-content: center;
    }
    .phone-frame {
      width: 100%;
      max-width: 340px;
      padding: 1rem;
      border-radius: 24px;
      border: 2px solid var(--border-strong);
      box-shadow: var(--shadow-elevated);
      display: grid;
      gap: 0.85rem;
    }
    .phone-notch {
      width: 84px;
      height: 6px;
      border-radius: 999px;
      background: var(--border-strong);
      margin-inline: auto;
    }
    .phone-head {
      padding: 0.5rem 0.25rem;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
    }
    .phone-head strong {
      font-size: 0.95rem;
    }
    .phone-head span {
      font-size: 0.78rem;
      color: var(--text-secondary);
    }
    .phone-cards {
      display: grid;
      gap: 0.65rem;
    }
    .phone-card {
      padding: 0.8rem;
      border-radius: var(--radius-md);
      background: var(--bg-canvas);
      border: 1px solid var(--border-subtle);
    }
    .pc-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.25rem;
    }
    .pc-top strong {
      font-size: 0.85rem;
    }
    .phone-card p {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
    .phone-foot {
      text-align: center;
      font-size: 0.72rem;
      color: var(--text-muted);
      padding-top: 0.25rem;
    }
    @media (min-width: 860px) {
      .mobile-showcase {
        grid-template-columns: 1.15fr 1fr;
      }
    }
  `]
})
export class MobilePreviewsComponent {
  readonly views = MOBILE_VIEWS;
  readonly selectedId = signal<MobileRoleView['id']>('parent');
  readonly activeView = computed(
    () => this.views.find((v) => v.id === this.selectedId()) ?? this.views[0]
  );
}
