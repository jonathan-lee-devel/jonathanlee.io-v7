import { Component, input } from '@angular/core';
import { SkillGroup } from '../../data/portfolio';
import { LaneRow } from '../lane-row/lane-row';

@Component({
  selector: 'app-skill-row',
  imports: [LaneRow],
  template: `
    <app-lane-row>
      <h3 lane class="label muted">{{ group().label }}</h3>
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
      --lane-row-padding: 24px 0;
      --lane-row-align: baseline;
    }
    .items {
      display: flex;
      flex-wrap: wrap;
      gap: 0 12px;
      font-size: 32px;
      font-weight: 500;
      line-height: 40px;
      letter-spacing: -0.03em;
    }
    .items li:not(:last-child)::after {
      content: '/' / '';
      padding-left: 12px;
      color: var(--color-accent-soft);
    }
    @media (max-width: 600px) {
      :host {
        --lane-row-padding: 14px 0;
        --lane-row-gap: 6px;
      }
      .items {
        gap: 0 8px;
        font-size: 19px;
        line-height: 25px;
      }
      .items li:not(:last-child)::after {
        padding-left: 8px;
      }
    }
  `,
})
export class SkillRow {
  readonly group = input.required<SkillGroup>();
}
