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
  `,
})
export class BulletList {
  readonly items = input.required<readonly string[]>();
}
