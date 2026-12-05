import { booleanAttribute, Component, computed, input } from '@angular/core';

/** Numbered top-level section: "01 / 04" in the label lane, title, then projected rows. */
export type SectionSurface = 'experience' | 'skills' | 'projects' | 'education';

@Component({
  selector: 'app-page-section',
  template: `
    <section
      class="section"
      [id]="sectionId()"
      [attr.aria-labelledby]="headingId()"
      [style.background]="'var(--surface-' + surface() + ')'"
      [style.--color-rule]="'var(--rule-' + surface() + ')'"
    >
      <div class="header">
        <p class="index label" aria-hidden="true">{{ counter() }}</p>
        <h2 class="title" [id]="headingId()">{{ heading() }}</h2>
      </div>
      <div class="rows" [class.ruled]="ruled()">
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    .section {
      padding: var(--section-space-top) var(--gutter) var(--section-space-bottom);
      border-top: 1px solid var(--color-ink);
      scroll-margin-top: 24px;
    }
    .header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      padding-bottom: 56px;
    }
    .index {
      width: var(--lane);
      flex-shrink: 0;
      color: var(--color-accent);
    }
    @media (max-width: 900px) {
      .header {
        flex-direction: column;
        gap: 4px;
      }
    }
    .ruled {
      border-bottom: 1px solid var(--color-rule);
    }
    .title {
      font-size: clamp(40px, 4vw, 56px);
      font-weight: 700;
      line-height: 1.07;
      letter-spacing: -0.04em;
    }
  `,
})
export class PageSection {
  readonly sectionId = input.required<string>();
  readonly heading = input.required<string>();
  readonly index = input.required<number>();
  readonly total = input.required<number>();
  /** Close the list with a hairline under the last row. */
  readonly ruled = input(false, { transform: booleanAttribute });
  /** Which blue surface tone (and matching divider colour) the section sits on. */
  readonly surface = input.required<SectionSurface>();

  protected readonly headingId = computed(() => `${this.sectionId()}-heading`);
  protected readonly counter = computed(
    () => `${pad(this.index())} / ${pad(this.total())}`,
  );
}

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}
