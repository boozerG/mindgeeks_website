import { Component, HostListener, ViewChild, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ChevronDown, LucideAngularModule, Menu, Moon, Palette, Search, Sun, X } from 'lucide-angular';
import { BusinessConfigService } from '../../services/business-config.service';
import { ThemeMode, ThemeService } from '../../services/theme.service';
import { CommandPaletteComponent } from '../command-palette/command-palette.component';

type MenuKey = 'product' | 'solutions' | 'resources' | null;

@Component({
  selector: 'mg-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule, CommandPaletteComponent],
  template: `
    <header class="mg-header">
      <div class="mg-container header-inner">
        <a routerLink="/" class="brand" (click)="closeAll()" aria-label="Mindgeek home">
          <img src="/assets/mindgeek-logo.png" alt="" class="brand-logo" width="40" height="40" />
          <span class="brand-name">Mindgeek</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          <div class="nav-item" (mouseenter)="enterMenu('product')" (mouseleave)="scheduleClose()">
            <button
              type="button"
              class="nav-trigger"
              [attr.aria-expanded]="openMenu() === 'product'"
              (click)="toggleMenu('product')">
              Product
              <lucide-icon [img]="ChevronDown" [size]="15"></lucide-icon>
            </button>
            @if (openMenu() === 'product') {
              <div class="mega-menu mg-card mg-animate-in" role="region" aria-label="Product menu">
                <div class="mega-grid">
                  <a routerLink="/platform" class="mega-link" (click)="closeAll()">
                    <strong>Platform Overview</strong>
                    <span>Unified operating system for modern schools</span>
                  </a>
                  <a routerLink="/features" class="mega-link" (click)="closeAll()">
                    <strong>All Modules &amp; Features</strong>
                    <span>Admissions, SIS, Academics, Finance, HR &amp; more</span>
                  </a>
                  <a routerLink="/ai" class="mega-link" (click)="closeAll()">
                    <strong>Mindgeek AI</strong>
                    <span>Human-reviewed assistant for educators &amp; leaders</span>
                  </a>
                  <a routerLink="/tour" class="mega-link" (click)="closeAll()">
                    <strong>Interactive Product Tour</strong>
                    <span>Explore simulated workflows hands-on</span>
                  </a>
                  <a routerLink="/integrations" class="mega-link" (click)="closeAll()">
                    <strong>Integrations</strong>
                    <span>Payments, Workspace, Accounting &amp; Campus</span>
                  </a>
                </div>
              </div>
            }
          </div>

          <div class="nav-item" (mouseenter)="enterMenu('solutions')" (mouseleave)="scheduleClose()">
            <button
              type="button"
              class="nav-trigger"
              [attr.aria-expanded]="openMenu() === 'solutions'"
              (click)="toggleMenu('solutions')">
              Solutions
              <lucide-icon [img]="ChevronDown" [size]="15"></lucide-icon>
            </button>
            @if (openMenu() === 'solutions') {
              <div class="mega-menu mg-card mega-wide mg-animate-in" role="region" aria-label="Solutions menu">
                <div class="mega-cols">
                  <div>
                    <div class="mega-col-title">By Role</div>
                    <a routerLink="/solutions/owners" class="mega-link-sm" (click)="closeAll()">School Owners</a>
                    <a routerLink="/solutions/principals" class="mega-link-sm" (click)="closeAll()">Principals</a>
                    <a routerLink="/solutions/administrators" class="mega-link-sm" (click)="closeAll()">Administrators</a>
                    <a routerLink="/solutions/teachers" class="mega-link-sm" (click)="closeAll()">Teachers</a>
                    <a routerLink="/solutions/parents" class="mega-link-sm" (click)="closeAll()">Parents</a>
                    <a routerLink="/solutions/accountants" class="mega-link-sm" (click)="closeAll()">Accountants</a>
                  </div>
                  <div>
                    <div class="mega-col-title">By Institution</div>
                    <a routerLink="/solutions/preschool" class="mega-link-sm" (click)="closeAll()">Preschool &amp; Daycare</a>
                    <a routerLink="/solutions/primary-secondary" class="mega-link-sm" (click)="closeAll()">K-12 Schools</a>
                    <a routerLink="/solutions/international" class="mega-link-sm" (click)="closeAll()">International Schools</a>
                    <a routerLink="/solutions/residential" class="mega-link-sm" (click)="closeAll()">Residential Campuses</a>
                    <a routerLink="/solutions/multi-campus" class="mega-link-sm" (click)="closeAll()">Multi-Campus Networks</a>
                  </div>
                </div>
              </div>
            }
          </div>

          <div class="nav-item" (mouseenter)="enterMenu('resources')" (mouseleave)="scheduleClose()">
            <button
              type="button"
              class="nav-trigger"
              [attr.aria-expanded]="openMenu() === 'resources'"
              (click)="toggleMenu('resources')">
              Resources
              <lucide-icon [img]="ChevronDown" [size]="15"></lucide-icon>
            </button>
            @if (openMenu() === 'resources') {
              <div class="mega-menu mg-card mg-animate-in" role="region" aria-label="Resources menu">
                <div class="mega-grid">
                  <a routerLink="/faq" class="mega-link" (click)="closeAll()">
                    <strong>FAQ</strong>
                    <span>Answers on migration, curricula, AI &amp; pricing</span>
                  </a>
                  <a routerLink="/security" class="mega-link" (click)="closeAll()">
                    <strong>Security &amp; Privacy</strong>
                    <span>Multi-tenant isolation, RBAC &amp; audit practices</span>
                  </a>
                  <a routerLink="/tour" class="mega-link" (click)="closeAll()">
                    <strong>Interactive Walkthrough</strong>
                    <span>Try simulated school operations</span>
                  </a>
                </div>
              </div>
            }
          </div>

          <a routerLink="/pricing" routerLinkActive="is-active" class="nav-link" (click)="closeAll()">Pricing</a>
          <a routerLink="/about" routerLinkActive="is-active" class="nav-link" (click)="closeAll()">Company</a>
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="icon-btn"
            (click)="palette?.show()"
            aria-label="Quick search (Ctrl+K)"
            title="Quick search (Ctrl+K)">
            <lucide-icon [img]="Search" [size]="17"></lucide-icon>
          </button>

          <div class="theme-switcher desktop-only" role="group" aria-label="Color theme">
            @for (opt of themeOptions; track opt.id) {
              <button
                type="button"
                class="theme-opt"
                [class.is-active]="theme.mode() === opt.id"
                [attr.aria-pressed]="theme.mode() === opt.id"
                (click)="theme.setTheme(opt.id)">
                <lucide-icon [img]="opt.icon" [size]="13"></lucide-icon>
                <span>{{ opt.label }}</span>
              </button>
            }
          </div>

          <button
            type="button"
            class="icon-btn mobile-only"
            (click)="theme.toggle()"
            [attr.aria-label]="'Switch theme (current: ' + theme.label() + ')'">
            <lucide-icon [img]="Palette" [size]="17"></lucide-icon>
          </button>

          @if (biz.hasAppUrl()) {
            <a [href]="biz.config().appUrl" class="mg-btn mg-btn-ghost desktop-only" rel="noopener">Sign in</a>
          }

          <a routerLink="/demo" class="mg-btn mg-btn-primary desktop-only" (click)="closeAll()">
            {{ biz.demoCtaLabel() }}
          </a>

          <button
            type="button"
            class="icon-btn mobile-only"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu">
            <lucide-icon [img]="mobileOpen() ? X : Menu" [size]="20"></lucide-icon>
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="mobile-drawer mg-animate-in" role="dialog" aria-label="Mobile navigation">
          <div class="mg-container mobile-drawer-inner">
            <a routerLink="/platform" class="mobile-link" (click)="closeAll()">Platform Overview</a>
            <a routerLink="/features" class="mobile-link" (click)="closeAll()">All Modules &amp; Features</a>
            <a routerLink="/solutions" class="mobile-link" (click)="closeAll()">Solutions by Role &amp; School</a>
            <a routerLink="/ai" class="mobile-link" (click)="closeAll()">Mindgeek AI</a>
            <a routerLink="/tour" class="mobile-link" (click)="closeAll()">Interactive Product Tour</a>
            <a routerLink="/integrations" class="mobile-link" (click)="closeAll()">Integrations</a>
            <a routerLink="/pricing" class="mobile-link" (click)="closeAll()">Pricing</a>
            <a routerLink="/security" class="mobile-link" (click)="closeAll()">Security &amp; Privacy</a>
            <a routerLink="/faq" class="mobile-link" (click)="closeAll()">FAQ</a>
            <a routerLink="/about" class="mobile-link" (click)="closeAll()">About Mindgeek</a>
            <a routerLink="/contact" class="mobile-link" (click)="closeAll()">Contact</a>
            <div class="mobile-ctas">
              @if (biz.hasAppUrl()) {
                <a [href]="biz.config().appUrl" class="mg-btn mg-btn-secondary" rel="noopener">Sign in</a>
              }
              <a routerLink="/demo" class="mg-btn mg-btn-primary" (click)="closeAll()">{{ biz.demoCtaLabel() }}</a>
            </div>
          </div>
        </div>
      }
    </header>
    <mg-command-palette></mg-command-palette>
  `,
  styles: [`
    .mg-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-subtle);
      transition: background-color 240ms var(--ease-out), border-color 240ms var(--ease-out);
    }
    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 1rem;
    }
    .brand { display: inline-flex; align-items: center; gap: 0.55rem; flex-shrink: 0; }
    .brand-logo {
      height: 38px;
      width: 38px;
      object-fit: contain;
      border-radius: 8px;
      background: #FFFDF8;
      // padding: 2px;
      transition: transform 220ms var(--ease-out);
    }
    .brand-name {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }
    .brand:hover .brand-logo {
      transform: scale(1.03);
    }
    .desktop-nav { display: none; align-items: center; gap: 0.25rem; }
    .nav-item { position: relative; }
    .nav-trigger, .nav-link {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius-sm);
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-primary);
      background: transparent;
      border: 0;
      cursor: pointer;
      transition: background-color 160ms var(--ease-out);
    }
    .nav-trigger:hover, .nav-link:hover, .nav-link.is-active { background: var(--bg-surface-alt); }
    .mega-menu { position: absolute; top: calc(100% + 4px); left: 0; min-width: 320px; padding: 0.75rem; box-shadow: var(--shadow-elevated); }
    .mega-menu::before { content: ''; position: absolute; left: 0; right: 0; top: -10px; height: 12px; }
    .mega-wide { min-width: 440px; padding: 1.1rem; }
    .mega-grid { display: grid; gap: 0.25rem; }
    .mega-link { display: flex; flex-direction: column; padding: 0.6rem 0.75rem; border-radius: var(--radius-sm); transition: background-color 150ms var(--ease-out); }
    .mega-link strong { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); }
    .mega-link span { font-size: 0.8rem; color: var(--text-secondary); }
    .mega-link:hover, .mega-link-sm:hover { background: var(--bg-surface-alt); }
    .mega-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    .mega-col-title { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); padding: 0 0.6rem 0.4rem; }
    .mega-link-sm { display: block; padding: 0.42rem 0.6rem; border-radius: 6px; font-size: 0.875rem; color: var(--text-primary); }
    .header-actions { display: flex; align-items: center; gap: 0.55rem; }
    .icon-btn {
      display: inline-flex; align-items: center; justify-content: center;
      width: 36px; height: 36px; border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle); background: var(--bg-surface); color: var(--text-primary); cursor: pointer;
    }
    .icon-btn:hover { background: var(--bg-surface-alt); }
    .theme-switcher {
      display: none;
      align-items: center;
      padding: 3px;
      border-radius: 999px;
      background: var(--bg-surface-alt);
      border: 1px solid var(--border-subtle);
      gap: 2px;
    }
    .theme-opt {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.32rem 0.6rem;
      border-radius: 999px;
      border: 0;
      background: transparent;
      color: var(--text-secondary);
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out);
    }
    .theme-opt.is-active {
      background: var(--bg-surface);
      color: var(--accent-text);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .desktop-only { display: none; }
    .mobile-drawer {
      background: var(--bg-surface);
      border-top: 1px solid var(--border-subtle);
      border-bottom: 1px solid var(--border-subtle);
      max-height: calc(100vh - 70px);
      overflow-y: auto;
    }
    .mobile-drawer-inner { display: grid; gap: 0.25rem; padding-block: 1.25rem 1.75rem; }
    .mobile-link { padding: 0.7rem 0.75rem; border-radius: var(--radius-sm); font-weight: 500; font-size: 0.95rem; }
    .mobile-link:hover { background: var(--bg-surface-alt); }
    .mobile-ctas { display: grid; gap: 0.6rem; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle); }
    @media (min-width: 1024px) {
      .desktop-nav { display: flex; }
      .desktop-only, .theme-switcher.desktop-only { display: inline-flex; }
      .mobile-only { display: none; }
    }
  `]
})
export class HeaderComponent {
  @ViewChild(CommandPaletteComponent) palette?: CommandPaletteComponent;

  readonly biz = inject(BusinessConfigService);
  readonly theme = inject(ThemeService);

  readonly ChevronDown = ChevronDown;
  readonly Menu = Menu;
  readonly X = X;
  readonly Search = Search;
  readonly Palette = Palette;

  readonly themeOptions: Array<{ id: ThemeMode; label: string; icon: any }> = [
    { id: 'light', label: 'Warm', icon: Sun },
    { id: 'logo', label: 'Logo', icon: Palette },
    { id: 'dark', label: 'Dark', icon: Moon },
  ];

  readonly openMenu = signal<MenuKey>(null);
  readonly mobileOpen = signal(false);
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  enterMenu(key: Exclude<MenuKey, null>): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.openMenu.set(key);
  }

  scheduleClose(): void {
    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => {
      this.openMenu.set(null);
      this.closeTimer = null;
    }, 150);
  }

  toggleMenu(key: Exclude<MenuKey, null>): void {
    this.openMenu.update((curr) => (curr === key ? null : key));
  }

  closeAll(): void {
    this.openMenu.set(null);
    this.mobileOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeAll();
  }
}
