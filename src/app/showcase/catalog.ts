export type ComponentCategory =
  | 'Core & Layout'
  | 'Forms & Inputs'
  | 'Overlays & Menus'
  | 'Data & Navigation'
  | 'AI & Effects';

export interface CatalogItem {
  id: string;
  label: string;
  category: ComponentCategory;
  description: string;
}

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  'Core & Layout',
  'Forms & Inputs',
  'Overlays & Menus',
  'Data & Navigation',
  'AI & Effects',
];

export const COMPONENT_CATALOG: CatalogItem[] = [
  // Core & Layout
  { id: 'accordion', label: 'Accordion', category: 'Core & Layout', description: 'Vertically stacked interactive headings that reveal content.' },
  { id: 'alert', label: 'Alert', category: 'Core & Layout', description: 'Callout for important user messages with variants.' },
  { id: 'aspect-ratio', label: 'Aspect Ratio', category: 'Core & Layout', description: 'Displays content within a desired ratio.' },
  { id: 'avatar', label: 'Avatar', category: 'Core & Layout', description: 'Image element with fallback and status badge.' },
  { id: 'badge', label: 'Badge', category: 'Core & Layout', description: 'Status or label pill with CVA variants.' },
  { id: 'banner', label: 'Banner', category: 'Core & Layout', description: 'Dismissible announcement or status banner.' },
  { id: 'button', label: 'Button', category: 'Core & Layout', description: 'Interactive button with 6 variants and 8 sizes.' },
  { id: 'button-group', label: 'Button Group', category: 'Core & Layout', description: 'Groups related buttons with connected borders.' },
  { id: 'card', label: 'Card', category: 'Core & Layout', description: 'Structured container with header, content, action, and footer.' },
  { id: 'carousel', label: 'Carousel', category: 'Core & Layout', description: 'Slide carousel with previous/next controls and indicators.' },
  { id: 'collapsible', label: 'Collapsible', category: 'Core & Layout', description: 'Expandable/collapsible content panel.' },
  { id: 'cookie-consent', label: 'Cookie Consent', category: 'Core & Layout', description: 'Dismissible cookie preference banner card.' },
  { id: 'counter', label: 'Counter', category: 'Core & Layout', description: 'Formatted numeric counter display.' },
  { id: 'divider', label: 'Divider', category: 'Core & Layout', description: 'Horizontal or vertical divider with optional label.' },
  { id: 'empty', label: 'Empty', category: 'Core & Layout', description: 'Empty state placeholder with media, title, and actions.' },
  { id: 'item', label: 'Item', category: 'Core & Layout', description: 'Flexible list item row with media, content, and actions.' },
  { id: 'kbd', label: 'Kbd', category: 'Core & Layout', description: 'Keyboard shortcut keycap indicator.' },
  { id: 'progress', label: 'Progress', category: 'Core & Layout', description: 'Determinate progress bar indicator.' },
  { id: 'resizable', label: 'Resizable', category: 'Core & Layout', description: 'Draggable split-pane resizable panels.' },
  { id: 'scroll-area', label: 'Scroll Area', category: 'Core & Layout', description: 'Custom scrollable viewport container.' },
  { id: 'separator', label: 'Separator', category: 'Core & Layout', description: 'Visually or semantically separates content.' },
  { id: 'skeleton', label: 'Skeleton', category: 'Core & Layout', description: 'Loading placeholder with pulse animation.' },
  { id: 'social-button', label: 'Social Button', category: 'Core & Layout', description: 'OAuth provider sign-in buttons.' },
  { id: 'spinner', label: 'Spinner', category: 'Core & Layout', description: 'Animated loading spinner.' },
  { id: 'table', label: 'Table', category: 'Core & Layout', description: 'Responsive data table primitives.' },

  // Forms & Inputs
  { id: 'checkbox', label: 'Checkbox', category: 'Forms & Inputs', description: 'Accessible checkbox with indeterminate state & CVA.' },
  { id: 'color-picker', label: 'Color Picker', category: 'Forms & Inputs', description: 'Hex & swatch color selector with CVA.' },
  { id: 'combobox', label: 'Combobox', category: 'Forms & Inputs', description: 'Searchable autocomplete dropdown with CDK Overlay.' },
  { id: 'date-picker', label: 'Date Picker', category: 'Forms & Inputs', description: 'Popover calendar date selector with CVA.' },
  { id: 'field', label: 'Field', category: 'Forms & Inputs', description: 'Form field wrapper with label, description, and error.' },
  { id: 'input', label: 'Input', category: 'Forms & Inputs', description: 'Styled native text input directive.' },
  { id: 'input-group', label: 'Input Group', category: 'Forms & Inputs', description: 'Input with inline start/end addons.' },
  { id: 'input-otp', label: 'Input OTP', category: 'Forms & Inputs', description: 'One-time passcode input with auto-advance & paste.' },
  { id: 'label', label: 'Label', category: 'Forms & Inputs', description: 'Accessible form label directive.' },
  { id: 'native-select', label: 'Native Select', category: 'Forms & Inputs', description: 'Styled native HTML select element.' },
  { id: 'number-input', label: 'Number Input', category: 'Forms & Inputs', description: 'Numeric stepper input with min/max/step & CVA.' },
  { id: 'password-input', label: 'Password Input', category: 'Forms & Inputs', description: 'Password field with visibility toggle & strength meter.' },
  { id: 'radio-group', label: 'Radio Group', category: 'Forms & Inputs', description: 'Mutually exclusive radio options with CVA.' },
  { id: 'range-slider', label: 'Range Slider', category: 'Forms & Inputs', description: 'Dual-thumb range slider input with CVA.' },
  { id: 'rating', label: 'Rating', category: 'Forms & Inputs', description: 'Interactive star rating input with half-star support.' },
  { id: 'select', label: 'Select', category: 'Forms & Inputs', description: 'Custom dropdown select powered by CDK Overlay.' },
  { id: 'slider', label: 'Slider', category: 'Forms & Inputs', description: 'Range slider input with CVA.' },
  { id: 'switch', label: 'Switch', category: 'Forms & Inputs', description: 'Toggle switch control with sm/default sizes.' },
  { id: 'textarea', label: 'Textarea', category: 'Forms & Inputs', description: 'Auto-sizing multiline text input directive.' },
  { id: 'time-picker', label: 'Time Picker', category: 'Forms & Inputs', description: 'Native time input with CVA support.' },
  { id: 'toggle', label: 'Toggle', category: 'Forms & Inputs', description: 'Two-state pressable toggle button.' },
  { id: 'toggle-group', label: 'Toggle Group', category: 'Forms & Inputs', description: 'Single or multiple selection toggle button group.' },

  // Overlays & Menus
  { id: 'alert-dialog', label: 'Alert Dialog', category: 'Overlays & Menus', description: 'Modal confirmation dialog with focus trap.' },
  { id: 'context-menu', label: 'Context Menu', category: 'Overlays & Menus', description: 'Right-click contextual menu via CDK Overlay.' },
  { id: 'dialog', label: 'Dialog', category: 'Overlays & Menus', description: 'Modal dialog powered by Angular CDK Overlay & A11y.' },
  { id: 'drawer', label: 'Drawer', category: 'Overlays & Menus', description: 'Slide-up mobile-friendly drawer overlay.' },
  { id: 'dropdown-menu', label: 'Dropdown Menu', category: 'Overlays & Menus', description: 'Contextual action menu anchored to a trigger.' },
  { id: 'hover-card', label: 'Hover Card', category: 'Overlays & Menus', description: 'Rich preview card triggered on hover.' },
  { id: 'menubar', label: 'Menubar', category: 'Overlays & Menus', description: 'Horizontal desktop-style menu bar.' },
  { id: 'popover', label: 'Popover', category: 'Overlays & Menus', description: 'Floating rich content panel anchored to trigger.' },
  { id: 'sheet', label: 'Sheet', category: 'Overlays & Menus', description: 'Slide-over panel from top, right, bottom, or left.' },
  { id: 'toast', label: 'Toast', category: 'Overlays & Menus', description: 'Global notification stack via ToastService.' },
  { id: 'tooltip', label: 'Tooltip', category: 'Overlays & Menus', description: 'Hover/focus floating label directive.' },

  // Data & Navigation
  { id: 'breadcrumb', label: 'Breadcrumb', category: 'Data & Navigation', description: 'Hierarchical navigation trail.' },
  { id: 'calendar', label: 'Calendar', category: 'Data & Navigation', description: 'Interactive month calendar grid.' },
  { id: 'command', label: 'Command', category: 'Data & Navigation', description: 'Filterable command palette with shortcuts.' },
  { id: 'data-grid', label: 'Data Grid', category: 'Data & Navigation', description: 'Sortable, filterable, paginated data table.' },
  { id: 'pagination', label: 'Pagination', category: 'Data & Navigation', description: 'Page navigation controls.' },
  { id: 'stepper', label: 'Stepper', category: 'Data & Navigation', description: 'Multi-step progress indicator.' },
  { id: 'tabs', label: 'Tabs', category: 'Data & Navigation', description: 'Tabbed content switcher with default & line variants.' },
  { id: 'timeline', label: 'Timeline', category: 'Data & Navigation', description: 'Vertical chronological event timeline.' },
  { id: 'tree', label: 'Tree', category: 'Data & Navigation', description: 'Expandable hierarchical tree view.' },

  // AI & Effects
  { id: 'bubble', label: 'Bubble', category: 'AI & Effects', description: 'Chat message bubble with start/end placement.' },
  { id: 'clipboard', label: 'Clipboard', category: 'AI & Effects', description: 'One-click copy button with copied state.' },
  { id: 'code-block', label: 'Code Block', category: 'AI & Effects', description: 'Code container with header and copy action.' },
  { id: 'indicator', label: 'Indicator', category: 'AI & Effects', description: 'Live status dot with optional ping animation.' },
  { id: 'marquee', label: 'Marquee', category: 'AI & Effects', description: 'Infinite scrolling marquee strip.' },
  { id: 'message', label: 'Message', category: 'AI & Effects', description: 'User and assistant chat message container.' },
  { id: 'prompt-input', label: 'Prompt Input', category: 'AI & Effects', description: 'AI chat composer with Enter-to-send.' },
  { id: 'shimmer', label: 'Shimmer', category: 'AI & Effects', description: 'Animated shimmer text effect.' },
  { id: 'shine-border', label: 'Shine Border', category: 'AI & Effects', description: 'Animated gradient border container.' },
  { id: 'suggestion', label: 'Suggestion', category: 'AI & Effects', description: 'Clickable prompt suggestion pills.' },
];
