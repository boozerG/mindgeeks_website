import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { DemoComponent } from './pages/demo/demo.component';
import { HomeComponent } from './pages/home/home.component';
import { BusinessConfigService } from './services/business-config.service';
import { ThemeService } from './services/theme.service';

describe('Mindgeek Website', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, HomeComponent, DemoComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app shell with header and footer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('mg-header')).toBeTruthy();
    expect(el.querySelector('mg-footer')).toBeTruthy();
  });

  it('should render the Mindgeek hero headline on HomeComponent', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Great schools deserve smarter software.');
  });

  it('should hide Sign in and keep pricing unapproved by default in BusinessConfigService', () => {
    const biz = TestBed.inject(BusinessConfigService);
    expect(biz.hasAppUrl()).toBeFalse();
    expect(biz.hasPricing()).toBeFalse();
    expect(biz.availabilityFor('admissions')).toBe('unverified');
  });

  it('should cycle through light, logo, and dark themes in ThemeService', () => {
    const theme = TestBed.inject(ThemeService);
    theme.setTheme('light');
    expect(theme.label()).toBe('Warm');
    theme.toggle();
    expect(theme.mode()).toBe('logo');
    expect(theme.label()).toBe('Logo Theme');
    theme.toggle();
    expect(theme.mode()).toBe('dark');
  });

  it('should validate DemoComponent form before submission', async () => {
    const fixture = TestBed.createComponent(DemoComponent);
    fixture.detectChanges();
    const comp = fixture.componentInstance;
    await comp.submit();
    expect(comp.form.invalid).toBeTrue();
    expect(comp.status()).toBe('idle');
  });
});
