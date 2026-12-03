import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">About Mindgeek</span>
            <h1 class="page-h1">Thoughtful technology for institutions shaping the future.</h1>
          </div>
          <img src="/assets/gifs/owl-scholar.gif" alt="Animated owl scholar" width="96" height="96" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          Our mission is to simplify school management through calm, reliable software—giving educators and school leaders more time for students.
        </p>

        <div class="values-grid">
          <div class="mg-card v-card">
            <h3>Education First</h3>
            <p>Every workflow is built around how teachers, principals, parents, and students actually work.</p>
          </div>
          <div class="mg-card v-card">
            <h3>Simplicity</h3>
            <p>Replace fragmented spreadsheets with a clear, approachable interface that requires minimal training.</p>
          </div>
          <div class="mg-card v-card">
            <h3>Privacy &amp; Stewardship</h3>
            <p>Student, medical, and financial records deserve strict isolation, auditability, and human-reviewed AI.</p>
          </div>
          <div class="mg-card v-card">
            <h3>Continuous Improvement</h3>
            <p>Modular architecture designed to evolve cleanly across academic boards and multi-campus needs.</p>
          </div>
        </div>

        <div style="margin-top: 2.5rem;">
          <a routerLink="/demo" class="mg-btn mg-btn-primary">Connect with us</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; max-width: 760px; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); max-width: 660px; font-size: 1.06rem; }
    .values-grid { display: grid; gap: 1rem; margin-top: 2.5rem; }
    .v-card { padding: 1.5rem; }
    .v-card h3 { font-size: 1.25rem; margin-bottom: 0.45rem; }
    .v-card p { font-size: 0.92rem; color: var(--text-secondary); }
    @media (min-width: 768px) { .values-grid { grid-template-columns: repeat(2, 1fr); } }
  `]
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPage('About Mindgeek', 'Our mission to simplify education management through thoughtful technology.', '/about');
  }
}
