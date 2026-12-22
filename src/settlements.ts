import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "anzhero-sudzhensk",
    "code": "ANZHERO_SUDZHENSK",
    "nameRu": "Анжеро-Судженск",
    "nameEn": "Anzhero-Sudzhensk",
    "flagAlt": "Флаг Анжеро-Судженского городского округа",
    "aliases": []
  },
  {
    "slug": "belovo",
    "code": "BELOVO",
    "nameRu": "Белово",
    "nameEn": "Belovo",
    "flagAlt": "Флаг Беловского городского округа",
    "aliases": []
  },
  {
    "slug": "beryozovsky",
    "code": "BERYOZOVSKY",
    "nameRu": "Берёзовский",
    "nameEn": "Beryozovsky",
    "flagAlt": "Флаг Берёзовского городского округа",
    "aliases": [
      "Berezovsky",
      "Березовский"
    ]
  },
  {
    "slug": "gurevsk",
    "code": "GUREVSK",
    "nameRu": "Гурьевск",
    "nameEn": "Gurevsk",
    "flagAlt": "Флаг Гурьевского муниципального округа",
    "aliases": []
  },
  {
    "slug": "kaltan",
    "code": "KALTAN",
    "nameRu": "Калтан",
    "nameEn": "Kaltan",
    "flagAlt": "Флаг Калтанского городского округа",
    "aliases": []
  },
  {
    "slug": "kemerovo",
    "code": "KEMEROVO",
    "nameRu": "Кемерово",
    "nameEn": "Kemerovo",
    "flagAlt": "Флаг муниципального образования «Город Кемерово»",
    "aliases": []
  },
  {
    "slug": "kiselyovsk",
    "code": "KISELYOVSK",
    "nameRu": "Киселёвск",
    "nameEn": "Kiselyovsk",
    "flagAlt": "Флаг городского округа «Город Киселёвск»",
    "aliases": [
      "Kiselevsk",
      "Киселевск"
    ]
  },
  {
    "slug": "leninsk-kuznetsky",
    "code": "LENINSK_KUZNETSKY",
    "nameRu": "Ленинск-Кузнецкий",
    "nameEn": "Leninsk-Kuznetsky",
    "flagAlt": "Флаг Ленинск-Кузнецкого городского округа",
    "aliases": []
  },
  {
    "slug": "mariinsk",
    "code": "MARIINSK",
    "nameRu": "Мариинск",
    "nameEn": "Mariinsk",
    "flagAlt": "Флаг Мариинского муниципального района",
    "aliases": []
  },
  {
    "slug": "mezhdurechensk",
    "code": "MEZHDURECHENSK",
    "nameRu": "Междуреченск",
    "nameEn": "Mezhdurechensk",
    "flagAlt": "Флаг Междуреченского городского округа",
    "aliases": []
  },
  {
    "slug": "myski",
    "code": "MYSKI",
    "nameRu": "Мыски",
    "nameEn": "Myski",
    "flagAlt": "Флаг Мысковского городского округа",
    "aliases": []
  },
  {
    "slug": "novokuznetsk",
    "code": "NOVOKUZNETSK",
    "nameRu": "Новокузнецк",
    "nameEn": "Novokuznetsk",
    "flagAlt": "Флаг Новокузнецкого городского округа",
    "aliases": []
  },
  {
    "slug": "osinniki",
    "code": "OSINNIKI",
    "nameRu": "Осинники",
    "nameEn": "Osinniki",
    "flagAlt": "Флаг Осинниковского городского округа",
    "aliases": []
  },
  {
    "slug": "polysaevo",
    "code": "POLYSAEVO",
    "nameRu": "Полысаево",
    "nameEn": "Polysaevo",
    "flagAlt": "Флаг муниципального образования «Город Полысаево»",
    "aliases": []
  },
  {
    "slug": "prokopevsk",
    "code": "PROKOPEVSK",
    "nameRu": "Прокопьевск",
    "nameEn": "Prokopevsk",
    "flagAlt": "Флаг Прокопьевского городского округа",
    "aliases": []
  },
  {
    "slug": "tayga",
    "code": "TAYGA",
    "nameRu": "Тайга",
    "nameEn": "Tayga",
    "flagAlt": "Флаг Тайгинского городского округа",
    "aliases": []
  },
  {
    "slug": "tashtagol",
    "code": "TASHTAGOL",
    "nameRu": "Таштагол",
    "nameEn": "Tashtagol",
    "flagAlt": "Флаг Таштагольского муниципального района",
    "aliases": []
  },
  {
    "slug": "topki",
    "code": "TOPKI",
    "nameRu": "Топки",
    "nameEn": "Topki",
    "flagAlt": "Флаг Топкинского муниципального округа",
    "aliases": []
  },
  {
    "slug": "yurga",
    "code": "YURGA",
    "nameRu": "Юрга",
    "nameEn": "Yurga",
    "flagAlt": "Флаг Юргинского городского округа",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
