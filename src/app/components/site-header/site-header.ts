import { Component, input } from '@angular/core';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

export interface NavItem {
  readonly label: string;
  readonly fragment: string;
}

@Component({
  selector: 'app-site-header',
  imports: [ThemeToggle],
  template: `
    <a class="skip-link label" href="#main">Skip to content</a>
    <header class="header">
      <a class="wordmark" href="/" aria-label="jonathanlee.io — home">
        <span class="mark" aria-hidden="true"></span>
        <span>jonathanlee<span class="accent">.io</span></span>
      </a>
      <div class="actions">
        <nav aria-label="Primary">
          <ul class="nav label">
            @for (item of items(); track item.fragment) {
              <li><a [href]="'#' + item.fragment">{{ item.label }}</a></li>
            }
          </ul>
        </nav>
        <a class="cta" href="#contact">Get in touch</a>
        <app-theme-toggle />
      </div>
    </header>
  `,
  styles: `
    .header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px 40px;
      padding: 28px var(--gutter);
      border-bottom: 1px solid var(--color-rule);
      background: var(--color-bg);
    }
    .wordmark {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      line-height: 22px;
      letter-spacing: -0.02em;
      text-decoration: none;
    }
    .mark {
      width: 10px;
      height: 10px;
      flex-shrink: 0;
      border-radius: 3px;
      background: var(--color-accent);
    }
    .accent {
      color: var(--color-accent);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: 16px 40px;
    }
    .nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 40px;
    }
    .nav a {
      text-decoration: none;
      transition: color 0.15s;
    }
    .nav a:hover {
      color: var(--color-accent);
    }
    .cta {
      flex-shrink: 0;
      padding: 10px 18px;
      border-radius: 999px;
      background: var(--color-brand);
      color: var(--color-on-accent);
      font-size: 14px;
      font-weight: 600;
      line-height: 20px;
      text-decoration: none;
      transition:
        background-color 0.15s,
        transform 0.15s;
    }
    .cta:hover {
      transform: translateY(-1px);
      background: color-mix(in srgb, var(--color-brand) 88%, black);
    }
    @media (max-width: 900px) {
      .cta {
        display: none;
      }
    }
    @media (max-width: 600px) {
      /* Wordmark and toggle share the top row; the nav spans the row beneath. */
      .header {
        gap: 4px 0;
        padding: 12px var(--gutter) 2px;
      }
      .actions {
        display: contents;
      }
      nav {
        order: 1;
        width: 100%;
      }
      .nav {
        justify-content: space-between;
        gap: 0 16px;
        font-size: 12px;
      }
      /* Full-height tap targets. */
      .nav a {
        display: block;
        padding: 14px 0;
      }
    }
    .skip-link {
      position: absolute;
      left: 16px;
      top: -48px;
      padding: 8px 12px;
      background: var(--color-brand);
      color: var(--color-on-accent);
    }
    .skip-link:focus {
      top: 16px;
    }
  `,
})
export class SiteHeader {
  readonly items = input.required<readonly NavItem[]>();
}
