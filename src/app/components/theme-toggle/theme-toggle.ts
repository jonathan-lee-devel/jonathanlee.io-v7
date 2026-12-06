import { Component, computed, inject } from '@angular/core';
import { ThemeService } from '../../theme/theme.service';

@Component({
  selector: 'app-theme-toggle',
  template: `
    <button type="button" class="toggle" [attr.aria-label]="label()" [title]="label()" (click)="theme.toggle()">
      <!-- Both icons stay in the DOM so prerendered markup hydrates cleanly whatever the theme. -->
      <svg viewBox="0 0 24 24" aria-hidden="true" [class.hidden]="!isDark()">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" [class.hidden]="isDark()">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  `,
  styles: `
    .toggle {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 1px solid var(--color-control-border);
      border-radius: 50%;
      background: var(--color-control);
      color: var(--color-ink);
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s;
    }
    .toggle:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
    svg {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    @media (max-width: 600px) {
      .toggle {
        width: 44px;
        height: 44px;
      }
      svg {
        width: 16px;
        height: 16px;
      }
    }
    .hidden {
      display: none;
    }
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
  protected readonly isDark = computed(() => this.theme.theme() === 'dark');
  protected readonly label = computed(() =>
    this.isDark() ? 'Switch to light mode' : 'Switch to dark mode',
  );
}
