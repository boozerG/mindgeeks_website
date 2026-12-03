import { Component, OnInit, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

const TITLES: Record<string, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  cookies: 'Cookie Policy',
  accessibility: 'Accessibility Statement',
  'responsible-ai': 'Responsible AI Principles',
};

@Component({
  selector: 'mg-legal',
  standalone: true,
  template: `
    <section class="mg-section">
      <div class="mg-container legal-wrap">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-badge mg-badge-warning">
              {{ biz.config().legalContentApproved ? 'Approved Policy' : 'Draft — Pending Legal Review' }}
            </span>
            <h1>{{ heading() }}</h1>
          </div>
          <img src="/assets/gifs/security-shield.gif" alt="Animated policy shield" width="80" height="80" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <div class="mg-card legal-box">
          <p>
            This page is a structured placeholder for <strong>{{ heading() }}</strong>. Final legal text will be published once <code>legalContentApproved</code> and <code>legalEntity</code> are confirmed in <code>business-config.json</code>.
          </p>
          <p>
            Entity: {{ biz.config().legalEntity || 'Pending configuration' }}
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .legal-wrap { max-width: 760px; }
    h1 { font-size: clamp(2rem, 4vw, 2.75rem); margin-top: 0.75rem; margin-bottom: 1.5rem; }
    .legal-box { padding: 1.75rem; display: grid; gap: 1rem; color: var(--text-secondary); }
  `]
})
export class LegalComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  private readonly type = toSignal(this.route.paramMap.pipe(map((p) => p.get('type') ?? 'privacy')));
  readonly heading = computed(() => TITLES[this.type() ?? 'privacy'] ?? 'Legal Information');

  ngOnInit(): void {
    this.seo.setPage(this.heading(), `${this.heading()} for Mindgeek.`, `/legal/${this.type()}`);
  }
}
