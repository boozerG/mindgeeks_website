import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'logo' | 'dark';

const THEME_ORDER: ThemeMode[] = ['light', 'logo', 'dark'];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly doc = inject(DOCUMENT);
  readonly mode = signal<ThemeMode>('light');

  readonly label = computed(() => {
    switch (this.mode()) {
      case 'logo':
        return 'Logo Theme';
      case 'dark':
        return 'Dark';
      default:
        return 'Warm';
    }
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('mg-theme') as ThemeMode | null;
      if (saved === 'light' || saved === 'logo' || saved === 'dark') {
        this.mode.set(saved);
      }
      effect(() => {
        const current = this.mode();
        this.doc.documentElement.setAttribute('data-theme', current);
        localStorage.setItem('mg-theme', current);
      });
    }
  }

  setTheme(mode: ThemeMode): void {
    this.mode.set(mode);
  }

  toggle(): void {
    this.mode.update((m) => {
      const idx = THEME_ORDER.indexOf(m);
      return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    });
  }
}
