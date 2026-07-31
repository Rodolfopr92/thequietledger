# Atlas Layered Focus Pin · v0.80

## Visual layers

The original four image assets remain unchanged:

1. base
2. halo
3. pulse
4. locator

Three independent CSS layers are added:

5. glass
6. sheen
7. luminous core

All opacity, blur, saturation, brightness, and glow values live in
`data/atlas-selected-pin-config.js`.

## Focus behavior

The marker is updated when a location is selected, immediately before a
`flyTo`, and again after the focus animation. Atlas route reactivation also
restores the current selected coordinate.

## Runtime adjustment

```js
QuietLedger.atlasSelectedPin.configure({
  visual: {
    baseOpacity: 0.68,
    glassOpacity: 0.62,
    coreOpacity: 0.78,
    haloSaturation: 1.55
  },
  effects: {
    sheen: false
  }
});
```

Repair the current bridge and selected coordinate with:

```js
QuietLedger.atlasPage.repairSelectedPin()
```
