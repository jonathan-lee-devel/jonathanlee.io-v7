import { Component, input } from '@angular/core';
import { Project } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';
import { LaneRow } from '../lane-row/lane-row';

@Component({
  selector: 'app-project-entry',
  imports: [ArrowLink, LaneRow],
  template: `
    <app-lane-row>
      <ul lane class="tags label" aria-label="Technologies">
        @for (tag of project().tags; track tag) {
          <li>{{ tag }}</li>
        }
      </ul>
      <article class="project">
        <div class="text">
          <h3 class="name">{{ project().name }}</h3>
          <p class="summary">{{ project().summary }}</p>
          <p class="description">{{ project().description }}</p>
        </div>
        <a appArrowLink class="label link" [href]="project().github">
          GitHub<span class="sr-only">: {{ project().name }}</span>
        </a>
      </article>
    </app-lane-row>
  `,
  styles: `
    :host {
      display: block;
      --lane-row-padding: 40px 0 48px;
    }
    :host:last-child {
      --lane-row-padding: 40px 0 8px;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      flex-direction: column;
      gap: 8px;
      padding-top: 12px;
    }
    .tags li {
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--color-chip);
      color: var(--color-accent-deep);
    }
    @media (max-width: 900px) {
      .tags {
        flex-direction: row;
      }
    }
    .project {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px 48px;
    }
    .text {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 680px;
    }
    .name {
      font-size: clamp(36px, 3.4vw, 48px);
      font-weight: 700;
      line-height: 1.08;
      letter-spacing: -0.04em;
    }
    .summary {
      font-size: 20px;
      font-weight: 500;
      line-height: 28px;
      letter-spacing: -0.01em;
    }
    .description {
      color: var(--color-body);
    }
    .link {
      padding-top: 14px;
      color: var(--color-accent);
    }
    @media (max-width: 600px) {
      :host {
        --lane-row-padding: 24px 0 28px;
        --lane-row-gap: 14px;
        /* Tags drop below the description. */
        --lane-row-lane-order: 1;
      }
      :host:last-child {
        --lane-row-padding: 24px 0 20px;
      }
      .tags {
        gap: 6px;
        padding-top: 0;
        font-size: 11px;
        line-height: 18px;
      }
      .tags li {
        padding: 2px 8px;
      }
      /* Flatten the text column so the GitHub link can share the name's row. */
      .project {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 10px 12px;
      }
      .text {
        display: contents;
      }
      .name {
        grid-row: 1;
        align-self: baseline;
        font-size: 34px;
        line-height: 38px;
      }
      .link {
        grid-row: 1;
        grid-column: 2;
        align-self: baseline;
        padding-top: 0;
      }
      .summary,
      .description {
        grid-column: 1 / -1;
      }
      .summary {
        font-size: 17px;
        line-height: 24px;
      }
      .description {
        font-size: 15px;
        line-height: 22px;
      }
    }
  `,
})
export class ProjectEntry {
  readonly project = input.required<Project>();
}
