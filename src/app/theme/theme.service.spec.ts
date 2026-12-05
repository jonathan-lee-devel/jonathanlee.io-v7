import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let root: HTMLElement;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    root = TestBed.inject(DOCUMENT).documentElement;
    delete root.dataset['theme'];
  });

  afterEach(() => {
    delete root.dataset['theme'];
    localStorage.clear();
  });

  it('should respect a theme applied before bootstrap', () => {
    root.dataset['theme'] = 'dark';
    expect(TestBed.inject(ThemeService).theme()).toBe('dark');
  });

  it('should toggle, apply and persist the theme', () => {
    const service = TestBed.inject(ThemeService);
    const initial = service.theme();
    const next = initial === 'dark' ? 'light' : 'dark';

    service.toggle();

    expect(service.theme()).toBe(next);
    expect(root.dataset['theme']).toBe(next);
    expect(localStorage.getItem('theme')).toBe(next);
  });
});
