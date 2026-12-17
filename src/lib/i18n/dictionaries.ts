import type { Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import es from "./dictionaries/es";
import de from "./dictionaries/de";
import fr from "./dictionaries/fr";
import ja from "./dictionaries/ja";
import zhCN from "./dictionaries/zh-CN";
import ptBR from "./dictionaries/pt-BR";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  es,
  de,
  fr,
  ja,
  "zh-CN": zhCN,
  "pt-BR": ptBR,
};
