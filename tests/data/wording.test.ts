import { describe, it, expect } from "vitest";
import { services } from "@/data/services";
import { caseStudies } from "@/data/cases";
import { stats } from "@/data/stats";
import { differences } from "@/data/differences";
import { navItems } from "@/data/navigation";
import { knowledgeServiceLinks } from "@/data/knowledgeServiceLinks";

/**
 * 「伴走」「橋渡し」は AI の文章に多く出る語で、何をするかが伝わらないため使わない。
 * 他社のサービス名を引用する platforms.ts は対象外にする。
 */
describe("サイト本文の言葉づかい", () => {
  const avoidedWords = /(伴走|橋渡し)/;
  const targets = {
    services,
    caseStudies,
    stats,
    differences,
    navItems,
    knowledgeServiceLinks,
  };

  for (const [name, data] of Object.entries(targets)) {
    it(`${name} に「伴走」「橋渡し」を含まないこと`, () => {
      expect(JSON.stringify(data)).not.toMatch(avoidedWords);
    });
  }
});
