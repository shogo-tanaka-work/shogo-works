import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * サイトの地の文（データ・コンポーネント・ページ）で避ける語。
 * 「伴走」「橋渡し」は AI の下書きに多く出る語で、何をするかが伝わらないため「支援」などに書き換えた。
 * 記事（src/content）は引用を含むため対象にしない。
 */
const AVOIDED_WORDS = /(伴走|橋渡し)/;
const TARGET_DIRECTORIES = ["src/data", "src/components", "src/pages"];
const TARGET_EXTENSIONS = /\.(ts|astro|tsx)$/;

const listFiles = (directory: string): string[] =>
  readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return listFiles(path);
    return TARGET_EXTENSIONS.test(path) ? [path] : [];
  });

describe("サイトの言い回し", () => {
  it("データ・コンポーネント・ページに「伴走」「橋渡し」を含まないこと", () => {
    const offending = TARGET_DIRECTORIES.flatMap(listFiles).filter((path) =>
      AVOIDED_WORDS.test(readFileSync(path, "utf-8")),
    );

    expect(offending).toEqual([]);
  });
});
