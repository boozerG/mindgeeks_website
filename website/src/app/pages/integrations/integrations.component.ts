import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MINDGEEK_INTEGRATIONS } from '../../data/integrations.data';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-integrations',
  standalone: true,
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Integrations Directory</span>
            <h1 class="page-h1">Extensible adapters for your school ecosystem.</h1>
          </div>
          <img src="/assets/gifs/ai-spark.gif" alt="Animated Mindgeek spark" width="92" height="92" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          Each connector shows its current status (Available, Beta, Planned, or Custom) without implying unverified partnerships.
        </p>

        <div class="cat-row">
          @for (c of categories; track c) {
            <button type="button" class="pill" [class.is-active]="selectedCat() === c" (click)="selectedCat.set(c)">{{ c }}</button>
          }
        </div>

        <div class="int-grid">
          @for (item of filtered(); track item.id) {
            <div class="mg-card int-card">
              <div class="int-top">
                <span class="mg-badge">{{ item.category }}</span>
                <span class="mg-badge" [class.mg-badge-success]="statusFor(item.id, item.defaultStatus) === 'Available'">
                  {{ statusFor(item.id, item.defaultStatus) }}
                </span>
              </div>
              <h2>{{ item.name }}</h2>
              <p>{{ item.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 680px; }
    .cat-row { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-block: 2rem; }
    .pill { padding: 0.45rem 0.9rem; border-radius: 999px; border: 1px solid var(--border-subtle); background: var(--bg-surface); color: var(--text-secondary); cursor: pointer; font-size: 0.84rem; }
    .pill.is-active { background: var(--accent-primary); border-color: var(--accent-primary); color: #fff; }
    .int-grid { display: grid; gap: 1rem; }
    .int-card { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.55rem; }
    .int-top { display: flex; justify-content: space-between; gap: 0.5rem; }
    .int-card h2 { font-size: 1.2rem; }
    .int-card p { font-size: 0.9rem; color: var(--text-secondary); }
    @media (min-width: 640px) { .int-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .int-grid { grid-template-columns: repeat(3, 1fr); } }
  `]
})
export class IntegrationsComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly biz = inject(BusinessConfigService);

  readonly categories = ['All', 'Payments', 'Communication', 'Identity & Workspace', 'Learning & Video', 'Accounting', 'Campus Hardware'];
  readonly selectedCat = signal('All');

  readonly filtered = computed(() => {
    const c = this.selectedCat();
    return c === 'All' ? MINDGEEK_INTEGRATIONS : MINDGEEK_INTEGRATIONS.filter((i) => i.category === c);
  });

  ngOnInit(): void {
    this.seo.setPage('Integrations', 'Mindgeek integration adapters and status directory.', '/integrations');
  }

  statusFor(id: string, fallback: string): string {
    return this.biz.config().verifiedIntegrations.includes(id) ? 'Available' : fallback;
  }
}
