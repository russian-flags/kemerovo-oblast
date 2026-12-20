import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const cityLoader = getFlagModuleLoader("kemerovo");
assert.equal(typeof cityLoader, "function");
assert.equal(getFlagModuleLoader(" KEMEROVO "), cityLoader);
assert.equal(getFlagModuleLoader("Кемерово"), cityLoader);
assert.equal(getFlagModuleLoader("ANZHERO_SUDZHENSK"), getFlagModuleLoader("anzhero-sudzhensk"));
assert.equal(getFlagModuleLoader("Anzhero-Sudzhensk"), getFlagModuleLoader("anzhero-sudzhensk"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("kemerovo"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const cityModule = await loadFlagModule("Kemerovo");
assert.equal(cityModule.default, cityModule.createImage);
assert.equal(typeof cityModule.createImage, "function");
assert.ok(cityModule.src.endsWith("/flags/kemerovo.svg"));

const moduleImage = cityModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/kemerovo.svg"));

const loadedImage = await loadFlagImage("KEMEROVO", {
  alt: "Lazy Kemerovo",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Kemerovo");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/kemerovo.svg"));

const aliasImage = await loadFlag("Anzhero-Sudzhensk", { alt: "Alias Anzhero-Sudzhensk" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Anzhero-Sudzhensk");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Kemerovo Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Kemerovo Oblast settlement: unknown/
);

const { settlements } = await import("../dist/index.js");
for (const {slug, code, nameRu} of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  assert.equal((await loadFlag(slug)).src, mod.src);
}
