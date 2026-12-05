import { Component, input } from '@angular/core';
import { ContactLink } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';

@Component({
  selector: 'app-contact-footer',
  imports: [ArrowLink],
  template: `
    <footer class="footer" aria-labelledby="contact-heading">
      <div class="cta">
        <div class="headline">
          <p class="label">Get in touch</p>
          <h2 id="contact-heading" class="title">Let's build<br />something.</h2>
        </div>
        <ul class="links">
          @for (link of links(); track link.href) {
            <li><a appArrowLink [href]="link.href">{{ link.label }}</a></li>
          }
        </ul>
      </div>
      <div class="legal label">
        <p>© {{ year() }} {{ name() }} · All rights reserved</p>
        <p>{{ location() }}</p>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      display: flex;
      flex-direction: column;
      gap: 32px;
      padding: 40px var(--gutter) 24px;
      background: var(--color-brand);
      color: var(--color-on-accent);
    }
    .footer :focus-visible {
      outline-color: var(--color-on-accent);
    }
    .cta {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 48px 64px;
    }
    .headline {
      display: flex;
      flex-direction: column;
      gap: 28px;
    }
    .title {
      font-size: clamp(56px, 7.8vw, 112px);
      font-weight: 700;
      line-height: 0.93;
      letter-spacing: -0.05em;
    }
    .links {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 16px;
      font-size: 24px;
      font-weight: 500;
      line-height: 30px;
      letter-spacing: -0.01em;
    }
    @media (max-width: 900px) {
      .links {
        align-items: flex-start;
      }
    }
    .legal {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 24px;
      padding-top: 24px;
      border-top: 1px solid rgb(255 255 255 / 50%);
    }
    @media (max-width: 600px) {
      .footer {
        gap: 28px;
        padding: 32px var(--gutter) 24px;
      }
      .cta {
        gap: 28px;
      }
      .headline {
        gap: 20px;
      }
      .title {
        font-size: 60px;
        line-height: 58px;
      }
      .links {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 12px 24px;
        font-size: 18px;
        line-height: 24px;
      }
      .legal {
        flex-direction: column;
        gap: 6px;
        padding-top: 20px;
        font-size: 11px;
      }
    }
  `,
})
export class ContactFooter {
  readonly name = input.required<string>();
  readonly location = input.required<string>();
  readonly year = input.required<number>();
  readonly links = input.required<readonly ContactLink[]>();
}
