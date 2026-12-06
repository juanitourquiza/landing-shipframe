import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { GuideNextComponent } from '../../shared/guide-next';
import { PageHeroComponent } from '../../shared/page-hero';

@Component({
  selector: 'app-compare',
  imports: [PageHeroComponent, GuideNextComponent],
  template: `
    <app-page-hero [eyebrow]="c().eyebrow" [title]="c().title" [subtitle]="c().subtitle" />

    <section class="pb-16" aria-labelledby="compare-table-title">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p class="text-fg-muted mx-auto max-w-3xl text-center text-lg text-pretty">
          {{ c().intro }}
        </p>
        <h2 id="compare-table-title" class="text-fg mt-12 text-center text-2xl font-bold">
          {{ c().tableCaption }}
        </h2>
        <!-- The table scrolls inside its own region on narrow screens instead of widening the page. -->
        <div
          class="border-border-soft bg-surface mt-6 overflow-x-auto rounded-2xl border"
          role="region"
          aria-labelledby="compare-table-title"
          tabindex="0"
        >
          <table class="w-full min-w-[720px] text-left text-sm">
            <thead class="border-border-soft border-b">
              <tr>
                <th scope="col" class="text-fg-subtle px-5 py-3 text-xs font-semibold uppercase">
                  {{ c().aspectLabel }}
                </th>
                @for (tool of c().tools; track tool.name; let first = $first) {
                  <th
                    scope="col"
                    class="px-5 py-3 font-semibold"
                    [class]="first ? 'text-brand-600 dark:text-brand-400' : 'text-fg'"
                  >
                    @if (tool.href) {
                      <a
                        [href]="tool.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="underline underline-offset-4"
                        >{{ tool.name }}</a
                      >
                    } @else {
                      {{ tool.name }}
                    }
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of c().rows; track row.aspect) {
                <tr class="border-border-soft border-b align-top last:border-0">
                  <th scope="row" class="text-fg px-5 py-4 font-semibold">{{ row.aspect }}</th>
                  @for (value of row.values; track $index) {
                    <td class="text-fg-muted px-5 py-4 leading-relaxed">{{ value }}</td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="text-fg-subtle mx-auto mt-4 max-w-3xl text-center text-xs">
          {{ c().disclaimer }}
        </p>
      </div>
    </section>

    <section
      class="bg-bg-subtle border-border-soft border-y py-16 sm:py-20"
      aria-labelledby="compare-fit-title"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 id="compare-fit-title" class="text-fg text-center text-3xl font-bold tracking-tight">
          {{ c().fitTitle }}
        </h2>
        <ul class="mt-10 grid gap-5 md:grid-cols-3">
          @for (item of c().fit; track item.title) {
            <li class="border-border-soft bg-surface min-w-0 rounded-2xl border p-6">
              <h3 class="text-fg text-lg font-semibold">{{ item.title }}</h3>
              <p class="text-fg-muted mt-2 text-sm leading-relaxed">{{ item.desc }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <app-guide-next [next]="c().next" campaign="compare" />
  `,
})
export class Compare {
  private readonly i18n = inject(I18nService);
  protected readonly c = () => this.i18n.content().pages.compare;
}
