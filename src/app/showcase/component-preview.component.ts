import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { CatalogItem } from './catalog';
import { KanbanDemoComponent } from './kanban-demo.component';
import {
  AccordionContentComponent,
  AccordionDirective,
  AccordionItemDirective,
  AccordionTriggerComponent,
  AlertActionDirective,
  AlertDescriptionDirective,
  AlertDialogComponent,
  AlertDirective,
  AlertTitleDirective,
  AnimatedBeamComponent,
  AttachmentComponent,
  AttachmentsDirective,
  AutocompleteComponent,
  ChartComponent,
  ComparisonComponent,
  ConfettiCannonComponent,
  ConversationComponent,
  DirectionDirective,
  FormDescriptionDirective,
  FormItemDirective,
  FormLabelDirective,
  FormMessageDirective,
  ImageCropperComponent,
  ImagePopupComponent,
  KanbanComponent,
  MapComponent,
  MarkerComponent,
  MaskInputComponent,
  MasonryDirective,
  MentionComponent,
  MessageScrollerComponent,
  NavigationMenuComponent,
  QrCodeComponent,
  QuestionnaireComponent,
  RepeaterComponent,
  RichTextEditorComponent,
  RippleComponent,
  ScrollShadowComponent,
  SidebarContentDirective,
  SidebarDirective,
  SidebarHeaderDirective,
  SidebarMenuButtonComponent,
  SortableComponent,
  StreamingCodeComponent,
  StreamingResponseComponent,
  TiltComponent,
  TourComponent,
  TraceComponent,
  VideoPlayerComponent,
  AspectRatioComponent,
  AvatarBadgeDirective,
  AvatarDirective,
  AvatarFallbackDirective,
  AvatarGroupCountComponent,
  AvatarGroupDirective,
  BadgeDirective,
  BannerComponent,
  BreadcrumbDirective,
  BreadcrumbItemDirective,
  BreadcrumbLinkDirective,
  BreadcrumbListDirective,
  BreadcrumbPageDirective,
  BreadcrumbSeparatorComponent,
  BubbleComponent,
  ButtonDirective,
  ButtonGroupDirective,
  ButtonGroupSeparatorDirective,
  ButtonGroupTextDirective,
  CalendarComponent,
  CardActionDirective,
  CardContentDirective,
  CardDescriptionDirective,
  CardDirective,
  CardFooterDirective,
  CardHeaderDirective,
  CardTitleDirective,
  CarouselComponent,
  CheckboxComponent,
  ClipboardComponent,
  CodeBlockComponent,
  CollapsibleContentDirective,
  CollapsibleDirective,
  CollapsibleTriggerDirective,
  ColorPickerComponent,
  ComboboxComponent,
  CommandComponent,
  ContextMenuComponent,
  CookieConsentComponent,
  CounterComponent,
  DataGridColumn,
  DataGridComponent,
  DatePickerComponent,
  DialogComponent,
  DialogDescriptionDirective,
  DialogFooterDirective,
  DialogHeaderDirective,
  DialogTitleDirective,
  DividerComponent,
  DrawerComponent,
  DropdownMenuComponent,
  DropdownMenuItemDirective,
  DropdownMenuLabelDirective,
  DropdownMenuSeparatorDirective,
  EmptyContentDirective,
  EmptyDescriptionDirective,
  EmptyDirective,
  EmptyHeaderDirective,
  EmptyMediaDirective,
  EmptyTitleDirective,
  FieldDescriptionDirective,
  FieldDirective,
  FieldErrorDirective,
  FieldLabelDirective,
  HoverCardComponent,
  IndicatorComponent,
  InputDirective,
  InputGroupAddonDirective,
  InputGroupDirective,
  InputGroupInputDirective,
  InputOtpComponent,
  ItemActionsDirective,
  ItemContentDirective,
  ItemDescriptionDirective,
  ItemDirective,
  ItemGroupDirective,
  ItemMediaDirective,
  ItemTitleDirective,
  KbdDirective,
  KbdGroupDirective,
  LabelDirective,
  MarqueeComponent,
  MenubarDirective,
  MenubarTriggerComponent,
  MessageComponent,
  NativeSelectDirective,
  NumberInputComponent,
  PaginationContentDirective,
  PaginationDirective,
  PaginationItemDirective,
  PaginationLinkDirective,
  PaginationNextComponent,
  PaginationPreviousComponent,
  PasswordInputComponent,
  PopoverComponent,
  ProgressComponent,
  PromptInputComponent,
  RadioGroupDirective,
  RadioGroupItemComponent,
  RangeSliderComponent,
  RatingComponent,
  ResizableComponent,
  ScrollAreaComponent,
  SelectComponent,
  SeparatorDirective,
  SheetComponent,
  ShimmerComponent,
  ShineBorderComponent,
  SkeletonDirective,
  SliderComponent,
  SocialButtonComponent,
  SpinnerComponent,
  StepperComponent,
  SuggestionComponent,
  SuggestionsDirective,
  SwitchComponent,
  TableBodyDirective,
  TableCaptionDirective,
  TableCellDirective,
  TableComponent,
  TableHeadDirective,
  TableHeaderDirective,
  TableRowDirective,
  TabsContentComponent,
  TabsDirective,
  TabsListDirective,
  TabsTriggerComponent,
  TextareaDirective,
  TimePickerComponent,
  TimelineComponent,
  ToastService,
  ToggleComponent,
  ToggleGroupDirective,
  ToggleGroupItemComponent,
  TooltipDirective,
  TreeComponent,
  TreeNode,
} from '@/components/ui';

@Component({
  selector: 'app-component-preview',
  standalone: true,
  imports: [
    FormsModule,
    KanbanDemoComponent,
    AccordionDirective,
    AccordionItemDirective,
    AccordionTriggerComponent,
    AccordionContentComponent,
    AlertDirective,
    AlertTitleDirective,
  AnimatedBeamComponent,
  AttachmentComponent,
  AttachmentsDirective,
  AutocompleteComponent,
  ChartComponent,
  ComparisonComponent,
  ConfettiCannonComponent,
  ConversationComponent,
  DirectionDirective,
  FormDescriptionDirective,
  FormItemDirective,
  FormLabelDirective,
  FormMessageDirective,
  ImageCropperComponent,
  ImagePopupComponent,
  KanbanComponent,
  MapComponent,
  MarkerComponent,
  MaskInputComponent,
  MasonryDirective,
  MentionComponent,
  MessageScrollerComponent,
  NavigationMenuComponent,
  QrCodeComponent,
  QuestionnaireComponent,
  RepeaterComponent,
  RichTextEditorComponent,
  RippleComponent,
  ScrollShadowComponent,
  SidebarContentDirective,
  SidebarDirective,
  SidebarHeaderDirective,
  SidebarMenuButtonComponent,
  SortableComponent,
  StreamingCodeComponent,
  StreamingResponseComponent,
  TiltComponent,
  TourComponent,
  TraceComponent,
  VideoPlayerComponent,
    AlertDescriptionDirective,
    AlertActionDirective,
    AlertDialogComponent,
    AnimatedBeamComponent,
    AspectRatioComponent,
    AttachmentComponent,
    AttachmentsDirective,
    AutocompleteComponent,
    AvatarDirective,
    AvatarFallbackDirective,
    AvatarBadgeDirective,
    AvatarGroupDirective,
    AvatarGroupCountComponent,
    BadgeDirective,
    BannerComponent,
    BreadcrumbDirective,
    BreadcrumbListDirective,
    BreadcrumbItemDirective,
    BreadcrumbLinkDirective,
    BreadcrumbPageDirective,
    BreadcrumbSeparatorComponent,
    BubbleComponent,
    ButtonDirective,
    ButtonGroupDirective,
    ButtonGroupTextDirective,
    ButtonGroupSeparatorDirective,
    CalendarComponent,
    CardDirective,
    CardHeaderDirective,
    CardTitleDirective,
    CardDescriptionDirective,
    CardActionDirective,
    CardContentDirective,
    CardFooterDirective,
    CarouselComponent,
    ChartComponent,
    CheckboxComponent,
    ClipboardComponent,
    CodeBlockComponent,
    CollapsibleDirective,
    CollapsibleTriggerDirective,
    CollapsibleContentDirective,
    ColorPickerComponent,
    ComboboxComponent,
    CommandComponent,
    ComparisonComponent,
    ConfettiCannonComponent,
    ContextMenuComponent,
    ConversationComponent,
    CookieConsentComponent,
    CounterComponent,
    DataGridComponent,
    DatePickerComponent,
    DialogComponent,
    DialogHeaderDirective,
    DialogTitleDirective,
    DialogDescriptionDirective,
    DialogFooterDirective,
    DirectionDirective,
    DividerComponent,
    DrawerComponent,
    DropdownMenuComponent,
    DropdownMenuItemDirective,
    DropdownMenuLabelDirective,
    DropdownMenuSeparatorDirective,
    EmptyDirective,
    EmptyHeaderDirective,
    EmptyMediaDirective,
    EmptyTitleDirective,
    EmptyDescriptionDirective,
    EmptyContentDirective,
    FieldDirective,
    FieldLabelDirective,
    FieldDescriptionDirective,
    FieldErrorDirective,
    FormItemDirective,
    FormLabelDirective,
    FormDescriptionDirective,
    FormMessageDirective,
    HoverCardComponent,
    ImageCropperComponent,
    ImagePopupComponent,
    IndicatorComponent,
    InputDirective,
    InputGroupDirective,
    InputGroupAddonDirective,
    InputGroupInputDirective,
    InputOtpComponent,
    ItemDirective,
    ItemGroupDirective,
    ItemMediaDirective,
    ItemContentDirective,
    ItemTitleDirective,
    ItemDescriptionDirective,
    ItemActionsDirective,
    KanbanComponent,
    KbdDirective,
    KbdGroupDirective,
    LabelDirective,
    MapComponent,
    MarkerComponent,
    MarqueeComponent,
    MaskInputComponent,
    MasonryDirective,
    MentionComponent,
    MenubarDirective,
    MenubarTriggerComponent,
    MessageComponent,
    MessageScrollerComponent,
    NativeSelectDirective,
    NavigationMenuComponent,
    NumberInputComponent,
    PaginationDirective,
    PaginationContentDirective,
    PaginationItemDirective,
    PaginationLinkDirective,
    PaginationPreviousComponent,
    PaginationNextComponent,
    PasswordInputComponent,
    PopoverComponent,
    ProgressComponent,
    PromptInputComponent,
    QrCodeComponent,
    QuestionnaireComponent,
    RadioGroupDirective,
    RadioGroupItemComponent,
    RangeSliderComponent,
    RatingComponent,
    RepeaterComponent,
    ResizableComponent,
    RichTextEditorComponent,
    RippleComponent,
    ScrollAreaComponent,
    ScrollShadowComponent,
    SelectComponent,
    SeparatorDirective,
    SheetComponent,
    ShimmerComponent,
    ShineBorderComponent,
    SidebarDirective,
    SidebarHeaderDirective,
    SidebarContentDirective,
    SidebarMenuButtonComponent,
    SkeletonDirective,
    SliderComponent,
    SocialButtonComponent,
    SortableComponent,
    SpinnerComponent,
    StepperComponent,
    StreamingCodeComponent,
    StreamingResponseComponent,
    SuggestionComponent,
    SuggestionsDirective,
    SwitchComponent,
    TableComponent,
    TableHeaderDirective,
    TableBodyDirective,
    TableRowDirective,
    TableHeadDirective,
    TableCellDirective,
    TableCaptionDirective,
    TabsDirective,
    TabsListDirective,
    TabsTriggerComponent,
    TabsContentComponent,
    TextareaDirective,
    TiltComponent,
    TimePickerComponent,
    TimelineComponent,
    ToggleComponent,
    ToggleGroupDirective,
    ToggleGroupItemComponent,
    TooltipDirective,
    TourComponent,
    TraceComponent,
    TreeComponent,
    VideoPlayerComponent,
  ],
  template: `
    <ui-card class="h-full">
      <ui-card-header>
        <ui-card-title>{{ item().label }}</ui-card-title>
        <ui-card-description>{{ item().description }}</ui-card-description>
      </ui-card-header>

      <ui-card-content class="space-y-3">
        @switch (item().id) {
          @case ('accordion') {
            <ui-accordion [(value)]="accVal">
              <ui-accordion-item value="a1">
                <button uiAccordionTrigger>Is it accessible?</button>
                <ui-accordion-content>Yes. Built with ARIA attributes and Angular signals.</ui-accordion-content>
              </ui-accordion-item>
              <ui-accordion-item value="a2">
                <button uiAccordionTrigger>Is it styled with Tailwind v4?</button>
                <ui-accordion-content>Yes. Uses OKLCH CSS variables and CVA.</ui-accordion-content>
              </ui-accordion-item>
            </ui-accordion>
          }

          @case ('alert') {
            <div class="space-y-2">
              <ui-alert>
                <ui-alert-title>Heads up!</ui-alert-title>
                <ui-alert-description>Your Angular 18 design system is ready.</ui-alert-description>
              </ui-alert>
              <ui-alert variant="destructive">
                <ui-alert-title>Error</ui-alert-title>
                <ui-alert-description>Session expired. Please sign in again.</ui-alert-description>
                <ui-alert-action>
                  <button uiButton variant="outline" size="xs">Retry</button>
                </ui-alert-action>
              </ui-alert>
            </div>
          }

          @case ('alert-dialog') {
            <button uiButton variant="destructive" (click)="alertOpen.set(true)">Open Alert Dialog</button>
            <ui-alert-dialog [(open)]="alertOpen">
              <ui-dialog-header>
                <ui-dialog-title>Delete project?</ui-dialog-title>
                <ui-dialog-description>This action cannot be undone.</ui-dialog-description>
              </ui-dialog-header>
              <ui-dialog-footer>
                <button uiButton variant="outline" (click)="alertOpen.set(false)">Cancel</button>
                <button uiButton variant="destructive" (click)="alertOpen.set(false)">Delete</button>
              </ui-dialog-footer>
            </ui-alert-dialog>
          }

          @case ('aspect-ratio') {
            <div class="w-56 overflow-hidden rounded-lg border bg-muted">
              <ui-aspect-ratio [ratio]="16 / 9">
                <div class="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                  16 : 9 Aspect Ratio
                </div>
              </ui-aspect-ratio>
            </div>
          }

          @case ('avatar') {
            <div class="flex items-center gap-4">
              <ui-avatar size="sm">
                <ui-avatar-fallback>SM</ui-avatar-fallback>
              </ui-avatar>
              <ui-avatar>
                <ui-avatar-fallback>AD</ui-avatar-fallback>
                <ui-avatar-badge />
              </ui-avatar>
              <ui-avatar-group>
                <ui-avatar><ui-avatar-fallback>A</ui-avatar-fallback></ui-avatar>
                <ui-avatar><ui-avatar-fallback>B</ui-avatar-fallback></ui-avatar>
                <ui-avatar-group-count>+3</ui-avatar-group-count>
              </ui-avatar-group>
            </div>
          }

          @case ('badge') {
            <div class="flex flex-wrap gap-2">
              <span uiBadge>Default</span>
              <span uiBadge variant="secondary">Secondary</span>
              <span uiBadge variant="outline">Outline</span>
              <span uiBadge variant="destructive">Destructive</span>
              <span uiBadge variant="ghost">Ghost</span>
              <span uiBadge variant="link">Link</span>
            </div>
          }

          @case ('banner') {
            <div class="space-y-2">
              <ui-banner variant="info" [dismissible]="false">
                <span>New release v18.2 is available!</span>
              </ui-banner>
              <ui-banner variant="success" [dismissible]="true">
                <span>Build succeeded with 0 errors.</span>
              </ui-banner>
            </div>
          }

          @case ('breadcrumb') {
            <nav uiBreadcrumb>
              <ol uiBreadcrumbList>
                <li uiBreadcrumbItem><a uiBreadcrumbLink href="#">Home</a></li>
                <li uiBreadcrumbSeparator></li>
                <li uiBreadcrumbItem><a uiBreadcrumbLink href="#">Components</a></li>
                <li uiBreadcrumbSeparator></li>
                <li uiBreadcrumbItem><span uiBreadcrumbPage>Breadcrumb</span></li>
              </ol>
            </nav>
          }

          @case ('bubble') {
            <div class="space-y-2">
              <ui-bubble placement="start">Hi! How can I help with Angular 18?</ui-bubble>
              <ui-bubble placement="end">Show me the ported UI components.</ui-bubble>
            </div>
          }

          @case ('button') {
            <div class="flex flex-wrap gap-2">
              <button uiButton>Default</button>
              <button uiButton variant="secondary">Secondary</button>
              <button uiButton variant="outline">Outline</button>
              <button uiButton variant="ghost">Ghost</button>
              <button uiButton variant="destructive">Destructive</button>
              <button uiButton variant="link">Link</button>
              <button uiButton size="sm">Small</button>
              <button uiButton size="lg">Large</button>
            </div>
          }

          @case ('button-group') {
            <div uiButtonGroup>
              <button uiButton variant="outline" size="sm">Left</button>
              <ui-button-group-separator />
              <button uiButton variant="outline" size="sm">Center</button>
              <ui-button-group-separator />
              <button uiButton variant="outline" size="sm">Right</button>
              <ui-button-group-text class="text-xs">Group</ui-button-group-text>
            </div>
          }

          @case ('calendar') {
            <ui-calendar [(value)]="pickedDate" />
          }

          @case ('card') {
            <ui-card size="sm" class="max-w-sm">
              <ui-card-header>
                <ui-card-title>Nested Card</ui-card-title>
                <ui-card-description>Compact card with footer</ui-card-description>
              </ui-card-header>
              <ui-card-content>Card body content goes here.</ui-card-content>
              <ui-card-footer class="justify-end gap-2">
                <button uiButton size="xs" variant="outline">Cancel</button>
                <button uiButton size="xs">Save</button>
              </ui-card-footer>
            </ui-card>
          }

          @case ('checkbox') {
            <div class="flex flex-col gap-2">
              <label class="flex items-center gap-2 text-sm">
                <ui-checkbox [(checked)]="checkedVal" /> Accept terms and conditions
              </label>
              <label class="flex items-center gap-2 text-sm">
                <ui-checkbox [indeterminate]="true" /> Indeterminate state
              </label>
            </div>
          }

          @case ('clipboard') {
            <ui-clipboard value="npm install @angular/cdk" label="Copy install command" />
          }

          @case ('code-block') {
            <ui-code-block filename="button.ts" [code]="sampleCode" />
          }

          @case ('collapsible') {
            <div uiCollapsible [(open)]="collapsibleOpen" class="space-y-2">
              <button uiButton variant="outline" size="sm" uiCollapsibleTrigger>
                {{ collapsibleOpen() ? 'Hide Details' : 'Show Details' }}
              </button>
              <ui-collapsible-content class="rounded-lg border p-3 text-xs text-muted-foreground">
                Collapsible content revealed via Angular signals!
              </ui-collapsible-content>
            </div>
          }

          @case ('combobox') {
            <ui-combobox [options]="frameworks" [(value)]="selectedFramework" placeholder="Search framework..." />
          }

          @case ('command') {
            <ui-command [items]="commandItems" (select)="toast.show('Command: ' + $event.label)" />
          }

          @case ('data-grid') {
            <ui-data-grid [data]="gridRows" [columns]="gridColumns" [pageSize]="3" />
          }

          @case ('date-picker') {
            <div class="flex flex-wrap items-center gap-3">
              <ui-date-picker [(value)]="pickedDate" />
              <ui-date-picker mode="range" [(range)]="pickedRange" placeholder="Pick a date range" />
            </div>
          }

          @case ('dialog') {
            <button uiButton (click)="dialogOpen.set(true)">Open Dialog</button>
            <ui-dialog [(open)]="dialogOpen">
              <ui-dialog-header>
                <ui-dialog-title>Edit Profile</ui-dialog-title>
                <ui-dialog-description>Update your profile settings below.</ui-dialog-description>
              </ui-dialog-header>
              <input uiInput placeholder="Full name" />
              <ui-dialog-footer>
                <button uiButton variant="outline" (click)="dialogOpen.set(false)">Cancel</button>
                <button uiButton (click)="dialogOpen.set(false)">Save</button>
              </ui-dialog-footer>
            </ui-dialog>
          }

          @case ('divider') {
            <div class="space-y-3">
              <ui-divider />
              <ui-divider label="OR CONTINUE WITH" />
            </div>
          }

          @case ('dropdown-menu') {
            <ui-dropdown-menu>
              <button uiDropdownMenuTrigger uiButton variant="outline">Open Menu</button>
              <ui-dropdown-menu-label>Account</ui-dropdown-menu-label>
              <ui-dropdown-menu-separator />
              <button uiDropdownMenuItem (click)="toast.show('Profile selected')">Profile</button>
              <button uiDropdownMenuItem (click)="toast.show('Settings selected')">Settings</button>
              <button uiDropdownMenuItem variant="destructive">Log out</button>
            </ui-dropdown-menu>
          }

          @case ('empty') {
            <ui-empty class="py-6">
              <ui-empty-header>
                <ui-empty-media variant="icon">
                  <span class="text-base">📭</span>
                </ui-empty-media>
                <ui-empty-title>No messages yet</ui-empty-title>
                <ui-empty-description>When you receive messages, they will appear here.</ui-empty-description>
              </ui-empty-header>
              <ui-empty-content>
                <button uiButton size="sm">Compose</button>
              </ui-empty-content>
            </ui-empty>
          }

          @case ('field') {
            <ui-field>
              <label uiFieldLabel>Username</label>
              <input uiInput placeholder="aditya" />
              <p uiFieldDescription>Public display handle.</p>
              <ui-field-error>Example validation message slot.</ui-field-error>
            </ui-field>
          }

          @case ('indicator') {
            <div class="flex flex-wrap gap-4">
              <ui-indicator variant="success" label="Online" />
              <ui-indicator variant="warning" label="Degraded" />
              <ui-indicator variant="destructive" label="Offline" [ping]="false" />
              <ui-indicator variant="info" label="Syncing" />
            </div>
          }

          @case ('input') {
            <input uiInput placeholder="Enter your email..." type="email" />
          }

          @case ('input-group') {
            <ui-input-group>
              <ui-input-group-addon>&#64;</ui-input-group-addon>
              <input uiInputGroupInput placeholder="username" />
              <ui-input-group-addon align="inline-end">.dev</ui-input-group-addon>
            </ui-input-group>
          }

          @case ('otp-input') {
            <ui-input-otp [(value)]="otp" [length]="6" />
          }

          @case ('input-otp') {
            <ui-input-otp [(value)]="otp" [length]="6" [separator]="true" />
          }

          @case ('item') {
            <ui-item-group>
              <ui-item variant="outline">
                <ui-item-media variant="icon">★</ui-item-media>
                <ui-item-content>
                  <ui-item-title>Design Tokens</ui-item-title>
                  <ui-item-description>OKLCH light & dark mode variables</ui-item-description>
                </ui-item-content>
                <ui-item-actions>
                  <button uiButton size="xs" variant="outline">View</button>
                </ui-item-actions>
              </ui-item>
            </ui-item-group>
          }

          @case ('kbd') {
            <ui-kbd-group>
              <kbd uiKbd>⌘</kbd>
              <kbd uiKbd>K</kbd>
              <span class="text-xs text-muted-foreground">or</span>
              <kbd uiKbd>Ctrl</kbd>
              <kbd uiKbd>P</kbd>
            </ui-kbd-group>
          }

          @case ('label') {
            <div class="flex items-center gap-2">
              <label uiLabel for="demo-label-input">Project Name</label>
              <input id="demo-label-input" uiInput placeholder="shadcn-angular" class="max-w-xs" />
            </div>
          }

          @case ('marquee') {
            <ui-marquee class="rounded-lg border py-2">
              <span uiBadge variant="secondary">Angular 18</span>
              <span uiBadge variant="secondary">Tailwind v4</span>
              <span uiBadge variant="secondary">OKLCH</span>
              <span uiBadge variant="secondary">Signals</span>
              <span uiBadge variant="secondary">CDK Overlay</span>
              <span uiBadge variant="secondary">Angular 18</span>
              <span uiBadge variant="secondary">Tailwind v4</span>
              <span uiBadge variant="secondary">OKLCH</span>
            </ui-marquee>
          }

          @case ('native-select') {
            <select uiNativeSelect>
              <option value="ng18">Angular 18</option>
              <option value="next16">Next.js 16</option>
              <option value="svelte">SvelteKit</option>
            </select>
          }

          @case ('number-input') {
            <ui-number-input [(value)]="qty" [min]="0" [max]="20" class="max-w-44" />
          }

          @case ('pagination') {
            <nav uiPagination>
              <ul uiPaginationContent>
                <li uiPaginationItem><button uiPaginationPrevious></button></li>
                <li uiPaginationItem><button uiPaginationLink [isActive]="true">1</button></li>
                <li uiPaginationItem><button uiPaginationLink>2</button></li>
                <li uiPaginationItem><button uiPaginationLink>3</button></li>
                <li uiPaginationItem><button uiPaginationNext></button></li>
              </ul>
            </nav>
          }

          @case ('password-input') {
            <ui-password-input [(value)]="password" [showStrength]="true" />
          }

          @case ('popover') {
            <ui-popover>
              <button uiPopoverTrigger uiButton variant="outline">Open Popover</button>
              <div class="space-y-1">
                <div class="font-medium">Dimensions</div>
                <p class="text-xs text-muted-foreground">Set the width and height of the layer.</p>
              </div>
            </ui-popover>
          }

          @case ('progress') {
            <div class="space-y-2">
              <ui-progress [value]="sliderVal()" />
              <div class="text-xs text-muted-foreground">{{ sliderVal() }}% complete</div>
            </div>
          }

          @case ('prompt-input') {
            <ui-prompt-input (submit)="toast.show('Prompt submitted: ' + $event)" />
          }

          @case ('radio-group') {
            <div uiRadioGroup [(value)]="plan" class="grid-cols-3">
              <label class="flex items-center gap-2 text-sm">
                <ui-radio-group-item value="free" /> Free
              </label>
              <label class="flex items-center gap-2 text-sm">
                <ui-radio-group-item value="pro" /> Pro
              </label>
              <label class="flex items-center gap-2 text-sm">
                <ui-radio-group-item value="team" /> Team
              </label>
            </div>
          }

          @case ('star-rating') {
            <div class="flex items-center gap-3">
              <ui-rating [(value)]="rating" />
              <span class="text-xs text-muted-foreground">{{ rating() }} / 5</span>
            </div>
          }

          @case ('rating') {
            <div class="flex items-center gap-3">
              <ui-rating [(value)]="rating" />
              <span class="text-xs text-muted-foreground">{{ rating() }} / 5</span>
            </div>
          }

          @case ('select') {
            <ui-select [options]="frameworks" [(value)]="selectedFramework" placeholder="Select a framework..." />
          }

          @case ('separator') {
            <div class="space-y-2 text-xs">
              <div>Above separator</div>
              <ui-separator />
              <div class="flex h-5 items-center gap-3">
                <span>Docs</span>
                <ui-separator orientation="vertical" />
                <span>API</span>
                <ui-separator orientation="vertical" />
                <span>Examples</span>
              </div>
            </div>
          }

          @case ('sheet') {
            <button uiButton variant="outline" (click)="sheetOpen.set(true)">Open Right Sheet</button>
            <ui-sheet [(open)]="sheetOpen" side="right">
              <ui-dialog-header>
                <ui-dialog-title>Sheet Panel</ui-dialog-title>
                <ui-dialog-description>Slide-over panel powered by Angular CDK.</ui-dialog-description>
              </ui-dialog-header>
            </ui-sheet>
          }

          @case ('shimmer') {
            <ui-shimmer class="text-sm font-medium">Generating response with Angular signals...</ui-shimmer>
          }

          @case ('skeleton') {
            <div class="flex items-center gap-3">
              <ui-skeleton class="size-10 rounded-full" />
              <div class="space-y-2">
                <ui-skeleton class="h-3.5 w-40" />
                <ui-skeleton class="h-3 w-28" />
              </div>
            </div>
          }

          @case ('slider') {
            <div class="space-y-1">
              <ui-slider [(value)]="sliderVal" />
              <div class="text-xs text-muted-foreground">Value: {{ sliderVal() }}</div>
            </div>
          }

          @case ('spinner') {
            <div class="flex items-center gap-3">
              <ui-spinner />
              <ui-spinner class="size-6 text-primary" />
            </div>
          }

          @case ('stepper') {
            <ui-stepper [steps]="steps" [activeStep]="1" />
          }

          @case ('switch') {
            <div class="flex items-center gap-5">
              <label class="flex items-center gap-2 text-sm">
                <ui-switch [(checked)]="switchVal" /> Default
              </label>
              <label class="flex items-center gap-2 text-sm">
                <ui-switch [(checked)]="switchVal" size="sm" /> Small
              </label>
            </div>
          }

          @case ('table') {
            <ui-table>
              <caption uiTableCaption>Recent deployments</caption>
              <thead uiTableHeader>
                <tr uiTableRow>
                  <th uiTableHead>Service</th>
                  <th uiTableHead>Status</th>
                  <th uiTableHead>Latency</th>
                </tr>
              </thead>
              <tbody uiTableBody>
                <tr uiTableRow>
                  <td uiTableCell class="font-medium">API Gateway</td>
                  <td uiTableCell><span uiBadge variant="secondary">Healthy</span></td>
                  <td uiTableCell>24ms</td>
                </tr>
                <tr uiTableRow>
                  <td uiTableCell class="font-medium">Worker</td>
                  <td uiTableCell><span uiBadge variant="secondary">Healthy</span></td>
                  <td uiTableCell>11ms</td>
                </tr>
              </tbody>
            </ui-table>
          }

          @case ('tabs') {
            <ui-tabs [(value)]="demoTab">
              <ui-tabs-list>
                <button uiTabsTrigger value="account">Account</button>
                <button uiTabsTrigger value="password">Password</button>
              </ui-tabs-list>
              <ui-tabs-content value="account" class="pt-2 text-xs text-muted-foreground">
                Manage your account preferences here.
              </ui-tabs-content>
              <ui-tabs-content value="password" class="pt-2 text-xs text-muted-foreground">
                Update your password and 2FA settings.
              </ui-tabs-content>
            </ui-tabs>
          }

          @case ('textarea') {
            <textarea uiTextarea placeholder="Write your message here..."></textarea>
          }

          @case ('timeline') {
            <ui-timeline [items]="timelineItems" />
          }

          @case ('toast') {
            <div class="flex flex-wrap gap-2">
              <button uiButton size="sm" (click)="toast.show('Saved', { description: 'Your changes have been stored.' })">Show Toast</button>
              <button uiButton size="sm" variant="outline" (click)="toast.show('Event created', { description: 'Scheduled for tomorrow at 10:00 AM.', variant: 'success' })">Success</button>
              <button uiButton size="sm" variant="outline" (click)="toast.show('Info notice', { description: 'A new update is available.', variant: 'info' })">Info</button>
              <button uiButton size="sm" variant="outline" (click)="toast.show('Warning', { description: 'Storage is almost full.', variant: 'warning' })">Warning</button>
              <button uiButton size="sm" variant="destructive" (click)="toast.show('Something failed', { description: 'Could not save changes.', variant: 'error' })">Error</button>
            </div>
          }

          @case ('toggle') {
            <button uiToggle [(pressed)]="togglePressed" variant="outline">
              {{ togglePressed() ? 'Bold: ON' : 'Bold: OFF' }}
            </button>
          }

          @case ('toggle-group') {
            <ui-toggle-group [(value)]="align" variant="outline">
              <button uiToggleGroupItem value="left">Left</button>
              <button uiToggleGroupItem value="center">Center</button>
              <button uiToggleGroupItem value="right">Right</button>
            </ui-toggle-group>
          }

          @case ('tooltip') {
            <button uiButton variant="outline" uiTooltip="Tooltip rendered via Angular CDK Overlay">
              Hover or focus me
            </button>
          }

          @case ('tree') {
            <ui-tree [nodes]="treeNodes" (nodeSelect)="toast.show('Selected: ' + $event.label)" />
          }

          @case ('carousel') {
            <ui-carousel [items]="['Slide 1 — Angular 18', 'Slide 2 — Tailwind v4', 'Slide 3 — CDK Overlay']" />
          }

          @case ('cookie-consent') {
            <ui-cookie-consent (accept)="toast.show('Cookies accepted')" (decline)="toast.show('Cookies declined')" />
          }

          @case ('counter') {
            <div class="flex flex-col items-center gap-2 text-center">
              <ui-counter #counterRef [from]="0" [value]="12480" class="text-4xl font-semibold tracking-tight" />
              <p class="text-sm text-muted-foreground">Projects shipped this year</p>
              <button uiButton variant="outline" size="xs" (click)="counterRef.replay()">Replay</button>
            </div>
          }

          @case ('resizable-panels') {
            <ui-resizable class="h-32">
              <div slot="start" class="flex h-full items-center justify-center p-3 text-xs text-muted-foreground">Panel A</div>
              <div slot="end" class="flex h-full items-center justify-center p-3 text-xs text-muted-foreground">Panel B</div>
            </ui-resizable>
          }

          @case ('resizable') {
            <ui-resizable class="h-32">
              <div slot="start" class="flex h-full items-center justify-center p-3 text-xs text-muted-foreground">Left Panel</div>
              <div slot="end" class="flex h-full items-center justify-center p-3 text-xs text-muted-foreground">Right Panel</div>
            </ui-resizable>
          }

          @case ('scroll-area') {
            <ui-scroll-area class="h-32 w-full rounded-lg border p-3">
              <div class="space-y-2 text-xs">
                @for (n of [1, 2, 3, 4, 5, 6, 7, 8]; track n) {
                  <div class="border-b pb-1.5">Scrollable item #{{ n }}</div>
                }
              </div>
            </ui-scroll-area>
          }

          @case ('social-button') {
            <div class="flex flex-wrap gap-2">
              <button uiSocialButton provider="google">Google</button>
              <button uiSocialButton provider="github">GitHub</button>
              <button uiSocialButton provider="apple">Apple</button>
            </div>
          }

          @case ('color-picker') {
            <ui-color-picker [(value)]="pickedColor" />
          }

          @case ('range-slider') {
            <div class="space-y-1">
              <ui-range-slider [(value)]="rangeSliderVal" />
              <div class="text-xs text-muted-foreground">Range: {{ rangeSliderVal()[0] }} – {{ rangeSliderVal()[1] }}</div>
            </div>
          }

          @case ('time-picker') {
            <ui-time-picker [(value)]="pickedTime" />
          }

          @case ('context-menu') {
            <ui-context-menu>
              <div uiContextMenuTrigger class="flex h-24 w-full items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground">
                Right-click anywhere here
              </div>
              <button uiDropdownMenuItem (click)="toast.show('Back')">Back</button>
              <button uiDropdownMenuItem (click)="toast.show('Reload')">Reload</button>
              <button uiDropdownMenuItem variant="destructive">Delete</button>
            </ui-context-menu>
          }

          @case ('drawer') {
            <button uiButton variant="outline" (click)="drawerOpen.set(true)">Open Drawer</button>
            <ui-drawer [(open)]="drawerOpen" direction="bottom">
              <ui-dialog-header>
                <ui-dialog-title>Move Goal</ui-dialog-title>
                <ui-dialog-description>Set your daily activity goal.</ui-dialog-description>
              </ui-dialog-header>
              <div class="flex justify-end gap-2">
                <button uiButton variant="outline" (click)="drawerOpen.set(false)">Cancel</button>
                <button uiButton (click)="drawerOpen.set(false)">Submit</button>
              </div>
            </ui-drawer>
          }

          @case ('hover-card') {
            <ui-hover-card>
              <button uiHoverCardTrigger uiButton variant="link">&#64;angular</button>
              <div class="space-y-1">
                <div class="text-sm font-semibold">Angular</div>
                <p class="text-xs text-muted-foreground">The modern web developer's platform.</p>
              </div>
            </ui-hover-card>
          }

          @case ('menubar') {
            <ui-menubar>
              <button uiMenubarTrigger>File</button>
              <button uiMenubarTrigger>Edit</button>
              <button uiMenubarTrigger>View</button>
            </ui-menubar>
          }

          @case ('message') {
            <div class="space-y-2">
              <ui-message from="user">Explain Angular signals in one sentence.</ui-message>
              <ui-message from="assistant">Signals are reactive primitives that track dependencies and notify consumers on change.</ui-message>
            </div>
          }

          @case ('shine-border') {
            <ui-shine-border variant="beam" [glow]="true">
              <div class="text-sm font-medium">Shine Border Card</div>
              <p class="text-xs text-muted-foreground">Animated conic-gradient border highlight.</p>
            </ui-shine-border>
          }

          @case ('suggestion') {
            <ui-suggestions>
              <button uiSuggestion suggestion="Summarize this" (select)="toast.show($event)">Summarize this</button>
              <button uiSuggestion suggestion="Write unit tests" (select)="toast.show($event)">Write unit tests</button>
              <button uiSuggestion suggestion="Explain code" (select)="toast.show($event)">Explain code</button>
            </ui-suggestions>
          }

          @case ('animated-beam') {
            <ui-animated-beam>
              <span slot="from">AI</span>
              <span slot="to">UI</span>
            </ui-animated-beam>
          }

          @case ('attachment') {
            <ui-attachment name="specification.pdf" size="1.2 MB" (remove)="toast.show('Removed attachment')" />
          }

          @case ('attachments') {
            <ui-attachments>
              <ui-attachment name="design-tokens.json" size="14 KB" (remove)="toast.show('Removed attachment')" />
              <ui-attachment name="schema.ts" size="3.2 KB" (remove)="toast.show('Removed attachment')" />
            </ui-attachments>
          }

          @case ('autocomplete') {
            <ui-autocomplete [suggestions]="['Angular', 'Tailwind CSS', 'TypeScript', 'RxJS']" [(value)]="autoVal" />
          }

          @case ('chart') {
            <ui-chart [data]="chartData" />
          }

          @case ('comparison') {
            <ui-comparison>
              <div slot="before" class="flex size-full items-center justify-center bg-muted text-xs font-medium">Before</div>
              <div slot="after" class="flex size-full items-center justify-center bg-primary/15 text-xs font-medium">After</div>
            </ui-comparison>
          }

          @case ('confetti-cannon') {
            <ui-confetti-cannon>Celebrate 🎉</ui-confetti-cannon>
          }

          @case ('conversation') {
            <ui-conversation>
              <ui-message from="user">Show me Angular 18 signals.</ui-message>
              <ui-message from="assistant">Signals provide fine-grained reactivity without manual subscriptions.</ui-message>
            </ui-conversation>
          }

          @case ('direction') {
            <div uiDirection dir="rtl" class="rounded-lg border p-3 text-sm">
              Right-to-left (RTL) direction container
            </div>
          }

          @case ('form') {
            <ui-form-item>
              <label uiFormLabel>Email</label>
              <input uiInput type="email" placeholder="you@example.com" />
              <p uiFormDescription>We will never share your email.</p>
              <p uiFormMessage>Required field example.</p>
            </ui-form-item>
          }

          @case ('image-cropper') {
            <ui-image-cropper />
          }

          @case ('image-popup') {
            <ui-image-popup alt="Design System Preview">
              <div class="flex h-20 w-36 items-center justify-center bg-muted text-xs">Click to zoom</div>
            </ui-image-popup>
          }

          @case ('kanban') {
            <app-kanban-demo />
          }

          @case ('marker') {
            <div class="relative h-24 w-full rounded-lg border bg-muted/30">
              <ui-marker [x]="50" [y]="50" label="Pinned Location" />
            </div>
          }

          @case ('map') {
            <ui-map>
              <ui-marker [x]="35" [y]="45" label="HQ" />
              <ui-marker [x]="70" [y]="60" label="Hub" />
            </ui-map>
          }

          @case ('mask-input') {
            <ui-mask-input mask="(###) ###-####" [(value)]="maskedPhone" />
          }

          @case ('masonry') {
            <div uiMasonry [columns]="3">
              <div class="rounded-lg border bg-muted/40 p-3 text-xs">Tile 1</div>
              <div class="rounded-lg border bg-muted/40 p-3 py-6 text-xs">Tile 2 (tall)</div>
              <div class="rounded-lg border bg-muted/40 p-3 text-xs">Tile 3</div>
              <div class="rounded-lg border bg-muted/40 p-3 py-5 text-xs">Tile 4</div>
            </div>
          }

          @case ('mention') {
            <ui-mention [(value)]="mentionVal" />
          }

          @case ('message-scroller') {
            <ui-message-scroller class="rounded-lg border">
              <ui-message from="user">First message</ui-message>
              <ui-message from="assistant">Second message</ui-message>
              <ui-message from="user">Third message</ui-message>
            </ui-message-scroller>
          }

          @case ('navigation-menu') {
            <ui-navigation-menu [items]="navItems" />
          }

          @case ('qr-code') {
            <ui-qr-code value="https://angular.dev" [size]="112" />
          }

          @case ('questionnaire') {
            <ui-questionnaire [questions]="surveyQuestions" (completed)="toast.show('Survey submitted')" />
          }

          @case ('repeater') {
            <ui-repeater [(items)]="repeaterItems" addLabel="Add tag" />
          }

          @case ('rich-text-editor') {
            <ui-rich-text-editor [(value)]="richTextVal" />
          }

          @case ('ripple') {
            <ui-ripple class="rounded-lg border bg-muted/40 px-4 py-3 text-xs font-medium">
              Click anywhere for ripple
            </ui-ripple>
          }

          @case ('scroll-shadow') {
            <ui-scroll-shadow class="h-28 rounded-lg border p-3 text-xs space-y-2">
              @for (n of [1, 2, 3, 4, 5, 6]; track n) {
                <div class="border-b pb-1">Scrollable shadow line #{{ n }}</div>
              }
            </ui-scroll-shadow>
          }

          @case ('sidebar') {
            <div class="flex h-40 overflow-hidden rounded-lg border">
              <ui-sidebar class="w-44">
                <ui-sidebar-header class="text-xs font-semibold">Workspace</ui-sidebar-header>
                <ui-sidebar-content>
                  <button uiSidebarMenuButton [active]="true">Overview</button>
                  <button uiSidebarMenuButton>Components</button>
                </ui-sidebar-content>
              </ui-sidebar>
              <div class="flex flex-1 items-center justify-center text-xs text-muted-foreground">Main View</div>
            </div>
          }

          @case ('sortable') {
            <ui-sortable [(items)]="sortableItems" />
          }

          @case ('streaming-code') {
            <div class="flex flex-col gap-3">
              <ui-streaming-code
                #streamCodeRef
                [code]="streamingCodeSample"
                filename="lib/utils.ts"
                language="typescript"
              />
              <button uiButton variant="outline" size="sm" class="self-start" (click)="streamCodeRef.replay()">
                Replay
              </button>
            </div>
          }

          @case ('streaming-response') {
            <div class="flex flex-col gap-3">
              <ui-streaming-response
                #streamRespRef
                [text]="streamingResponseSample"
                [sources]="streamingSources"
                (retry)="streamRespRef.replay()"
              />
              <button uiButton variant="outline" size="sm" class="self-start" (click)="streamRespRef.replay()">
                Replay
              </button>
            </div>
          }

          @case ('tilt') {
            <ui-tilt>
              <div class="rounded-xl border bg-card p-4 text-xs font-medium shadow-xs">
                Hover to tilt in 3D
              </div>
            </ui-tilt>
          }

          @case ('tour') {
            <ui-tour [steps]="tourSteps" />
          }

          @case ('trace') {
            <ui-trace [spans]="traceSpans" />
          }

          @case ('video-player') {
            <ui-video-player />
          }
        }
      </ui-card-content>
    </ui-card>
  `,
})
export class ComponentPreviewComponent {
  readonly item = input.required<CatalogItem>();
  readonly toast = inject(ToastService);

  readonly accVal = signal('a1');
  readonly alertOpen = signal(false);
  readonly dialogOpen = signal(false);
  readonly sheetOpen = signal(false);
  readonly drawerOpen = signal(false);
  readonly pickedColor = signal('#3b82f6');
  readonly rangeSliderVal = signal<[number, number]>([20, 80]);
  readonly pickedTime = signal('09:30');
  readonly autoVal = signal('');
  readonly maskedPhone = signal('');
  readonly mentionVal = signal('');
  readonly richTextVal = signal('Select text and use toolbar formatting.');
  readonly repeaterItems = signal(['Angular', 'Signals']);
  readonly sortableItems = signal(['First priority', 'Second priority', 'Third priority']);

  readonly chartData = [
    { label: 'Mon', value: 42 },
    { label: 'Tue', value: 68 },
    { label: 'Wed', value: 54 },
    { label: 'Thu', value: 89 },
    { label: 'Fri', value: 73 },
  ];

  readonly kanbanCols = [
    { id: 'todo', title: 'Backlog', color: '#6b7280' },
    { id: 'doing', title: 'In Progress', color: '#3b82f6' },
    { id: 'done', title: 'Done', color: '#22c55e' },
  ];
  readonly kanbanCards = signal([
    { id: '1', title: 'Design token audit', column: 'doing', tag: 'Design', assignee: 'AD' },
    { id: '2', title: 'Drag & drop board', column: 'todo', tag: 'UI', assignee: 'MK' },
    { id: '3', title: 'Unit test suite', column: 'done', tag: 'QA', assignee: 'EL' },
  ]);

  readonly navItems = [
    {
      label: 'Components',
      children: [
        { label: 'Core & Layout', description: 'Primitives & tokens' },
        { label: 'Forms', description: 'CVA & inputs' },
      ],
    },
    { label: 'Docs', href: '#' },
  ];

  readonly surveyQuestions = [
    { id: 'q1', prompt: 'Preferred styling?', options: ['Tailwind v4', 'CSS Modules'] },
    { id: 'q2', prompt: 'Preferred framework?', options: ['Angular 18', 'React'] },
  ];

  readonly tourSteps = [
    { title: 'Welcome', description: 'Browse all ported UI components.' },
    { title: 'Customize', description: 'Toggle dark mode in the header.' },
  ];

  readonly traceSpans = [
    { id: '1', name: 'POST /api/chat', durationMs: 240, status: 'ok' as const, depth: 0 },
    { id: '2', name: 'llm.generate', durationMs: 185, status: 'ok' as const, depth: 1 },
    { id: '3', name: 'db.save', durationMs: 28, status: 'ok' as const, depth: 1 },
  ];
  readonly collapsibleOpen = signal(false);
  readonly checkedVal = signal(true);
  readonly switchVal = signal(true);
  readonly togglePressed = signal(false);
  readonly qty = signal(2);
  readonly password = signal('Angul@r18');
  readonly rating = signal(4);
  readonly sliderVal = signal(65);
  readonly otp = signal('1234');
  readonly align = signal('center');
  readonly plan = signal('pro');
  readonly demoTab = signal('account');
  readonly pickedDate = signal<Date | null>(new Date());
  readonly pickedRange = signal<{ from: Date | null; to: Date | null }>({
    from: new Date(),
    to: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  });
  readonly selectedFramework = signal<string | null>('angular');

  readonly sampleCode = "import { ButtonDirective } from '@/components/ui';";
  readonly streamingCodeSample = [
    'import { clsx, type ClassValue } from "clsx";',
    'import { twMerge } from "tailwind-merge";',
    '',
    'export function cn(...inputs: ClassValue[]) {',
    '  return twMerge(clsx(inputs));',
    '}',
  ].join('\n');
  readonly streamingResponseSample =
    'A good onboarding email has one job: get the new user to their first small win. Lead with the single action that matters and keep everything else for later.\n\nShort subject lines that name the outcome tend to be opened more than generic welcomes.';
  readonly streamingSources = [
    { title: 'Angular Signals Guide', url: 'https://angular.dev/guide/signals' },
    { title: 'Tailwind CSS v4 Docs', url: 'https://tailwindcss.com/docs' },
  ];

  readonly frameworks = [
    { value: 'angular', label: 'Angular 18' },
    { value: 'next', label: 'Next.js 16' },
    { value: 'svelte', label: 'SvelteKit' },
    { value: 'astro', label: 'Astro' },
  ];

  readonly commandItems = [
    { id: '1', label: 'New Component', shortcut: '⌘N' },
    { id: '2', label: 'Toggle Theme', shortcut: '⌘D' },
    { id: '3', label: 'Open Docs', shortcut: '⌘/' },
  ];

  readonly steps = [
    { title: 'Analyze', description: 'Inspect tokens' },
    { title: 'Port', description: 'Angular 18' },
    { title: 'Verify', description: 'Build' },
  ];

  readonly gridColumns: DataGridColumn<{ id: number; name: string; category: string }>[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Component' },
    { key: 'category', header: 'Category' },
  ];

  readonly gridRows = [
    { id: 1, name: 'Button', category: 'Core' },
    { id: 2, name: 'Dialog', category: 'Overlay' },
    { id: 3, name: 'DataGrid', category: 'Data' },
    { id: 4, name: 'Calendar', category: 'Form' },
  ];

  readonly timelineItems: { title: string; time?: string; description?: string; status?: 'complete' | 'current' | 'upcoming' }[] = [
    { title: 'Workspace Created', time: 'Just now', description: 'Angular 18 + Tailwind v4', status: 'complete' },
    { title: '61 Modules Ported', time: '2m ago', description: 'Signals, CVA & CDK', status: 'current' },
    { title: 'Ready for Production', time: 'Next', description: 'Full test coverage', status: 'upcoming' },
  ];

  readonly treeNodes: TreeNode[] = [
    {
      id: 'src',
      label: 'src/components/ui',
      children: [
        { id: 'button', label: 'button.ts' },
        { id: 'dialog', label: 'dialog.ts' },
        { id: 'data-grid', label: 'data-grid.ts' },
      ],
    },
  ];
}
