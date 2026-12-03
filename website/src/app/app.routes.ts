import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'platform',
    loadComponent: () => import('./pages/platform/platform.component').then((m) => m.PlatformComponent),
  },
  {
    path: 'features',
    loadComponent: () => import('./pages/features/features.component').then((m) => m.FeaturesComponent),
  },
  {
    path: 'features/:slug',
    loadComponent: () => import('./pages/feature-detail/feature-detail.component').then((m) => m.FeatureDetailComponent),
  },
  {
    path: 'solutions',
    loadComponent: () => import('./pages/solutions/solutions.component').then((m) => m.SolutionsComponent),
  },
  {
    path: 'solutions/:slug',
    loadComponent: () => import('./pages/solution-detail/solution-detail.component').then((m) => m.SolutionDetailComponent),
  },
  {
    path: 'ai',
    loadComponent: () => import('./pages/ai/ai.component').then((m) => m.AiComponent),
  },
  {
    path: 'tour',
    loadComponent: () => import('./pages/tour/tour.component').then((m) => m.TourComponent),
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/pricing/pricing.component').then((m) => m.PricingComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'demo',
    loadComponent: () => import('./pages/demo/demo.component').then((m) => m.DemoComponent),
  },
  {
    path: 'security',
    loadComponent: () => import('./pages/security/security.component').then((m) => m.SecurityComponent),
  },
  {
    path: 'integrations',
    loadComponent: () => import('./pages/integrations/integrations.component').then((m) => m.IntegrationsComponent),
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq.component').then((m) => m.FaqComponent),
  },
  {
    path: 'legal/:type',
    loadComponent: () => import('./pages/legal/legal.component').then((m) => m.LegalComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
