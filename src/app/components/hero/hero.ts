import { Component, input } from '@angular/core';
import { ContactLink } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';

@Component({
  selector: 'app-hero',
  imports: [ArrowLink],
  template: `
    <section class="hero" aria-labelledby="hero-name">
      <p class="eyebrow label"><span class="dot" aria-hidden="true"></span>{{ headline() }}</p>
      <h1 id="hero-name" class="name">{{ name() }}<span class="stop">.</span></h1>
      <div class="footer">
        <div class="intro">
          <p class="bio">{{ bio() }}</p>
          <p class="currently muted">{{ currently() }}</p>
        </div>
        <div class="meta label">
          <p class="muted">{{ location() }}</p>
          <ul class="links">
            @for (link of links(); track link.href) {
              <li><a appArrowLink [href]="link.href">{{ link.label }}</a></li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: clamp(32px, 3.3vw, 47px) var(--gutter) clamp(28px, 2.6vw, 37px);
    }
    .eyebrow {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--color-accent);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-accent);
      flex-shrink: 0;
    }
    .name {
      max-width: 8ch;
      font-size: clamp(48px, 5.2vw, 75px);
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.05em;
    }
    .footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 40px 80px;
      padding-top: 24px;
    }
    .stop {
      color: var(--color-accent);
    }
    .currently {
      padding-left: 16px;
    }
    .intro {
      display: flex;
      flex-direction: column;
      gap: 20px;
      max-width: 620px;
    }
    .bio {
      font-size: 24px;
      line-height: 34px;
      letter-spacing: -0.01em;
    }
    .meta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 14px;
    }
    @media (max-width: 900px) {
      .meta {
        align-items: flex-start;
      }
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 28px;
      color: var(--color-accent);
    }
    @media (max-width: 600px) {
      .hero {
        padding: 28px var(--gutter);
      }
      .eyebrow {
        align-items: flex-start;
        gap: 10px;
      }
      .dot {
        margin-top: 4px;
      }
      .name {
        font-size: 60px;
        line-height: 58px;
      }
      .footer {
        gap: 26px;
        padding-top: 12px;
      }
      .intro {
        gap: 14px;
      }
      .bio {
        font-size: 18px;
        line-height: 27px;
      }
      .currently {
        padding-left: 14px;
        font-size: 15px;
        line-height: 23px;
      }
      .meta {
        gap: 10px;
      }
      .links {
        gap: 10px 24px;
      }
    }
  `,
})
export class Hero {
  readonly name = input.required<string>();
  readonly headline = input.required<string>();
  readonly bio = input.required<string>();
  readonly currently = input.required<string>();
  readonly location = input.required<string>();
  readonly links = input.required<readonly ContactLink[]>();
}
