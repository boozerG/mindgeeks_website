import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, Check, LucideAngularModule } from 'lucide-angular';
import { MINDGEEK_SOLUTIONS } from '../../data/solutions.data';

@Component({
  selector: 'mg-role-selector',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="role-selector">
      <div class="role-pills" role="tablist" aria-label="Select a school role">
        @for (role of roles; track role.slug) {
          <button
            type="button"
            role="tab"
            class="role-pill"
            [attr.aria-selected]="selectedSlug() === role.slug"
            [class.is-active]="selectedSlug() === role.slug"
            (click)="selectedSlug.set(role.slug)">
            {{ shortLabel(role.slug) }}
          </button>
        }
      </div>

      <div class="role-card mg-card" role="tabpanel">
        <div class="role-main">
          <span class="mg-eyebrow">Role Workspace</span>
          <h3>{{ activeRole().title }}</h3>
          <p class="role-sub">{{ activeRole().subtitle }}</p>
          <p class="role-summary">{{ activeRole().summary }}</p>

          <ul class="outcome-list">
            @for (out of activeRole().outcomes; track out) {
              <li>
                <lucide-icon [img]="Check" [size]="16"></lucide-icon>
                <span>{{ out }}</span>
              </li>
            }
          </ul>

          <a [routerLink]="['/solutions', activeRole().slug]" class="role-cta">
            Explore {{ shortLabel(activeRole().slug) }} workflows
            <lucide-icon [img]="ArrowRight" [size]="16"></lucide-icon>
          </a>
        </div>

        <div class="role-preview mg-card-alt">
          <div class="preview-head">{{ activeRole().previewHeadline }}</div>
          <div class="preview-items">
            @for (item of activeRole().previewItems; track item.label) {
              <div class="preview-row">
                <span class="preview-label">{{ item.label }}</span>
                <strong class="preview-val tabular-nums">{{ item.value }}</strong>
              </div>
            }
          </div>
          <div class="preview-note">Simulated role view · Fictional data</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .role-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }
    .role-pill {
      padding: 0.55rem 1rem;
      border-radius: 999px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 160ms var(--ease-out);
    }
    .role-pill:hover {
      background: var(--bg-surface-alt);
      color: var(--text-primary);
    }
    .role-pill.is-active {
      background: var(--text-primary);
      color: var(--bg-canvas);
      border-color: var(--text-primary);
    }
    .role-card {
      padding: clamp(1.5rem, 3.5vw, 2.25rem);
      display: grid;
      gap: 2rem;
      align-items: center;
    }
    .role-main h3 {
      font-size: clamp(1.45rem, 2.5vw, 1.85rem);
      margin-top: 0.45rem;
    }
    .role-sub {
      margin-top: 0.35rem;
      font-weight: 500;
      color: var(--text-primary);
    }
    .role-summary {
      margin-top: 0.75rem;
      color: var(--text-secondary);
      font-size: 0.95rem;
    }
    .outcome-list {
      list-style: none;
      margin: 1.25rem 0 0;
      padding: 0;
      display: grid;
      gap: 0.55rem;
    }
    .outcome-list li {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--text-primary);
    }
    .outcome-list lucide-icon {
      color: var(--status-success);
      margin-top: 2px;
      flex-shrink: 0;
    }
    .role-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: 1.5rem;
      font-weight: 600;
      font-size: 0.92rem;
      color: var(--accent-text);
    }
    .role-cta:hover {
      text-decoration: underline;
    }
    .role-preview {
      padding: 1.25rem;
      display: grid;
      gap: 0.85rem;
    }
    .preview-head {
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-secondary);
    }
    .preview-items {
      display: grid;
      gap: 0.6rem;
    }
    .preview-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 0.9rem;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 0.88rem;
    }
    .preview-label {
      color: var(--text-secondary);
    }
    .preview-note {
      font-size: 0.74rem;
      color: var(--text-muted);
    }
    @media (min-width: 860px) {
      .role-card {
        grid-template-columns: 1.25fr 1fr;
      }
    }
  `]
})
export class RoleSelectorComponent {
  readonly Check = Check;
  readonly ArrowRight = ArrowRight;
  readonly roles = MINDGEEK_SOLUTIONS.filter((s) => s.kind === 'role');
  readonly selectedSlug = signal(this.roles[0].slug);
  readonly activeRole = computed(
    () => this.roles.find((r) => r.slug === this.selectedSlug()) ?? this.roles[0]
  );

  shortLabel(slug: string): string {
    const map: Record<string, string> = {
      owners: 'Owners',
      principals: 'Principals',
      administrators: 'Administrators',
      teachers: 'Teachers',
      parents: 'Parents',
      students: 'Students',
      accountants: 'Accountants',
    };
    return map[slug] ?? slug;
  }
}
