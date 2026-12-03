import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { DashboardPreviewComponent } from '../../components/dashboard-preview/dashboard-preview.component';
import { EcosystemDiagramComponent } from '../../components/ecosystem-diagram/ecosystem-diagram.component';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-platform',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, DashboardPreviewComponent, EcosystemDiagramComponent],
  template: `
    <section class="mg-section">
      <div class="mg-container">
        <div class="page-head-gif">
          <div>
            <span class="mg-eyebrow">Platform Overview</span>
            <h1 class="page-h1">The intelligent operating system for modern schools.</h1>
          </div>
          <img src="/assets/gifs/brainy-welcome.gif" alt="Mindgeek mascot" width="96" height="96" style="object-fit: contain; flex-shrink: 0;" />
        </div>
        <p class="page-lead">
          Mindgeek unifies admissions, student information, academics, examinations, finance, HR, campus operations, parent communication, and human-reviewed AI on a single multi-tenant architecture.
        </p>
        <div class="cta-row">
          <a routerLink="/demo" class="mg-btn mg-btn-primary">
            {{ biz.demoCtaLabel() }}
            <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
          </a>
          <a routerLink="/tour" class="mg-btn mg-btn-secondary">Launch interactive tour</a>
          <a href="/assets/Mindgeek-ERP-Proposal.pdf" target="_blank" rel="noopener noreferrer" download="Mindgeek-ERP-Proposal.pdf" class="mg-btn mg-btn-ghost">
            Download Proposal PDF
          </a>
        </div>

        <div class="block-space">
          <mg-dashboard-preview variant="tabs"></mg-dashboard-preview>
        </div>

        <div class="block-space">
          <h2 class="sub-h2">Connected Suite Architecture</h2>
          <p class="sub-lead">Click any suite to inspect its scope and linked module page.</p>
          <mg-ecosystem-diagram></mg-ecosystem-diagram>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-head-gif { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; }
    .page-h1 {
      font-size: clamp(2.1rem, 4.5vw, 3.2rem);
      margin-top: 0.6rem;
      max-width: 780px;
    }
    .page-lead {
      margin-top: 1rem;
      font-size: 1.06rem;
      color: var(--text-secondary);
      max-width: 680px;
    }
    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.85rem;
      margin-top: 1.5rem;
    }
    .block-space {
      margin-top: 3.5rem;
    }
    .sub-h2 {
      font-size: 1.85rem;
      margin-bottom: 0.4rem;
    }
    .sub-lead {
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
    }
  `]
})
export class PlatformComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);
  readonly ArrowRight = ArrowRight;

  ngOnInit(): void {
    this.seo.setPage('Platform Overview', 'Explore Mindgeek’s unified school management platform and connected suites.', '/platform');
  }
}
