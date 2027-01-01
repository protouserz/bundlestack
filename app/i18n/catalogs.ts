import type { Messages } from "./en";
import { ar } from "./ar";
import { bg } from "./bg";
import { cs } from "./cs";
import { da } from "./da";
import { de } from "./de";
import { el } from "./el";
import { es } from "./es";
import { fi } from "./fi";
import { fr } from "./fr";
import { he } from "./he";
import { hi } from "./hi";
import { hr } from "./hr";
import { hu } from "./hu";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { lt } from "./lt";
import { ms } from "./ms";
import { nb } from "./nb";
import { nl } from "./nl";
import { pl } from "./pl";
import { ptBR } from "./pt-BR";
import { ptPT } from "./pt-PT";
import { ro } from "./ro";
import { ru } from "./ru";
import { sk } from "./sk";
import { sl } from "./sl";
import { sv } from "./sv";
import { th } from "./th";
import { tr } from "./tr";
import { ur } from "./ur";
import { vi } from "./vi";
import { zhCN } from "./zh-CN";
import { zhTW } from "./zh-TW";

type Catalog = Partial<Messages>;

export const catalogs: Record<string, Catalog> = {
  ar: ar,
  bg: bg,
  cs: cs,
  da: da,
  de: de,
  el: el,
  es: es,
  fi: fi,
  fr: fr,
  he: he,
  hi: hi,
  hr: hr,
  hu: hu,
  id: id,
  it: it,
  ja: ja,
  ko: ko,
  lt: lt,
  ms: ms,
  nb: nb,
  nl: nl,
  pl: pl,
  "pt-BR": ptBR,
  "pt-PT": ptPT,
  ro: ro,
  ru: ru,
  sk: sk,
  sl: sl,
  sv: sv,
  th: th,
  tr: tr,
  ur: ur,
  vi: vi,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
};
