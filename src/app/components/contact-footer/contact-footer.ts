import { Component, input } from '@angular/core';
import { ContactLink } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';

@Component({
  selector: 'app-contact-footer',
  imports: [ArrowLink],
  template: `
    <footer id="contact" class="footer" aria-labelledby="contact-heading">
      <div class="cta">
        <div class="headline">
          <p class="label eyebrow">Get in touch</p>
          <h2 id="contact-heading" class="title">Let's build<br />something.</h2>
        </div>
        <ul class="links">
          @for (link of links(); track link.href) {
            <li><a appArrowLink class="pill" [href]="link.href">{{ link.label }}</a></li>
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
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 96px;
      padding: 112px var(--gutter) 40px;
      overflow: clip;
      background: var(--color-brand);
      color: var(--color-on-accent);
      scroll-margin-top: 24px;
    }
    /* Oversized outline circle bleeding off the top-right corner. */
    .footer::before {
      content: '';
      position: absolute;
      top: -300px;
      right: -200px;
      width: 720px;
      height: 720px;
      border: 1px solid rgb(255 255 255 / 15%);
      border-radius: 50%;
      pointer-events: none;
    }
    .footer :focus-visible {
      outline-color: var(--color-on-accent);
    }
    .cta,
    .legal {
      position: relative;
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
      gap: 32px;
    }
    .eyebrow,
    .legal {
      color: rgb(255 255 255 / 80%);
    }
    .title {
      font-size: clamp(56px, 8.9vw, 128px);
      font-weight: 800;
      line-height: 0.94;
      letter-spacing: -0.06em;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      padding-bottom: 12px;
    }
    .pill {
      display: block;
      padding: 12px 20px;
      border: 1px solid rgb(255 255 255 / 40%);
      border-radius: 999px;
      font-size: 16px;
      font-weight: 600;
      line-height: 20px;
      text-decoration: none;
      transition:
        background-color 0.15s,
        border-color 0.15s,
        transform 0.15s;
    }
    .pill:hover {
      transform: translateY(-1px);
      border-color: var(--color-on-accent);
      background: rgb(255 255 255 / 10%);
    }
    .legal {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 24px;
      padding-top: 24px;
      border-top: 1px solid rgb(255 255 255 / 15%);
    }
    @media (max-width: 600px) {
      .footer {
        gap: 36px;
        padding: 72px var(--gutter) 28px;
      }
      .footer::before {
        top: -140px;
        right: -170px;
        width: 360px;
        height: 360px;
      }
      .cta {
        gap: 36px;
      }
      .headline {
        gap: 16px;
      }
      .title {
        font-size: 56px;
        line-height: 56px;
      }
      .links {
        gap: 8px;
        padding-bottom: 0;
      }
      .pill {
        padding: 12px 18px;
      }
      .legal {
        flex-direction: column;
        gap: 6px;
        padding-top: 20px;
        font-size: 12px;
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
