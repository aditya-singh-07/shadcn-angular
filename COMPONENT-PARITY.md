# Component Parity — `shadcn-design-system` → `shadcn-angular`

Legend: ✅ faithful · 🟡 close · 🟠 partial (reduced API/features) · 🔴 stub · ⬜ missing

- Source components: **114**
- Angular present: **86**
- Missing: **28**

> Status refreshes are heuristic (line-ratio + API surface). See notes per row.

## Present components

| Component | Status | src | ang |
|---|---|---:|---:|
| `code-block` | 🔴 stub | 2254 | 76 |
| `data-grid` | 🔴 stub | 2535 | 146 |
| `prompt-input` | 🔴 stub | 1463 | 64 |
| `banner` | 🟠 partial | 244 | 60 |
| `bubble` | 🟠 partial | 132 | 52 |
| `carousel` | 🟠 partial | 242 | 102 |
| `clipboard` | 🟠 partial | 359 | 75 |
| `combobox` | 🟠 partial | 297 | 201 |
| `command` | 🟠 partial | 196 | 116 |
| `context-menu` | 🟠 partial | 270 | 92 |
| `cookie-consent` | 🟠 partial | 499 | 136 |
| `counter` | 🟠 partial | 398 | 136 |
| `date-picker` | 🟠 partial | 488 | 158 |
| `drawer` | 🟠 partial | 275 | 113 |
| `dropdown-menu` | 🟠 partial | 311 | 160 |
| `field` | 🟠 partial | 238 | 131 |
| `indicator` | 🟠 partial | 387 | 82 |
| `input-group` | 🟠 partial | 158 | 78 |
| `item` | 🟠 partial | 208 | 152 |
| `marquee` | 🟠 partial | 306 | 46 |
| `menubar` | 🟠 partial | 280 | 42 |
| `message` | 🟠 partial | 91 | 35 |
| `native-select` | 🟠 partial | 60 | 23 |
| `progress` | 🟠 partial | 82 | 41 |
| `range-slider` | 🟠 partial | 321 | 119 |
| `scroll-area` | 🟠 partial | 54 | 27 |
| `shimmer` | 🟠 partial | 77 | 21 |
| `shine-border` | 🟠 partial | 136 | 93 |
| `social-button` | 🟠 partial | 281 | 47 |
| `stepper` | 🟠 partial | 514 | 93 |
| `suggestion` | 🟠 partial | 57 | 41 |
| `tilt` | 🟠 partial | 114 | 73 |
| `time-picker` | 🟠 partial | 519 | 149 |
| `toggle-group` | 🟠 partial | 130 | 96 |
| `trace` | 🟠 partial | 164 | 82 |
| `tree` | 🟠 partial | 142 | 84 |
| `alert-dialog` | 🟡 close | 199 | 180 |
| `animated-beam` | 🟡 close | 188 | 162 |
| `attachment` | 🟡 close | 207 | 168 |
| `badge` | 🟡 close | 58 | 46 |
| `breadcrumb` | 🟡 close | 124 | 111 |
| `button` | 🟡 close | 67 | 60 |
| `button-group` | 🟡 close | 87 | 82 |
| `color-picker` | 🟡 close | 232 | 194 |
| `dialog` | 🟡 close | 193 | 171 |
| `divider` | 🟡 close | 90 | 72 |
| `marker` | 🟡 close | 70 | 64 |
| `masonry` | 🟡 close | 232 | 195 |
| `number-input` | 🟡 close | 173 | 152 |
| `password-input` | 🟡 close | 164 | 135 |
| `popover` | 🟡 close | 125 | 111 |
| `ripple` | 🟡 close | 101 | 96 |
| `select` | 🟡 close | 238 | 209 |
| `sheet` | 🟡 close | 161 | 124 |
| `accordion` | ✅ faithful | 130 | 151 |
| `alert` | ✅ faithful | 75 | 90 |
| `aspect-ratio` | ✅ faithful | 22 | 27 |
| `avatar` | ✅ faithful | 108 | 126 |
| `calendar` | ✅ faithful | 221 | 336 |
| `card` | ✅ faithful | 102 | 122 |
| `checkbox` | ✅ faithful | 40 | 110 |
| `collapsible` | ✅ faithful | 33 | 55 |
| `direction` | ✅ faithful | 6 | 18 |
| `empty` | ✅ faithful | 103 | 120 |
| `hover-card` | ✅ faithful | 69 | 111 |
| `input` | ✅ faithful | 19 | 21 |
| `input-otp` | ✅ faithful | 86 | 126 |
| `kbd` | ✅ faithful | 26 | 37 |
| `label` | ✅ faithful | 19 | 21 |
| `pagination` | ✅ faithful | 130 | 132 |
| `radio-group` | ✅ faithful | 37 | 115 |
| `rating` | ✅ faithful | 103 | 169 |
| `resizable` | ✅ faithful | 62 | 70 |
| `separator` | ✅ faithful | 24 | 25 |
| `skeleton` | ✅ faithful | 13 | 18 |
| `slider` | ✅ faithful | 77 | 98 |
| `spinner` | ✅ faithful | 10 | 34 |
| `star-rating` | ✅ faithful | 87 | 97 |
| `switch` | ✅ faithful | 31 | 99 |
| `table` | ✅ faithful | 115 | 137 |
| `tabs` | ✅ faithful | 81 | 133 |
| `textarea` | ✅ faithful | 17 | 21 |
| `timeline` | ✅ faithful | 134 | 194 |
| `toast` | ✅ faithful | 234 | 316 |
| `toggle` | ✅ faithful | 44 | 58 |
| `tooltip` | ✅ faithful | 81 | 83 |

## Missing components

| Component | Status |
|---|---|
| `attachments` | ⬜ missing |
| `autocomplete` | ⬜ missing |
| `chart` | ⬜ missing |
| `code-block-highlight` | ⬜ missing |
| `comparison` | ⬜ missing |
| `confetti-cannon` | ⬜ missing |
| `conversation` | ⬜ missing |
| `form` | ⬜ missing |
| `image-cropper` | ⬜ missing |
| `image-popup` | ⬜ missing |
| `kanban` | ⬜ missing |
| `map` | ⬜ missing |
| `mask-input` | ⬜ missing |
| `mention` | ⬜ missing |
| `message-scroller` | ⬜ missing |
| `navigation-menu` | ⬜ missing |
| `otp-input` | ⬜ missing |
| `qr-code` | ⬜ missing |
| `questionnaire` | ⬜ missing |
| `repeater` | ⬜ missing |
| `resizable-panels` | ⬜ missing |
| `scroll-shadow` | ⬜ missing |
| `sidebar` | ⬜ missing |
| `sortable` | ⬜ missing |
| `streaming-code` | ⬜ missing |
| `streaming-response` | ⬜ missing |
| `tour` | ⬜ missing |
| `video-player` | ⬜ missing |
