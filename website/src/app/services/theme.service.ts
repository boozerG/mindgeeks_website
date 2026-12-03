import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly doc = inject(DOCUMENT);
  readonly mode = signal<ThemeMode>('light');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('mg-theme') as ThemeMode | null;
      if (saved === 'dark' || saved === 'light') {
        this.mode.set(saved);
      }
      effect(() => {
        const current = this.mode();
        this.doc.documentElement.setAttribute('data-theme', current);
        localStorage.setItem('mg-theme', current);
      });
    }
  }

  toggle(): void {
    this.mode.update((m) => (m === 'light' ? 'dark' : 'light'));
  }
}
