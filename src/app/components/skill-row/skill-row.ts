import { Component, input } from '@angular/core';
import { SkillGroup } from '../../data/portfolio';
import { LaneRow } from '../lane-row/lane-row';

@Component({
  selector: 'app-skill-row',
  imports: [LaneRow],
  host: { class: 'reveal-fade' },
  template: `
    <app-lane-row>
      <h3 lane class="label category">{{ group().label }}</h3>
      <ul class="items">
        @for (item of group().items; track item) {
          <li>{{ item }}</li>
        }
      </ul>
    </app-lane-row>
  `,
  styles: `
    :host {
      display: block;
      --lane-row-padding: 26px 0;
      --lane-row-align: baseline;
      --lane-row-border: 1px solid var(--color-rule);
    }
    :host(:first-child) {
      --lane-row-padding: 0 0 26px;
      --lane-row-border: none;
    }
    :host(:last-child) {
      --lane-row-padding: 26px 0 0;
    }
    .category {
      color: var(--color-accent);
    }
    .items {
      display: flex;
      flex-wrap: wrap;
      gap: 0 10px;
      font-size: 30px;
      font-weight: 500;
      line-height: 38px;
      letter-spacing: -0.02em;
    }
    .items li:not(:last-child)::after {
      content: '/' / '';
      padding-left: 10px;
      color: var(--color-accent-faint);
    }
    @media (max-width: 600px) {
      :host {
        --lane-row-padding: 18px 0;
        --lane-row-gap: 8px;
      }
      :host(:first-child) {
        --lane-row-padding: 0 0 18px;
      }
      :host(:last-child) {
        --lane-row-padding: 18px 0 0;
      }
      .items {
        gap: 0 7px;
        font-size: 22px;
        line-height: 30px;
      }
      .items li:not(:last-child)::after {
        padding-left: 7px;
      }
    }
  `,
})
export class SkillRow {
  readonly group = input.required<SkillGroup>();
}
