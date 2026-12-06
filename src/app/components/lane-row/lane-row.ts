import { Component } from '@angular/core';

/**
 * The page's core layout primitive: a row with a fixed-width label lane on the
 * left and content on the right. Stacks on narrow screens. Hosts tune it via
 * the --lane-row-* custom properties.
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
      padding: var(--lane-row-padding, 0);
      border-top: var(--lane-row-border, none);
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
      }
    }
  `,
})
export class LaneRow {}
