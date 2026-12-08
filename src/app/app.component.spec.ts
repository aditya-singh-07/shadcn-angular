import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { COMPONENT_CATALOG } from './showcase/catalog';

describe('AppComponent', () => {
  let errors: unknown[] = [];

  beforeEach(async () => {
    errors = [];
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        {
          provide: ErrorHandler,
          useValue: {
            handleError: (err: unknown) => {
              errors.push(err);
              console.error('Captured ErrorHandler error:', err instanceof Error ? `${err.name}: ${err.message}` : err);
            },
          },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
    expect(errors).toEqual([]);
  });

  it('should render all showcase components without errors', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-component-preview').length).toBe(COMPONENT_CATALOG.length);
    expect(errors).toEqual([]);
  });
});
