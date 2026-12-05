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
        jonathanlee<span class="accent">.io</span>
      </a>
      <div class="actions">
        <nav aria-label="Primary">
          <ul class="nav label">
            @for (item of items(); track item.fragment) {
              <li><a [href]="'#' + item.fragment">{{ item.label }}</a></li>
            }
          </ul>
        </nav>
        <app-theme-toggle />
      </div>
    </header>
  `,
  styles: `
    .header {
      --color-rule: var(--rule-hero);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px 40px;
      padding: 36px var(--gutter);
      border-bottom: 1px solid var(--color-rule);
    }
    .wordmark {
      font-weight: 700;
      letter-spacing: -0.02em;
      text-decoration: none;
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
    }
    .nav a:hover {
      color: var(--color-accent);
    }
    @media (max-width: 600px) {
      /* Wordmark and toggle share the top row; the nav spans the row beneath. */
      .header {
        gap: 12px 0;
        padding: 16px var(--gutter) 14px;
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
        gap: 8px 16px;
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
