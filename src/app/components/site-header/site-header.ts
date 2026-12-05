import { Component, input } from '@angular/core';

export interface NavItem {
  readonly label: string;
  readonly fragment: string;
}

@Component({
  selector: 'app-site-header',
  template: `
    <a class="skip-link label" href="#main">Skip to content</a>
    <header class="header">
      <a class="wordmark" href="/" aria-label="jonathanlee.io — home">
        jonathanlee<span class="accent">.io</span>
      </a>
      <nav aria-label="Primary">
        <ul class="nav label">
          @for (item of items(); track item.fragment) {
            <li><a [href]="'#' + item.fragment">{{ item.label }}</a></li>
          }
        </ul>
      </nav>
    </header>
  `,
  styles: `
    .header {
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
    .skip-link {
      position: absolute;
      left: 16px;
      top: -48px;
      padding: 8px 12px;
      background: var(--color-accent);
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
