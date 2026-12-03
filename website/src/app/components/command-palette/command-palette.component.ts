import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ArrowRight, LucideAngularModule, Search, X } from 'lucide-angular';
import { MINDGEEK_MODULES } from '../../data/modules.data';
import { MINDGEEK_SOLUTIONS } from '../../data/solutions.data';

interface PaletteItem {
  label: string;
  category: string;
  route: string;
}

const STATIC_ITEMS: PaletteItem[] = [
  { label: 'Platform Overview', category: 'Page', route: '/platform' },
  { label: 'All Modules & Features', category: 'Page', route: '/features' },
  { label: 'Mindgeek AI', category: 'Page', route: '/ai' },
  { label: 'Interactive Product Tour', category: 'Page', route: '/tour' },
  { label: 'Pricing & Estimator', category: 'Page', route: '/pricing' },
  { label: 'Security & Privacy', category: 'Page', route: '/security' },
  { label: 'Integrations Directory', category: 'Page', route: '/integrations' },
  { label: 'Book a Demo', category: 'Action', route: '/demo' },
  { label: 'FAQ', category: 'Page', route: '/faq' },
];

@Component({
  selector: 'mg-command-palette',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (open()) {
      <div class="cmd-backdrop" (click)="close()" role="presentation">
        <div class="cmd-dialog mg-card mg-animate-in" role="dialog" aria-modal="true" aria-label="Quick navigation" (click)="$event.stopPropagation()">
          <div class="cmd-head">
            <lucide-icon [img]="Search" [size]="18"></lucide-icon>
            <input
              type="search"
              class="cmd-input"
              placeholder="Jump to a module, role, or page (e.g. Admissions, AI, Fees)..."
              [value]="query()"
              (input)="query.set($any($event.target).value)"
              autofocus
              aria-label="Search modules and pages" />
            <button type="button" class="cmd-close" (click)="close()" aria-label="Close quick search">
              <lucide-icon [img]="X" [size]="16"></lucide-icon>
            </button>
          </div>
          <div class="cmd-list">
            @for (item of results(); track item.route + item.label) {
              <button type="button" class="cmd-row" (click)="go(item.route)">
                <div>
                  <strong>{{ item.label }}</strong>
                  <span class="cmd-cat">{{ item.category }}</span>
                </div>
                <lucide-icon [img]="ArrowRight" [size]="15"></lucide-icon>
              </button>
            } @empty {
              <div class="cmd-empty">No matching modules or pages.</div>
            }
          </div>
          <div class="cmd-foot">
            <span>Press <kbd>Esc</kbd> to close</span>
            <span><kbd>Ctrl</kbd> + <kbd>K</kbd> anywhere</span>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .cmd-backdrop {
      position: fixed;
      inset: 0;
      z-index: 120;
      background: rgba(7, 30, 43, 0.55);
      display: grid;
      place-items: start center;
      padding: clamp(3rem, 10vh, 6rem) 1rem 1rem;
    }
    .cmd-dialog {
      width: 100%;
      max-width: 580px;
      overflow: hidden;
      box-shadow: var(--shadow-elevated);
    }
    .cmd-head {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.85rem 1rem;
      border-bottom: 1px solid var(--border-subtle);
      color: var(--text-secondary);
    }
    .cmd-input {
      flex: 1;
      border: 0;
      background: transparent;
      color: var(--text-primary);
      font-size: 0.96rem;
      outline: none;
    }
    .cmd-close {
      border: 1px solid var(--border-subtle);
      background: var(--bg-canvas);
      color: var(--text-secondary);
      border-radius: 6px;
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      cursor: pointer;
    }
    .cmd-list {
      max-height: 340px;
      overflow-y: auto;
      padding: 0.5rem;
      display: grid;
      gap: 0.25rem;
    }
    .cmd-row {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.65rem 0.85rem;
      border-radius: var(--radius-sm);
      border: 0;
      background: transparent;
      color: var(--text-primary);
      cursor: pointer;
      text-align: left;
    }
    .cmd-row:hover {
      background: var(--bg-surface-alt);
    }
    .cmd-row > div {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .cmd-cat {
      font-size: 0.72rem;
      padding: 0.15rem 0.45rem;
      border-radius: 999px;
      background: var(--bg-canvas);
      border: 1px solid var(--border-subtle);
      color: var(--text-muted);
    }
    .cmd-empty {
      padding: 1.5rem;
      text-align: center;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }
    .cmd-foot {
      display: flex;
      justify-content: space-between;
      padding: 0.6rem 1rem;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-surface-alt);
      font-size: 0.74rem;
      color: var(--text-muted);
    }
    kbd {
      padding: 0.1rem 0.35rem;
      border-radius: 4px;
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      font-family: inherit;
    }
  `]
})
export class CommandPaletteComponent {
  private readonly router = inject(Router);
  readonly Search = Search;
  readonly X = X;
  readonly ArrowRight = ArrowRight;

  readonly open = signal(false);
  readonly query = signal('');

  private readonly allItems: PaletteItem[] = [
    ...STATIC_ITEMS,
    ...MINDGEEK_MODULES.map((m) => ({
      label: m.name,
      category: `${m.suite} Module`,
      route: `/features/${m.slug}`,
    })),
    ...MINDGEEK_SOLUTIONS.map((s) => ({
      label: s.title,
      category: s.kind === 'role' ? 'Role' : 'Institution',
      route: `/solutions/${s.slug}`,
    })),
  ];

  readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = q
      ? this.allItems.filter(
          (i) => i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
        )
      : this.allItems;
    return list.slice(0, 12);
  });

  show(): void {
    this.query.set('');
    this.open.set(true);
  }

  close(): void {
    this.open.set(false);
  }

  go(route: string): void {
    this.close();
    void this.router.navigateByUrl(route);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(ev: KeyboardEvent): void {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      if (this.open()) this.close();
      else this.show();
    } else if (ev.key === 'Escape' && this.open()) {
      this.close();
    }
  }
}
