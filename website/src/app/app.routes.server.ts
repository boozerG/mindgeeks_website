import { RenderMode, ServerRoute } from '@angular/ssr';
import { MINDGEEK_MODULES } from './data/modules.data';
import { MINDGEEK_SOLUTIONS } from './data/solutions.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'features/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MINDGEEK_MODULES.map((m) => ({ slug: m.slug }));
    },
  },
  {
    path: 'solutions/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MINDGEEK_SOLUTIONS.map((s) => ({ slug: s.slug }));
    },
  },
  {
    path: 'legal/:type',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return [
        { type: 'privacy' },
        { type: 'terms' },
        { type: 'cookies' },
        { type: 'accessibility' },
        { type: 'responsible-ai' },
      ];
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
