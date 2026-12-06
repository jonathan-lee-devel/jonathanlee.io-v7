import { Component, computed, input } from '@angular/core';

/**
 * Underlined link with a trailing ↗. External http(s) links open in a new tab
 * and announce that to assistive technology.
 */
@Component({
  selector: 'a[appArrowLink]',
  host: {
    '[attr.href]': 'href()',
    '[attr.target]': 'external() ? "_blank" : null',
    '[attr.rel]': 'external() ? "noopener noreferrer" : null',
  },
  template: `
    <ng-content />
    &nbsp;<span class="arrow" aria-hidden="true">↗</span>
    @if (external()) {
      <span class="sr-only">(opens in a new tab)</span>
    }
  `,
  styles: `
    :host {
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-thickness: 1px;
      white-space: nowrap;
    }
    :host(:hover) {
      text-decoration-thickness: 2px;
    }
    .arrow {
      display: inline-block;
      transition: transform 0.15s ease-out;
    }
    :host(:hover) .arrow,
    :host(:focus-visible) .arrow {
      transform: translate(2px, -2px);
    }
  `,
})
export class ArrowLink {
  readonly href = input.required<string>();
  protected readonly external = computed(() => /^https?:\/\//.test(this.href()));
}
