import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BusinessConfigService } from '../../services/business-config.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'mg-demo',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="mg-section">
      <div class="mg-container demo-grid">
        <div>
          <img src="/assets/gifs/calendar-demo.gif" alt="Animated demo calendar" width="96" height="96" style="object-fit: contain; margin-bottom: 0.75rem;" />
          <span class="mg-eyebrow">Schedule a Walkthrough</span>
          <h1 class="page-h1">{{ biz.demoCtaLabel() }}</h1>
          <p class="page-lead">
            Tell us about your institution, student strength, and priorities. We will prepare a tailored walkthrough without generic sales scripts.
          </p>
          <div class="mg-card-alt info-box">
            <strong>What to expect</strong>
            <ul>
              <li>Walkthrough aligned to your academic board and campus structure</li>
              <li>Discussion of CSV/XLSX data migration and role permissions</li>
              <li>Transparent timeline and module availability review</li>
            </ul>
          </div>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()" class="mg-card demo-form" novalidate>
          <!-- Honeypot field for spam protection -->
          <input type="text" formControlName="websiteTrap" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" />

          <div class="field-row">
            <label>
              Full name *
              <input type="text" formControlName="name" placeholder="Dr. Meera Krishnan" />
              @if (showError('name')) { <span class="err">Please enter your name.</span> }
            </label>
            <label>
              Work email *
              <input type="email" formControlName="workEmail" placeholder="principal@school.edu" />
              @if (showError('workEmail')) { <span class="err">Enter a valid work email.</span> }
            </label>
          </div>

          <div class="field-row">
            <label>
              Institution name *
              <input type="text" formControlName="institution" placeholder="Greenwood International School" />
              @if (showError('institution')) { <span class="err">Institution name is required.</span> }
            </label>
            <label>
              Your role *
              <select formControlName="role">
                <option value="">Select role</option>
                <option>Owner / Trustee</option>
                <option>Principal / Director</option>
                <option>Administrator / IT Lead</option>
                <option>Accountant / Finance</option>
                <option>Teacher / Coordinator</option>
              </select>
              @if (showError('role')) { <span class="err">Please select your role.</span> }
            </label>
          </div>

          <div class="field-row">
            <label>
              Student count *
              <select formControlName="studentCount">
                <option value="">Select range</option>
                <option>Under 250</option>
                <option>250 – 750</option>
                <option>750 – 1,500</option>
                <option>1,500 – 3,000</option>
                <option>3,000+</option>
              </select>
              @if (showError('studentCount')) { <span class="err">Please select student count.</span> }
            </label>
            <label>
              Phone (optional)
              <input type="tel" formControlName="phone" placeholder="+91 ..." />
            </label>
          </div>

          <div class="field-row">
            <label>
              Location / City (optional)
              <input type="text" formControlName="location" placeholder="Bengaluru, India" />
            </label>
            <label>
              Campus count (optional)
              <input type="number" min="1" formControlName="campusCount" placeholder="1" />
            </label>
          </div>

          <label>
            Modules of interest &amp; requirements (optional)
            <textarea rows="3" formControlName="requirements" placeholder="Admissions, Fee Finance, Parent Portal, Mindgeek AI..."></textarea>
          </label>

          <label class="consent-row">
            <input type="checkbox" formControlName="consent" />
            <span>I agree to Mindgeek contacting me regarding this demo request.</span>
          </label>
          @if (showError('consent')) { <span class="err">Consent is required to submit.</span> }

          <button type="submit" class="mg-btn mg-btn-primary" [disabled]="status() === 'loading'">
            {{ status() === 'loading' ? 'Submitting...' : biz.demoCtaLabel() }}
          </button>

          @if (status() === 'unconfigured') {
            <div class="notice notice-warn" role="status">
              <strong>Demo endpoint not yet configured:</strong> Your form validated cleanly, but <code>demoEndpoint</code> in <code>business-config.json</code> is currently <code>null</code>, so no request was sent. Configure <code>demoEndpoint</code> to enable live submissions.
            </div>
          }
          @if (status() === 'error') {
            <div class="notice notice-err" role="alert">
              Unable to submit right now. Please try again or use a configured contact channel.
            </div>
          }
          @if (status() === 'wa-link') {
            <div class="notice notice-ok" role="status">
              <p><strong>Details validated!</strong> Send your demo request directly via WhatsApp or Email:</p>
              <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; margin-top: 0.65rem;">
                @if (waUrl()) {
                  <a [href]="waUrl()" target="_blank" rel="noopener noreferrer" class="mg-btn mg-btn-primary">
                    Send via WhatsApp (+91 9361015476)
                  </a>
                }
                @if (mailtoUrl()) {
                  <a [href]="mailtoUrl()" class="mg-btn mg-btn-secondary">
                    Send via Email (sagayarajgilbert&#64;gmail.com)
                  </a>
                }
              </div>
            </div>
          }
          @if (status() === 'success') {
            <div class="notice notice-ok" role="status">
              Thank you—your demo request has been sent to our team.
            </div>
          }
        </form>
      </div>
    </section>
  `,
  styles: [`
    .demo-grid { display: grid; gap: 2.5rem; align-items: start; }
    .page-h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 0.5rem; }
    .page-lead { margin-top: 0.85rem; color: var(--text-secondary); }
    .info-box { margin-top: 1.75rem; padding: 1.25rem; }
    .info-box ul { margin: 0.6rem 0 0; padding-left: 1.2rem; display: grid; gap: 0.45rem; font-size: 0.9rem; color: var(--text-secondary); }
    .demo-form { padding: clamp(1.5rem, 3vw, 2rem); display: grid; gap: 1rem; }
    .field-row { display: grid; gap: 1rem; }
    label { display: grid; gap: 0.35rem; font-size: 0.85rem; font-weight: 500; }
    input[type='text'], input[type='email'], input[type='tel'], input[type='number'], select, textarea {
      width: 100%; padding: 0.65rem 0.8rem; border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong); background: var(--bg-canvas); color: var(--text-primary); font-size: 0.92rem;
    }
    .consent-row { display: flex; align-items: flex-start; gap: 0.55rem; font-weight: 400; color: var(--text-secondary); }
    .err { font-size: 0.78rem; color: var(--status-error); }
    .notice { padding: 0.85rem 1rem; border-radius: var(--radius-sm); font-size: 0.86rem; }
    .notice-warn { background: var(--status-warning-bg); color: var(--status-warning); }
    .notice-err { background: rgba(189, 85, 85, 0.14); color: var(--status-error); }
    .notice-ok { background: var(--status-success-bg); color: var(--status-success); }
    @media (min-width: 640px) { .field-row { grid-template-columns: 1fr 1fr; } }
    @media (min-width: 960px) { .demo-grid { grid-template-columns: 1fr 1.25fr; } }
  `]
})
export class DemoComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly seo = inject(SeoService);
  readonly biz = inject(BusinessConfigService);

  readonly status = signal<'idle' | 'loading' | 'success' | 'wa-link' | 'error' | 'unconfigured'>('idle');
  readonly waUrl = signal<string | null>(null);
  readonly mailtoUrl = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    websiteTrap: [''],
    name: ['', Validators.required],
    workEmail: ['', [Validators.required, Validators.email]],
    institution: ['', Validators.required],
    role: ['', Validators.required],
    studentCount: ['', Validators.required],
    phone: [''],
    location: [''],
    campusCount: [''],
    requirements: [''],
    consent: [false, Validators.requiredTrue],
  });

  ngOnInit(): void {
    this.seo.setPage('Book a Demo', 'Request a tailored Mindgeek walkthrough for your school.', '/demo');
  }

  showError(ctrl: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[ctrl];
    return (c.touched || this.submitted()) && c.invalid;
  }

  async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.controls.websiteTrap.value) return;
    if (this.form.invalid) return;

    const endpoint = this.biz.config().demoEndpoint;
    if (!endpoint) {
      this.status.set('unconfigured');
      return;
    }

    this.status.set('loading');
    this.waUrl.set(null);
    this.mailtoUrl.set(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form.getRawValue()),
      });
      if (!res.ok) {
        this.status.set('error');
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        whatsappUrl?: string | null;
        mailtoUrl?: string | null;
      };
      if (data.mode === 'sent') {
        this.status.set('success');
      } else {
        this.waUrl.set(data.whatsappUrl ?? null);
        this.mailtoUrl.set(data.mailtoUrl ?? null);
        this.status.set('wa-link');
      }
    } catch {
      this.status.set('error');
    }
  }
}
