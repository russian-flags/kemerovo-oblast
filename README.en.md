# @russian-flags/kemerovo-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Kemerovo Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Кемеровской_области) contains 20 cities. The package includes 19 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

No flag is bundled for Salair.

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

Municipal flags are shown for Gurevsk. Earlier designs are preserved in `assets/<slug>/alternative.svg` and are excluded from the package API.

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Anzhero-Sudzhensk](<https://commons.wikimedia.org/wiki/File:Flag_of_Anzhero-Sudzhensk_(Kemerovo_oblast).png>) | <img src="./assets/anzhero-sudzhensk/index.svg" width="120" alt="Anzhero-Sudzhensk"> | 26.80 KB | `anzhero-sudzhensk` |
| [Belovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Belovo_(Kemerovo_oblast).png>) | <img src="./assets/belovo/index.svg" width="120" alt="Belovo"> | 15.29 KB | `belovo` |
| [Beryozovsky](<https://commons.wikimedia.org/wiki/File:Flag_of_Beryozovsky_(Kemerovskaya_oblast).png>) | <img src="./assets/beryozovsky/index.svg" width="120" alt="Beryozovsky"> | 17.03 KB | `beryozovsky` |
| [Gurevsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Gurievsk_rayon_(Kemerovo_oblast).png>) | <img src="./assets/gurevsk/index.svg" width="120" alt="Gurevsk"> | 830 bytes | `gurevsk` |
| [Kaltan](<https://commons.wikimedia.org/wiki/File:Flag_of_Kaltan.svg>) | <img src="./assets/kaltan/index.svg" width="120" alt="Kaltan"> | 641 bytes | `kaltan` |
| [Kemerovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Kemerovo.svg>) | <img src="./assets/kemerovo/index.svg" width="120" alt="Kemerovo"> | 7.85 KB | `kemerovo` |
| [Kiselyovsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Kiselyovsk_(Kemerovo_oblast).png>) | <img src="./assets/kiselyovsk/index.svg" width="120" alt="Kiselyovsk"> | 4.28 KB | `kiselyovsk` |
| [Leninsk-Kuznetsky](<https://commons.wikimedia.org/wiki/File:Flag_of_Leninsk-Kuznetsky_(Kemerovsaya_oblast).png>) | <img src="./assets/leninsk-kuznetsky/index.svg" width="120" alt="Leninsk-Kuznetsky"> | 9.42 KB | `leninsk-kuznetsky` |
| [Mariinsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Mariinsk_rayon_(Kemerovo_oblast).png>) | <img src="./assets/mariinsk/index.svg" width="120" alt="Mariinsk"> | 1.20 KB | `mariinsk` |
| [Mezhdurechensk](<https://commons.wikimedia.org/wiki/File:Flag_of_Mezhdurechensk_(Kemerovo_oblast).png>) | <img src="./assets/mezhdurechensk/index.svg" width="120" alt="Mezhdurechensk"> | 528 bytes | `mezhdurechensk` |
| [Myski](<https://commons.wikimedia.org/wiki/File:Flag_of_Myski_(Kemerovo_oblast).png>) | <img src="./assets/myski/index.svg" width="120" alt="Myski"> | 17.22 KB | `myski` |
| [Novokuznetsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Novokuznetsk.png>) | <img src="./assets/novokuznetsk/index.svg" width="120" alt="Novokuznetsk"> | 51.23 KB | `novokuznetsk` |
| [Osinniki](<https://commons.wikimedia.org/wiki/File:Flag_of_Osinniki.svg>) | <img src="./assets/osinniki/index.svg" width="120" alt="Osinniki"> | 1.02 KB | `osinniki` |
| [Polysaevo](<https://commons.wikimedia.org/wiki/File:Flag_of_Polysaevo_(Kemerovskaya_oblast).png>) | <img src="./assets/polysaevo/index.svg" width="120" alt="Polysaevo"> | 43.98 KB | `polysaevo` |
| [Prokopevsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Prokopyevsk.png>) | <img src="./assets/prokopevsk/index.svg" width="120" alt="Prokopevsk"> | 76.53 KB | `prokopevsk` |
| [Tayga](<https://commons.wikimedia.org/wiki/File:Flag_of_Tayga.png>) | <img src="./assets/tayga/index.svg" width="120" alt="Tayga"> | 1.63 KB | `tayga` |
| [Tashtagol](<https://commons.wikimedia.org/wiki/File:Flag_of_Tashtagolsky_District.png>) | <img src="./assets/tashtagol/index.svg" width="120" alt="Tashtagol"> | 1.23 KB | `tashtagol` |
| [Topki](<https://commons.wikimedia.org/wiki/File:Flag_of_Topkinsky_district.png>) | <img src="./assets/topki/index.svg" width="120" alt="Topki"> | 58.62 KB | `topki` |
| [Yurga](<https://commons.wikimedia.org/wiki/File:Flag_of_Yurga_(Kemerovo_oblast).png>) | <img src="./assets/yurga/index.svg" width="120" alt="Yurga"> | 5.62 KB | `yurga` |

## Features

- Metadata and SVG flags for 19 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/kemerovo-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/kemerovo-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/kemerovo-oblast";

console.log(settlements[0]);
// {
//   "slug": "anzhero-sudzhensk",
//   "code": "ANZHERO_SUDZHENSK",
//   "nameRu": "Анжеро-Судженск",
//   "nameEn": "Anzhero-Sudzhensk",
//   "flagAlt": "Флаг Анжеро-Судженского городского округа",
//   "aliases": []
// }

const image = await loadFlag("kemerovo", {
  alt: "Flag of Kemerovo",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/kemerovo-oblast/flags/kemerovo";
import svgUrl from "@russian-flags/kemerovo-oblast/svg/kemerovo";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/kemerovo-oblast/flags/kemerovo.svg";
import svgUrl from "@russian-flags/kemerovo-oblast/svg/kemerovo.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kemerovo-oblast@0.1.0/dist/flags/kemerovo.svg" alt="Flag of Kemerovo" />
```

## City Lookup

Most functions accept:

- slug: `"anzhero-sudzhensk"`;
- code: `"ANZHERO_SUDZHENSK"`;
- Russian name: `"Анжеро-Судженск"`;
- English name: `"Anzhero-Sudzhensk"`;
- alias: `"Anzhero-Sudzhensk"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/kemerovo-oblast";

console.log(settlements.length); // 19
console.log(settlementSlugs.includes("kemerovo")); // true

console.log(resolveSettlementSlug("KEMEROVO")); // "kemerovo"
console.log(resolveSettlementSlug("Кемерово")); // "kemerovo"
console.log(resolveSettlementSlug("ANZHERO_SUDZHENSK")); // "anzhero-sudzhensk"
console.log(resolveSettlementSlug("Anzhero-Sudzhensk")); // "anzhero-sudzhensk"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/kemerovo-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kemerovo");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/kemerovo-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/kemerovo-oblast>
- Issues: <https://github.com/russian-flags/kemerovo-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
