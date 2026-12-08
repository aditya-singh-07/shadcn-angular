# Component Parity — `shadcn-design-system` → `shadcn-angular`

Legend: 🆕 newly ported (this pass) · ✅ faithful · 🟡 close (minor divergence) · 🟠 partial (reduced API/features) · 🔴 stub · ⬜ missing

- Source components: **114**
- Angular present: **86**
- Missing: **28**

> Status is a heuristic (line-ratio + API surface). 🆕 rows were ported to match source API/UI in this pass.

## Present components

| Component | Status | src lines | ang lines |
|---|---|---:|---:|
| `direction` | 🆕 newly ported | 6 | 18 |
| `marker` | 🆕 newly ported | 70 | 64 |
| `star-rating` | 🆕 newly ported | 87 | 97 |
| `ripple` | 🆕 newly ported | 101 | 96 |
| `tilt` | 🆕 newly ported | 114 | 73 |
| `trace` | 🆕 newly ported | 164 | 82 |
| `animated-beam` | 🆕 newly ported | 188 | 162 |
| `attachment` | 🆕 newly ported | 207 | 168 |
| `masonry` | 🆕 newly ported | 232 | 195 |
| `prompt-input` | 🔴 stub | 1463 | 64 |
| `code-block` | 🔴 stub | 2254 | 76 |
| `data-grid` | 🔴 stub | 2535 | 146 |
| `scroll-area` | 🟠 partial | 54 | 27 |
| `suggestion` | 🟠 partial | 57 | 41 |
| `native-select` | 🟠 partial | 60 | 23 |
| `shimmer` | 🟠 partial | 77 | 21 |
| `progress` | 🟠 partial | 82 | 41 |
| `message` | 🟠 partial | 91 | 35 |
| `toggle-group` | 🟠 partial | 130 | 96 |
| `bubble` | 🟠 partial | 132 | 52 |
| `shine-border` | 🟠 partial | 136 | 93 |
| `tree` | 🟠 partial | 142 | 84 |
| `input-group` | 🟠 partial | 158 | 78 |
| `command` | 🟠 partial | 196 | 116 |
| `item` | 🟠 partial | 208 | 152 |
| `field` | 🟠 partial | 238 | 131 |
| `carousel` | 🟠 partial | 242 | 102 |
| `banner` | 🟠 partial | 244 | 60 |
| `context-menu` | 🟠 partial | 270 | 92 |
| `drawer` | 🟠 partial | 275 | 113 |
| `menubar` | 🟠 partial | 280 | 42 |
| `social-button` | 🟠 partial | 281 | 47 |
| `combobox` | 🟠 partial | 297 | 201 |
| `marquee` | 🟠 partial | 306 | 46 |
| `dropdown-menu` | 🟠 partial | 311 | 160 |
| `range-slider` | 🟠 partial | 321 | 119 |
| `clipboard` | 🟠 partial | 359 | 75 |
| `indicator` | 🟠 partial | 387 | 82 |
| `counter` | 🟠 partial | 398 | 136 |
| `date-picker` | 🟠 partial | 488 | 158 |
| `cookie-consent` | 🟠 partial | 499 | 136 |
| `stepper` | 🟠 partial | 514 | 93 |
| `time-picker` | 🟠 partial | 519 | 149 |
| `badge` | 🟡 close | 58 | 46 |
| `button` | 🟡 close | 67 | 60 |
| `button-group` | 🟡 close | 87 | 82 |
| `divider` | 🟡 close | 90 | 72 |
| `breadcrumb` | 🟡 close | 124 | 111 |
| `popover` | 🟡 close | 125 | 111 |
| `sheet` | 🟡 close | 161 | 124 |
| `password-input` | 🟡 close | 164 | 135 |
| `number-input` | 🟡 close | 173 | 152 |
| `dialog` | 🟡 close | 193 | 171 |
| `alert-dialog` | 🟡 close | 199 | 180 |
| `color-picker` | 🟡 close | 232 | 194 |
| `select` | 🟡 close | 238 | 209 |
| `spinner` | ✅ faithful | 10 | 34 |
| `skeleton` | ✅ faithful | 13 | 18 |
| `textarea` | ✅ faithful | 17 | 21 |
| `input` | ✅ faithful | 19 | 21 |
| `label` | ✅ faithful | 19 | 21 |
| `aspect-ratio` | ✅ faithful | 22 | 27 |
| `separator` | ✅ faithful | 24 | 25 |
| `kbd` | ✅ faithful | 26 | 37 |
| `switch` | ✅ faithful | 31 | 99 |
| `collapsible` | ✅ faithful | 33 | 55 |
| `radio-group` | ✅ faithful | 37 | 115 |
| `checkbox` | ✅ faithful | 40 | 110 |
| `toggle` | ✅ faithful | 44 | 58 |
| `resizable` | ✅ faithful | 62 | 70 |
| `hover-card` | ✅ faithful | 69 | 111 |
| `alert` | ✅ faithful | 75 | 90 |
| `slider` | ✅ faithful | 77 | 98 |
| `tabs` | ✅ faithful | 81 | 133 |
| `tooltip` | ✅ faithful | 81 | 83 |
| `input-otp` | ✅ faithful | 86 | 126 |
| `card` | ✅ faithful | 102 | 122 |
| `empty` | ✅ faithful | 103 | 120 |
| `rating` | ✅ faithful | 103 | 169 |
| `avatar` | ✅ faithful | 108 | 126 |
| `table` | ✅ faithful | 115 | 137 |
| `accordion` | ✅ faithful | 130 | 151 |
| `pagination` | ✅ faithful | 130 | 132 |
| `timeline` | ✅ faithful | 134 | 194 |
| `calendar` | ✅ faithful | 221 | 336 |
| `toast` | ✅ faithful | 234 | 316 |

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
