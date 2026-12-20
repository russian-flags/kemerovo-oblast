import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "anzhero-sudzhensk": () => import("./loaders/anzhero-sudzhensk.js") as Promise<FlagModule>,
  "belovo": () => import("./loaders/belovo.js") as Promise<FlagModule>,
  "beryozovsky": () => import("./loaders/beryozovsky.js") as Promise<FlagModule>,
  "gurevsk": () => import("./loaders/gurevsk.js") as Promise<FlagModule>,
  "kaltan": () => import("./loaders/kaltan.js") as Promise<FlagModule>,
  "kemerovo": () => import("./loaders/kemerovo.js") as Promise<FlagModule>,
  "kiselyovsk": () => import("./loaders/kiselyovsk.js") as Promise<FlagModule>,
  "leninsk-kuznetsky": () => import("./loaders/leninsk-kuznetsky.js") as Promise<FlagModule>,
  "mariinsk": () => import("./loaders/mariinsk.js") as Promise<FlagModule>,
  "mezhdurechensk": () => import("./loaders/mezhdurechensk.js") as Promise<FlagModule>,
  "myski": () => import("./loaders/myski.js") as Promise<FlagModule>,
  "novokuznetsk": () => import("./loaders/novokuznetsk.js") as Promise<FlagModule>,
  "osinniki": () => import("./loaders/osinniki.js") as Promise<FlagModule>,
  "polysaevo": () => import("./loaders/polysaevo.js") as Promise<FlagModule>,
  "prokopevsk": () => import("./loaders/prokopevsk.js") as Promise<FlagModule>,
  "tayga": () => import("./loaders/tayga.js") as Promise<FlagModule>,
  "tashtagol": () => import("./loaders/tashtagol.js") as Promise<FlagModule>,
  "topki": () => import("./loaders/topki.js") as Promise<FlagModule>,
  "yurga": () => import("./loaders/yurga.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
