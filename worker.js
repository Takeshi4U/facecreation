const params = new URLSearchParams(self.location.search);
const scriptName = params.get("script") || "./facecreation.js";

try {
  const facecreationModule = await import(scriptName);
  const wasmName = scriptName.replace(".js", "_bg.wasm");

  await facecreationModule.default(wasmName);
} catch (e) {
  console.error("worker failed to initialize:", e);
  throw e;
}
