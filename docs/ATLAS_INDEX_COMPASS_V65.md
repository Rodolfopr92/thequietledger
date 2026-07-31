# v0.65 · Atlas Index and Compass Damping

## Atlas index

- The former three-line `CALIBRATION INDEX / TWENTY ZONES / hint` block is replaced by a single oxblood `ATLAS INDEX` label.
- The duplicate `NEW YORK · 2018` footer item is removed.
- The footer now reports availability, not loading state. `atlas-page.js` derives the number from records without `locked: true`, so future locked Zones automatically reduce the available count.

## Compass

- Every responsive compass width is approximately 75% of its v0.64 size.
- Motion now uses frame-rate-independent exponential damping. The needle follows the cursor with a restrained delay rather than snapping toward every pointer sample.
- Reduced-motion behavior remains unchanged.
