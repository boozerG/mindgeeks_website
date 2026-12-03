import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-contact',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Contact</span>
            <h1 class="page-h1">Connect with the Mindgeek team.</h1>
          </div>
          <img src="/assets/gifs/brainy-welcome.gif" alt="Mindgeek mascot waving" width="92" height="92" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">Choose the right channel for sales, product demos, support, partnerships, or integrations.</p>

        <div class="contact-grid">
          <div class="mg-card c-card">
            <h2>Product Demos &amp; Sales</h2>
            <p>Request a walkthrough tailored to your school's curriculum, campus count, and rollout timeline.</p>
            @if (biz.config().salesEmail) {
              <a [href]="'mailto:' + biz.config().salesEmail" class="c-link">{{ biz.config().salesEmail }}</a>
            }
            <a routerLink="/demo" class="mg-btn mg-btn-primary" style="margin-top: 0.75rem;">{{ biz.demoCtaLabel() }}</a>
          </div>

          <div class="mg-card c-card">
            <h2>WhatsApp &amp; Direct Support</h2>
            <p>Message our team directly on WhatsApp for quick demo questions, onboarding, or partnerships.</p>
            @if (biz.config().whatsappNumber) {
              <a
                [href]="'https://wa.me/' + biz.config().whatsappNumber"
                target="_blank"
                rel="noopener noreferrer"
                class="mg-btn mg-btn-secondary">
                Chat on WhatsApp (+91 9361015476)
              </a>
            }
            @if (biz.config().supportEmail) {
              <a [href]="'mailto:' + biz.config().supportEmail" class="c-link">{{ biz.config().supportEmail }}</a>
            }
            @if (biz.config().phone) {
              <p class="meta">Phone: {{ biz.config().phone }}</p>
            }
            @if (biz.config().officeAddress) {
              <p class="meta">Office: {{ biz.config().officeAddress }}</p>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 620px; }
    .contact-grid { display: grid; gap: 1.25rem; margin-top: 2.25rem; }
    .c-card { padding: 1.75rem; display: flex; flex-direction: column; gap: 0.65rem; align-items: flex-start; }
    .c-card h2 { font-size: 1.35rem; }
    .c-card p { font-size: 0.92rem; color: var(--text-secondary); }
    .c-link { color: var(--accent-text); font-weight: 600; }
    .meta { font-size: 0.86rem; }
    @media (min-width: 768px) { .contact-grid { grid-template-columns: 1fr 1fr; } }
  `]
})
export class ContactComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  ngOnInit(): void {
    this.seo.setPage('Contact', 'Contact Mindgeek for demos, sales, support, and partnerships.', '/contact');
  }
}
