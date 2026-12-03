import { Component, OnInit, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Check, LucideAngularModule } from 'lucide-angular';
import { MINDGEEK_MODULES } from '../../data/modules.data';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-feature-detail',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <a routerLink="/features" class="back-link">← All modules</a>

        @if (mod(); as m) {
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem;">
            <div class="detail-header">
              <div class="badges">
                <span class="mg-badge">{{ m.suite }} Suite</span>
                <span class="mg-badge">{{ m.category }}</span>
                <span class="mg-badge mg-badge-warning">Status: {{ biz.availabilityFor(m.slug) }}</span>
              </div>
              <h1>{{ m.name }}</h1>
              <p class="lead">{{ m.summary }}</p>
              <div class="cta-row">
                <a routerLink="/demo" class="mg-btn mg-btn-primary">{{ biz.demoCtaLabel() }}</a>
                <a routerLink="/tour" class="mg-btn mg-btn-secondary">Try interactive tour</a>
              </div>
            </div>
            <img [src]="gifForModule(m.slug)" alt="Animated module illustration" width="112" height="112" style="object-fit: contain; flex-shrink: 0;" />
          </div>

          <div class="detail-grid">
            <div class="mg-card detail-box">
              <h2>The Challenge</h2>
              <p>{{ m.problem }}</p>
              <h3>Designed For</h3>
              <div class="aud-list">
                @for (a of m.audience; track a) {
                  <span class="mg-badge">{{ a }}</span>
                }
              </div>
            </div>

            <div class="mg-card detail-box">
              <h2>Key Capabilities</h2>
              <ul class="cap-list">
                @for (b of m.benefits; track b) {
                  <li>
                    <lucide-icon [img]="Check" [size]="16"></lucide-icon>
                    <span>{{ b }}</span>
                  </li>
                }
              </ul>
              <div class="metric-callout mg-card-alt">
                <span>{{ m.previewMetricLabel }}</span>
                <strong class="tabular-nums">{{ m.previewMetricValue }}</strong>
              </div>
            </div>
          </div>

          <div class="workflow-section mg-card">
            <h2>Core Workflow</h2>
            <div class="wf-steps">
              @for (w of m.workflows; track w; let i = $index) {
                <div class="wf-step">
                  <span class="wf-num">0{{ i + 1 }}</span>
                  <p>{{ w }}</p>
                </div>
              }
            </div>
          </div>

          @if (related().length > 0) {
            <div class="related-section">
              <h2>Connected Modules</h2>
              <div class="related-grid">
                @for (r of related(); track r.slug) {
                  <a [routerLink]="['/features', r.slug]" class="mg-card rel-card">
                    <strong>{{ r.name }}</strong>
                    <span>{{ r.summary }}</span>
                  </a>
                }
              </div>
            </div>
          }
        } @else {
          <div class="mg-card detail-box">
            <h1>Module not found</h1>
            <p>Browse our full module catalog to find the capability you are looking for.</p>
            <a routerLink="/features" class="mg-btn mg-btn-primary" style="margin-top: 1rem;">Browse modules</a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .back-link {
      display: inline-block;
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--accent-text);
      margin-bottom: 1.5rem;
    }
    .detail-header {
      max-width: 780px;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }
    .detail-header h1 {
      font-size: clamp(2rem, 4vw, 3rem);
    }
    .lead {
      margin-top: 0.85rem;
      font-size: 1.08rem;
      color: var(--text-secondary);
    }
    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    .detail-grid {
      display: grid;
      gap: 1.25rem;
      margin-top: 2.5rem;
    }
    .detail-box {
      padding: 1.75rem;
    }
    .detail-box h2 {
      font-size: 1.35rem;
      margin-bottom: 0.65rem;
    }
    .detail-box h3 {
      font-size: 1rem;
      margin-top: 1.5rem;
      margin-bottom: 0.6rem;
    }
    .detail-box p {
      color: var(--text-secondary);
    }
    .aud-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }
    .cap-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.65rem;
    }
    .cap-list li {
      display: flex;
      gap: 0.55rem;
      align-items: flex-start;
      font-size: 0.94rem;
    }
    .cap-list lucide-icon {
      color: var(--status-success);
      margin-top: 3px;
    }
    .metric-callout {
      margin-top: 1.25rem;
      padding: 0.9rem 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.88rem;
    }
    .workflow-section {
      margin-top: 1.25rem;
      padding: 1.75rem;
    }
    .workflow-section h2 {
      font-size: 1.35rem;
      margin-bottom: 1.25rem;
    }
    .wf-steps {
      display: grid;
      gap: 1rem;
    }
    .wf-step {
      padding: 1rem;
      border-radius: var(--radius-sm);
      background: var(--bg-canvas);
      border: 1px solid var(--border-subtle);
    }
    .wf-num {
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--accent-text);
    }
    .wf-step p {
      margin-top: 0.3rem;
      font-weight: 500;
      font-size: 0.92rem;
    }
    .related-section {
      margin-top: 3rem;
    }
    .related-section h2 {
      font-size: 1.45rem;
      margin-bottom: 1rem;
    }
    .related-grid {
      display: grid;
      gap: 1rem;
    }
    .rel-card {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .rel-card span {
      font-size: 0.86rem;
      color: var(--text-secondary);
    }
    @media (min-width: 768px) {
      .detail-grid {
        grid-template-columns: 1fr 1fr;
      }
      .wf-steps {
        grid-template-columns: repeat(4, 1fr);
      }
      .related-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `]
})
export class FeatureDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);
  readonly Check = Check;

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')));
  readonly mod = computed(() => MINDGEEK_MODULES.find((m) => m.slug === this.slug()));
  readonly related = computed(() => {
    const m = this.mod();
    if (!m) return [];
    return MINDGEEK_MODULES.filter((item) => m.relatedSlugs.includes(item.slug));
  });

  ngOnInit(): void {
    const m = this.mod();
    this.seo.setPage(m ? m.name : 'Module', m ? m.summary : 'Mindgeek module details', `/features/${this.slug()}`);
  }

  gifForModule(slug: string): string {
    if (slug.includes('ai')) return '/assets/gifs/ai-spark.gif';
    if (slug.includes('transport') || slug.includes('hostel') || slug.includes('front-office')) return '/assets/gifs/school-bus.gif';
    if (slug.includes('governance') || slug.includes('health')) return '/assets/gifs/security-shield.gif';
    return '/assets/gifs/books-learn.gif';
  }
}
