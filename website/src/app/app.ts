import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { WhatsappFloatComponent } from './components/whatsapp-float/whatsapp-float.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFloatComponent],
  template: `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <mg-header></mg-header>
    <main id="main-content" tabindex="-1">
      <router-outlet></router-outlet>
    </main>
    <mg-footer></mg-footer>
    <mg-whatsapp-float></mg-whatsapp-float>
  `,
  styles: [`
    .skip-link {
      position: absolute;
      left: -9999px;
      top: 0;
      z-index: 100;
      padding: 0.75rem 1rem;
      background: var(--accent-primary);
      color: #fff;
      font-weight: 600;
    }
    .skip-link:focus {
      left: 1rem;
      top: 1rem;
      border-radius: 8px;
    }
    main:focus {
      outline: none;
    }
  `]
})
export class App {}
