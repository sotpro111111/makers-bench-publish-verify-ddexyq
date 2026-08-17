// Blink demo — Maker's Bench API, ünïcödé check ✓
async function loop() {
  setPin('d13', HIGH)
  await wait(500)
  setPin('d13', LOW)
  await wait(500)
}
