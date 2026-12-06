import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InstallComponent } from './install';

describe('InstallComponent tabs', () => {
  beforeEach(async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe(): void {
          return;
        }
        disconnect(): void {
          return;
        }
        unobserve(): void {
          return;
        }
      },
    );
    await TestBed.configureTestingModule({ imports: [InstallComponent] }).compileComponents();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });

  it('exposes a labelled tablist and tab panel with matching relationships', () => {
    const fixture = TestBed.createComponent(InstallComponent);
    fixture.detectChanges();

    const tablist = fixture.nativeElement.querySelector('[role="tablist"]');
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    const panel = fixture.nativeElement.querySelector('[role="tabpanel"]');

    expect(tablist.getAttribute('aria-label')).toBeTruthy();
    expect(tabs.length).toBeGreaterThan(1);
    expect(tabs[0].getAttribute('aria-controls')).toBe(panel.id);
    // Homebrew is the first and default tab: the basic install comes first.
    expect(tabs[0].id).toBe('install-tab-brew');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id);
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[1].getAttribute('tabindex')).toBe('-1');
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
  });

  it('moves selection and focus with the arrow keys', () => {
    const fixture = TestBed.createComponent(InstallComponent);
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');

    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();

    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('tabindex')).toBe('0');
    expect(fixture.nativeElement.ownerDocument.activeElement).toBe(tabs[1]);
  });

  it('constrains long review-guide commands to their cards', () => {
    const fixture = TestBed.createComponent(InstallComponent);
    fixture.detectChanges();

    const steps = fixture.nativeElement.querySelectorAll('#install-review-steps > li');
    expect(steps.length).toBe(4);
    for (const step of steps) {
      expect(step.classList.contains('min-w-0')).toBe(true);
      expect(step.querySelector('.flex')?.classList.contains('min-w-0')).toBe(true);
    }
  });

  it('shows the basic install before the secondary, collapsible AI review guide', () => {
    const fixture = TestBed.createComponent(InstallComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;

    const tabLabels = Array.from(root.querySelectorAll('[role="tab"]')).map((tab) =>
      tab.textContent?.trim(),
    );
    expect(tabLabels.slice(0, 3)).toEqual(['Homebrew', 'One-line', 'npx']);

    const panel = root.querySelector('[role="tabpanel"]') as HTMLElement;
    const reviewGuide = root.querySelector('#install-review-guide-title') as HTMLElement;
    // The review guide follows the install panel in document order.
    expect(
      panel.compareDocumentPosition(reviewGuide) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    const details = root.querySelector('#install-review-steps')?.closest('details');
    expect(details).toBeTruthy();
    expect(details?.hasAttribute('open')).toBe(false);
    expect(details?.querySelector('summary')?.textContent).toContain('setup steps');

    const readme = details?.querySelector('a') as HTMLAnchorElement;
    expect(readme.href).toContain('utm_campaign=install');
    expect(readme.href).toContain('#ai-prmr-reviewer-opt-in');

    expect(root.textContent).toContain('--agents');
    expect(root.textContent).toContain('GitHub Issues');
    expect(root.querySelector('a[href="/quickstart/"]')).toBeTruthy();
    expect(root.querySelector('a[href="/agents/"]')).toBeTruthy();
  });
});
