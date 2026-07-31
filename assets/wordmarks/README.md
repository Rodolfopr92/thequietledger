# The Quiet Ledger Wordmark Assets v1

This package contains the approved English and Portuguese wordmarks as separate transparent assets.

## Formats

- Native transparent PNG: canonical source for each wordmark
- 2× transparent PNG: large high-DPI/design-tool derivative
- Lossless WebP: preferred website delivery
- Transparent PNG: browser fallback and design use

## Runtime widths

Each language is exported at:

- 200 px
- 300 px
- 400 px
- 600 px
- 800 px

The wordmarks have a fixed aspect ratio. Use `object-fit: contain`; never crop or stretch them.

## Suggested HTML

```html
<picture>
  <source
    type="image/webp"
    srcset="
      assets/wordmarks/the-quiet-ledger-200w.webp 200w,
      assets/wordmarks/the-quiet-ledger-400w.webp 400w,
      assets/wordmarks/the-quiet-ledger-800w.webp 800w
    "
  >
  <img
    src="assets/wordmarks/the-quiet-ledger-400w.png"
    alt="The Quiet Ledger"
  >
</picture>
```

These assets already contain transparency. No background-removal step is required.
