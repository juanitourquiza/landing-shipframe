import { Component, computed, input } from '@angular/core';
import { GuidePageContent } from '../core/i18n/content.model';
import { SITE, UtmCampaign, withUtm } from '../core/site.config';
import { IconComponent } from './icon';

/** Closing "next steps" block for guide pages: sibling guides plus the GitHub repository. */
@Component({
  selector: 'app-guide-next',
  imports: [IconComponent],
  template: `
    <section class="py-16 sm:py-20" aria-labelledby="guide-next-title">
      <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div class="border-brand-400/30 bg-brand-500/5 rounded-3xl border p-6 text-center sm:p-9">
          <h2 id="guide-next-title" class="text-fg text-2xl font-bold">{{ next().title }}</h2>
          <ul class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            @for (link of next().links; track link.href) {
              <li>
                <a
                  [href]="link.href"
                  class="text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-4"
                  >{{ link.label }}</a
                >
              </li>
            }
          </ul>
          <a
            [href]="repoHref()"
            target="_blank"
            rel="noopener noreferrer"
            class="border-border-soft text-fg hover:bg-surface-2 mt-7 inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-base font-semibold transition-colors"
          >
            <app-icon name="github" [size]="18" />
            {{ next().repo }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class GuideNextComponent {
  readonly next = input.required<GuidePageContent['next']>();
  readonly campaign = input.required<UtmCampaign>();
  protected readonly repoHref = computed(() => withUtm(SITE.docs, this.campaign()));
}
