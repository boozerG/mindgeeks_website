import { Component, computed, inject } from '@angular/core';
import { LucideAngularModule, MessageCircle } from 'lucide-angular';
import { BusinessConfigService } from '../../services/business-config.service';

@Component({
  selector: 'mg-whatsapp-float',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (waHref(); as href) {
      <a
        [href]="href"
        target="_blank"
        rel="noopener noreferrer"
        class="wa-float"
        aria-label="Chat with Mindgeek on WhatsApp">
        <lucide-icon [img]="MessageCircle" [size]="20"></lucide-icon>
        <span class="wa-label">WhatsApp</span>
      </a>
    }
  `,
  styles: [`
    .wa-float {
      position: fixed;
      right: 1.25rem;
      bottom: 1.25rem;
      z-index: 45;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.7rem 1rem;
      border-radius: 999px;
      background: #25D366;
      color: #071E2B;
      font-weight: 600;
      font-size: 0.875rem;
      box-shadow: 0 8px 24px rgba(7, 30, 43, 0.22);
      transition: transform 180ms var(--ease-out), box-shadow 180ms var(--ease-out);
    }
    .wa-float:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 28px rgba(7, 30, 43, 0.3);
    }
    @media (max-width: 520px) {
      .wa-label {
        display: none;
      }
      .wa-float {
        padding: 0.8rem;
      }
    }
  `]
})
export class WhatsappFloatComponent {
  private readonly biz = inject(BusinessConfigService);
  readonly MessageCircle = MessageCircle;

  readonly waHref = computed(() => {
    const num = (this.biz.config().whatsappNumber || '').replace(/\D/g, '');
    if (!num) return null;
    const text = encodeURIComponent("Hi Mindgeek team, I'd like to learn more about Mindgeek for our school.");
    return `https://wa.me/${num}?text=${text}`;
  });
}
