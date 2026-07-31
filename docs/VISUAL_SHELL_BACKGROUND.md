# Visual shell background · v0.43

The approved New York night artwork is the permanent background for routed shell pages. The exact source PNG is preserved under `assets/backgrounds/new-york/master/`.

Production delivery uses responsive `<picture>` sources. AVIF is encoded at 4:4:4 10-bit for dark gradients, rain and fine window detail; WebP is retained as fallback. Exact ultrawide canvases exist for 2560×1080, 3440×1440 and 3840×1600. Super-ultrawide WebP canvases exist for 3840×1080 and 5120×1440.

Only one matching aspect-ratio family and one density candidate is fetched.
