import { describe, it, expect } from "vitest";
import { careerExperiences } from "@/data/career";
import { teachingExperience } from "@/data/teaching";

describe("career データ", () => {
  it("必須フィールドがすべて埋まっていること", () => {
    for (const experience of careerExperiences) {
      expect(experience.period).toBeTruthy();
      expect(experience.company).toBeTruthy();
      expect(experience.role).toBeTruthy();
      expect(experience.employment).toBeTruthy();
      expect(experience.summary).toBeTruthy();
    }
  });

  it("異常系: current と upcoming を同時に立てないこと（バッジが二重表示になる）", () => {
    for (const experience of careerExperiences) {
      expect(experience.current && experience.upcoming).toBeFalsy();
    }
  });

  /**
   * 客先は業種表記にとどめる方針（career.ts 冒頭のコメント）。
   * 実名が入ると「株式会社」「Inc.」などの法人格が company 以外にも現れるため、
   * summary と highlights に法人格つきの固有名詞が混ざっていないことを見る。
   */
  it("summary と highlights に法人格つきの社名が含まれないこと", () => {
    const corporateSuffix = /(株式会社|有限会社|合同会社|Inc\.|Corp\.|Ltd\.)/;

    for (const experience of careerExperiences) {
      expect(experience.summary).not.toMatch(corporateSuffix);

      for (const highlight of experience.highlights) {
        expect(highlight).not.toMatch(corporateSuffix);
      }
    }
  });

  /**
   * ブランドの肩書きはシステムエンジニアで、「コンサル」「フリーランス」は自称に使わない。
   * 自己紹介ページの経歴に旧肩書きが戻らないことを見る。
   */
  it("role・summary・highlights に「コンサル」「フリーランス」を含まないこと", () => {
    const retiredTitle = /(コンサル|フリーランス)/;

    for (const experience of careerExperiences) {
      expect(experience.role).not.toMatch(retiredTitle);
      expect(experience.summary).not.toMatch(retiredTitle);

      for (const highlight of experience.highlights) {
        expect(highlight).not.toMatch(retiredTitle);
      }
    }
  });

  /**
   * 「AI講師」「AIエンジニア」は何をする人か伝わらないため肩書きに使わない。
   * 講師の仕事は「業務へのAI導入支援」のように中身で書く。
   */
  it("経歴の role と講師実績の title に「AI講師」「AI活用講師」「AIエンジニア」を含まないこと", () => {
    const retiredAiTitle = /(AI講師|AI活用講師|AIエンジニア)/;

    for (const experience of careerExperiences) {
      expect(experience.role).not.toMatch(retiredAiTitle);
    }

    for (const teaching of teachingExperience) {
      expect(teaching.title).not.toMatch(retiredAiTitle);
    }
  });

  /**
   * 所属先と業務委託先は実名で書く方針（career.ts 冒頭のコメント）。
   * 伏せ字の「某」が残ると、ページ間で同じ所属先の書き方が食い違う。
   */
  it("company と講師実績の organization に伏せ字の「某」を使わないこと", () => {
    for (const experience of careerExperiences) {
      expect(experience.company).not.toMatch(/某/);
    }

    for (const teaching of teachingExperience) {
      expect(teaching.organization).not.toMatch(/某/);
    }
  });

  it("current を立てていない経歴の period が「現在」で終わらないこと（終了した契約に終了月を書く）", () => {
    for (const experience of careerExperiences) {
      if (experience.current) continue;
      expect(experience.period).not.toMatch(/現在$/);
    }
  });

  it("現職として扱う経歴の period が「現在」で終わること", () => {
    for (const experience of careerExperiences) {
      if (!experience.current) continue;
      expect(experience.period).toMatch(/現在$/);
    }
  });
});
