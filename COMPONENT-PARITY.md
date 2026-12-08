# Component Parity — `shadcn-design-system` → `shadcn-angular`

Legend: 🆕 ported this pass (source API/UI matched) · ✅ faithful · 🟡 close (minor divergence) · 🟠 partial (reduced API/features) · 🔴 stub · ⬜ missing

- Source components: **114**
- Angular present: **86**
- Missing: **28**

> Status is heuristic (line-ratio + API surface). 🆕 rows were brought to source-parity in this pass.

## Present components

| Component | Status | src lines | ang lines |
|---|---|---:|---:|
| `direction` | 🆕 ported (this pass) | 6 | 18 |
| `scroll-area` | 🆕 ported (this pass) | 54 | 43 |
| `native-select` | 🆕 ported (this pass) | 60 | 88 |
| `marker` | 🆕 ported (this pass) | 70 | 64 |
| `shimmer` | 🆕 ported (this pass) | 77 | 55 |
| `progress` | 🆕 ported (this pass) | 82 | 92 |
| `star-rating` | 🆕 ported (this pass) | 87 | 97 |
| `message` | 🆕 ported (this pass) | 91 | 106 |
| `ripple` | 🆕 ported (this pass) | 101 | 96 |
| `tilt` | 🆕 ported (this pass) | 114 | 73 |
| `bubble` | 🆕 ported (this pass) | 132 | 133 |
| `trace` | 🆕 ported (this pass) | 164 | 82 |
| `animated-beam` | 🆕 ported (this pass) | 188 | 162 |
| `attachment` | 🆕 ported (this pass) | 207 | 168 |
| `item` | 🆕 ported (this pass) | 208 | 182 |
| `masonry` | 🆕 ported (this pass) | 232 | 195 |
| `field` | 🆕 ported (this pass) | 238 | 158 |
| `select` | 🆕 ported (this pass) | 238 | 357 |
| `banner` | 🆕 ported (this pass) | 244 | 118 |
| `context-menu` | 🆕 ported (this pass) | 270 | 238 |
| `combobox` | 🆕 ported (this pass) | 297 | 298 |
| `dropdown-menu` | 🆕 ported (this pass) | 311 | 318 |
| `prompt-input` | 🔴 stub | 1463 | 64 |
| `code-block` | 🔴 stub | 2254 | 76 |
| `data-grid` | 🔴 stub | 2535 | 146 |
| `suggestion` | 🟠 partial | 57 | 41 |
| `toggle-group` | 🟠 partial | 130 | 96 |
| `shine-border` | 🟠 partial | 136 | 93 |
| `tree` | 🟠 partial | 142 | 84 |
| `input-group` | 🟠 partial | 158 | 78 |
| `command` | 🟠 partial | 196 | 116 |
| `carousel` | 🟠 partial | 242 | 102 |
| `drawer` | 🟠 partial | 275 | 113 |
| `menubar` | 🟠 partial | 280 | 42 |
| `social-button` | 🟠 partial | 281 | 47 |
| `marquee` | 🟠 partial | 306 | 46 |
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
