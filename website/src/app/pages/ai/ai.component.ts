import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AiShowcaseComponent } from '../../components/ai-showcase/ai-showcase.component';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-ai',
  standalone: true,
  imports: [RouterLink, AiShowcaseComponent],
  template: `
    <mg-ai-showcase></mg-ai-showcase>
    <section class="mg-section">
      <div class="mg-container">
        <span class="mg-eyebrow">Responsible AI Architecture</span>
        <h2 class="sub-h2">Designed for school governance, not black-box automation.</h2>
        <div class="guard-grid">
          <div class="mg-card guard-card">
            <h3>Tenant &amp; Role Boundaries</h3>
            <p>AI queries operate strictly within the signed-in user's campus and role permissions—never across tenants.</p>
          </div>
          <div class="mg-card guard-card">
            <h3>Mandatory Human Review</h3>
            <p>Every circular, lesson plan, question paper, or timetable suggestion is presented as an editable draft requiring human sign-off.</p>
          </div>
          <div class="mg-card guard-card">
            <h3>No Autonomous High-Stakes Decisions</h3>
            <p>Mindgeek AI never makes autonomous admission, grading, disciplinary, or safeguarding decisions.</p>
          </div>
        </div>
        <div style="margin-top: 2rem;">
          <a routerLink="/demo" class="mg-btn mg-btn-primary">{{ biz.demoCtaLabel() }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .sub-h2 { font-size: clamp(1.75rem, 3vw, 2.35rem); margin-top: 0.5rem; margin-bottom: 1.75rem; max-width: 680px; }
    .guard-grid { display: grid; gap: 1rem; }
    .guard-card { padding: 1.5rem; }
    .guard-card h3 { font-size: 1.2rem; margin-bottom: 0.45rem; }
    .guard-card p { font-size: 0.92rem; color: var(--text-secondary); }
    @media (min-width: 768px) { .guard-grid { grid-template-columns: repeat(3, 1fr); } }
  `]
})
export class AiComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  ngOnInit(): void {
    this.seo.setPage('Mindgeek AI', 'Human-reviewed AI assistant built for schools.', '/ai');
  }
}
