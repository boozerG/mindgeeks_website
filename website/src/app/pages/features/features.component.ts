import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MINDGEEK_MODULES, ModuleCategory } from '../../data/modules.data';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

const CATEGORIES: Array<'All' | ModuleCategory> = [
  'All',
  'Core & Academics',
  'Finance & People',
  'Engagement & Portals',
  'Operations & Campus',
  'Intelligence & Platform',
];

@Component({
  selector: 'mg-features',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Product Catalog</span>
            <h1 class="page-h1">Every module your institution needs—organized cleanly.</h1>
          </div>
          <img src="/assets/gifs/books-learn.gif" alt="Animated books and graduation cap" width="96" height="96" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          Each module shares one student and staff record. Availability badges reflect verified configuration status; unverified modules are labeled as planned/preview.
        </p>

        <div class="filter-bar">
          <div class="cat-pills" role="group" aria-label="Filter modules by category">
            @for (cat of categories; track cat) {
              <button
                type="button"
                class="cat-pill"
                [class.is-active]="selectedCategory() === cat"
                (click)="selectedCategory.set(cat)">
                {{ cat }}
              </button>
            }
          </div>
          <input
            type="search"
            class="search-input"
            placeholder="Search modules (e.g. Admissions, Payroll, Hostel)..."
            [value]="query()"
            (input)="query.set($any($event.target).value)"
            aria-label="Search Mindgeek modules" />
        </div>

        <div class="modules-grid">
          @for (mod of filteredModules(); track mod.slug) {
            <a [routerLink]="['/features', mod.slug]" class="mod-card mg-card">
              <div class="mod-top">
                <span class="mg-badge">{{ mod.suite }}</span>
                <span class="mg-badge" [class.mg-badge-success]="biz.availabilityFor(mod.slug) === 'available'">
                  {{ statusLabel(biz.availabilityFor(mod.slug)) }}
                </span>
              </div>
              <h2>{{ mod.name }}</h2>
              <p>{{ mod.summary }}</p>
              <div class="mod-foot">
                <span>{{ mod.category }}</span>
                <span class="mod-link">Explore →</span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      margin-top: 0.5rem;
      max-width: 760px;
    }
    .page-lead {
      margin-top: 0.85rem;
      color: var(--text-secondary);
      max-width: 680px;
    }
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-top: 2rem;
      margin-bottom: 2rem;
    }
    .cat-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }
    .cat-pill {
      padding: 0.48rem 0.9rem;
      border-radius: 999px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-size: 0.84rem;
      font-weight: 500;
      cursor: pointer;
    }
    .cat-pill.is-active {
      background: var(--accent-primary);
      border-color: var(--accent-primary);
      color: #fff;
    }
    .search-input {
      min-width: 260px;
      flex: 1;
      max-width: 340px;
      padding: 0.6rem 0.9rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      color: var(--text-primary);
      font-size: 0.9rem;
    }
    .modules-grid {
      display: grid;
      gap: 1rem;
    }
    .mod-card {
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      transition: transform 170ms var(--ease-out), border-color 170ms var(--ease-out);
    }
    .mod-card:hover {
      transform: translateY(-2px);
      border-color: var(--border-strong);
    }
    .mod-top {
      display: flex;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .mod-card h2 {
      font-size: 1.25rem;
    }
    .mod-card p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      flex: 1;
    }
    .mod-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 0.6rem;
      border-top: 1px solid var(--border-subtle);
      font-size: 0.78rem;
      color: var(--text-muted);
    }
    .mod-link {
      font-weight: 600;
      color: var(--accent-text);
    }
    @media (min-width: 640px) {
      .modules-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .modules-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `]
})
export class FeaturesComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  readonly categories = CATEGORIES;
  readonly selectedCategory = signal<'All' | ModuleCategory>('All');
  readonly query = signal('');

  readonly filteredModules = computed(() => {
    const cat = this.selectedCategory();
    const q = this.query().trim().toLowerCase();
    return MINDGEEK_MODULES.filter((m) => {
      const catMatch = cat === 'All' || m.category === cat;
      const qMatch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.suite.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  });

  ngOnInit(): void {
    this.seo.setPage('Features & Modules', 'Structured catalog of Mindgeek school management modules.', '/features');
  }

  statusLabel(status: string): string {
    if (status === 'available') return 'Available';
    if (status === 'beta') return 'Beta';
    if (status === 'planned') return 'Planned';
    return 'Preview / Unverified';
  }
}
