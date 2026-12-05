import { Component, input } from '@angular/core';

@Component({
  selector: 'app-bullet-list',
  template: `
    <ul class="list">
      @for (item of items(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  `,
  styles: `
    .list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    li {
      position: relative;
      padding-left: 22px;
    }
    li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 10px;
      width: 6px;
      height: 6px;
      background: var(--color-accent);
    }
  `,
})
export class BulletList {
  readonly items = input.required<readonly string[]>();
}
