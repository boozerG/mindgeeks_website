import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessConfigService } from '../../services/business-config.service';

@Component({
  selector: 'mg-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="mg-footer">
      <div class="mg-container">
        <div class="footer-top">
          <div class="footer-brand">
            <div style="display: flex; align-items: center; gap: 0.55rem;">
              <img src="/assets/mindgeek-logo.png" alt="" class="footer-logo" width="38" height="38" />
              <strong style="font-family: var(--font-display); font-size: 1.25rem; letter-spacing: -0.02em;">Mindgeek</strong>
            </div>
            <p class="footer-tagline">{{ biz.config().tagline }}</p>
            <p class="footer-desc">
              The intelligent operating system for modern schools—unifying admissions, academics, finance, communication, and human-reviewed AI.
            </p>
            @if (socialEntries().length > 0) {
              <div class="social-links">
                @for (item of socialEntries(); track item[0]) {
                  <a [href]="item[1]" target="_blank" rel="noopener noreferrer" class="social-link">{{ item[0] }}</a>
                }
              </div>
            }
          </div>

          <div class="footer-cols">
            <div>
              <div class="col-title">Product</div>
              <a routerLink="/platform">Platform overview</a>
              <a routerLink="/features">All modules</a>
              <a routerLink="/ai">Mindgeek AI</a>
              <a routerLink="/tour">Interactive tour</a>
              <a routerLink="/integrations">Integrations</a>
            </div>
            <div>
              <div class="col-title">Solutions</div>
              <a routerLink="/solutions/owners">School owners</a>
              <a routerLink="/solutions/principals">Principals</a>
              <a routerLink="/solutions/teachers">Teachers</a>
              <a routerLink="/solutions/parents">Parents</a>
              <a routerLink="/solutions/international">International schools</a>
              <a routerLink="/solutions/multi-campus">Multi-campus</a>
            </div>
            <div>
              <div class="col-title">Resources</div>
              <a routerLink="/faq">FAQ</a>
              <a routerLink="/security">Security &amp; privacy</a>
              <a routerLink="/pricing">Pricing</a>
              <a routerLink="/demo">{{ biz.demoCtaLabel() }}</a>
            </div>
            <div>
              <div class="col-title">Company</div>
              <a routerLink="/about">About Mindgeek</a>
              <a routerLink="/contact">Contact</a>
              <a routerLink="/legal/privacy">Privacy policy</a>
              <a routerLink="/legal/terms">Terms of service</a>
              <a routerLink="/legal/responsible-ai">Responsible AI</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            © {{ year }} {{ biz.config().legalEntity || biz.config().brandName }}.
            Interactive product previews use fictional demonstration data (Greenwood International School) and do not represent live customer metrics.
          </p>
          <div class="legal-links">
            <a routerLink="/legal/cookies">Cookies</a>
            <a routerLink="/legal/accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .mg-footer {
      background: var(--bg-surface);
      border-top: 1px solid var(--border-subtle);
      padding-block: 4rem 2.5rem;
    }
    .footer-top {
      display: grid;
      gap: 3rem;
      padding-bottom: 3rem;
      border-bottom: 1px solid var(--border-subtle);
    }
    .footer-logo {
      height: 36px;
      width: auto;
      border-radius: 6px;
      background: #FFFDF8;
      padding: 2px 4px;
    }
    .footer-tagline {
      margin-top: 0.75rem;
      font-family: var(--font-display);
      font-size: 1.05rem;
      font-weight: 500;
    }
    .footer-desc {
      margin-top: 0.5rem;
      font-size: 0.875rem;
      color: var(--text-secondary);
      max-width: 320px;
    }
    .social-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 1rem;
    }
    .social-link {
      font-size: 0.82rem;
      color: var(--accent-text);
      text-transform: capitalize;
    }
    .footer-cols {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }
    .footer-cols > div {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }
    .col-title {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
      margin-bottom: 0.35rem;
    }
    .footer-cols a {
      font-size: 0.88rem;
      color: var(--text-secondary);
      transition: color 150ms var(--ease-out);
    }
    .footer-cols a:hover {
      color: var(--text-primary);
    }
    .footer-bottom {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding-top: 1.75rem;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
    .legal-links {
      display: flex;
      gap: 1.25rem;
    }
    @media (min-width: 768px) {
      .footer-cols {
        grid-template-columns: repeat(4, 1fr);
      }
      .footer-bottom {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }
    @media (min-width: 1024px) {
      .footer-top {
        grid-template-columns: 1.1fr 2fr;
      }
    }
  `]
})
export class FooterComponent {
  readonly biz = inject(BusinessConfigService);
  readonly year = new Date().getFullYear();
  readonly socialEntries = computed(() =>
    Object.entries(this.biz.config().socialLinks || {}).filter(([, url]) => Boolean(url))
  );
}
