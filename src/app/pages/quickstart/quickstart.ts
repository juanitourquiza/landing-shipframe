import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { CodeBlockComponent } from '../../shared/code-block';
import { GuideNextComponent } from '../../shared/guide-next';
import { PageHeroComponent } from '../../shared/page-hero';

@Component({
  selector: 'app-quickstart',
  imports: [PageHeroComponent, CodeBlockComponent, GuideNextComponent],
  template: `
    <app-page-hero [eyebrow]="c().eyebrow" [title]="c().title" [subtitle]="c().subtitle">
      <p
        class="border-border-soft bg-surface/60 text-fg-muted mt-6 inline-flex rounded-full border px-3.5 py-1.5 text-xs font-medium"
      >
        {{ c().duration }}
      </p>
    </app-page-hero>

    <section class="pb-12" aria-labelledby="quickstart-setup-title">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id="quickstart-setup-title" class="sr-only">{{ c().eyebrow }}</h2>
        <ol class="space-y-5">
          @for (step of c().steps; track step.title; let index = $index) {
            <li class="border-border-soft bg-surface min-w-0 rounded-2xl border p-5 sm:p-6">
              <div class="flex min-w-0 items-start gap-3">
                <span
                  class="bg-brand-500/10 text-brand-600 dark:text-brand-400 grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold"
                  aria-hidden="true"
                  >{{ index + 1 }}</span
                >
                <div class="min-w-0 flex-1">
                  <h3 class="text-fg text-lg font-semibold">{{ step.title }}</h3>
                  <p class="text-fg-muted mt-1 text-sm leading-relaxed">{{ step.desc }}</p>
                  @if (step.code) {
                    <app-code-block
                      class="mt-4"
                      [code]="step.code"
                      [copyLabel]="p().copy"
                      [copiedLabel]="p().copied"
                    />
                  }
                  @if (step.hint) {
                    <p class="text-fg-muted mt-3 text-sm">
                      {{ step.hint }}
                      <a
                        class="text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-4"
                        [href]="i18n.pageHref('agents')"
                        >{{ i18n.content().nav.pages.agents }}</a
                      >
                    </p>
                  }
                </div>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>

    <section
      class="bg-bg-subtle border-border-soft border-y py-16 sm:py-20"
      aria-labelledby="quickstart-prompts-title"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            id="quickstart-prompts-title"
            class="text-fg text-3xl font-bold tracking-tight text-balance"
          >
            {{ c().promptsTitle }}
          </h2>
          <p class="text-fg-muted mt-4 text-lg text-pretty">{{ c().promptsIntro }}</p>
        </div>
        <ol class="mt-10 grid gap-5 md:grid-cols-3">
          @for (item of c().prompts; track item.prompt) {
            <li class="border-border-soft bg-surface flex min-w-0 flex-col rounded-2xl border p-5">
              <h3 class="text-fg font-mono text-base font-semibold">“{{ item.prompt }}”</h3>
              <dl class="mt-4 space-y-3 text-sm">
                <div>
                  <dt class="text-fg-subtle text-xs font-semibold tracking-wider uppercase">
                    {{ c().promptSkillLabel }}
                  </dt>
                  <dd class="text-brand-600 dark:text-brand-400 mt-1 font-mono">
                    {{ item.skill }}
                  </dd>
                </div>
                <div>
                  <dt class="text-fg-subtle text-xs font-semibold tracking-wider uppercase">
                    {{ c().promptExpectLabel }}
                  </dt>
                  <dd class="text-fg-muted mt-1 leading-relaxed">{{ item.expect }}</dd>
                </div>
              </dl>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="py-16 sm:py-20">
      <div class="mx-auto grid max-w-5xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div class="border-border-soft bg-surface min-w-0 rounded-2xl border p-6">
          <h2 class="text-fg text-xl font-bold">{{ c().trackersTitle }}</h2>
          <p class="text-fg-muted mt-2 text-sm leading-relaxed">{{ c().trackersDesc }}</p>
        </div>
        <div class="border-border-soft bg-surface min-w-0 rounded-2xl border p-6">
          <h2 class="text-fg text-xl font-bold">{{ c().updateTitle }}</h2>
          <p class="text-fg-muted mt-2 text-sm leading-relaxed">{{ c().updateDesc }}</p>
          <app-code-block
            class="mt-4"
            [code]="c().updateCode"
            [copyLabel]="p().copy"
            [copiedLabel]="p().copied"
          />
        </div>
      </div>
    </section>

    <app-guide-next [next]="c().next" campaign="quickstart" />
  `,
})
export class Quickstart {
  protected readonly i18n = inject(I18nService);
  protected readonly p = () => this.i18n.content().pages;
  protected readonly c = () => this.i18n.content().pages.quickstart;
}
