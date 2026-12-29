# @russian-flags/kemerovo-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Кемеровской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Кемеровской области](https://ru.wikipedia.org/wiki/Города_Кемеровской_области) содержит 20 записей. В пакет включено флагов — 19. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Не включены города Салаир.

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

Для следующих городов показаны флаги муниципальных образований — Гурьевск. Прежние варианты доступны в файлах `assets/<slug>/alternative.svg`. Они не входят в API пакета.

## Превью

| Город | Флаг | Размер | slug |
| --- | --- | ---: | --- |
| [Анжеро-Судженск](<https://commons.wikimedia.org/wiki/File:Flag_of_Anzhero-Sudzhensk_(Kemerovo_oblast).png>) | <img src="./assets/anzhero-sudzhensk/index.svg" width="120" alt="Анжеро-Судженск"> | 26,80 Кбайт | `anzhero-sudzhensk` |
| [Белово](<https://commons.wikimedia.org/wiki/File:Flag_of_Belovo_(Kemerovo_oblast).png>) | <img src="./assets/belovo/index.svg" width="120" alt="Белово"> | 15,29 Кбайт | `belovo` |
| [Берёзовский](<https://commons.wikimedia.org/wiki/File:Flag_of_Beryozovsky_(Kemerovskaya_oblast).png>) | <img src="./assets/beryozovsky/index.svg" width="120" alt="Берёзовский"> | 17,03 Кбайт | `beryozovsky` |
| [Гурьевск](<https://commons.wikimedia.org/wiki/File:Flag_of_Gurievsk_rayon_(Kemerovo_oblast).png>) | <img src="./assets/gurevsk/index.svg" width="120" alt="Гурьевск"> | 830 байт | `gurevsk` |
| [Калтан](<https://commons.wikimedia.org/wiki/File:Flag_of_Kaltan.svg>) | <img src="./assets/kaltan/index.svg" width="120" alt="Калтан"> | 641 байт | `kaltan` |
| [Кемерово](<https://commons.wikimedia.org/wiki/File:Flag_of_Kemerovo.svg>) | <img src="./assets/kemerovo/index.svg" width="120" alt="Кемерово"> | 7,85 Кбайт | `kemerovo` |
| [Киселёвск](<https://commons.wikimedia.org/wiki/File:Flag_of_Kiselyovsk_(Kemerovo_oblast).png>) | <img src="./assets/kiselyovsk/index.svg" width="120" alt="Киселёвск"> | 4,28 Кбайт | `kiselyovsk` |
| [Ленинск-Кузнецкий](<https://commons.wikimedia.org/wiki/File:Flag_of_Leninsk-Kuznetsky_(Kemerovsaya_oblast).png>) | <img src="./assets/leninsk-kuznetsky/index.svg" width="120" alt="Ленинск-Кузнецкий"> | 9,42 Кбайт | `leninsk-kuznetsky` |
| [Мариинск](<https://commons.wikimedia.org/wiki/File:Flag_of_Mariinsk_rayon_(Kemerovo_oblast).png>) | <img src="./assets/mariinsk/index.svg" width="120" alt="Мариинск"> | 1,20 Кбайт | `mariinsk` |
| [Междуреченск](<https://commons.wikimedia.org/wiki/File:Flag_of_Mezhdurechensk_(Kemerovo_oblast).png>) | <img src="./assets/mezhdurechensk/index.svg" width="120" alt="Междуреченск"> | 528 байт | `mezhdurechensk` |
| [Мыски](<https://commons.wikimedia.org/wiki/File:Flag_of_Myski_(Kemerovo_oblast).png>) | <img src="./assets/myski/index.svg" width="120" alt="Мыски"> | 17,22 Кбайт | `myski` |
| [Новокузнецк](<https://commons.wikimedia.org/wiki/File:Flag_of_Novokuznetsk.png>) | <img src="./assets/novokuznetsk/index.svg" width="120" alt="Новокузнецк"> | 51,23 Кбайт | `novokuznetsk` |
| [Осинники](<https://commons.wikimedia.org/wiki/File:Flag_of_Osinniki.svg>) | <img src="./assets/osinniki/index.svg" width="120" alt="Осинники"> | 1,02 Кбайт | `osinniki` |
| [Полысаево](<https://commons.wikimedia.org/wiki/File:Flag_of_Polysaevo_(Kemerovskaya_oblast).png>) | <img src="./assets/polysaevo/index.svg" width="120" alt="Полысаево"> | 43,98 Кбайт | `polysaevo` |
| [Прокопьевск](<https://commons.wikimedia.org/wiki/File:Flag_of_Prokopyevsk.png>) | <img src="./assets/prokopevsk/index.svg" width="120" alt="Прокопьевск"> | 76,53 Кбайт | `prokopevsk` |
| [Тайга](<https://commons.wikimedia.org/wiki/File:Flag_of_Tayga.png>) | <img src="./assets/tayga/index.svg" width="120" alt="Тайга"> | 1,63 Кбайт | `tayga` |
| [Таштагол](<https://commons.wikimedia.org/wiki/File:Flag_of_Tashtagolsky_District.png>) | <img src="./assets/tashtagol/index.svg" width="120" alt="Таштагол"> | 1,23 Кбайт | `tashtagol` |
| [Топки](<https://commons.wikimedia.org/wiki/File:Flag_of_Topkinsky_district.png>) | <img src="./assets/topki/index.svg" width="120" alt="Топки"> | 58,62 Кбайт | `topki` |
| [Юрга](<https://commons.wikimedia.org/wiki/File:Flag_of_Yurga_(Kemerovo_oblast).png>) | <img src="./assets/yurga/index.svg" width="120" alt="Юрга"> | 5,62 Кбайт | `yurga` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (19).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/kemerovo-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/kemerovo-oblast
```

## Быстрый старт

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
  alt: "Флаг города Кемерово",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/kemerovo-oblast/flags/kemerovo";
import svgUrl from "@russian-flags/kemerovo-oblast/svg/kemerovo";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/kemerovo-oblast/flags/kemerovo.svg";
import svgUrl from "@russian-flags/kemerovo-oblast/svg/kemerovo.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kemerovo-oblast@0.1.0/dist/flags/kemerovo.svg" alt="Флаг города Кемерово" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"anzhero-sudzhensk"`;
- код: `"ANZHERO_SUDZHENSK"`;
- русское название: `"Анжеро-Судженск"`;
- английское название: `"Anzhero-Sudzhensk"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/kemerovo-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kemerovo");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/kemerovo-oblast>
- Issues: <https://github.com/russian-flags/kemerovo-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
