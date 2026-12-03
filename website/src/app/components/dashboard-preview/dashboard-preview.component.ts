import { Component, Input, computed, signal } from '@angular/core';
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  LucideAngularModule,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-angular';

type TabId =
  | 'overview'
  | 'students'
  | 'academics'
  | 'attendance'
  | 'finance'
  | 'learning'
  | 'communication'
  | 'ai';

@Component({
  selector: 'mg-dashboard-preview',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (variant === 'hero') {
      <div class="hero-frame mg-card" aria-label="Interactive Mindgeek Dashboard Concept Preview">
        <div class="frame-topbar">
          <div class="frame-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div class="frame-school">Greenwood International School · AY 2026–2027</div>
          <div class="campus-pills" role="group" aria-label="Filter preview by campus">
            @for (c of campuses; track c) {
              <button
                type="button"
                class="campus-pill"
                [class.is-active]="selectedCampus() === c"
                (click)="selectedCampus.set(c)">
                {{ c }}
              </button>
            }
          </div>
        </div>

        <div class="hero-dash-body">
          <div class="kpi-row">
            <div class="kpi-box">
              <span class="kpi-label">Total Students</span>
              <strong class="kpi-val tabular-nums">{{ heroMetrics().students }}</strong>
              <span class="kpi-sub">Active enrollment</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Teaching Staff</span>
              <strong class="kpi-val tabular-nums">{{ heroMetrics().staff }}</strong>
              <span class="kpi-sub">Full &amp; visiting</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Today Attendance</span>
              <strong class="kpi-val tabular-nums text-success">{{ heroMetrics().attendance }}</strong>
              <span class="kpi-sub">Marked by 08:45 AM</span>
            </div>
            <div class="kpi-box">
              <span class="kpi-label">Monthly Fees</span>
              <strong class="kpi-val tabular-nums">{{ heroMetrics().fees }}</strong>
              <span class="kpi-sub">{{ heroMetrics().outstanding }} pending</span>
            </div>
          </div>

          <div class="hero-split">
            <div class="donut-card">
              <div class="mini-title">Fee Collection (Demo)</div>
              <div class="donut-row">
                <div class="donut-svg-wrap">
                  <svg viewBox="0 0 80 80" class="donut-svg" aria-hidden="true">
                    <circle cx="40" cy="40" r="32" class="donut-track" />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      class="donut-fill"
                      [style.stroke-dasharray]="201.06"
                      [style.stroke-dashoffset]="201.06 * (1 - heroMetrics().feePct / 100)" />
                  </svg>
                  <div class="donut-center-val tabular-nums">{{ heroMetrics().feePct }}%</div>
                </div>
                <div class="donut-legend">
                  <div><i class="dot dot-terra"></i> Collected: {{ heroMetrics().fees }}</div>
                  <div><i class="dot dot-muted"></i> Pending: {{ heroMetrics().outstanding }}</div>
                  <div><i class="dot dot-pink"></i> Applications: {{ heroMetrics().apps }}</div>
                </div>
              </div>
            </div>

            <div class="events-card">
              <div class="mini-title">Upcoming Schedule (Demo)</div>
              <ul class="event-list">
                <li><span class="ev-date">Dec 5</span><span>Parent-Teacher Meeting (PTM)</span></li>
                <li><span class="ev-date">Dec 10</span><span>Term II Examinations Begin</span></li>
                <li><span class="ev-date">Dec 18</span><span>Annual Sports Day</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="frame-footnote">
          <span class="mg-badge">Interactive Concept Preview</span>
          <span>Fictional demonstration data · 12 pending approvals</span>
        </div>
      </div>
    } @else {
      <div class="tabs-shell mg-card">
        <div class="tabs-header">
          <div class="tablist" role="tablist" aria-label="Mindgeek platform modules">
            @for (tab of tabs; track tab.id) {
              <button
                type="button"
                role="tab"
                class="tab-btn"
                [id]="'tab-' + tab.id"
                [attr.aria-selected]="activeTab() === tab.id"
                [attr.aria-controls]="'panel-' + tab.id"
                [class.is-active]="activeTab() === tab.id"
                (click)="activeTab.set(tab.id)">
                <lucide-icon [img]="tab.icon" [size]="15"></lucide-icon>
                <span>{{ tab.label }}</span>
              </button>
            }
          </div>
          <button type="button" class="reset-btn" (click)="resetDemo()" title="Reset interactive demo">
            <lucide-icon [img]="RotateCcw" [size]="14"></lucide-icon>
            Reset demo
          </button>
        </div>

        <div
          class="tab-panel"
          role="tabpanel"
          [id]="'panel-' + activeTab()"
          [attr.aria-labelledby]="'tab-' + activeTab()">
          @switch (activeTab()) {
            @case ('overview') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Principal Command Centre · Fictional Demo</div>
                  <h3>Everything happening across campus today</h3>
                  <p class="panel-desc">Real-time enrollment, attendance, fee collection, and pending approvals in one calm view.</p>
                  <div class="stat-strip">
                    <div><strong class="tabular-nums">1,248</strong><span>Students</span></div>
                    <div><strong class="tabular-nums">96.4%</strong><span>Attendance</span></div>
                    <div><strong class="tabular-nums">48</strong><span>Applications</span></div>
                    <div><strong class="tabular-nums">12</strong><span>Approvals</span></div>
                  </div>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Quick Approval Queue (Simulated)</div>
                  @for (item of approvals(); track item.id) {
                    <div class="approval-row">
                      <div>
                        <strong>{{ item.title }}</strong>
                        <span>{{ item.meta }}</span>
                      </div>
                      <button
                        type="button"
                        class="mini-action"
                        [class.is-done]="item.approved"
                        (click)="toggleApproval(item.id)">
                        {{ item.approved ? 'Approved' : 'Approve' }}
                      </button>
                    </div>
                  }
                </div>
              </div>
            }
            @case ('students') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Student Information System · Fictional Demo</div>
                  <h3>360° student profiles from admission to alumni</h3>
                  <p class="panel-desc">Search by student name or admission ID to inspect class, guardian, and status.</p>
                  <input
                    type="search"
                    class="sim-search"
                    placeholder="Filter students (e.g. Aarav, Diya, X)..."
                    [value]="studentQuery()"
                    (input)="studentQuery.set($any($event.target).value)"
                    aria-label="Filter simulated students" />
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Directory Preview</div>
                  @for (s of filteredStudents(); track s.id) {
                    <div class="sim-row">
                      <span><strong class="tabular-nums">{{ s.id }}</strong> · {{ s.name }}</span>
                      <span class="mg-badge">{{ s.grade }}</span>
                      <span class="mg-badge mg-badge-success">{{ s.status }}</span>
                    </div>
                  }
                </div>
              </div>
            }
            @case ('attendance') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Attendance &amp; Leave · Fictional Demo</div>
                  <h3>Mark Class X-A attendance in seconds</h3>
                  <p class="panel-desc">Click any student status pill below to simulate morning roll call and see the live percentage update.</p>
                  <div class="stat-strip">
                    <div><strong class="tabular-nums">{{ presentCount() }} / {{ attendanceRows().length }}</strong><span>Present</span></div>
                    <div><strong class="tabular-nums">{{ attendancePct() }}%</strong><span>Class Rate</span></div>
                  </div>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Class X-A · Morning Roll</div>
                  @for (row of attendanceRows(); track row.id) {
                    <div class="sim-row">
                      <span>{{ row.name }}</span>
                      <button
                        type="button"
                        class="mini-action"
                        [class.is-done]="row.present"
                        (click)="toggleAttendance(row.id)">
                        {{ row.present ? 'Present' : 'Absent' }}
                      </button>
                    </div>
                  }
                </div>
              </div>
            }
            @case ('academics') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Academics &amp; Curriculum · Fictional Demo</div>
                  <h3>Boards, subjects, and lesson completion in sync</h3>
                  <p class="panel-desc">Track syllabus coverage across CBSE, ICSE, IB, Cambridge, or State Board sections.</p>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Class X Syllabus Progress</div>
                  <div class="sim-row"><span>Mathematics</span><span class="mg-badge">42 / 48 lessons</span></div>
                  <div class="sim-row"><span>Science</span><span class="mg-badge">38 / 44 lessons</span></div>
                  <div class="sim-row"><span>English Literature</span><span class="mg-badge">40 / 42 lessons</span></div>
                  <div class="sim-row"><span>Social Science</span><span class="mg-badge">36 / 44 lessons</span></div>
                </div>
              </div>
            }
            @case ('finance') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Fees &amp; Finance · Fictional Demo</div>
                  <h3>Transparent fee collection and ledger reconciliation</h3>
                  <p class="panel-desc">Track installments, concessions, online/cash receipts, and pending dues without spreadsheet drift.</p>
                  <div class="stat-strip">
                    <div><strong class="tabular-nums">₹28.5L</strong><span>Collected YTD</span></div>
                    <div><strong class="tabular-nums">₹3.2L</strong><span>Pending</span></div>
                  </div>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Recent Simulated Receipts</div>
                  <div class="sim-row"><span>RCPT-7842 · Rohan Kumar</span><span class="tabular-nums">₹15,000</span><span class="mg-badge mg-badge-success">Paid</span></div>
                  <div class="sim-row"><span>RCPT-7843 · Meera Nair</span><span class="tabular-nums">₹18,500</span><span class="mg-badge mg-badge-success">Paid</span></div>
                  <div class="sim-row"><span>INV-9014 · Kabir Shah</span><span class="tabular-nums">₹12,000</span><span class="mg-badge mg-badge-warning">Due Dec 12</span></div>
                </div>
              </div>
            }
            @case ('learning') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">LMS &amp; Assessments · Fictional Demo</div>
                  <h3>Homework, quizzes, rubrics, and report cards</h3>
                  <p class="panel-desc">Keep assignments, grading rubrics, and Term II exam schedules in one connected workspace.</p>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Active Classwork</div>
                  <div class="sim-row"><span>Algebra Problem Set #4</span><span class="mg-badge">31 / 34 submitted</span></div>
                  <div class="sim-row"><span>Physics Lab Rubric</span><span class="mg-badge mg-badge-success">Graded</span></div>
                  <div class="sim-row"><span>Term II Exam Blueprint</span><span class="mg-badge">Scheduled Dec 10</span></div>
                </div>
              </div>
            }
            @case ('communication') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Communication · Fictional Demo</div>
                  <h3>Circulars with read receipts and PTM scheduling</h3>
                  <p class="panel-desc">Reach parents across in-app, email, SMS, or WhatsApp templates with clear delivery logs.</p>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">Recent School Circulars</div>
                  <div class="sim-row"><span>PTM — Dec 5 Schedule</span><span class="mg-badge mg-badge-success">94% read</span></div>
                  <div class="sim-row"><span>Term II Exam Guidelines</span><span class="mg-badge">Sent to Grades IX–XII</span></div>
                  <div class="sim-row"><span>Annual Sports Day Consent</span><span class="mg-badge mg-badge-warning">18 pending</span></div>
                </div>
              </div>
            }
            @case ('ai') {
              <div class="panel-grid">
                <div>
                  <div class="panel-eyebrow">Mindgeek AI · Fictional Demo</div>
                  <h3>Helpful drafts with mandatory human review</h3>
                  <p class="panel-desc">Summarize attendance, draft parent circulars, or prepare lesson plans inside tenant and role boundaries.</p>
                </div>
                <div class="sim-table-box">
                  <div class="sim-box-title">AI Draft Output (Editable)</div>
                  <p class="ai-snippet">
                    “Summary for Dec 2: Overall attendance is 96.4% across 1,248 students. Grade VIII-B is at 91.2% with 3 excused medical leaves.”
                  </p>
                  <span class="mg-badge mg-badge-warning">Human review required before sending</span>
                </div>
              </div>
            }
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .hero-frame {
      padding: 0;
      overflow: hidden;
      box-shadow: var(--shadow-elevated);
    }
    .frame-topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: var(--bg-surface-alt);
      border-bottom: 1px solid var(--border-subtle);
    }
    .frame-dots {
      display: flex;
      gap: 6px;
    }
    .frame-dots span {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--border-strong);
    }
    .frame-school {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .campus-pills {
      display: flex;
      gap: 0.25rem;
    }
    .campus-pill {
      font-size: 0.72rem;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      cursor: pointer;
    }
    .campus-pill.is-active {
      background: var(--accent-primary);
      color: #fff;
      border-color: var(--accent-primary);
    }
    .hero-dash-body {
      padding: 1.15rem;
      display: grid;
      gap: 1rem;
    }
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
    .kpi-box {
      padding: 0.85rem;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      background: var(--bg-canvas);
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }
    .kpi-label {
      font-size: 0.74rem;
      color: var(--text-secondary);
    }
    .kpi-val {
      font-size: 1.35rem;
      font-weight: 600;
      color: var(--text-primary);
    }
    .kpi-sub {
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .text-success {
      color: var(--status-success);
    }
    .hero-split {
      display: grid;
      gap: 0.75rem;
    }
    .donut-card, .events-card {
      padding: 0.9rem;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      background: var(--bg-canvas);
    }
    .mini-title {
      font-size: 0.78rem;
      font-weight: 600;
      margin-bottom: 0.65rem;
      color: var(--text-secondary);
    }
    .donut-row {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .donut-svg-wrap {
      position: relative;
      width: 76px;
      height: 76px;
      flex-shrink: 0;
    }
    .donut-svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .donut-track {
      fill: none;
      stroke: var(--border-subtle);
      stroke-width: 8;
    }
    .donut-fill {
      fill: none;
      stroke: var(--accent-primary);
      stroke-width: 8;
      stroke-linecap: round;
      transition: stroke-dashoffset 450ms var(--ease-out);
    }
    .donut-center-val {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      font-size: 0.78rem;
      font-weight: 600;
    }
    .donut-legend {
      display: grid;
      gap: 0.3rem;
      font-size: 0.76rem;
      color: var(--text-secondary);
    }
    .dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 4px;
    }
    .dot-terra { background: var(--accent-primary); }
    .dot-muted { background: var(--border-strong); }
    .dot-pink { background: var(--brand-pink); }
    .event-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.45rem;
      font-size: 0.8rem;
    }
    .event-list li {
      display: flex;
      gap: 0.6rem;
      align-items: center;
    }
    .ev-date {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.15rem 0.45rem;
      border-radius: 5px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--accent-text);
      min-width: 52px;
      text-align: center;
    }
    .frame-footnote {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      padding: 0.65rem 1rem;
      border-top: 1px solid var(--border-subtle);
      font-size: 0.75rem;
      color: var(--text-secondary);
      background: var(--bg-surface);
    }

    /* Tabs variant */
    .tabs-shell {
      overflow: hidden;
    }
    .tabs-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: var(--bg-surface-alt);
      border-bottom: 1px solid var(--border-subtle);
    }
    .tablist {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    .tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.48rem 0.8rem;
      border-radius: var(--radius-sm);
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-secondary);
      font-size: 0.84rem;
      font-weight: 500;
      cursor: pointer;
    }
    .tab-btn:hover {
      background: var(--bg-surface);
      color: var(--text-primary);
    }
    .tab-btn.is-active {
      background: var(--bg-surface);
      color: var(--accent-text);
      border-color: var(--border-subtle);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }
    .reset-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.78rem;
      padding: 0.4rem 0.7rem;
      border-radius: 6px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      cursor: pointer;
    }
    .tab-panel {
      padding: clamp(1.25rem, 3vw, 2rem);
    }
    .panel-grid {
      display: grid;
      gap: 1.75rem;
      align-items: start;
    }
    .panel-eyebrow {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--accent-text);
      margin-bottom: 0.4rem;
    }
    .panel-grid h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    .panel-desc {
      color: var(--text-secondary);
      font-size: 0.94rem;
    }
    .stat-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-top: 1.25rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-subtle);
    }
    .stat-strip > div {
      display: flex;
      flex-direction: column;
    }
    .stat-strip strong {
      font-size: 1.2rem;
    }
    .stat-strip span {
      font-size: 0.78rem;
      color: var(--text-secondary);
    }
    .sim-table-box {
      background: var(--bg-canvas);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1rem;
      display: grid;
      gap: 0.65rem;
    }
    .sim-box-title {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-secondary);
      margin-bottom: 0.2rem;
    }
    .sim-row, .approval-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.55rem 0.65rem;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      font-size: 0.85rem;
    }
    .approval-row > div {
      display: flex;
      flex-direction: column;
    }
    .approval-row span {
      font-size: 0.75rem;
      color: var(--text-secondary);
    }
    .mini-action {
      padding: 0.3rem 0.65rem;
      border-radius: 6px;
      font-size: 0.76rem;
      font-weight: 600;
      border: 1px solid var(--border-strong);
      background: var(--bg-surface-alt);
      color: var(--text-primary);
      cursor: pointer;
    }
    .mini-action.is-done {
      background: var(--status-success-bg);
      color: var(--status-success);
      border-color: transparent;
    }
    .sim-search {
      margin-top: 1rem;
      width: 100%;
      padding: 0.6rem 0.85rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg-canvas);
      color: var(--text-primary);
      font-size: 0.9rem;
    }
    .ai-snippet {
      font-size: 0.88rem;
      line-height: 1.55;
      color: var(--text-primary);
      background: var(--bg-surface);
      padding: 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--border-subtle);
    }

    @media (min-width: 640px) {
      .kpi-row {
        grid-template-columns: repeat(4, 1fr);
      }
      .hero-split {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (min-width: 860px) {
      .panel-grid {
        grid-template-columns: 1fr 1.15fr;
      }
    }
  `]
})
export class DashboardPreviewComponent {
  @Input() variant: 'hero' | 'tabs' = 'hero';

  readonly RotateCcw = RotateCcw;
  readonly campuses = ['All Campuses', 'Main K-12', 'Early Years'] as const;
  readonly selectedCampus = signal<(typeof this.campuses)[number]>('All Campuses');

  readonly heroMetrics = computed(() => {
    switch (this.selectedCampus()) {
      case 'Main K-12':
        return { students: '984', staff: '68', attendance: '96.8%', fees: '₹20.4L', outstanding: '₹2.4L', feePct: 89.5, apps: 34 };
      case 'Early Years':
        return { students: '264', staff: '18', attendance: '94.9%', fees: '₹4.4L', outstanding: '₹0.8L', feePct: 84.6, apps: 14 };
      default:
        return { students: '1,248', staff: '86', attendance: '96.4%', fees: '₹24.8L', outstanding: '₹3.2L', feePct: 88.6, apps: 48 };
    }
  });

  readonly tabs: Array<{ id: TabId; label: string; icon: any }> = [
    { id: 'overview', label: 'Overview', icon: GraduationCap },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'academics', label: 'Academics', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle2 },
    { id: 'finance', label: 'Finance', icon: CreditCard },
    { id: 'learning', label: 'Learning', icon: Calendar },
    { id: 'communication', label: 'Communication', icon: Bell },
    { id: 'ai', label: 'AI', icon: Sparkles },
  ];

  readonly activeTab = signal<TabId>('overview');
  readonly studentQuery = signal('');

  private readonly initialApprovals = [
    { id: 1, title: 'Term II Exam Schedule', meta: 'Submitted by Academic Coordinator', approved: false },
    { id: 2, title: 'Sibling Fee Concession #104', meta: 'Accounts review completed', approved: true },
    { id: 3, title: 'Dec 18 Sports Day Circular', meta: 'Ready for parent dispatch', approved: false },
  ];
  readonly approvals = signal(this.initialApprovals.map((a) => ({ ...a })));

  private readonly demoStudents = [
    { id: 'ADM1001', name: 'Aarav Menon', grade: 'Class X - A', status: 'Active' },
    { id: 'ADM1002', name: 'Diya Nair', grade: 'Class X - A', status: 'Active' },
    { id: 'ADM1003', name: 'Rohan Kumar', grade: 'Class IX - B', status: 'Active' },
    { id: 'ADM1004', name: 'Ananya Rao', grade: 'Class VIII - A', status: 'Active' },
  ];

  readonly filteredStudents = computed(() => {
    const q = this.studentQuery().trim().toLowerCase();
    if (!q) return this.demoStudents;
    return this.demoStudents.filter(
      (s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.grade.toLowerCase().includes(q)
    );
  });

  private readonly initialAttendance = [
    { id: 1, name: 'Aarav Menon', present: true },
    { id: 2, name: 'Diya Nair', present: true },
    { id: 3, name: 'Kabir Sharma', present: false },
    { id: 4, name: 'Meera Iyer', present: true },
  ];
  readonly attendanceRows = signal(this.initialAttendance.map((r) => ({ ...r })));

  readonly presentCount = computed(() => this.attendanceRows().filter((r) => r.present).length);
  readonly attendancePct = computed(() =>
    Math.round((this.presentCount() / this.attendanceRows().length) * 100)
  );

  toggleApproval(id: number): void {
    this.approvals.update((rows) =>
      rows.map((r) => (r.id === id ? { ...r, approved: !r.approved } : r))
    );
  }

  toggleAttendance(id: number): void {
    this.attendanceRows.update((rows) =>
      rows.map((r) => (r.id === id ? { ...r, present: !r.present } : r))
    );
  }

  resetDemo(): void {
    this.activeTab.set('overview');
    this.studentQuery.set('');
    this.approvals.set(this.initialApprovals.map((a) => ({ ...a })));
    this.attendanceRows.set(this.initialAttendance.map((r) => ({ ...r })));
  }
}
