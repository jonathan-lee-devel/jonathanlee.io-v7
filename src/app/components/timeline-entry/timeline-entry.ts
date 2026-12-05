import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, Component, input } from '@angular/core';
import { LaneRow } from '../lane-row/lane-row';

/** Dated entry (job, degree): period + location in the lane, heading and projected body on the right. */
@Component({
  selector: 'app-timeline-entry',
  imports: [LaneRow, NgOptimizedImage],
  template: `
    <app-lane-row>
      <div lane class="meta">
        <p class="label" [class.current]="current()">{{ period() }}</p>
        @if (current()) {
          <p class="badge label">Current role</p>
        }
        <p class="location muted">{{ location() }}</p>
      </div>
      <div class="title-row">
        <h3 class="heading">
          {{ heading() }}
          @if (subheading(); as sub) {
            <span class="sub">{{ sub }}</span>
          }
        </h3>
        @if (logo(); as src) {
          <span class="logo">
            <img [ngSrc]="src" [alt]="logoAlt() ?? ''" width="20" height="20" />
          </span>
        }
      </div>
      <div class="body" [class.tight]="tight()"><ng-content /></div>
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
      background: var(--color-chip);
      color: var(--color-accent-deep);
      font-size: 12px;
    }
    .location {
      font-size: 15px;
      line-height: 22px;
    }
    /* Inline flow keeps the logo right after the last word when the heading wraps. */
    .title-row {
      font-size: 24px;
      line-height: 30px;
    }
    .logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: top;
      margin-left: 12px;
      width: 28px;
      height: 28px;
      padding: 4px;
      border-radius: 6px;
      /* White in both themes so dark marks (Ericsson, JLR) stay visible. */
      background: #ffffff;
      box-shadow: 0 0 0 1px var(--color-logo-ring);
    }
    .logo img {
      display: block;
      object-fit: contain;
    }
    .heading {
      display: inline;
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
    .body.tight {
      padding-top: 8px;
    }
    @media (max-width: 600px) {
      :host {
        --lane-row-padding: 20px 0 24px;
      }
      /* Period left, location right; the current-role badge sits on its own line above. */
      .meta {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 12px;
      }
      .badge {
        grid-row: 1;
        grid-column: 1 / -1;
        justify-self: start;
        padding: 0 8px;
        font-size: 11px;
        line-height: 18px;
      }
      .location {
        font-size: 13px;
        line-height: 16px;
        white-space: nowrap;
      }
      .title-row {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        font-size: 19px;
        line-height: 25px;
      }
      .heading {
        font-size: 19px;
        line-height: 25px;
      }
      .logo {
        flex-shrink: 0;
        margin-left: 0;
        width: 26px;
        height: 26px;
      }
      .logo img {
        width: 18px;
        height: 18px;
      }
      .body {
        padding-top: 12px;
        font-size: 15px;
        line-height: 22px;
      }
      .body.tight {
        padding-top: 4px;
      }
    }
  `,
})
export class TimelineEntry {
  readonly period = input.required<string>();
  readonly location = input.required<string>();
  readonly heading = input.required<string>();
  readonly subheading = input<string>();
  readonly current = input(false);
  /** Tighter heading-to-body spacing for a short one-line body, e.g. a degree's institution. */
  readonly tight = input(false, { transform: booleanAttribute });
  /** Optional company logo shown after the heading. */
  readonly logo = input<string>();
  /** Accessible description of the logo, e.g. "Mastercard logo". */
  readonly logoAlt = input<string>();
}
