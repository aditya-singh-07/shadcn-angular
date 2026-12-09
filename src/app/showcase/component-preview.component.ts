import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { CatalogItem } from './catalog';
import type { ImageCrop } from '@/components/ui';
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
  AttachmentMediaComponent,
  AttachmentContentDirective,
  AttachmentTitleDirective,
  AttachmentDescriptionDirective,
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
  ImageCropperViewportComponent,
  ImageCropperImageComponent,
  ImageCropperSelectionComponent,
  ImageCropperGridComponent,
  ImageCropperHandlesComponent,
  ImagePopupComponent,
  ImagePopupTriggerComponent,
  ImagePopupContentComponent,
  KanbanComponent,
  MapComponent,
  MarkerComponent,
  MaskInputComponent,
  MasonryComponent,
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
  TraceLineComponent,
  TraceTitleDirective,
  TraceDescriptionDirective,
  TraceCollapsibleComponent,
  TraceCollapsibleTriggerComponent,
  TraceCollapsibleContentComponent,
  VideoPlayerComponent,
  VideoPlayerVideoComponent,
  VideoPlayerDefaultOverlaysComponent,
  VideoPlayerControlsComponent,
  VideoPlayerSeekComponent,
  VideoPlayerControlBarComponent,
  VideoPlayerPlayButtonComponent,
  VideoPlayerVolumeComponent,
  VideoPlayerTimeDisplayComponent,
  VideoPlayerSpacerDirective,
  VideoPlayerSettingsComponent,
  VideoPlayerPipButtonComponent,
  VideoPlayerFullscreenButtonComponent,
  AspectRatioComponent,
  AvatarBadgeDirective,
  AvatarDirective,
  AvatarFallbackDirective,
  AvatarImageDirective,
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
  DrawerHeaderDirective,
  DrawerTitleDirective,
  DrawerDescriptionDirective,
  DrawerFooterDirective,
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
  FieldGroupDirective,
  FieldErrorDirective,
  FieldLabelDirective,
  HoverCardComponent,
  IndicatorComponent,
  IndicatorBadgeComponent,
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
  MarqueeContentComponent,
  MarqueeItemComponent,
  MarqueeEdgeComponent,
  MenubarComponent,
  MenubarMenuComponent,
  MenubarTriggerDirective,
  MenubarContentDirective,
  MenubarItemDirective,
  MessageComponent,
  NativeSelectComponent,
  NativeSelectOptionComponent,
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
  ProgressLabelComponent,
  ProgressValueComponent,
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
  AttachmentMediaComponent,
  AttachmentContentDirective,
  AttachmentTitleDirective,
  AttachmentDescriptionDirective,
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
  ImageCropperViewportComponent,
  ImageCropperImageComponent,
  ImageCropperSelectionComponent,
  ImageCropperGridComponent,
  ImageCropperHandlesComponent,
  ImagePopupComponent,
  ImagePopupTriggerComponent,
  ImagePopupContentComponent,
  KanbanComponent,
  MapComponent,
  MarkerComponent,
  MaskInputComponent,
  MasonryComponent,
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
  TraceLineComponent,
  TraceTitleDirective,
  TraceDescriptionDirective,
  TraceCollapsibleComponent,
  TraceCollapsibleTriggerComponent,
  TraceCollapsibleContentComponent,
  VideoPlayerComponent,
  VideoPlayerVideoComponent,
  VideoPlayerDefaultOverlaysComponent,
  VideoPlayerControlsComponent,
  VideoPlayerSeekComponent,
  VideoPlayerControlBarComponent,
  VideoPlayerPlayButtonComponent,
  VideoPlayerVolumeComponent,
  VideoPlayerTimeDisplayComponent,
  VideoPlayerSpacerDirective,
  VideoPlayerSettingsComponent,
  VideoPlayerPipButtonComponent,
  VideoPlayerFullscreenButtonComponent,
    AlertDescriptionDirective,
    AlertActionDirective,
    AlertDialogComponent,
    AnimatedBeamComponent,
    AspectRatioComponent,
    AttachmentComponent,
  AttachmentMediaComponent,
  AttachmentContentDirective,
  AttachmentTitleDirective,
  AttachmentDescriptionDirective,
    AttachmentsDirective,
    AutocompleteComponent,
    AvatarDirective,
    AvatarFallbackDirective,
  AvatarImageDirective,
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
  DrawerHeaderDirective,
  DrawerTitleDirective,
  DrawerDescriptionDirective,
  DrawerFooterDirective,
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
  FieldGroupDirective,
    FieldLabelDirective,
    FieldDescriptionDirective,
    FieldErrorDirective,
    FormItemDirective,
    FormLabelDirective,
    FormDescriptionDirective,
    FormMessageDirective,
    HoverCardComponent,
    ImageCropperComponent,
    ImageCropperViewportComponent,
    ImageCropperImageComponent,
    ImageCropperSelectionComponent,
    ImageCropperGridComponent,
    ImageCropperHandlesComponent,
    ImagePopupComponent,
    IndicatorComponent,
  IndicatorBadgeComponent,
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
  MarqueeContentComponent,
  MarqueeItemComponent,
  MarqueeEdgeComponent,
    MaskInputComponent,
    MasonryDirective,
    MentionComponent,
    MenubarComponent,
    MenubarMenuComponent,
    MenubarTriggerDirective,
    MenubarContentDirective,
    MenubarItemDirective,
    MessageComponent,
    MessageScrollerComponent,
    NativeSelectComponent,
  NativeSelectOptionComponent,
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
  ProgressLabelComponent,
  ProgressValueComponent,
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
  TraceLineComponent,
  TraceTitleDirective,
  TraceDescriptionDirective,
  TraceCollapsibleComponent,
  TraceCollapsibleTriggerComponent,
  TraceCollapsibleContentComponent,
    TreeComponent,
    VideoPlayerComponent,
  VideoPlayerVideoComponent,
  VideoPlayerDefaultOverlaysComponent,
  VideoPlayerControlsComponent,
  VideoPlayerSeekComponent,
  VideoPlayerControlBarComponent,
  VideoPlayerPlayButtonComponent,
  VideoPlayerVolumeComponent,
  VideoPlayerTimeDisplayComponent,
  VideoPlayerSpacerDirective,
  VideoPlayerSettingsComponent,
  VideoPlayerPipButtonComponent,
  VideoPlayerFullscreenButtonComponent,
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
              <button uiDropdownMenuTrigger uiButton variant="outline">Open menu</button>
              <ui-dropdown-menu-label>My account</ui-dropdown-menu-label>
              <ui-dropdown-menu-separator />
              <button uiDropdownMenuItem (click)="toast.show('Profile selected')">Profile</button>
              <button uiDropdownMenuItem (click)="toast.show('Billing selected')">Billing</button>
              <button uiDropdownMenuItem (click)="toast.show('Signed out')">Sign out</button>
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
            <ui-field-group class="max-w-sm">
              <ui-field>
                <label uiFieldLabel for="field-username">Username</label>
                <input uiInput id="field-username" placeholder="shadcn" />
                <p uiFieldDescription>Your public display name.</p>
              </ui-field>
            </ui-field-group>
          }

          @case ('indicator') {
            <div class="flex items-center gap-8">
              <ui-indicator shape="circle">
                <ui-avatar size="lg">
                  <img uiAvatarImage src="https://i.pravatar.cc/150?img=12" alt="Ethan Brooks" />
                  <span uiAvatarFallback>EB</span>
                </ui-avatar>
                <ui-indicator-badge [count]="3" label="3 unread messages" />
              </ui-indicator>
              <ui-indicator>
                <button uiButton variant="outline" size="icon" aria-label="Notifications, 8 unread">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                </button>
                <ui-indicator-badge [count]="8" />
              </ui-indicator>
              <ui-indicator>
                <button uiButton variant="outline">Inbox</button>
                <ui-indicator-badge [dot]="true" label="New activity" />
              </ui-indicator>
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
            <ui-marquee aria-label="Product features" [pauseOnHover]="true" [pauseOnKeyboard]="true">
              <ui-marquee-content>
                @for (feature of marqueeFeatures; track feature.title) {
                  <ui-marquee-item>
                    <div class="bg-card text-card-foreground flex w-64 flex-col gap-1 rounded-lg border p-4 shadow-xs">
                      <p class="text-sm font-medium">{{ feature.title }}</p>
                      <p class="text-muted-foreground line-clamp-2 text-sm">{{ feature.description }}</p>
                    </div>
                  </ui-marquee-item>
                }
              </ui-marquee-content>
              <ui-marquee-edge side="left" />
              <ui-marquee-edge side="right" />
            </ui-marquee>
          }

          @case ('native-select') {
            <div class="w-full max-w-xs *:data-[slot=native-select-wrapper]:w-full">
              <ui-native-select>
                <option uiNativeSelectOption value="todo">Todo</option>
                <option uiNativeSelectOption value="in-progress">In Progress</option>
                <option uiNativeSelectOption value="done">Done</option>
                <option uiNativeSelectOption value="cancelled">Cancelled</option>
              </ui-native-select>
            </div>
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
            <ui-progress [value]="62" class="max-w-sm">
              <ui-progress-label>Uploading</ui-progress-label>
              <ui-progress-value />
            </ui-progress>
          }

          @case ('prompt-input') {
            <ui-prompt-input class="max-w-lg" (submit)="toast.show('Prompt submitted: ' + $event)">
              <span slot="hint" class="flex items-center gap-1.5">
                <kbd uiKbd>Enter</kbd> to send, <kbd uiKbd>Shift + Enter</kbd> for a new line
              </span>
            </ui-prompt-input>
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
            <ui-resizable [withHandle]="true" class="min-h-32 max-w-lg rounded-xl border border-border">
              <div slot="start" class="flex h-full items-center justify-center bg-muted/40 p-4 text-sm">Panel A</div>
              <div slot="end" class="flex h-full items-center justify-center p-4 text-sm text-muted-foreground">Panel B</div>
            </ui-resizable>
          }

          @case ('scroll-area') {
            <ui-scroll-area class="h-32 w-full max-w-sm rounded-xl border border-border p-3">
              <div class="space-y-2 pr-3 text-sm text-muted-foreground">
                @for (n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; track n) {
                  <p>Scrollable line {{ n }}</p>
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
            <div class="w-full max-w-sm space-y-4">
              <ui-range-slider [value]="40" label="Brightness" />
              <ui-range-slider [(value)]="rangeSliderVal" label="Range" />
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
            <button uiButton variant="outline" (click)="drawerOpen.set(true)">Open drawer</button>
            <ui-drawer [(open)]="drawerOpen" direction="bottom">
              <div uiDrawerHeader>
                <h3 uiDrawerTitle>Move goal</h3>
                <p uiDrawerDescription class="text-muted-foreground">Drag the slider to set a daily target.</p>
              </div>
              <div uiDrawerFooter>
                <button uiButton class="w-full" (click)="drawerOpen.set(false)">Submit</button>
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
              <ui-menubar-menu>
                <button uiMenubarTrigger>File</button>
                <div uiMenubarContent>
                  <button uiMenubarItem>New tab</button>
                  <button uiMenubarItem>New window</button>
                </div>
              </ui-menubar-menu>
              <ui-menubar-menu>
                <button uiMenubarTrigger>Edit</button>
                <div uiMenubarContent>
                  <button uiMenubarItem>Undo</button>
                  <button uiMenubarItem>Redo</button>
                </div>
              </ui-menubar-menu>
            </ui-menubar>
          }

          @case ('message') {
            <div class="space-y-2">
              <ui-message from="user">Explain Angular signals in one sentence.</ui-message>
              <ui-message from="assistant">Signals are reactive primitives that track dependencies and notify consumers on change.</ui-message>
            </div>
          }

          @case ('shine-border') {
            <ui-card class="relative w-full max-w-sm">
              <ui-shine-border [overlay]="true" />
              <ui-card-header>
                <ui-card-title>Upgrade to Pro</ui-card-title>
                <ui-card-description>
                  Unlock unlimited projects, priority support and advanced analytics.
                </ui-card-description>
              </ui-card-header>
              <ui-card-footer>
                <button uiButton class="w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>
                  Upgrade now
                </button>
              </ui-card-footer>
            </ui-card>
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
              <span slot="from" class="flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-6" aria-hidden="true"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>
              </span>
              <span slot="to" class="flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-6" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>
              </span>
            </ui-animated-beam>
          }

          @case ('attachment') {
            <ui-attachment class="max-w-sm">
              <ui-attachment-media />
              <div uiAttachmentContent>
                <div uiAttachmentTitle>Design spec.pdf</div>
                <div uiAttachmentDescription>2.4 MB · Uploaded just now</div>
              </div>
            </ui-attachment>
          }

          @case ('attachments') {
            <ui-attachments variant="inline">
              <ui-attachment name="design-tokens.json" size="14 KB" (remove)="toast.show('Removed attachment')" />
              <ui-attachment name="schema.ts" size="3.2 KB" (remove)="toast.show('Removed attachment')" />
            </ui-attachments>
          }

          @case ('autocomplete') {
            <ui-autocomplete
              [suggestions]="['Feature', 'Fix', 'Bug', 'Documentation', 'Performance', 'Refactor', 'UI', 'Accessibility']"
              [(value)]="autoVal"
              placeholder="Search items"
              [showClear]="true"
              [showTrigger]="true"
              class="max-w-xs"
            />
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
            <div class="flex flex-wrap items-center gap-2">
              <ui-confetti-cannon preset="burst">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-4" aria-hidden="true"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg>
                Celebrate
              </ui-confetti-cannon>
              <ui-confetti-cannon preset="realistic" variant="outline" size="sm">Realistic</ui-confetti-cannon>
              <ui-confetti-cannon preset="side-cannons" variant="outline" size="sm">Side Cannons</ui-confetti-cannon>
              <ui-confetti-cannon preset="school-pride" variant="outline" size="sm">School Pride</ui-confetti-cannon>
              <ui-confetti-cannon preset="fireworks" variant="outline" size="sm">Fireworks</ui-confetti-cannon>
              <ui-confetti-cannon preset="stars" variant="outline" size="sm">Stars</ui-confetti-cannon>
            </div>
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
            <div class="flex w-full max-w-md flex-col gap-2">
              <ui-image-cropper
                aria-label="Cover photo"
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop"
                (cropChange)="crop.set($event)"
              >
                <ui-image-cropper-viewport>
                  <ui-image-cropper-image alt="Mountain range above the clouds" />
                  <ui-image-cropper-selection>
                    <ui-image-cropper-grid />
                  </ui-image-cropper-selection>
                  <ui-image-cropper-handles />
                </ui-image-cropper-viewport>
              </ui-image-cropper>
              <p class="text-muted-foreground text-sm tabular-nums">
                @if (crop(); as c) {
                  {{ Math.round(c.width) }} x {{ Math.round(c.height) }} px at {{ Math.round(c.x) }}, {{ Math.round(c.y) }}
                } @else {
                  Loading image...
                }
              </p>
            </div>
          }

          @case ('image-popup') {
            <ui-image-popup [images]="popupImages">
              <ui-image-popup-trigger class="aspect-3/2 w-full max-w-sm" />
              <ui-image-popup-content />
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
            <ui-masonry
              aria-label="Landscape photos"
              [columns]="masonryColumns"
              [gap]="12"
              class="max-w-3xl"
            >
              @for (photo of masonryPhotos; track photo.id) {
                <img
                  [src]="'https://images.unsplash.com/photo-' + photo.id + '?w=' + photo.width + '&h=' + photo.height + '&fit=crop&q=80'"
                  [alt]="photo.alt"
                  [attr.width]="photo.width"
                  [attr.height]="photo.height"
                  loading="lazy"
                  class="bg-muted h-auto w-full rounded-lg"
                />
              }
            </ui-masonry>
          }

          @case ('mention') {
            <div class="flex w-full max-w-sm flex-col gap-2">
              <label uiLabel for="mention-demo">Message</label>
              <ui-mention inputId="mention-demo" [(value)]="mentionVal" />
            </div>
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
            <ui-qr-code value="https://shadcnuikit.com" [size]="180" />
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
            <ui-scroll-shadow
              aria-label="Release notes"
              class="h-72 w-full max-w-sm rounded-xl border bg-card"
            >
              <div class="flex flex-col gap-4 p-4">
                @for (release of scrollShadowReleases; track release.version) {
                  <div class="flex flex-col gap-1">
                    <div class="flex items-baseline justify-between gap-2">
                      <span class="text-sm font-medium">{{ release.version }}</span>
                      <span class="text-xs text-muted-foreground">{{ release.date }}</span>
                    </div>
                    <p class="text-sm text-muted-foreground">{{ release.note }}</p>
                  </div>
                }
              </div>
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
            <div class="w-full max-w-sm">
              <p class="mb-3 text-sm font-medium">Roadmap priorities</p>
              <ui-sortable [(items)]="sortableItems" />
            </div>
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
            <ui-trace class="max-w-md">
              <ui-trace-line status="running">
                <span uiTraceTitle>Fetching context</span>
                <span uiTraceDescription>240ms</span>
              </ui-trace-line>
              <ui-trace-collapsible>
                <ui-trace-collapsible-trigger>
                  <ui-trace-line status="pending">
                    <span uiTraceTitle>Rendered response</span>
                  </ui-trace-line>
                </ui-trace-collapsible-trigger>
                <ui-trace-collapsible-content>
                  Expanded trace details for the selected step.
                </ui-trace-collapsible-content>
              </ui-trace-collapsible>
            </ui-trace>
          }

          @case ('video-player') {
            <ui-video-player label="Big Buck Bunny trailer" class="max-w-2xl">
              <ui-video-player-video
                src="https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Big_Buck_Bunny_Trailer_1080p.ogv/Big_Buck_Bunny_Trailer_1080p.ogv.720p.vp9.webm"
                poster="https://media.w3.org/2010/05/bunny/poster.png"
              />
              <ui-video-player-default-overlays />
              <ui-video-player-controls>
                <ui-video-player-seek />
                <ui-video-player-control-bar>
                  <ui-video-player-play-button />
                  <ui-video-player-volume />
                  <ui-video-player-time-display />
                  <ui-video-player-spacer />
                  <ui-video-player-settings />
                  <ui-video-player-pip-button />
                  <ui-video-player-fullscreen-button />
                </ui-video-player-control-bar>
              </ui-video-player-controls>
            </ui-video-player>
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
  readonly richTextVal = signal(
    '<h2>Spring launch checklist</h2><p>Everything the team needs before the <strong>April 14</strong> release. Use the toolbar to <em>restyle</em>, <u>underline</u>, or <mark>highlight</mark> any part of this note.</p><ul><li>Freeze the pricing page copy</li><li>Record the walkthrough video</li></ul><blockquote><p>Ship small, ship often, and write down what changed.</p></blockquote>'
  );
  readonly repeaterItems = signal(['Angular', 'Signals']);
  readonly sortableItems = signal([
    { id: 'dark-mode', title: 'Dark mode', badge: '412 votes' },
    { id: 'sso', title: 'Single sign-on', badge: '386 votes' },
    { id: 'mobile', title: 'Mobile app', badge: '301 votes' },
    { id: 'analytics', title: 'Usage analytics', badge: '254 votes' },
    { id: 'i18n', title: 'Localization', badge: '198 votes' },
  ]);

  readonly chartData = [
    { label: 'Jan', value: 186 },
    { label: 'Feb', value: 305 },
    { label: 'Mar', value: 237 },
    { label: 'Apr', value: 412 },
  ];

  readonly marqueeFeatures = [
    { title: 'Keyboard first', description: 'Focus the strip and press Space to pause or resume the scrolling content.' },
    { title: 'Pause on hover', description: 'Motion stops while the pointer rests on the strip so every card stays readable.' },
    { title: 'Seamless loop', description: 'A hidden clone follows the content, so the loop never shows an empty gap.' },
    { title: 'Reduced motion', description: 'People who prefer less motion get a static list they can scroll by hand.' },
    { title: 'Theme tokens', description: 'Cards, edges and focus rings use the colors defined in your global theme.' },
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
  readonly crop = signal<ImageCrop | null>(null);
  protected readonly Math = Math;
  readonly popupImages = [
    {
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=1067&fit=crop&q=80',
      alt: 'Mountain ridge above a sea of clouds',
      width: 1600,
      height: 1067,
    },
  ];
  readonly masonryColumns = { 0: 2, 380: 3 };
  readonly masonryPhotos = [
    { id: '1506905925346-21bda4d32df4', alt: 'Mountain ridge above a sea of clouds', width: 600, height: 750 },
    { id: '1470071459604-3b5ec3a7fe05', alt: 'Misty hills at sunrise', width: 600, height: 450 },
    { id: '1441974231531-c6227db76b6e', alt: 'Path through a tall forest', width: 600, height: 900 },
    { id: '1501785888041-af3ef285b470', alt: 'Turquoise lake between cliffs', width: 600, height: 400 },
    { id: '1433086966358-54859d0ed716', alt: 'Waterfall under a stone bridge', width: 600, height: 825 },
    { id: '1475924156734-496f6cac6ec1', alt: 'Coastline at dusk', width: 600, height: 600 },
    { id: '1464822759023-fed622ff2c3b', alt: 'Snowy peaks above a valley', width: 600, height: 750 },
    { id: '1472214103451-9374bd1c798e', alt: 'Green hills at sunset', width: 600, height: 400 },
    { id: '1519681393784-d120267933ba', alt: 'Milky Way over the mountains', width: 600, height: 900 },
  ];
  readonly scrollShadowReleases = [
    { version: 'v2.8.0', date: 'Nov 18', note: 'Workspaces can now share saved filters across teams.' },
    { version: 'v2.7.3', date: 'Nov 4', note: 'Exports keep column order when a view is duplicated.' },
    { version: 'v2.7.2', date: 'Oct 27', note: 'Faster search results on projects with many files.' },
    { version: 'v2.7.1', date: 'Oct 15', note: 'Fixed a timezone offset in scheduled reports.' },
    { version: 'v2.7.0', date: 'Oct 2', note: 'New activity feed with grouped notifications.' },
    { version: 'v2.6.4', date: 'Sep 21', note: 'Drag and drop now works on touch screens.' },
    { version: 'v2.6.3', date: 'Sep 9', note: 'Invoices show the billing address on every page.' },
    { version: 'v2.6.2', date: 'Aug 30', note: 'Keyboard shortcuts for switching between boards.' },
    { version: 'v2.6.1', date: 'Aug 18', note: 'Improved contrast for status badges in dark mode.' },
    { version: 'v2.6.0', date: 'Aug 6', note: 'Introduced custom fields for tasks and contacts.' },
  ];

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
