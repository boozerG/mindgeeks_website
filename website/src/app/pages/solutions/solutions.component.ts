import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MINDGEEK_SOLUTIONS } from '../../data/solutions.data';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-solutions',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Solutions</span>
            <h1 class="page-h1">Tailored to every role and every type of school.</h1>
          </div>
          <img src="/assets/gifs/owl-scholar.gif" alt="Animated owl scholar" width="96" height="96" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">Explore how Mindgeek adapts workflows for leadership, educators, families, and diverse campus models.</p>

        <h2 class="group-h2">By Role</h2>
        <div class="sol-grid">
          @for (s of roles; track s.slug) {
            <a [routerLink]="['/solutions', s.slug]" class="mg-card sol-card">
              <h3>{{ s.title }}</h3>
              <p>{{ s.subtitle }}</p>
              <span class="sol-link">View workflows →</span>
            </a>
          }
        </div>

        <h2 class="group-h2">By Institution Type</h2>
        <div class="sol-grid">
          @for (s of institutions; track s.slug) {
            <a [routerLink]="['/solutions', s.slug]" class="mg-card sol-card">
              <h3>{{ s.title }}</h3>
              <p>{{ s.subtitle }}</p>
              <span class="sol-link">View workflows →</span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; max-width: 760px; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 640px; }
    .group-h2 { font-size: 1.55rem; margin-top: 3rem; margin-bottom: 1.25rem; }
    .sol-grid { display: grid; gap: 1rem; }
    .sol-card { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.5rem; transition: transform 170ms var(--ease-out); }
    .sol-card:hover { transform: translateY(-2px); border-color: var(--border-strong); }
    .sol-card h3 { font-size: 1.2rem; }
    .sol-card p { font-size: 0.9rem; color: var(--text-secondary); flex: 1; }
    .sol-link { font-size: 0.86rem; font-weight: 600; color: var(--accent-text); margin-top: 0.35rem; }
    @media (min-width: 640px) { .sol-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .sol-grid { grid-template-columns: repeat(3, 1fr); } }
  `]
})
export class SolutionsComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly roles = MINDGEEK_SOLUTIONS.filter((s) => s.kind === 'role');
  readonly institutions = MINDGEEK_SOLUTIONS.filter((s) => s.kind === 'institution');

  ngOnInit(): void {
    this.seo.setPage('Solutions', 'Mindgeek solutions by school role and institution type.', '/solutions');
  }
}
