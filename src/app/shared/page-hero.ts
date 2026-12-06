import { Component, input } from '@angular/core';

/** Top-of-page heading block for guide pages: eyebrow, the page's single h1, and a lead. */
@Component({
  selector: 'app-page-hero',
  template: `
    <header class="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
        <div
          class="page-glow absolute top-[-30%] left-1/2 h-[420px] w-[760px] -translate-x-1/2"
        ></div>
      </div>
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p
          class="text-brand-600 dark:text-brand-400 text-sm font-semibold tracking-widest uppercase"
        >
          {{ eyebrow() }}
        </p>
        <h1 class="text-fg mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {{ title() }}
        </h1>
        <p class="text-fg-muted mt-5 text-lg leading-relaxed text-pretty">{{ subtitle() }}</p>
        <ng-content />
      </div>
    </header>
  `,
  styles: [
    `
      .page-glow {
        background: radial-gradient(ellipse at center, var(--glow), transparent 65%);
      }
    `,
  ],
})
export class PageHeroComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
