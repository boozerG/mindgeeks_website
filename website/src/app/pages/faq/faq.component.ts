import { Component, OnInit, inject, signal } from '@angular/core';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { MINDGEEK_FAQS } from '../../data/faq.data';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-faq',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <section class="mg-section">
      <div class="mg-container faq-wrap">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="mg-eyebrow">Frequently Asked Questions</span>
            <h1 class="page-h1">Answers for school leaders and IT teams.</h1>
          </div>
          <img src="/assets/gifs/brainy-welcome.gif" alt="Mindgeek mascot" width="88" height="88" style="object-fit: contain; flex-shrink: 0;" />
        </div>

        <div class="faq-list">
          @for (item of faqs; track item.question; let i = $index) {
            <div class="mg-card faq-item">
              <button type="button" class="faq-btn" [attr.aria-expanded]="open() === i" (click)="open.set(open() === i ? null : i)">
                <span><em class="cat-tag">{{ item.category }}</em> {{ item.question }}</span>
                <lucide-icon [img]="ChevronDown" [size]="18" [class.rot]="open() === i"></lucide-icon>
              </button>
              @if (open() === i) {
                <div class="faq-ans">{{ item.answer }}</div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq-wrap { max-width: 820px; }
    .page-h1 { font-size: clamp(2rem, 4vw, 2.85rem); margin-top: 0.5rem; margin-bottom: 2rem; }
    .faq-list { display: grid; gap: 0.75rem; }
    .faq-btn { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.15rem 1.25rem; background: transparent; border: 0; text-align: left; font-size: 0.98rem; font-weight: 600; color: var(--text-primary); cursor: pointer; }
    .cat-tag { font-style: normal; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent-text); margin-right: 0.5rem; }
    .faq-btn lucide-icon { transition: transform 200ms var(--ease-out); flex-shrink: 0; }
    .faq-btn lucide-icon.rot { transform: rotate(180deg); }
    .faq-ans { padding: 0 1.25rem 1.2rem; font-size: 0.94rem; color: var(--text-secondary); }
  `]
})
export class FaqComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly ChevronDown = ChevronDown;
  readonly faqs = MINDGEEK_FAQS;
  readonly open = signal<number | null>(0);

  ngOnInit(): void {
    this.seo.setPage('FAQ', 'Frequently asked questions about Mindgeek.', '/faq');
  }
}
