import { Component, OnInit, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Check, LucideAngularModule } from 'lucide-angular';
import { MINDGEEK_MODULES } from '../../data/modules.data';
import { MINDGEEK_SOLUTIONS } from '../../data/solutions.data';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-solution-detail',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <a routerLink="/solutions" class="back-link">← All solutions</a>
        @if (sol(); as s) {
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
            <div>
              <span class="mg-eyebrow">{{ s.kind === 'role' ? 'Role Solution' : 'Institution Solution' }}</span>
              <h1 class="page-h1">{{ s.title }}</h1>
            </div>
            <img src="/assets/gifs/owl-scholar.gif" alt="Animated owl scholar" width="92" height="92" style="object-fit: contain; flex-shrink: 0;" />
          </div>
          <p class="page-lead">{{ s.summary }}</p>

          <div class="detail-grid">
            <div class="mg-card box">
              <h2>Common Friction</h2>
              <ul class="plain-list">
                @for (p of s.painPoints; track p) {
                  <li>{{ p }}</li>
                }
              </ul>
              <h2 style="margin-top: 1.75rem;">With Mindgeek</h2>
              <ul class="check-list">
                @for (o of s.outcomes; track o) {
                  <li><lucide-icon [img]="Check" [size]="16"></lucide-icon><span>{{ o }}</span></li>
                }
              </ul>
            </div>

            <div class="mg-card box">
              <div class="preview-title">{{ s.previewHeadline }}</div>
              <div class="preview-rows">
                @for (item of s.previewItems; track item.label) {
                  <div class="p-row">
                    <span>{{ item.label }}</span>
                    <strong class="tabular-nums">{{ item.value }}</strong>
                  </div>
                }
              </div>
              <a routerLink="/demo" class="mg-btn mg-btn-primary" style="margin-top: 1.25rem; width: 100%;">
                {{ biz.demoCtaLabel() }}
              </a>
            </div>
          </div>

          <div class="mods-block">
            <h2>Key Modules</h2>
            <div class="mods-grid">
              @for (m of featuredMods(); track m.slug) {
                <a [routerLink]="['/features', m.slug]" class="mg-card mod-link-card">
                  <strong>{{ m.name }}</strong>
                  <span>{{ m.summary }}</span>
                </a>
              }
            </div>
          </div>
        } @else {
          <div class="mg-card box">
            <h1>Solution not found</h1>
            <a routerLink="/solutions" class="mg-btn mg-btn-primary" style="margin-top: 1rem;">Browse solutions</a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .back-link { display: inline-block; font-size: 0.88rem; color: var(--accent-text); margin-bottom: 1.25rem; font-weight: 500; }
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.45rem; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 720px; font-size: 1.05rem; }
    .detail-grid { display: grid; gap: 1.25rem; margin-top: 2.25rem; }
    .box { padding: 1.75rem; }
    .box h2 { font-size: 1.3rem; margin-bottom: 0.75rem; }
    .plain-list { margin: 0; padding-left: 1.2rem; display: grid; gap: 0.5rem; color: var(--text-secondary); }
    .check-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.65rem; }
    .check-list li { display: flex; gap: 0.5rem; align-items: flex-start; }
    .check-list lucide-icon { color: var(--status-success); margin-top: 3px; }
    .preview-title { font-size: 0.78rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.85rem; }
    .preview-rows { display: grid; gap: 0.65rem; }
    .p-row { display: flex; justify-content: space-between; padding: 0.75rem 0.9rem; border-radius: var(--radius-sm); background: var(--bg-canvas); border: 1px solid var(--border-subtle); font-size: 0.9rem; }
    .mods-block { margin-top: 3rem; }
    .mods-block h2 { font-size: 1.45rem; margin-bottom: 1rem; }
    .mods-grid { display: grid; gap: 1rem; }
    .mod-link-card { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.35rem; }
    .mod-link-card span { font-size: 0.86rem; color: var(--text-secondary); }
    @media (min-width: 768px) {
      .detail-grid { grid-template-columns: 1.2fr 1fr; }
      .mods-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class SolutionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);
  readonly Check = Check;

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')));
  readonly sol = computed(() => MINDGEEK_SOLUTIONS.find((s) => s.slug === this.slug()));
  readonly featuredMods = computed(() => {
    const s = this.sol();
    if (!s) return [];
    return MINDGEEK_MODULES.filter((m) => s.featuredModules.includes(m.slug));
  });

  ngOnInit(): void {
    const s = this.sol();
    this.seo.setPage(s ? s.title : 'Solution', s ? s.summary : 'Mindgeek solution details', `/solutions/${this.slug()}`);
  }
}
