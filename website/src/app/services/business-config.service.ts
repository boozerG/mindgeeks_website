import { Injectable, computed, signal } from '@angular/core';
import rawConfig from '../data/business-config.json';

export type AvailabilityStatus = 'available' | 'beta' | 'planned' | 'unverified';

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  legalEntity: string | null;
  websiteUrl: string | null;
  appUrl: string | null;
  salesEmail: string | null;
  supportEmail: string | null;
  phone: string | null;
  officeAddress: string | null;
  businessHours: string | null;
  socialLinks: Record<string, string>;
  demoEndpoint: string | null;
  whatsappNumber?: string | null;
  pricingApproved: boolean;
  freeDemoConfirmed: boolean;
  featureAvailability: Record<string, AvailabilityStatus>;
  verifiedIntegrations: string[];
  approvedTestimonials: Array<{ quote: string; author: string; role: string; school: string }>;
  legalContentApproved: boolean;
}

@Injectable({ providedIn: 'root' })
export class BusinessConfigService {
  readonly config = signal<BusinessConfig>(rawConfig as BusinessConfig);

  readonly hasAppUrl = computed(() => Boolean(this.config().appUrl));
  readonly hasPricing = computed(() => this.config().pricingApproved);
  readonly hasSocialLinks = computed(() => Object.keys(this.config().socialLinks || {}).length > 0);
  readonly demoCtaLabel = computed(() =>
    this.config().freeDemoConfirmed ? 'Book a free demo' : 'Book a demo'
  );

  availabilityFor(slug: string): AvailabilityStatus {
    return this.config().featureAvailability[slug] ?? 'unverified';
  }
}
