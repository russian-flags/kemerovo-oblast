import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "anzhero-sudzhensk",
    "code": "ANZHERO_SUDZHENSK",
    "nameRu": "Анжеро-Судженск",
    "nameEn": "Anzhero-Sudzhensk",
    "aliases": []
  },
  {
    "slug": "belovo",
    "code": "BELOVO",
    "nameRu": "Белово",
    "nameEn": "Belovo",
    "aliases": []
  },
  {
    "slug": "beryozovsky",
    "code": "BERYOZOVSKY",
    "nameRu": "Берёзовский",
    "nameEn": "Beryozovsky",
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
    "aliases": []
  },
  {
    "slug": "kaltan",
    "code": "KALTAN",
    "nameRu": "Калтан",
    "nameEn": "Kaltan",
    "aliases": []
  },
  {
    "slug": "kemerovo",
    "code": "KEMEROVO",
    "nameRu": "Кемерово",
    "nameEn": "Kemerovo",
    "aliases": []
  },
  {
    "slug": "kiselyovsk",
    "code": "KISELYOVSK",
    "nameRu": "Киселёвск",
    "nameEn": "Kiselyovsk",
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
    "aliases": []
  },
  {
    "slug": "mariinsk",
    "code": "MARIINSK",
    "nameRu": "Мариинск",
    "nameEn": "Mariinsk",
    "aliases": []
  },
  {
    "slug": "mezhdurechensk",
    "code": "MEZHDURECHENSK",
    "nameRu": "Междуреченск",
    "nameEn": "Mezhdurechensk",
    "aliases": []
  },
  {
    "slug": "myski",
    "code": "MYSKI",
    "nameRu": "Мыски",
    "nameEn": "Myski",
    "aliases": []
  },
  {
    "slug": "novokuznetsk",
    "code": "NOVOKUZNETSK",
    "nameRu": "Новокузнецк",
    "nameEn": "Novokuznetsk",
    "aliases": []
  },
  {
    "slug": "osinniki",
    "code": "OSINNIKI",
    "nameRu": "Осинники",
    "nameEn": "Osinniki",
    "aliases": []
  },
  {
    "slug": "polysaevo",
    "code": "POLYSAEVO",
    "nameRu": "Полысаево",
    "nameEn": "Polysaevo",
    "aliases": []
  },
  {
    "slug": "prokopevsk",
    "code": "PROKOPEVSK",
    "nameRu": "Прокопьевск",
    "nameEn": "Prokopevsk",
    "aliases": []
  },
  {
    "slug": "tayga",
    "code": "TAYGA",
    "nameRu": "Тайга",
    "nameEn": "Tayga",
    "aliases": []
  },
  {
    "slug": "tashtagol",
    "code": "TASHTAGOL",
    "nameRu": "Таштагол",
    "nameEn": "Tashtagol",
    "aliases": []
  },
  {
    "slug": "topki",
    "code": "TOPKI",
    "nameRu": "Топки",
    "nameEn": "Topki",
    "aliases": []
  },
  {
    "slug": "yurga",
    "code": "YURGA",
    "nameRu": "Юрга",
    "nameEn": "Yurga",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
