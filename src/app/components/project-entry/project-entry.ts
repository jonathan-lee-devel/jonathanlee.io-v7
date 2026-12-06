import { Component, input } from '@angular/core';
import { Project } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';

/** Project card: tags, name, summary and description, with the repo link pinned to the bottom. */
@Component({
  selector: 'app-project-entry',
  imports: [ArrowLink],
  host: { class: 'reveal' },
  template: `
    <article class="card">
      <div class="text">
        <ul class="tags" aria-label="Technologies">
          @for (tag of project().tags; track tag) {
            <li class="label">{{ tag }}</li>
          }
        </ul>
        <h3 class="name">{{ project().name }}</h3>
        <p class="summary">{{ project().summary }}</p>
        <p class="description">{{ project().description }}</p>
      </div>
      <div class="footer">
        <a appArrowLink class="label link" [href]="project().github">
          GitHub<span class="sr-only">: {{ project().name }}</span>
        </a>
      </div>
    </article>
  `,
  styles: `
    :host {
      display: block;
    }
    .card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 28px;
      height: 100%;
      padding: 32px;
      border: 1px solid var(--color-card-border);
      border-radius: 20px;
      background: var(--color-card);
      transition: border-color 0.2s;
    }
    .card:hover {
      border-color: var(--color-accent-line);
    }
    .text {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      align-content: flex-start;
      gap: 8px;
      /* Room for two rows of tags, so names line up across the grid. */
      min-height: 60px;
      margin-bottom: 8px;
    }
    .tags li {
      padding: 4px 10px;
      border: 1px solid var(--color-accent-line);
      border-radius: 999px;
      background: var(--color-accent-tint);
      color: var(--color-accent);
      font-size: 12px;
    }
    .name {
      font-size: 36px;
      font-weight: 800;
      line-height: 40px;
      letter-spacing: -0.04em;
    }
    .summary {
      font-size: 17px;
      font-weight: 600;
      line-height: 24px;
      letter-spacing: -0.01em;
    }
    .description {
      color: var(--color-muted);
      font-size: 15px;
      line-height: 24px;
    }
    .footer {
      padding-top: 20px;
      border-top: 1px solid var(--color-rule);
    }
    .link {
      color: var(--color-accent);
      text-decoration: none;
    }
    .link:hover {
      text-decoration: underline;
    }
    @media (max-width: 900px) {
      .tags {
        min-height: 0;
        margin-bottom: 0;
      }
    }
    @media (max-width: 600px) {
      .card {
        gap: 14px;
        padding: 24px 24px 10px;
      }
      .text {
        gap: 14px;
      }
      .tags {
        gap: 6px;
      }
      .name {
        font-size: 30px;
        line-height: 34px;
      }
      .footer {
        display: flex;
        align-items: center;
        min-height: 44px;
        padding: 14px 0;
      }
    }
  `,
})
export class ProjectEntry {
  readonly project = input.required<Project>();
}
