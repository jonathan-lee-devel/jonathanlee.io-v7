import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LandingPage } from './landing-page';

describe('LandingPage', () => {
  let component: LandingPage;
  let fixture: ComponentFixture<LandingPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPage],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the name as the page heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Jonathan Lee');
  });

  it('should render one numbered section per nav item', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const ids = [...compiled.querySelectorAll('main section[id]')].map((s) => s.id);
    expect(ids).toEqual(['experience', 'skills', 'projects', 'education']);
  });

  it('should show a company logo with alt text for every role', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const logos = [...compiled.querySelectorAll<HTMLImageElement>('#experience img')];
    expect(logos.map((img) => img.alt)).toEqual([
      'Fidelity Investments logo',
      'Fidelity Investments logo',
      'Mastercard logo',
      'Ericsson logo',
      'Jaguar Land Rover logo',
    ]);
    expect(logos[2].getAttribute('src')).toBe('/logos/mastercard.png');
  });
});
