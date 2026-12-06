import { Component, input } from '@angular/core';
import { CopyButtonComponent } from './copy-button';

/** A copyable, horizontally scrollable command block used by the guide pages. */
@Component({
  selector: 'app-code-block',
  imports: [CopyButtonComponent],
  host: { class: 'block min-w-0' },
  template: `
    <div class="border-border-soft bg-surface-2 relative min-w-0 overflow-hidden rounded-xl border">
      <div class="absolute top-2 right-2 z-10">
        <app-copy-button [text]="code()" [label]="copyLabel()" [copiedLabel]="copiedLabel()" />
      </div>
      <pre
        class="text-fg overflow-x-auto p-4 pt-11 font-mono text-xs leading-relaxed sm:text-sm"
      ><code>{{ code() }}</code></pre>
    </div>
  `,
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  readonly copyLabel = input.required<string>();
  readonly copiedLabel = input.required<string>();
}
