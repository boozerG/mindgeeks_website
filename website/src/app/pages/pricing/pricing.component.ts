import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Check, LucideAngularModule } from 'lucide-angular';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-pricing',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Pricing &amp; Plans</span>
            <h1 class="page-h1">Structured for single schools and growing networks.</h1>
          </div>
          <img src="/assets/gifs/calendar-demo.gif" alt="Animated calendar" width="92" height="92" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          @if (biz.hasPricing()) {
            Transparent per-campus plans with optional add-on modules.
          } @else {
            Pricing proposals are tailored to your student strength, campus count, and selected modules. Contact our team for an approved proposal.
          }
        </p>
        <div style="margin-top: 1.25rem;">
          <a href="/assets/Mindgeek-ERP-Proposal.pdf" target="_blank" rel="noopener noreferrer" download="Mindgeek-ERP-Proposal.pdf" class="mg-btn mg-btn-secondary">
            Download ERP Proposal (PDF)
          </a>
        </div>

        <div class="plans-grid">
          <div class="mg-card plan-card">
            <span class="mg-badge">Single Campus</span>
            <h2>Essential</h2>
            <p class="plan-desc">Core SIS, admissions, attendance, academics, timetable, and parent/teacher portals.</p>
            <div class="plan-price">{{ biz.hasPricing() ? 'Configured in proposal' : 'Request pricing' }}</div>
            <ul class="plan-list">
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Admissions &amp; Student Profiles</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Attendance &amp; Timetable</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Parent &amp; Teacher Portals</li>
            </ul>
            <a routerLink="/demo" class="mg-btn mg-btn-secondary">Request Essential proposal</a>
          </div>

          <div class="mg-card plan-card plan-featured">
            <span class="mg-badge">Most Comprehensive</span>
            <h2>Professional</h2>
            <p class="plan-desc">Full K-12 suite adding examinations, LMS, fees &amp; finance, HR/payroll, and library.</p>
            <div class="plan-price">{{ biz.hasPricing() ? 'Configured in proposal' : 'Request pricing' }}</div>
            <ul class="plan-list">
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Everything in Essential</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Examinations, LMS &amp; Report Cards</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Fees, Finance &amp; HR/Payroll</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Approvals &amp; Custom Templates</li>
            </ul>
            <a routerLink="/demo" class="mg-btn mg-btn-primary">Request Professional proposal</a>
          </div>

          <div class="mg-card plan-card">
            <span class="mg-badge">Networks &amp; Residential</span>
            <h2>Enterprise</h2>
            <p class="plan-desc">Multi-campus governance, Mindgeek AI, hostel, transport, no-code studio, and API access.</p>
            <div class="plan-price">{{ biz.hasPricing() ? 'Configured in proposal' : 'Request pricing' }}</div>
            <ul class="plan-list">
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Everything in Professional</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Multi-Campus Isolation &amp; Analytics</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> Mindgeek AI &amp; No-Code Studio</li>
              <li><lucide-icon [img]="Check" [size]="16"></lucide-icon> API Keys, Webhooks &amp; Migration</li>
            </ul>
            <a routerLink="/demo" class="mg-btn mg-btn-secondary">Request Enterprise proposal</a>
          </div>
        </div>

        <div class="calc-box mg-card">
          <div>
            <span class="mg-eyebrow">Optional Planning Estimator</span>
            <h2>Estimate administrative hours saved</h2>
            <p class="calc-note">
              Illustrative estimate based strictly on your own inputs (<code>weeklyHours × automationFraction</code>). Actual outcomes depend on school workflows and adoption.
            </p>
            <div class="calc-inputs">
              <label>
                Weekly manual admin hours ({{ weeklyHours() }}h)
                <input type="range" min="5" max="80" [value]="weeklyHours()" (input)="weeklyHours.set(+$any($event.target).value)" />
              </label>
              <label>
                Estimated workflow automation share ({{ Math.round(fraction() * 100) }}%)
                <input type="range" min="10" max="60" step="5" [value]="Math.round(fraction() * 100)" (input)="fraction.set(+$any($event.target).value / 100)" />
              </label>
            </div>
          </div>
          <div class="calc-results mg-card-alt">
            <div><span>Estimated weekly</span><strong class="tabular-nums">{{ estWeekly() }} hrs</strong></div>
            <div><span>Estimated monthly (× 52/12)</span><strong class="tabular-nums">{{ estMonthly() }} hrs</strong></div>
            <div><span>Estimated annual (× 52)</span><strong class="tabular-nums">{{ estAnnual() }} hrs</strong></div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; max-width: 720px; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 660px; }
    .plans-grid { display: grid; gap: 1.25rem; margin-top: 2.5rem; }
    .plan-card { padding: 1.75rem; display: flex; flex-direction: column; gap: 0.75rem; }
    .plan-featured { border-color: var(--accent-primary); box-shadow: var(--shadow-elevated); }
    .plan-card h2 { font-size: 1.55rem; }
    .plan-desc { font-size: 0.9rem; color: var(--text-secondary); }
    .plan-price { font-family: var(--font-display); font-size: 1.35rem; font-weight: 600; padding-block: 0.5rem; border-block: 1px solid var(--border-subtle); }
    .plan-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.55rem; flex: 1; font-size: 0.9rem; }
    .plan-list li { display: flex; gap: 0.5rem; align-items: flex-start; }
    .plan-list lucide-icon { color: var(--status-success); margin-top: 3px; }
    .calc-box { margin-top: 3rem; padding: clamp(1.5rem, 3vw, 2.25rem); display: grid; gap: 2rem; align-items: center; }
    .calc-box h2 { font-size: 1.5rem; margin-top: 0.4rem; }
    .calc-note { font-size: 0.86rem; color: var(--text-secondary); margin-top: 0.4rem; }
    .calc-inputs { display: grid; gap: 1rem; margin-top: 1.25rem; }
    .calc-inputs label { display: grid; gap: 0.4rem; font-size: 0.88rem; font-weight: 500; }
    .calc-inputs input[type='range'] { accent-color: var(--accent-primary); }
    .calc-results { padding: 1.25rem; display: grid; gap: 0.85rem; }
    .calc-results > div { display: flex; justify-content: space-between; align-items: center; font-size: 0.92rem; }
    .calc-results strong { font-size: 1.25rem; color: var(--accent-text); }
    @media (min-width: 860px) {
      .plans-grid { grid-template-columns: repeat(3, 1fr); }
      .calc-box { grid-template-columns: 1.25fr 1fr; }
    }
  `]
})
export class PricingComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);
  readonly Check = Check;
  readonly Math = Math;

  readonly weeklyHours = signal(20);
  readonly fraction = signal(0.3);

  readonly estWeekly = computed(() => Math.round(this.weeklyHours() * this.fraction() * 10) / 10);
  readonly estMonthly = computed(() => Math.round(this.estWeekly() * (52 / 12) * 10) / 10);
  readonly estAnnual = computed(() => Math.round(this.estWeekly() * 52));

  ngOnInit(): void {
    this.seo.setPage('Pricing', 'Configurable Mindgeek plans for schools and multi-campus networks.', '/pricing');
  }
}
