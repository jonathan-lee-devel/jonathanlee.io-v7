import { Component } from '@angular/core';

/**
 * The page's core layout primitive: a hairline-divided row with a fixed-width
 * label lane on the left and content on the right. Stacks on narrow screens.
 *
 * Usage: <app-lane-row><div lane>…</div> …content…</app-lane-row>
 */
@Component({
  selector: 'app-lane-row',
  template: `
    <div class="lane"><ng-content select="[lane]" /></div>
    <div class="content"><ng-content /></div>
  `,
  styles: `
    :host {
      display: flex;
      align-items: var(--lane-row-align, flex-start);
      padding: var(--lane-row-padding, 32px 0 8px);
      border-top: 1px solid var(--color-rule);
    }
    .lane {
      width: var(--lane);
      flex-shrink: 0;
    }
    .content {
      flex: 1;
      min-width: 0;
    }
    @media (max-width: 900px) {
      :host {
        flex-direction: column;
        align-items: stretch;
        gap: var(--lane-row-gap, 12px);
      }
      .lane {
        width: auto;
        order: var(--lane-row-lane-order, 0);
      }
    }
  `,
})
export class LaneRow {}
