import { Component, computed, inject, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon';
import { CopyButtonComponent } from '../shared/copy-button';
import { I18nService } from '../core/i18n/i18n.service';
import { SITE, withUtm } from '../core/site.config';

@Component({
  selector: 'app-install',
  imports: [RevealDirective, IconComponent, CopyButtonComponent],
  styles: [
    `
      summary::-webkit-details-marker {
        display: none;
      }
    `,
  ],
  template: `
    <section
      id="install"
      class="bg-bg-subtle border-border-soft scroll-mt-20 border-y py-20 sm:py-28"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center" appReveal>
          <p
            class="text-brand-600 dark:text-brand-400 text-sm font-semibold tracking-widest uppercase"
          >
            {{ c().eyebrow }}
          </p>
          <h2 class="text-fg mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {{ c().title }}
          </h2>
          <p class="text-fg-muted mt-4 text-lg text-pretty">{{ c().subtitle }}</p>
        </div>

        <div class="mx-auto mt-12 max-w-3xl" appReveal>
          <div class="border-border-soft bg-surface overflow-hidden rounded-2xl border shadow-xl">
            <div
              class="border-border-soft flex flex-wrap items-stretch gap-1 border-b px-2 py-2"
              role="tablist"
              [attr.aria-label]="i18n.content().nav.installTabsLabel"
            >
              @for (tab of c().tabs; track tab.id) {
                <button
                  type="button"
                  role="tab"
                  [id]="'install-tab-' + tab.id"
                  aria-controls="install-panel"
                  [attr.aria-selected]="active() === tab.id"
                  [attr.tabindex]="active() === tab.id ? 0 : -1"
                  (click)="active.set(tab.id)"
                  (keydown)="onTabKeydown($event, tab.id)"
                  class="rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
                  [class]="
                    active() === tab.id
                      ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                      : 'text-fg-muted hover:text-fg hover:bg-surface-2'
                  "
                >
                  {{ tab.label }}
                </button>
              }
            </div>
            <div
              class="relative"
              role="tabpanel"
              id="install-panel"
              [attr.aria-labelledby]="'install-tab-' + active()"
              tabindex="0"
            >
              <div class="absolute top-3 right-3 z-10">
                <app-copy-button
                  [text]="activeCode()"
                  [label]="c().copy"
                  [copiedLabel]="c().copied"
                />
              </div>
              <pre
                class="text-fg overflow-x-auto p-5 pt-12 font-mono text-sm leading-relaxed"
              ><code>{{ activeCode() }}</code></pre>
            </div>
          </div>
        </div>

        <div class="mx-auto mt-6 max-w-3xl space-y-3 text-center text-sm" appReveal>
          <p class="text-fg-muted">{{ c().trackers }}</p>
          <p class="text-fg-muted">
            {{ c().guidesLead }}
            <a
              class="text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-4"
              [href]="i18n.pageHref('quickstart')"
              >{{ i18n.content().nav.pages.quickstart }}</a
            >
            ·
            <a
              class="text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-4"
              [href]="i18n.pageHref('agents')"
              >{{ i18n.content().nav.pages.agents }}</a
            >
          </p>
        </div>

        <div class="mx-auto mt-12 max-w-3xl" appReveal>
          <h3 class="text-fg text-center text-lg font-semibold">{{ c().targetsTitle }}</h3>
          <div class="border-border-soft bg-surface mt-5 overflow-hidden rounded-2xl border">
            <table class="w-full text-left text-sm">
              <thead
                class="border-border-soft text-fg-subtle border-b text-xs uppercase tracking-wider"
              >
                <tr>
                  <th class="px-5 py-3 font-semibold">{{ c().targetsHead.tool }}</th>
                  <th class="px-5 py-3 font-semibold">{{ c().targetsHead.skills }}</th>
                  <th class="hidden px-5 py-3 font-semibold sm:table-cell">
                    {{ c().targetsHead.orchestration }}
                  </th>
                </tr>
              </thead>
              <tbody>
                @for (row of c().targets; track row.tool) {
                  <tr class="border-border-soft border-b last:border-0">
                    <td class="text-fg px-5 py-4 font-semibold">{{ row.tool }}</td>
                    <td class="text-fg-muted px-5 py-4">{{ row.skills }}</td>
                    <td class="text-fg-muted hidden px-5 py-4 sm:table-cell">
                      {{ row.orchestration }}
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <p class="text-fg-muted mt-5 flex items-start justify-center gap-2 text-center text-sm">
            <span class="text-brand-400 mt-0.5 shrink-0"
              ><app-icon name="spark" [size]="16"
            /></span>
            <span>{{ c().note }}</span>
          </p>
        </div>

        <div
          class="border-brand-400/30 bg-brand-500/5 mx-auto mt-14 max-w-4xl rounded-3xl border p-6 sm:p-9"
          role="group"
          aria-labelledby="install-review-guide-title"
          appReveal
        >
          <div class="mx-auto max-w-2xl text-center">
            <h3 id="install-review-guide-title" class="text-fg text-2xl font-bold text-balance">
              {{ c().reviewGuide.title }}
            </h3>
            <p class="text-fg-muted mt-3 text-sm leading-relaxed">{{ c().reviewGuide.intro }}</p>
          </div>
          <details class="group mt-6">
            <summary
              class="text-brand-600 dark:text-brand-400 mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold"
            >
              {{ c().reviewGuide.toggle }}
              <span class="transition-transform duration-300 group-open:rotate-180">
                <app-icon name="chevron" [size]="16" />
              </span>
            </summary>
            <!-- min-w-0 lets long commands scroll inside each card instead of widening the page. -->
            <ol id="install-review-steps" class="mt-5 grid gap-4 sm:grid-cols-2">
              @for (step of c().reviewGuide.steps; track step.title; let index = $index) {
                <li class="border-border-soft bg-surface min-w-0 rounded-2xl border p-5">
                  <div class="flex min-w-0 items-start gap-3">
                    <span
                      class="bg-brand-500/10 text-brand-600 dark:text-brand-400 grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold"
                      aria-hidden="true"
                      >{{ index + 1 }}</span
                    >
                    <div class="min-w-0">
                      <h4 class="text-fg font-semibold">{{ step.title }}</h4>
                      <p class="text-fg-muted mt-1 text-sm leading-relaxed">{{ step.desc }}</p>
                    </div>
                  </div>
                  @if (step.code) {
                    <pre
                      class="bg-surface-2 text-fg mt-4 overflow-x-auto rounded-xl p-3 font-mono text-xs leading-relaxed"
                    ><code>{{ step.code }}</code></pre>
                  }
                </li>
              }
            </ol>
            <p class="mt-5 text-center text-sm">
              <a
                class="text-brand-600 dark:text-brand-400 underline underline-offset-4"
                [href]="reviewGuideHref"
                target="_blank"
                rel="noopener noreferrer"
                >{{ c().reviewGuide.readmeLabel }}</a
              >
            </p>
          </details>
        </div>
      </div>
    </section>
  `,
})
export class InstallComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly c = () => this.i18n.content().install;
  protected readonly reviewGuideHref = withUtm(`${SITE.repo}#ai-prmr-reviewer-opt-in`, 'install');

  protected readonly active = signal<string>('brew');
  protected readonly activeCode = computed(() => {
    const tabs = this.i18n.content().install.tabs;
    return tabs.find((t) => t.id === this.active())?.code ?? tabs[0].code;
  });

  protected onTabKeydown(event: KeyboardEvent, currentId: string): void {
    const tabs = this.i18n.content().install.tabs;
    const currentIndex = tabs.findIndex((tab) => tab.id === currentId);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % tabs.length
        : event.key === 'ArrowLeft'
          ? (currentIndex - 1 + tabs.length) % tabs.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : -1;

    if (nextIndex < 0) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    this.active.set(nextTab.id);
    (event.currentTarget as HTMLElement).parentElement
      ?.querySelector<HTMLElement>(`#install-tab-${nextTab.id}`)
      ?.focus();
  }
}
