import { Component, input } from '@angular/core';
import { LaneRow } from '../lane-row/lane-row';

/** Dated entry (job, degree): period + location in the lane, heading and projected body on the right. */
@Component({
  selector: 'app-timeline-entry',
  imports: [LaneRow],
  template: `
    <app-lane-row>
      <div lane class="meta">
        <p class="label" [class.current]="current()">{{ period() }}</p>
        @if (current()) {
          <p class="badge label">Current role</p>
        }
        <p class="location muted">{{ location() }}</p>
      </div>
      <h3 class="heading">
        {{ heading() }}
        @if (subheading(); as sub) {
          <span class="sub">{{ sub }}</span>
        }
      </h3>
      <div class="body"><ng-content /></div>
    </app-lane-row>
  `,
  styles: `
    :host {
      display: block;
    }
    .meta {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .current {
      color: var(--color-accent);
    }
    .badge {
      align-self: flex-start;
      padding: 2px 10px;
      border-radius: 999px;
      background: var(--color-accent-tint);
      color: var(--color-accent-deep);
      font-size: 12px;
    }
    .location {
      font-size: 15px;
      line-height: 22px;
    }
    .heading {
      font-size: 24px;
      font-weight: 600;
      line-height: 30px;
      letter-spacing: -0.02em;
    }
    .sub {
      font-weight: 400;
      color: var(--color-muted);
    }
    .body {
      max-width: 760px;
      padding-top: 16px;
      color: var(--color-body);
    }
  `,
})
export class TimelineEntry {
  readonly period = input.required<string>();
  readonly location = input.required<string>();
  readonly heading = input.required<string>();
  readonly subheading = input<string>();
  readonly current = input(false);
}
