import { booleanAttribute, Component, computed, input } from '@angular/core';

/** Top-level section: title, then projected rows. */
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
      <h2 class="title" [id]="headingId()">{{ heading() }}</h2>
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
    .ruled {
      border-bottom: 1px solid var(--color-rule);
    }
    .title {
      font-size: clamp(40px, 4vw, 56px);
      font-weight: 700;
      line-height: 1.07;
      letter-spacing: -0.04em;
      padding-bottom: 56px;
    }
    @media (max-width: 600px) {
      .title {
        font-size: 36px;
        line-height: 40px;
        padding-bottom: 20px;
      }
      .ruled {
        margin-bottom: 20px;
      }
    }
  `,
})
export class PageSection {
  readonly sectionId = input.required<string>();
  readonly heading = input.required<string>();
  /** Close the list with a hairline under the last row. */
  readonly ruled = input(false, { transform: booleanAttribute });
  /** Which blue surface tone (and matching divider colour) the section sits on. */
  readonly surface = input.required<SectionSurface>();

  protected readonly headingId = computed(() => `${this.sectionId()}-heading`);
}
