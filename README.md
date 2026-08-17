# makers-bench-publish-verify-ddexyq

Code for a **Arduino Uno R3** in a Maker's Bench build.

**This is not a standalone Arduino sketch.** It's JavaScript written
against the Maker's Bench circuit simulator's scripting API —
`setPin(pin, value)`, `readPin(pin)`, `await wait(ms)`, with Arduino-style
`setup()`/`loop()` entry points — and it runs inside the simulator's
sandboxed per-part code runner, driving the part's simulated behavior.

## Part

- Arduino Uno R3
- Controllable pins: d13, d2, d3, d5, d6, d9, d10, d11, a0, a4, a5

## Files

- `code.js` — the part's program.

Published from the Maker's Bench per-part code editor.
