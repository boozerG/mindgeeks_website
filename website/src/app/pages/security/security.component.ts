import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-security',
  standalone: true,
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Security &amp; Privacy Architecture</span>
            <h1 class="page-h1">Built for school data stewardship.</h1>
          </div>
          <img src="/assets/gifs/security-shield.gif" alt="Animated security shield" width="96" height="96" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          We describe our architectural security design transparently and do not claim third-party certifications until formally audited and verified.
        </p>

        <div class="sec-grid">
          <div class="mg-card s-card">
            <h3>Multi-Tenant Data Isolation</h3>
            <p>Each school's records, configuration, and files are scoped by tenant boundaries with zero cross-tenant exposure.</p>
          </div>
          <div class="mg-card s-card">
            <h3>Role &amp; Field-Level Access</h3>
            <p>Server-enforced permissions across 25+ school roles, with strict isolation for medical and safeguarding records.</p>
          </div>
          <div class="mg-card s-card">
            <h3>Immutable Financial Audit Trails</h3>
            <p>Fee receipts, concessions, refunds, and ledger adjustments are logged with actor, timestamp, and approval history.</p>
          </div>
          <div class="mg-card s-card">
            <h3>Privacy-Aligned Design</h3>
            <p>Consent, retention schedules, and data minimization designed around India DPDP, GDPR, and FERPA principles.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 680px; }
    .sec-grid { display: grid; gap: 1rem; margin-top: 2.25rem; }
    .s-card { padding: 1.5rem; }
    .s-card h3 { font-size: 1.2rem; margin-bottom: 0.45rem; }
    .s-card p { font-size: 0.92rem; color: var(--text-secondary); }
    @media (min-width: 768px) { .sec-grid { grid-template-columns: repeat(2, 1fr); } }
  `]
})
export class SecurityComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage('Security & Privacy', 'Mindgeek security architecture and data privacy principles.', '/security');
  }
}
