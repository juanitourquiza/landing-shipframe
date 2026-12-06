import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { SITE, withUtm } from '../../core/site.config';
import { CodeBlockComponent } from '../../shared/code-block';
import { GuideNextComponent } from '../../shared/guide-next';
import { PageHeroComponent } from '../../shared/page-hero';

@Component({
  selector: 'app-agents',
  imports: [PageHeroComponent, CodeBlockComponent, GuideNextComponent],
  template: `
    <app-page-hero [eyebrow]="c().eyebrow" [title]="c().title" [subtitle]="c().subtitle" />

    <section class="pb-16" aria-labelledby="agents-hosts-title">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 id="agents-hosts-title" class="text-fg text-center text-2xl font-bold sm:text-3xl">
          {{ c().hostsTitle }}
        </h2>
        <ul class="mt-10 grid gap-5 md:grid-cols-2">
          @for (host of c().hosts; track host.id) {
            <li
              [id]="'agent-' + host.id"
              class="border-border-soft bg-surface flex min-w-0 scroll-mt-20 flex-col rounded-2xl border p-5 sm:p-6"
            >
              <h3 class="text-fg text-xl font-bold">{{ host.name }}</h3>
              <p class="text-fg-muted mt-2 text-sm leading-relaxed">{{ host.summary }}</p>
              @if (host.id === 'chatgpt') {
                <a
                  [href]="plugin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="border-accent-400/60 text-fg hover:bg-accent-400/10 mt-4 inline-flex w-fit items-center rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors"
                  >{{ host.usage }}</a
                >
              } @else {
                <p class="text-fg-subtle mt-4 text-xs font-semibold tracking-wider uppercase">
                  {{ c().installLabel }}
                </p>
                <app-code-block
                  class="mt-2"
                  [code]="host.code"
                  [copyLabel]="p().copy"
                  [copiedLabel]="p().copied"
                />
                <p class="text-fg-muted mt-4 text-sm">
                  <span class="text-fg-subtle text-xs font-semibold tracking-wider uppercase"
                    >{{ c().usageLabel }}:</span
                  >
                  <code class="text-brand-600 dark:text-brand-400 ml-1 font-mono">{{
                    host.usage
                  }}</code>
                </p>
              }
              @if (host.docs) {
                <a
                  class="text-brand-600 dark:text-brand-400 mt-3 w-fit text-sm underline underline-offset-4"
                  [href]="docsHref(host.docs.href)"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ host.docs.label }}</a
                >
              }
            </li>
          }
        </ul>
      </div>
    </section>

    <section
      id="agents-md"
      class="bg-bg-subtle border-border-soft scroll-mt-20 border-y py-16 sm:py-20"
      aria-labelledby="agents-md-title"
    >
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id="agents-md-title" class="text-fg text-center text-2xl font-bold sm:text-3xl">
          {{ c().agentsMd.title }}
        </h2>
        <p class="text-fg-muted mt-4 text-center text-lg text-pretty">{{ c().agentsMd.desc }}</p>
        <p class="text-fg-subtle mt-6 text-center text-xs font-semibold tracking-wider uppercase">
          {{ c().agentsMd.toolsLabel }}
        </p>
        <ul class="mt-3 flex flex-wrap justify-center gap-2">
          @for (tool of c().agentsMd.tools; track tool) {
            <li
              class="border-border-soft bg-surface text-fg rounded-full border px-3.5 py-1.5 text-sm font-medium"
            >
              {{ tool }}
            </li>
          }
        </ul>
        <app-code-block
          class="mt-6"
          [code]="c().agentsMd.code"
          [copyLabel]="p().copy"
          [copiedLabel]="p().copied"
        />
        <p class="text-fg-muted mt-4 text-center text-sm">{{ c().agentsMd.note }}</p>
      </div>
    </section>

    <section class="pt-16 sm:pt-20" aria-labelledby="agents-all-title">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id="agents-all-title" class="text-fg text-center text-2xl font-bold">
          {{ c().allTitle }}
        </h2>
        <p class="text-fg-muted mt-3 text-center">{{ c().allDesc }}</p>
        <app-code-block
          class="mt-6"
          [code]="c().allCode"
          [copyLabel]="p().copy"
          [copiedLabel]="p().copied"
        />
      </div>
    </section>

    <app-guide-next [next]="c().next" campaign="agents" />
  `,
})
export class Agents {
  protected readonly i18n = inject(I18nService);
  protected readonly p = () => this.i18n.content().pages;
  protected readonly c = () => this.i18n.content().pages.agents;
  protected readonly plugin = SITE.plugin;
  protected readonly docsHref = (href: string) => withUtm(href, 'agents');
}
