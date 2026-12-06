import { Component, computed, input } from '@angular/core';
import { ContactLink } from '../../data/portfolio';
import { ArrowLink } from '../arrow-link/arrow-link';

@Component({
  selector: 'app-hero',
  imports: [ArrowLink],
  template: `
    <section class="hero" aria-labelledby="hero-name">
      <p class="eyebrow label enter"><span class="dot" aria-hidden="true"></span>{{ headline() }}</p>
      <h1 id="hero-name" class="name enter" style="--enter-index: 1">{{ name() }}<span class="stop">.</span></h1>
      <div class="footer enter" style="--enter-index: 2">
        <div class="intro">
          <p class="bio">{{ bio() }}</p>
          <p class="currently">{{ currently() }}</p>
        </div>
        <div class="meta">
          <p class="label location">{{ location() }}</p>
          <ul class="actions">
            @for (action of actions(); track action.href) {
              <li [class.primary-slot]="action.primary">
                <a appArrowLink class="button" [class.primary]="action.primary" [href]="action.href">{{
                  action.label
                }}</a>
              </li>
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
      padding: clamp(56px, 8.33vw, 120px) var(--gutter) clamp(64px, 7.78vw, 112px);
      background:
        radial-gradient(circle farthest-corner at 88% 0%, var(--hero-glow) 0%, transparent 55%),
        var(--color-bg);
    }
    .eyebrow {
      display: flex;
      align-items: center;
      align-self: flex-start;
      gap: 10px;
      padding: 8px 14px;
      border: 1px solid var(--color-accent-line);
      border-radius: 999px;
      background: var(--color-accent-tint);
      color: var(--color-accent);
    }
    .dot {
      width: 8px;
      height: 8px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--color-live);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-live) 20%, transparent);
    }
    .name {
      padding-top: 32px;
      font-size: clamp(76px, 12.2vw, 176px);
      font-weight: 800;
      line-height: 0.95;
      letter-spacing: -0.06em;
    }
    .stop {
      color: var(--color-accent);
    }
    .footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 40px 80px;
      padding-top: 40px;
    }
    .intro {
      display: flex;
      flex-direction: column;
      gap: 24px;
      max-width: 640px;
    }
    .bio {
      font-size: 26px;
      line-height: 36px;
      letter-spacing: -0.01em;
    }
    .currently {
      padding-left: 18px;
      border-left: 2px solid var(--color-accent);
      color: var(--color-muted);
    }
    .meta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 16px;
    }
    .location {
      color: var(--color-muted);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .button {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 13px 22px;
      border: 1px solid var(--color-button-border);
      border-radius: 999px;
      font-size: 15px;
      font-weight: 600;
      line-height: 20px;
      text-decoration: none;
      transition:
        border-color 0.15s,
        background-color 0.15s,
        transform 0.15s;
    }
    .button:hover {
      transform: translateY(-1px);
      border-color: var(--color-accent);
      text-decoration: none;
    }
    .button.primary {
      border-color: var(--color-brand);
      background: var(--color-brand);
      color: var(--color-on-accent);
    }
    .button.primary:hover {
      background: color-mix(in srgb, var(--color-brand) 88%, black);
    }
    @media (max-width: 900px) {
      .meta {
        align-items: flex-start;
      }
    }
    @media (max-width: 600px) {
      .eyebrow {
        align-items: flex-start;
        gap: 12px;
        font-size: 12px;
      }
      .dot {
        margin: 4px 0 0 2px;
      }
      .name {
        padding-top: 32px;
      }
      .footer {
        gap: 28px;
        padding-top: 28px;
      }
      .intro {
        gap: 18px;
      }
      .bio {
        font-size: 20px;
        line-height: 28px;
      }
      .currently {
        padding-left: 14px;
        font-size: 15px;
        line-height: 23px;
      }
      .meta {
        align-self: stretch;
        padding-top: 8px;
      }
      .location {
        font-size: 12px;
      }
      /* Primary action gets its own full-width row; the rest share the next. */
      .actions li {
        flex: 1 1 0;
      }
      .actions .primary-slot {
        flex-basis: 100%;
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

  /** Contact links as buttons: email is the primary call to action. */
  protected readonly actions = computed(() =>
    this.links().map((link) => {
      const primary = link.href.startsWith('mailto:');
      return { ...link, primary, label: primary ? 'Email me' : link.label };
    }),
  );
}
