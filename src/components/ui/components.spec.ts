import { Component, ErrorHandler, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import {
  AccordionContentComponent,
  AccordionDirective,
  AccordionItemDirective,
  AccordionTriggerComponent,
  AlertDialogComponent,
  CheckboxComponent,
  CollapsibleContentDirective,
  CollapsibleDirective,
  CollapsibleTriggerDirective,
  ComboboxComponent,
  CommandComponent,
  CounterComponent,
  DataGridComponent,
  DatePickerComponent,
  type DateRange,
  DialogComponent,
  DividerComponent,
  DropdownMenuComponent,
  DropdownMenuItemDirective,
  ImagePopupComponent,
  ImagePopupContentComponent,
  ImagePopupTriggerComponent,
  IndicatorComponent,
  InputOtpComponent,
  NumberInputComponent,
  PasswordInputComponent,
  PopoverComponent,
  ProgressComponent,
  RadioGroupDirective,
  RadioGroupItemComponent,
  RatingComponent,
  SelectComponent,
  SeparatorDirective,
  SheetComponent,
  SliderComponent,
  StepperComponent,
  SwitchComponent,
  TabsContentComponent,
  TabsDirective,
  TabsListDirective,
  TabsTriggerComponent,
  ToastService,
  ToasterComponent,
  ToggleComponent,
  ToggleGroupDirective,
  ToggleGroupItemComponent,
  TreeComponent,
} from './index';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    IndicatorComponent,
    DividerComponent,
    PasswordInputComponent,
    RatingComponent,
    StepperComponent,
    SeparatorDirective,
    DialogComponent,
    AlertDialogComponent,
    SheetComponent,
    PopoverComponent,
    DropdownMenuComponent,
    DropdownMenuItemDirective,
    ImagePopupComponent,
    ImagePopupTriggerComponent,
    ImagePopupContentComponent,
    SelectComponent,
    ComboboxComponent,
    DatePickerComponent,
    CheckboxComponent,
    SwitchComponent,
    NumberInputComponent,
    SliderComponent,
    ProgressComponent,
    InputOtpComponent,
    RadioGroupDirective,
    RadioGroupItemComponent,
    AccordionDirective,
    AccordionItemDirective,
    AccordionTriggerComponent,
    AccordionContentComponent,
    CollapsibleDirective,
    CollapsibleTriggerDirective,
    CollapsibleContentDirective,
    TabsDirective,
    TabsListDirective,
    TabsTriggerComponent,
    TabsContentComponent,
    ToggleComponent,
    ToggleGroupDirective,
    ToggleGroupItemComponent,
    CommandComponent,
    CounterComponent,
    DataGridComponent,
    TreeComponent,
    ToasterComponent,
  ],
  template: `
    <ui-indicator variant="success" label="Live" />
    <ui-divider label="OR" />
    <ui-separator />
    <ui-password-input [ngModel]="password()" (ngModelChange)="password.set($event)" [showStrength]="true" />
    <ui-rating [ngModel]="rating()" (ngModelChange)="rating.set($event)" />
    <ui-stepper [steps]="steps" [activeStep]="1" />

    @if (showOverlays()) {
      <ui-dialog [(open)]="dialogOpen">Dialog Body</ui-dialog>
      <ui-alert-dialog [(open)]="alertOpen">Alert Body</ui-alert-dialog>
      <ui-sheet [(open)]="sheetOpen" side="right">Sheet Body</ui-sheet>
      <ui-popover [(open)]="popoverOpen">
        <button uiPopoverTrigger type="button">Pop</button>
        <div>Popover Body</div>
      </ui-popover>
      <ui-dropdown-menu [(open)]="menuOpen">
        <button uiDropdownMenuTrigger type="button">Menu</button>
        <button uiDropdownMenuItem>Item 1</button>
      </ui-dropdown-menu>
      <ui-select [options]="options" [ngModel]="selected()" (ngModelChange)="selected.set($event)" />
      <ui-combobox [options]="options" [ngModel]="selected()" (ngModelChange)="selected.set($event)" [disabled]="comboDisabled()" />
      <ui-date-picker [ngModel]="pickedDate()" (ngModelChange)="pickedDate.set($event)" [disabled]="dateDisabled()" />
      <ui-date-picker mode="range" [(range)]="pickedRange" placeholder="Pick a range" />
    }

    <ui-checkbox [ngModel]="checked()" (ngModelChange)="checked.set($event)" />
    <ui-switch [ngModel]="switched()" (ngModelChange)="switched.set($event)" />
    <ui-number-input [ngModel]="count()" (ngModelChange)="count.set($event)" [min]="0" [max]="5" />
    <ui-slider [ngModel]="slider()" (ngModelChange)="slider.set($event)" />
    <ui-progress [value]="slider()" />
    <ui-input-otp [ngModel]="otp()" (ngModelChange)="otp.set($event)" [length]="4" />
    <div uiRadioGroup [ngModel]="radio()" (ngModelChange)="radio.set($event)">
      <ui-radio-group-item value="a" />
      <ui-radio-group-item value="b" />
    </div>

    <ui-accordion [(value)]="acc">
      <ui-accordion-item value="1">
        <button uiAccordionTrigger>Q1</button>
        <ui-accordion-content>A1</ui-accordion-content>
      </ui-accordion-item>
    </ui-accordion>

    <div uiCollapsible [(open)]="collapsibleOpen">
      <button uiCollapsibleTrigger type="button">Toggle</button>
      <ui-collapsible-content>Hidden content</ui-collapsible-content>
    </div>

    <ui-tabs [(value)]="tab">
      <ui-tabs-list>
        <button uiTabsTrigger value="t1">Tab 1</button>
        <button uiTabsTrigger value="t2">Tab 2</button>
      </ui-tabs-list>
      <ui-tabs-content value="t1">Content 1</ui-tabs-content>
      <ui-tabs-content value="t2">Content 2</ui-tabs-content>
    </ui-tabs>

    <button uiToggle [(pressed)]="toggled">Bold</button>
    <ui-toggle-group [(value)]="toggleGroup">
      <button uiToggleGroupItem value="left">L</button>
      <button uiToggleGroupItem value="right" [disabled]="true">R</button>
    </ui-toggle-group>

    <ui-command [items]="cmdItems" />
    <ui-counter [from]="0" [value]="500" [duration]="0" prefix="$" />
    <ui-data-grid [data]="gridRows" [columns]="gridCols" [pageSize]="2" />
    <ui-tree [nodes]="treeNodes" />
    <ui-toaster />
  `,
})
class TestHostComponent {
  password = signal('Str0ng!Pass');
  rating = signal(3);
  steps = [{ title: 'One' }, { title: 'Two' }, { title: 'Three' }];
  showOverlays = signal(true);
  dialogOpen = signal(false);
  alertOpen = signal(false);
  sheetOpen = signal(false);
  popoverOpen = signal(false);
  menuOpen = signal(false);
  options = [
    { value: 'ng', label: 'Angular' },
    { value: 'tw', label: 'Tailwind' },
  ];
  selected = signal<string | null>('ng');
  comboDisabled = signal(false);
  pickedDate = signal<Date | null>(new Date(2026, 0, 15));
  pickedRange = signal<DateRange>({ from: null, to: null });
  dateDisabled = signal(false);
  checked = signal(false);
  switched = signal(false);
  count = signal(2);
  slider = signal(50);
  otp = signal('12');
  radio = signal('a');
  acc = signal('1');
  collapsibleOpen = signal(false);
  tab = signal('t1');
  toggled = signal(false);
  toggleGroup = signal('left');
  cmdItems = [{ id: '1', label: 'Open' }];
  gridCols = [{ key: 'name' as const, header: 'Name' }];
  gridRows = [{ name: 'Alpha' }, { name: 'Beta' }, { name: 'Gamma' }];
  treeNodes = [{ id: '1', label: 'Root', children: [{ id: '2', label: 'Child' }] }];
}

describe('Ported UI Components', () => {
  let errors: unknown[] = [];

  beforeEach(async () => {
    errors = [];
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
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

  it('preserves static utility classes alongside dynamic classes', async () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const indicatorDot = el.querySelector('ui-indicator span.rounded-full.size-2\\.5');
    expect(indicatorDot).toBeTruthy();
    expect(indicatorDot?.classList.contains('bg-success')).toBeTrue();

    const dividerFlex = el.querySelector('ui-divider [data-slot="divider"].flex.items-center.w-full');
    expect(dividerFlex).toBeTruthy();

    const strengthBars = el.querySelectorAll('ui-password-input .h-1.rounded-full');
    expect(strengthBars.length).toBe(4);

    const ratingSvg = el.querySelector('ui-rating svg.size-full');
    expect(ratingSvg).toBeTruthy();

    const counterEl = el.querySelector('ui-counter [data-slot="counter"]');
    expect(counterEl?.textContent?.trim()).toBe('$500');

    const stepperCircle = el.querySelector('ui-stepper .size-8.rounded-full');
    expect(stepperCircle).toBeTruthy();
    expect(errors).toEqual([]);
  });

  it('opens and cleans up CDK overlays on close and destroy', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    const host = fixture.componentInstance;
    fixture.detectChanges();

    host.dialogOpen.set(true);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="dialog-content"]')).toBeTruthy();

    host.sheetOpen.set(true);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="sheet-content"]')).toBeTruthy();

    host.alertOpen.set(true);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="alert-dialog-content"]')).toBeTruthy();

    host.popoverOpen.set(true);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="popover-content"]')).toBeTruthy();

    host.menuOpen.set(true);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="dropdown-menu-content"]')).toBeTruthy();

    // Destroying host while overlays are open must dispose all overlays
    host.showOverlays.set(false);
    fixture.detectChanges();
    expect(document.querySelector('[data-slot="dialog-content"]')).toBeFalsy();
    expect(document.querySelector('[data-slot="sheet-content"]')).toBeFalsy();
    expect(document.querySelector('[data-slot="alert-dialog-content"]')).toBeFalsy();
    expect(document.querySelector('[data-slot="popover-content"]')).toBeFalsy();
    expect(document.querySelector('[data-slot="dropdown-menu-content"]')).toBeFalsy();
    expect(errors).toEqual([]);
  });

  it('supports disabled state on combobox, date-picker, and toggle-group-item', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    const host = fixture.componentInstance;
    host.comboDisabled.set(true);
    host.dateDisabled.set(true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const comboBtn = el.querySelector('ui-combobox button[role="combobox"]') as HTMLButtonElement;
    expect(comboBtn.disabled).toBeTrue();

    const dateBtn = el.querySelector('ui-date-picker button') as HTMLButtonElement;
    expect(dateBtn.disabled).toBeTrue();

    // Range date picker opens 2-month calendar and selects from -> to range
    const rangeBtn = el.querySelectorAll('ui-date-picker button')[1] as HTMLButtonElement;
    rangeBtn.click();
    fixture.detectChanges();
    const dayButtons = document.querySelectorAll('[data-slot="popover-content"] [data-slot="calendar"] button:not([aria-label])');
    expect(dayButtons.length).toBeGreaterThan(28);
    (dayButtons[10] as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(host.pickedRange().from).toBeTruthy();
    expect(host.pickedRange().to).toBeNull();
    (dayButtons[15] as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(host.pickedRange().from).toBeTruthy();
    expect(host.pickedRange().to).toBeTruthy();

    const disabledToggle = el.querySelectorAll('ui-toggle-group button')[1] as HTMLButtonElement;
    disabledToggle.click();
    fixture.detectChanges();
    expect(host.toggleGroup()).toBe('left');
    expect(errors).toEqual([]);
  });

  it('renders interactive controls and stacked toast service', async () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    const toast = TestBed.inject(ToastService);
    fixture.detectChanges();

    const firstId = toast.show('First notification', { description: 'First details', variant: 'info', duration: 0 });
    const secondId = toast.show('Second notification', { description: 'Second details', variant: 'success', duration: 0 });
    fixture.detectChanges();

    const toaster = document.querySelector('[data-slot="toast-viewport"]');
    expect(toaster?.textContent).toContain('First notification');
    expect(toaster?.textContent).toContain('Second notification');
    expect(document.querySelector('[data-slot="toast-icon"]')).toBeTruthy();

    // Clicking close on one toast should only dismiss that toast and keep the remaining toast
    const closeButtons = document.querySelectorAll('[data-slot="toast-close"]');
    expect(closeButtons.length).toBe(2);
    (closeButtons[0] as HTMLButtonElement).click();
    fixture.detectChanges();
    await new Promise((r) => setTimeout(r, 320));
    fixture.detectChanges();

    expect(toast.toasts().length).toBe(1);
    expect(toast.toasts()[0].id).toBe(firstId);
    expect(toaster?.textContent).toContain('First notification');
    expect(toaster?.textContent).not.toContain('Second notification');

    toast.dismiss(firstId, true);
    fixture.detectChanges();
    expect(toast.toasts().length).toBe(0);
    expect(errors).toEqual([]);
  });

  it('opens image popup lightbox with visible sized image frame', async () => {
    @Component({
      standalone: true,
      imports: [ImagePopupComponent, ImagePopupTriggerComponent, ImagePopupContentComponent],
      template: `
        <ui-image-popup [images]="images">
          <ui-image-popup-trigger class="aspect-3/2 w-full max-w-sm" />
          <ui-image-popup-content />
        </ui-image-popup>
      `,
    })
    class ImagePopupHostComponent {
      images = [
        {
          src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="107"><rect width="160" height="107" fill="red"/></svg>',
          alt: 'Test mountain',
          width: 1600,
          height: 1067,
        },
      ];
    }

    const fixture = TestBed.createComponent(ImagePopupHostComponent);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('[data-slot="image-popup-trigger"]') as HTMLButtonElement;
    expect(trigger).toBeTruthy();
    const triggerRect = trigger.getBoundingClientRect();
    expect(triggerRect.width).toBeGreaterThan(50);
    expect(triggerRect.height).toBeGreaterThan(30);

    trigger.click();
    fixture.detectChanges();
    await new Promise((r) => setTimeout(r, 50));

    const content = document.querySelector('[data-slot="image-popup-content"]') as HTMLElement;
    expect(content).toBeTruthy();
    const img = content.querySelector('img') as HTMLImageElement;
    expect(img).toBeTruthy();
    const frame = img.parentElement as HTMLElement;
    const frameRect = frame.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();
    const stage = frame.parentElement as HTMLElement;
    console.log('IMAGE_POPUP_RECTS', {
      triggerRect: { w: triggerRect.width, h: triggerRect.height },
      paneClass: content.parentElement?.className,
      paneRect: content.parentElement?.getBoundingClientRect().toJSON(),
      contentComputed: {
        position: getComputedStyle(content).position,
        inset: getComputedStyle(content).inset,
        width: getComputedStyle(content).width,
        height: getComputedStyle(content).height,
      },
      contentRect: content.getBoundingClientRect().toJSON(),
      stageRect: stage.getBoundingClientRect().toJSON(),
      frameRect: { w: frameRect.width, h: frameRect.height },
      imgRect: { w: imgRect.width, h: imgRect.height },
    });
    expect(frameRect.width).toBeGreaterThan(100);
    expect(frameRect.height).toBeGreaterThan(100);
    expect(imgRect.width).toBeGreaterThan(100);
    expect(imgRect.height).toBeGreaterThan(100);

    const closeBtn = content.querySelector('button[aria-label="Close"]') as HTMLButtonElement;
    closeBtn.click();
    fixture.detectChanges();
  });
});
