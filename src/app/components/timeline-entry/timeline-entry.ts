import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, Component, input } from '@angular/core';
import { LaneRow } from '../lane-row/lane-row';

/**
 * Dated entry (job, degree): period + location in the lane, heading and projected
 * body on the right. With `timeline`, consecutive entries share a vertical rule
 * with a dot per entry (solid for the current one).
 */
@Component({
  selector: 'app-timeline-entry',
  imports: [LaneRow, NgOptimizedImage],
  host: {
    class: 'reveal-fade',
    '[class.timeline]': 'timeline()',
    '[class.is-current]': 'current()',
  },
  template: `
    <app-lane-row>
      <div lane class="meta">
        <p class="label period">{{ period() }}</p>
        @if (current()) {
          <p class="badge label">Current role</p>
        }
        <p class="location">{{ location() }}</p>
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
      position: relative;
    }
    .meta {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-top: 7px;
    }
    :host(.is-current) .period {
      color: var(--color-accent);
    }
    .badge {
      align-self: flex-start;
      padding: 2px 10px;
      border: 1px solid var(--color-accent-line);
      border-radius: 999px;
      background: var(--color-accent-tint);
      color: var(--color-accent);
      font-size: 12px;
      line-height: 20px;
    }
    .location {
      color: var(--color-muted);
      font-size: 15px;
      line-height: 18px;
    }
    /* Inline flow keeps the logo right after the last word when the heading wraps. */
    .title-row {
      font-size: 22px;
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
      font-size: 22px;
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
      padding-top: 14px;
      color: var(--color-body);
      font-size: 16px;
      line-height: 26px;
    }
    .body.tight {
      padding-top: 6px;
      font-size: 16px;
    }

    /* Timeline: the rule runs down the lane's left edge, with a dot beside the period. */
    :host(.timeline) {
      --lane-row-align: stretch;
    }
    :host(.timeline) .meta {
      position: relative;
      /* Fill the stretched lane so the rule joins the next entry. */
      height: 100%;
      padding-left: 28px;
      border-left: 1px solid var(--color-timeline);
    }
    :host(.timeline) .meta::before {
      content: '';
      position: absolute;
      left: -6.5px;
      top: 9px;
      width: 12px;
      height: 12px;
      border: 2px solid var(--color-accent);
      border-radius: 50%;
      background: var(--color-bg);
    }
    :host(.timeline.is-current) .meta::before {
      background: var(--color-accent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 15%, transparent);
    }
    :host(.timeline:not(:last-child)) .body {
      padding-bottom: 40px;
    }

    @media (max-width: 900px) {
      /* Stacked: the rule moves to the whole entry so it runs past the body. */
      :host {
        --lane-row-gap: 14px;
      }
      :host(.timeline) {
        padding-left: 24px;
        border-left: 1px solid var(--color-timeline);
      }
      :host(.timeline) .meta {
        position: static;
        height: auto;
        padding-left: 0;
        border-left: none;
      }
      :host(.timeline) .meta::before {
        top: 2px;
      }
      :host(.timeline.is-current) .meta::before {
        top: 7px;
      }
      :host(.timeline:not(:last-child)) .body {
        padding-bottom: 36px;
      }
      /* Period left, location right; the current-role badge sits on its own line above. */
      .meta {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 14px 12px;
        padding-top: 0;
      }
      .badge {
        grid-row: 1;
        grid-column: 1 / -1;
        justify-self: start;
      }
      .period {
        color: var(--color-muted);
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
        font-size: 15px;
        line-height: 24px;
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
  /** Draw the entry on a vertical timeline (consecutive entries join up). */
  readonly timeline = input(false, { transform: booleanAttribute });
  /** Tighter heading-to-body spacing for a short one-line body, e.g. a degree's institution. */
  readonly tight = input(false, { transform: booleanAttribute });
  /** Optional company logo shown after the heading. */
  readonly logo = input<string>();
  /** Accessible description of the logo, e.g. "Mastercard logo". */
  readonly logoAlt = input<string>();
}
