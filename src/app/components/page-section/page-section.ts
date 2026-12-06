import { booleanAttribute, Component, computed, input } from '@angular/core';

/** Top-level section: eyebrow + title, then projected rows (or a card grid). */
@Component({
  selector: 'app-page-section',
  template: `
    <section class="section" [class.band]="band()" [id]="sectionId()" [attr.aria-labelledby]="headingId()">
      <header class="header reveal">
        <p class="eyebrow label">{{ eyebrow() }}</p>
        <h2 class="title" [id]="headingId()">{{ heading() }}</h2>
      </header>
      <div class="rows" [class.grid]="grid()">
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    .section {
      padding: var(--section-space-top) var(--gutter) var(--section-space-bottom);
      border-top: 1px solid var(--color-rule);
      background: var(--color-bg);
      scroll-margin-top: 24px;
    }
    .band {
      background: var(--color-band);
    }
    .header {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-bottom: 48px;
    }
    .eyebrow {
      color: var(--color-accent);
    }
    .title {
      font-size: clamp(40px, 4.45vw, 64px);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.045em;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
    }
    @media (max-width: 900px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }
    }
    @media (max-width: 600px) {
      .header {
        gap: 10px;
        padding-bottom: 32px;
      }
      .title {
        font-size: 40px;
        line-height: 42px;
      }
    }
  `,
})
export class PageSection {
  readonly sectionId = input.required<string>();
  readonly heading = input.required<string>();
  /** Short mono label above the heading, e.g. "Career". */
  readonly eyebrow = input.required<string>();
  /** Sit the section on the tinted band instead of the page ground. */
  readonly band = input(false, { transform: booleanAttribute });
  /** Lay the projected content out as a card grid. */
  readonly grid = input(false, { transform: booleanAttribute });

  protected readonly headingId = computed(() => `${this.sectionId()}-heading`);
}
