import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Layers,
  Lock,
  LucideAngularModule,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from 'lucide-angular';
import { AiShowcaseComponent } from '../../components/ai-showcase/ai-showcase.component';
import { DashboardPreviewComponent } from '../../components/dashboard-preview/dashboard-preview.component';
import { EcosystemDiagramComponent } from '../../components/ecosystem-diagram/ecosystem-diagram.component';
import { MobilePreviewsComponent } from '../../components/mobile-previews/mobile-previews.component';
import { RoleSelectorComponent } from '../../components/role-selector/role-selector.component';
import { MINDGEEK_FAQS } from '../../data/faq.data';
import { MINDGEEK_INTEGRATIONS } from '../../data/integrations.data';
import { RevealDirective } from '../../directives/reveal.directive';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-home',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    RevealDirective,
    DashboardPreviewComponent,
    AiShowcaseComponent,
    RoleSelectorComponent,
    EcosystemDiagramComponent,
    MobilePreviewsComponent,
  ],
  template: `
    <!-- 1. Editorial Hero -->
    <section class="hero-section">
      <div class="mg-container hero-grid">
        <div class="hero-copy">
          <div class="hero-brand-row">
            <img src="/assets/gifs/brainy-welcome.gif" alt="Mindgeek mascot waving" class="cartoon-gif hero-mascot" width="72" height="72" />
            <span class="mg-eyebrow">
              <span class="pink-dot mg-pulse-dot" aria-hidden="true"></span>
              The intelligent operating system for modern schools
            </span>
          </div>
          <h1>Great schools deserve smarter software.</h1>
          <p class="hero-lead">
            From admissions and academics to finance, communication and AI-powered insights, Mindgeek brings your entire school together in one intelligent, beautifully designed platform. Spend less time managing systems and more time shaping futures.
          </p>
          <div class="hero-ctas">
            <a routerLink="/demo" class="mg-btn mg-btn-primary">
              {{ biz.demoCtaLabel() }}
              <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
            </a>
            <a routerLink="/platform" class="mg-btn mg-btn-secondary">Explore the platform</a>
          </div>
          <p class="hero-subnote">
            Preschool · Primary &amp; Secondary · International · Residential · Multi-Campus
          </p>
        </div>

        <div class="hero-visual">
          <mg-dashboard-preview variant="hero"></mg-dashboard-preview>
        </div>
      </div>
    </section>

    <!-- 2. Value Pillars -->
    <section class="mg-section-sm pillars-band" mgReveal>
      <div class="mg-container">
        <div class="section-head-split">
          <div class="section-head-inline">
            <span class="mg-eyebrow">One platform. Every part of your school.</span>
            <h2>Designed for calm, connected school operations.</h2>
          </div>
          <img src="/assets/gifs/brainy-welcome.gif" alt="Mindgeek mascot waving" class="cartoon-gif cartoon-gif-md" width="110" height="110" />
        </div>
        <div class="pillars-grid">
          <div class="pillar-item" [mgReveal]="0">
            <lucide-icon [img]="Workflow" [size]="20"></lucide-icon>
            <h3>Simplify administration</h3>
            <p>Connect enquiries, student records, attendance, and fee ledgers so data is entered once and reused everywhere.</p>
          </div>
          <div class="pillar-item" [mgReveal]="90">
            <lucide-icon [img]="Sparkles" [size]="20"></lucide-icon>
            <h3>Empower educators</h3>
            <p>Give teachers fast attendance, rubric grading, lesson planning, and human-reviewed AI drafting tools.</p>
          </div>
          <div class="pillar-item" [mgReveal]="180">
            <lucide-icon [img]="Users" [size]="20"></lucide-icon>
            <h3>Connect families</h3>
            <p>Keep parents informed with multi-child portals, verified circulars, fee receipts, and structured messaging.</p>
          </div>
          <div class="pillar-item" [mgReveal]="270">
            <lucide-icon [img]="Layers" [size]="20"></lucide-icon>
            <h3>Improve decisions</h3>
            <p>Surface live attendance trends, fee collection, and campus comparisons with clear drill-downs and audit trails.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Interactive Product Tabs -->
    <section class="mg-section" mgReveal>
      <div class="mg-container">
        <div class="section-head">
          <span class="mg-eyebrow">Interactive Product Preview</span>
          <h2>Explore every core workflow hands-on.</h2>
          <p>Switch between modules below to interact with simulated school operations using fictional Greenwood International School data.</p>
        </div>
        <mg-dashboard-preview variant="tabs"></mg-dashboard-preview>
      </div>
    </section>

    <!-- 4. Feature Ecosystem Bento Grid -->
    <section class="mg-section bento-band" mgReveal>
      <div class="mg-container">
        <div class="section-head-split">
          <div class="split-with-gif">
            <img src="/assets/gifs/books-learn.gif" alt="Animated stack of books and graduation cap" class="cartoon-gif" width="96" height="96" loading="eager" />
            <div>
              <span class="mg-eyebrow">Feature Ecosystem</span>
              <h2>Built to replace a dozen disconnected tools.</h2>
            </div>
          </div>
          <a routerLink="/features" class="mg-btn mg-btn-secondary">
            Browse all 32+ modules
            <lucide-icon [img]="ArrowRight" [size]="15"></lucide-icon>
          </a>
        </div>

        <div class="bento-grid">
          <a routerLink="/features/admissions" class="bento-tile mg-card bento-span-2">
            <span class="mg-badge">Core · Pipeline</span>
            <h3>Admissions &amp; Enrollment</h3>
            <p>Online enquiries, custom application forms, entrance scoring, merit lists, waitlists, and one-click conversion to student records.</p>
            <span class="tile-link">Explore Admissions →</span>
          </a>

          <a routerLink="/features/examinations" class="bento-tile mg-card">
            <span class="mg-badge">Learn · Grading</span>
            <h3>Examinations &amp; Report Cards</h3>
            <p>Hall tickets, question banks, rubric &amp; GPA/CGPA grading, moderation gates, and branded PDFs.</p>
            <span class="tile-link">Explore Exams →</span>
          </a>

          <a routerLink="/features/finance" class="bento-tile mg-card">
            <span class="mg-badge">Pay · Accounting</span>
            <h3>Fees, Finance &amp; POS</h3>
            <p>Installments, concessions, partial payments, immutable ledgers, and Tally/Zoho export adapters.</p>
            <span class="tile-link">Explore Finance →</span>
          </a>

          <a routerLink="/features/timetable" class="bento-tile mg-card">
            <span class="mg-badge">Core · Scheduling</span>
            <h3>Timetable &amp; Substitutions</h3>
            <p>Drag-and-drop scheduling with room conflict detection and instant morning substitute suggestions.</p>
            <span class="tile-link">Explore Timetable →</span>
          </a>

          <a routerLink="/features/no-code-studio" class="bento-tile mg-card">
            <span class="mg-badge">Studio · Custom</span>
            <h3>No-Code Configuration</h3>
            <p>Custom fields, conditional forms, certificate templates, and versioned workflows with safe rollback.</p>
            <span class="tile-link">Explore Studio →</span>
          </a>

          <a routerLink="/features/hostel" class="bento-tile mg-card bento-span-2 bento-with-gif">
            <div>
              <span class="mg-badge">Campus · Residential</span>
              <h3>Hostel, Transport, Library &amp; Safeguarding</h3>
              <p>Room occupancy, gate passes, authorized pickup codes, allergy-linked cafeteria menus, and strictly isolated medical &amp; safeguarding records.</p>
              <span class="tile-link">Explore Campus Operations →</span>
            </div>
            <img src="/assets/gifs/school-bus.gif" alt="Animated school bus" class="cartoon-gif bus-gif" width="140" height="105" loading="eager" />
          </a>
        </div>
      </div>
    </section>

    <!-- 5. Mindgeek AI Showcase -->
    <section mgReveal>
      <mg-ai-showcase></mg-ai-showcase>
    </section>

    <!-- 6. Role Selector -->
    <section class="mg-section" mgReveal>
      <div class="mg-container">
        <div class="section-head">
          <span class="mg-eyebrow">Built For Every Role</span>
          <h2>One system, tailored to how each person works.</h2>
          <p>Select a role to preview how Mindgeek adapts permissions, workflows, and daily priorities.</p>
        </div>
        <mg-role-selector></mg-role-selector>
      </div>
    </section>

    <!-- 7. Connected Ecosystem Diagram -->
    <section class="mg-section alt-band" mgReveal>
      <div class="mg-container">
        <div class="section-head">
          <span class="mg-eyebrow">Connected Architecture</span>
          <h2>Twelve cohesive suites sharing one source of truth.</h2>
          <p>Click any proposed suite below to inspect how modules connect without manual syncing.</p>
        </div>
        <mg-ecosystem-diagram></mg-ecosystem-diagram>
      </div>
    </section>

    <!-- 8. Before / After Comparison -->
    <section class="mg-section" mgReveal>
      <div class="mg-container">
        <div class="section-head">
          <span class="mg-eyebrow">Operational Clarity</span>
          <h2>From fragmented spreadsheets to connected workflows.</h2>
        </div>

        <div class="compare-grid">
          <div class="compare-col mg-card-alt">
            <div class="compare-title">Before Mindgeek</div>
            <ul>
              <li><lucide-icon [img]="X" [size]="16"></lucide-icon> Enquiries, attendance, and fees tracked in separate spreadsheets</li>
              <li><lucide-icon [img]="X" [size]="16"></lucide-icon> Manual re-entry of admitted students across academic and transport lists</li>
              <li><lucide-icon [img]="X" [size]="16"></lucide-icon> Informal parent chat groups with no audit trail or read receipts</li>
              <li><lucide-icon [img]="X" [size]="16"></lucide-icon> Days spent compiling branch reports before leadership reviews</li>
            </ul>
          </div>

          <div class="compare-col mg-card compare-after">
            <div class="compare-title text-accent">With Mindgeek</div>
            <ul>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Unified student record shared across admissions, LMS, fees, and transport</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Configurable multi-step approvals and immutable financial audit logs</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Structured circulars, PTM scheduling, and multi-child parent portals</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Live KPIs and human-reviewed AI summaries scoped to each role</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Mobile Previews -->
    <section class="mg-section alt-band" mgReveal>
      <div class="mg-container">
        <mg-mobile-previews></mg-mobile-previews>
      </div>
    </section>

    <!-- 10. Security, Integrations & Onboarding -->
    <section class="mg-section" mgReveal>
      <div class="mg-container trust-grid">
        <div class="mg-card trust-card">
          <lucide-icon [img]="Lock" [size]="22"></lucide-icon>
          <span class="mg-eyebrow">Security &amp; Privacy</span>
          <h3>Architected for school data stewardship</h3>
          <p>
            Strict multi-tenant isolation, role- and field-level permissions, isolated safeguarding &amp; medical records, and immutable financial audit trails—designed with India DPDP, GDPR, and FERPA principles in mind.
          </p>
          <a routerLink="/security" class="tile-link">Read security architecture →</a>
        </div>

        <div class="mg-card trust-card">
          <lucide-icon [img]="ShieldCheck" [size]="22"></lucide-icon>
          <span class="mg-eyebrow">Integrations Directory</span>
          <h3>Connects with the tools schools rely on</h3>
          <p>
            Extensible adapters for Razorpay, UPI, Stripe, Google Workspace, Microsoft 365, WhatsApp Business, Tally, and Zoho Books—with transparent availability statuses.
          </p>
          <div class="mini-int-list">
            @for (item of previewIntegrations; track item.id) {
              <span class="mg-badge">{{ item.name }} · {{ item.defaultStatus }}</span>
            }
          </div>
          <a routerLink="/integrations" class="tile-link">View all integrations →</a>
        </div>
      </div>

      <div class="mg-container onboarding-wrap">
        <div class="section-head-inline">
          <span class="mg-eyebrow">Implementation &amp; Onboarding</span>
          <h2>A structured path from legacy data to launch.</h2>
        </div>
        <div class="steps-grid">
          <div class="step-box mg-card">
            <span class="step-num">01</span>
            <h4>Discover</h4>
            <p>Map your campuses, academic boards, fee structures, and approval policies.</p>
          </div>
          <div class="step-box mg-card">
            <span class="step-num">02</span>
            <h4>Configure</h4>
            <p>Set up roles, custom fields, certificate templates, and payment/messaging adapters.</p>
          </div>
          <div class="step-box mg-card">
            <span class="step-num">03</span>
            <h4>Migrate &amp; Train</h4>
            <p>Run CSV/XLSX dry-run imports with validation and role-based team walkthroughs.</p>
          </div>
          <div class="step-box mg-card">
            <span class="step-num">04</span>
            <h4>Launch</h4>
            <p>Go live with parent/teacher portals and ongoing support channels.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. Pricing Preview & FAQ -->
    <section class="mg-section alt-band" mgReveal>
      <div class="mg-container">
        <div class="pricing-preview mg-card">
          <div>
            <span class="mg-eyebrow">Flexible Plans</span>
            <h2>Essential, Professional &amp; Enterprise tiers.</h2>
            <p>
              Configured around your campus count, student strength, and optional modules like Mindgeek AI, Hostel, Transport, or Multi-Campus Control.
            </p>
          </div>
          <div class="pricing-actions">
            <a routerLink="/pricing" class="mg-btn mg-btn-primary">View plan structure</a>
            <a routerLink="/tour" class="mg-btn mg-btn-secondary">Try interactive tour</a>
          </div>
        </div>

        <div class="faq-block">
          <div class="section-head-inline">
            <span class="mg-eyebrow">Frequently Asked Questions</span>
            <h2>Common questions from school leaders.</h2>
          </div>
          <div class="faq-list">
            @for (faq of previewFaqs; track faq.question; let i = $index) {
              <div class="faq-item mg-card">
                <button
                  type="button"
                  class="faq-trigger"
                  [attr.aria-expanded]="openFaq() === i"
                  (click)="toggleFaq(i)">
                  <span>{{ faq.question }}</span>
                  <lucide-icon [img]="ChevronDown" [size]="18" [class.rotated]="openFaq() === i"></lucide-icon>
                </button>
                @if (openFaq() === i) {
                  <div class="faq-answer">{{ faq.answer }}</div>
                }
              </div>
            }
          </div>
          <a routerLink="/faq" class="tile-link" style="margin-top: 1rem; display: inline-block;">View all FAQs →</a>
        </div>
      </div>
    </section>

    <!-- 12. Final CTA -->
    <section class="mg-section final-cta" mgReveal>
      <div class="mg-container final-cta-inner">
        <img src="/assets/gifs/rocket-launch.gif" alt="Animated Mindgeek launch rocket" class="cartoon-gif cta-gif" width="112" height="112" loading="eager" />
        <span class="mg-eyebrow">Smarter schools. Brighter minds.</span>
        <h2>The future of school management starts here.</h2>
        <p>Schedule a tailored walkthrough of Mindgeek for your school or multi-campus group.</p>
        <div class="hero-ctas" style="justify-content: center;">
          <a routerLink="/demo" class="mg-btn mg-btn-primary">
            {{ biz.demoCtaLabel() }}
            <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
          </a>
          <a routerLink="/contact" class="mg-btn mg-btn-secondary">Contact our team</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      padding-block: clamp(3rem, 6vw, 5.5rem);
    }
    .hero-grid {
      display: grid;
      gap: 2.5rem;
      align-items: center;
    }
    .hero-brand-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .hero-mascot {
      border-radius: 14px;
    }
    .pink-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--brand-pink);
    }
    .hero-copy h1 {
      font-size: clamp(2.4rem, 5vw, 3.65rem);
      margin-top: 0.75rem;
      color: var(--text-primary);
    }
    .hero-lead {
      margin-top: 1.15rem;
      font-size: 1.08rem;
      line-height: 1.65;
      color: var(--text-secondary);
      max-width: 560px;
    }
    .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      gap: 0.85rem;
      margin-top: 1.75rem;
    }
    .hero-subnote {
      margin-top: 1.15rem;
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .pillars-band {
      background: var(--bg-surface);
      border-block: 1px solid var(--border-subtle);
    }
    .section-head-inline h2, .section-head h2, .section-head-split h2 {
      font-size: clamp(1.75rem, 3.4vw, 2.45rem);
      margin-top: 0.45rem;
    }
    .section-head {
      max-width: 680px;
      margin-bottom: 2.25rem;
    }
    .section-head p {
      margin-top: 0.7rem;
      color: var(--text-secondary);
    }
    .section-head-split {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.25rem;
      margin-bottom: 2.25rem;
    }
    .pillars-grid {
      display: grid;
      gap: 1.75rem;
      margin-top: 2rem;
    }
    .pillar-item lucide-icon {
      color: var(--accent-primary);
      margin-bottom: 0.6rem;
    }
    .pillar-item h3 {
      font-size: 1.15rem;
      margin-bottom: 0.35rem;
    }
    .pillar-item p {
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    .bento-band, .alt-band {
      background: var(--bg-surface-alt);
      border-block: 1px solid var(--border-subtle);
    }
    .bento-grid {
      display: grid;
      gap: 1rem;
    }
    .bento-tile {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      transition: transform 180ms var(--ease-out), border-color 180ms var(--ease-out);
    }
    .bento-tile:hover {
      transform: translateY(-2px);
      border-color: var(--border-strong);
    }
    .bento-tile h3 {
      font-size: 1.3rem;
    }
    .bento-tile p {
      font-size: 0.92rem;
      color: var(--text-secondary);
      flex: 1;
    }
    .tile-link {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--accent-text);
    }

    .compare-grid {
      display: grid;
      gap: 1.25rem;
    }
    .compare-col {
      padding: 1.75rem;
    }
    .compare-after {
      border-color: var(--accent-primary);
    }
    .compare-title {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .text-accent {
      color: var(--accent-text);
    }
    .compare-col ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.75rem;
    }
    .compare-col li {
      display: flex;
      gap: 0.6rem;
      align-items: flex-start;
      font-size: 0.94rem;
    }
    .compare-col lucide-icon {
      margin-top: 3px;
      flex-shrink: 0;
    }

    .trust-grid {
      display: grid;
      gap: 1.25rem;
    }
    .trust-card {
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .trust-card lucide-icon {
      color: var(--accent-primary);
    }
    .trust-card h3 {
      font-size: 1.4rem;
    }
    .trust-card p {
      font-size: 0.94rem;
      color: var(--text-secondary);
    }
    .mini-int-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-block: 0.25rem;
    }

    .onboarding-wrap {
      margin-top: 3.5rem;
    }
    .steps-grid {
      display: grid;
      gap: 1rem;
      margin-top: 1.75rem;
    }
    .step-box {
      padding: 1.35rem;
    }
    .step-num {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--accent-text);
    }
    .step-box h4 {
      font-family: var(--font-display);
      font-size: 1.15rem;
      margin: 0.35rem 0;
    }
    .step-box p {
      font-size: 0.88rem;
      color: var(--text-secondary);
    }

    .pricing-preview {
      padding: clamp(1.5rem, 3.5vw, 2.25rem);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
    .pricing-preview h2 {
      font-size: 1.65rem;
      margin-top: 0.35rem;
    }
    .pricing-preview p {
      margin-top: 0.45rem;
      color: var(--text-secondary);
      max-width: 560px;
    }
    .pricing-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .faq-block {
      margin-top: 3.5rem;
    }
    .faq-list {
      display: grid;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    .faq-trigger {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 1.1rem 1.25rem;
      background: transparent;
      border: 0;
      text-align: left;
      font-size: 0.98rem;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
    }
    .faq-trigger lucide-icon {
      transition: transform 200ms var(--ease-out);
      flex-shrink: 0;
    }
    .faq-trigger lucide-icon.rotated {
      transform: rotate(180deg);
    }
    .faq-answer {
      padding: 0 1.25rem 1.15rem;
      font-size: 0.92rem;
      color: var(--text-secondary);
    }

    .final-cta-inner {
      text-align: center;
      max-width: 680px;
    }
    .cartoon-gif {
      object-fit: contain;
      flex-shrink: 0;
    }
    .split-with-gif {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .bento-with-gif {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 1.25rem;
    }
    .bento-with-gif > div {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .bus-gif {
      display: none;
    }
    .cta-gif {
      display: block;
      margin: 0 auto 0.75rem;
    }
    @media (min-width: 640px) {
      .bus-gif {
        display: block;
      }
    }
    .final-cta-inner h2 {
      font-size: clamp(2rem, 4vw, 2.85rem);
      margin-top: 0.5rem;
    }
    .final-cta-inner p {
      margin-top: 0.75rem;
      color: var(--text-secondary);
    }

    @media (min-width: 640px) {
      .pillars-grid, .steps-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .bento-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .compare-grid, .trust-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .hero-grid {
        grid-template-columns: 1fr 1.12fr;
      }
      .pillars-grid, .steps-grid {
        grid-template-columns: repeat(4, 1fr);
      }
      .bento-grid {
        grid-template-columns: repeat(4, 1fr);
      }
      .bento-span-2 {
        grid-column: span 2;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  readonly ArrowRight = ArrowRight;
  readonly Workflow = Workflow;
  readonly Sparkles = Sparkles;
  readonly Users = Users;
  readonly Layers = Layers;
  readonly Check = Check;
  readonly X = X;
  readonly Lock = Lock;
  readonly ShieldCheck = ShieldCheck;
  readonly ChevronDown = ChevronDown;

  readonly previewIntegrations = MINDGEEK_INTEGRATIONS.slice(0, 6);
  readonly previewFaqs = MINDGEEK_FAQS.slice(0, 4);
  readonly openFaq = signal<number | null>(0);

  ngOnInit(): void {
    this.seo.setPage(
      'Mindgeek — Smarter schools. Brighter minds.',
      'The intelligent operating system for modern schools. Unify admissions, academics, finance, communication, and human-reviewed AI.',
      '/'
    );
  }

  toggleFaq(index: number): void {
    this.openFaq.update((curr) => (curr === index ? null : index));
  }
}
