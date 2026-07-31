# Background Asset Matrix · v0.41

Every row exists in both AVIF and WebP. Paths are relative to `assets/backgrounds/new-york/`.

| Crop family | Variant | Dimensions | Aspect ratio | Intended use |
|---|---|---:|---:|---|
| `desktop-16x9` | `desktop-1280x720` | 1280 × 720 | 1.778:1 | standard Windows/Linux desktop and 16:9 laptop viewports |
| `desktop-16x9` | `desktop-1600x900` | 1600 × 900 | 1.778:1 | standard Windows/Linux desktop and 16:9 laptop viewports |
| `desktop-16x9` | `desktop-1920x1080` | 1920 × 1080 | 1.778:1 | standard Windows/Linux desktop and 16:9 laptop viewports |
| `desktop-16x9` | `desktop-2560x1440` | 2560 × 1440 | 1.778:1 | standard Windows/Linux desktop and 16:9 laptop viewports |
| `laptop-16x10` | `laptop-1440x900` | 1440 × 900 | 1.600:1 | MacBook-style, 16:10, 3:2, and other taller desktop viewports |
| `laptop-16x10` | `laptop-1920x1200` | 1920 × 1200 | 1.600:1 | MacBook-style, 16:10, 3:2, and other taller desktop viewports |
| `ultrawide` | `ultrawide-2560x1080` | 2560 × 1080 | 2.370:1 | 21:9 and wider desktop monitors |
| `ultrawide` | `ultrawide-3440x1440` | 3440 × 1440 | 2.389:1 | 21:9 and wider desktop monitors |
| `tablet-landscape` | `tablet-landscape-1024x768` | 1024 × 768 | 1.333:1 | tablet and compact landscape viewports; also small-phone landscape fallback |
| `tablet-landscape` | `tablet-landscape-1366x1024` | 1366 × 1024 | 1.334:1 | tablet and compact landscape viewports; also small-phone landscape fallback |
| `tablet-portrait` | `tablet-portrait-768x1024` | 768 × 1024 | 0.750:1 | portrait tablets |
| `tablet-portrait` | `tablet-portrait-1536x2048` | 1536 × 2048 | 0.750:1 | portrait tablets |
| `mobile-9x16` | `mobile-portrait-720x1280` | 720 × 1280 | 0.562:1 | standard portrait phones |
| `mobile-9x16` | `mobile-portrait-1080x1920` | 1080 × 1920 | 0.562:1 | standard portrait phones |
| `mobile-tall` | `mobile-tall-1080x2340` | 1080 × 2340 | 0.462:1 | 19.5:9, 20:9, and similarly tall portrait phones |

The browser uses width descriptors inside each family, so it can select the smaller or larger file according to viewport size and pixel density.


## v0.42 HQ profile

The responsive matrix is unchanged, but every file has been re-encoded from a 2× high-detail working source. AVIF quality is 90 for desktop-class displays, 88 for tablets and 86 for phones. WebP fallback quality is 94, 92 and 91. The browser downloads one candidate only.
