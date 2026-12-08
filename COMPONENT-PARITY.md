# Component Parity — `shadcn-design-system` → `shadcn-angular`

Legend: 🆕 ported this pass · ✅ faithful · 🟡 close (functional, different structure/API) · 🟠 partial · 🔴 stub · ⬜ missing

- Source: **114** · Angular present: **88** · Missing: **26**

## Present components

| Component | Status | src | ang |
|---|---|---:|---:|
| `direction` | 🆕 ported (this pass) | 6 | 18 |
| `scroll-area` | 🆕 ported (this pass) | 54 | 43 |
| `suggestion` | 🆕 ported (this pass) | 57 | 45 |
| `native-select` | 🆕 ported (this pass) | 60 | 88 |
| `marker` | 🆕 ported (this pass) | 70 | 64 |
| `shimmer` | 🆕 ported (this pass) | 77 | 55 |
| `progress` | 🆕 ported (this pass) | 82 | 92 |
| `star-rating` | 🆕 ported (this pass) | 87 | 97 |
| `message` | 🆕 ported (this pass) | 91 | 106 |
| `ripple` | 🆕 ported (this pass) | 101 | 96 |
| `tilt` | 🆕 ported (this pass) | 114 | 73 |
| `toggle-group` | 🆕 ported (this pass) | 130 | 101 |
| `bubble` | 🆕 ported (this pass) | 132 | 133 |
| `shine-border` | 🆕 ported (this pass) | 136 | 93 |
| `input-group` | 🆕 ported (this pass) | 158 | 131 |
| `trace` | 🆕 ported (this pass) | 164 | 82 |
| `animated-beam` | 🆕 ported (this pass) | 188 | 162 |
| `command` | 🆕 ported (this pass) | 196 | 194 |
| `attachment` | 🆕 ported (this pass) | 207 | 168 |
| `item` | 🆕 ported (this pass) | 208 | 182 |
| `streaming-code` | 🆕 ported (this pass) | 219 | 80 |
| `masonry` | 🆕 ported (this pass) | 232 | 195 |
| `field` | 🆕 ported (this pass) | 238 | 158 |
| `select` | 🆕 ported (this pass) | 238 | 357 |
| `carousel` | 🆕 ported (this pass) | 242 | 287 |
| `banner` | 🆕 ported (this pass) | 244 | 118 |
| `context-menu` | 🆕 ported (this pass) | 270 | 238 |
| `drawer` | 🆕 ported (this pass) | 275 | 162 |
| `menubar` | 🆕 ported (this pass) | 280 | 163 |
| `social-button` | 🆕 ported (this pass) | 281 | 162 |
| `combobox` | 🆕 ported (this pass) | 297 | 298 |
| `marquee` | 🆕 ported (this pass) | 306 | 140 |
| `dropdown-menu` | 🆕 ported (this pass) | 311 | 318 |
| `streaming-response` | 🆕 ported (this pass) | 352 | 94 |
| `clipboard` | 🆕 ported (this pass) | 359 | 146 |
| `indicator` | 🆕 ported (this pass) | 387 | 202 |
| `counter` | 🆕 ported (this pass) | 398 | 139 |
| `stepper` | 🆕 ported (this pass) | 514 | 97 |
| `prompt-input` | 🆕 ported (this pass) | 1463 | 172 |
| `code-block` | 🆕 ported (this pass) | 2254 | 177 |
| `data-grid` | 🆕 ported (this pass) | 2535 | 202 |
| `badge` | 🟡 close | 58 | 46 |
| `button` | 🟡 close | 67 | 60 |
| `button-group` | 🟡 close | 87 | 82 |
| `divider` | 🟡 close | 90 | 72 |
| `breadcrumb` | 🟡 close | 124 | 111 |
| `popover` | 🟡 close | 125 | 111 |
| `tree` | 🟡 close | 142 | 84 |
| `sheet` | 🟡 close | 161 | 124 |
| `password-input` | 🟡 close | 164 | 135 |
| `number-input` | 🟡 close | 173 | 152 |
| `dialog` | 🟡 close | 193 | 171 |
| `alert-dialog` | 🟡 close | 199 | 180 |
| `color-picker` | 🟡 close | 232 | 194 |
| `range-slider` | 🟡 close | 321 | 119 |
| `date-picker` | 🟡 close | 488 | 158 |
| `cookie-consent` | 🟡 close | 499 | 136 |
| `time-picker` | 🟡 close | 519 | 149 |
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

| Component |
|---|
| `attachments` |
| `autocomplete` |
| `chart` |
| `code-block-highlight` |
| `comparison` |
| `confetti-cannon` |
| `conversation` |
| `form` |
| `image-cropper` |
| `image-popup` |
| `kanban` |
| `map` |
| `mask-input` |
| `mention` |
| `message-scroller` |
| `navigation-menu` |
| `otp-input` |
| `qr-code` |
| `questionnaire` |
| `repeater` |
| `resizable-panels` |
| `scroll-shadow` |
| `sidebar` |
| `sortable` |
| `tour` |
| `video-player` |
