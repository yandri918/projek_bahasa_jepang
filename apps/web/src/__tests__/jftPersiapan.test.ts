import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import packs from "../data/jftPersiapan.json";
import simulations from "../data/jftSimulasi.json";
import basicSets from "../data/jftDasar.json";
import intermediateSets from "../data/jftIntermediate.json";
import hyougenIrodori from "../data/jftHyougenIrodori.json";
import polaKalimat from "../data/jftPolaKalimat.json";

describe("JFT Intermediate", () => {
  it.each([
    [1, "cbadcbbbababddbabbacbcdac"],
    [2, "bddbbaccaaddacccccabbdcb"],
    [3, "baadacacddaccccbbdacabcac"],
    [4, "babcdcbaaabdcbabacbacabd"],
    [5, "ddcabdabcaacccbbabdacdcb"],
    [6, "adbddaadababddbaacdbcbca"],
    [7, "aadbbdbbddacdaaccccacabcd"],
    [8, "bbdadcbddcbbbacddddbacdab"],
    [9, "abacdcaacabddcdcaddbcbba"],
    [10, "accaaadadbbcaccdadabdbcc"],
  ] as const)("memeriksa kunci, gambar, dan bacaan paket %i", (level, key) => {
    const items = intermediateSets[level - 1];
    expect(items.map(q => "abcd"[q.choices.indexOf(q.correct)]).join("")).toBe(key);
    for (const [i, q] of items.entries()) {
      expect(q.prompt.trim()).toBeTruthy();
      expect(q.note.trim()).toBeTruthy();
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices.map(s => s.trim())).size).toBe(4);
      expect(q.choices.every(s => s.trim().length > 0)).toBe(true);
      expect(q.choices).toContain(q.correct);
      if (i < 5) {
        expect(q.image).toBeTruthy();
        expect(existsSync("public" + q.image)).toBe(true);
      } else if (i < 20) {
        expect(q.prompt).toMatch(/＿|【.+】/);
      } else {
        expect("passage" in q && q.passage?.trim()).toBeTruthy();
      }
    }
  });

  it("membedakan biaya kelas dari lokasi dan biaya fotokopi di Intermediate 7", () => {
    const item = intermediateSets[6][22];
    expect("passage" in item && item.passage).toContain("費用：無料");
    expect(item.correct).toBe("無料");
  });

  it("menjaga koreksi kunci percakapan Intermediate 5", () => {
    expect([16, 18, 19, 20].map(n => intermediateSets[4][n - 1].correct)).toEqual([
      "はい、いいですよ", "一箱１００円です", "来るでしょう", "話せますか",
    ]);
  });

  it("tidak mengulang teks soal paket sebelumnya", () => {
    const seen = new Set([...packs, ...simulations, ...basicSets].flat().map(q => q.prompt));
    for (const q of intermediateSets.flat()) {
      expect(seen.has(q.prompt)).toBe(false);
      seen.add(q.prompt);
    }
  });
});

describe("JFT Level Dasar", () => {
  it("memuat sepuluh paket unik dengan ilustrasi dan empat pilihan lengkap", () => {
    expect(basicSets.map(items => items.length)).toEqual([25, 20, 21, 20, 20, 20, 20, 20, 20, 20]);
    expect(new Set(basicSets.flat().map(q => q.prompt)).size).toBe(206);
    for (const items of basicSets) {
      for (const [i, q] of items.entries()) {
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices.map(s => s.trim())).size).toBe(4);
        expect(q.choices.every(s => s.trim().length > 0)).toBe(true);
        expect(q.choices).toContain(q.correct);
        expect(q.note.trim()).toBeTruthy();
        if (i < 5) {
          expect(q.image).toBeTruthy();
          expect(existsSync("public" + q.image)).toBe(true);
        } else {
          expect(q.prompt).toMatch(/＿|【.+】/);
        }
      }
    }
  });

  it.each([
    [4, "badcccaccaacdcbcabad"],
    [5, "badbcabddddaacbcabcc"],
    [6, "bcaadadbacbaaddccaba"],
    [7, "cadbdaccaacccabbccaa"],
    [8, "dcacaacbcabdcbbaadac"],
    [9, "bddaacbddaaaccbbbbca"],
    [10, "aabccdadcbaacccdabcd"],
  ] as const)("menjaga urutan jawaban Level Dasar %i", (level, key) => {
    expect(basicSets[level - 1].map(q => "abcd"[q.choices.indexOf(q.correct)]).join("")).toBe(key);
  });

  it("mengikuti kunci tertulis PDF Level Dasar 2", () => {
    expect(basicSets[1].map(q => "abcd"[q.choices.indexOf(q.correct)]).join(""))
      .toBe("badcbbacddabcdbcadad");
    expect(basicSets[1][2].correct).toBe("しょうかいします");
  });
});

describe("Simulasi JFT-Basic tertulis", () => {
  it("memuat seluruh soal, pilihan dan ilustrasi simulasi 2–4", () => {
    expect(simulations.map(items => items.length)).toEqual([38, 35, 35]);
    for (const items of simulations) {
      for (const [i, q] of items.entries()) {
        expect(q.choices).toHaveLength(3);
        expect(new Set(q.choices).size).toBe(3);
        expect(q.choices).toContain(q.correct);
        expect(q.note.trim()).toBeTruthy();
        if (i < 10) {
          expect(q.image).toBeTruthy();
          expect(existsSync("public" + q.image)).toBe(true);
        } else {
          expect(q.prompt).toMatch(/＿|【.+】/);
        }
      }
    }
  });

  it("menjaga koreksi pilihan dan kunci simulasi", () => {
    expect(simulations[1][28].correct).toBe("逃げろ");
    expect(simulations[1][30].correct).toBe("気をつけます");
    expect(simulations[2][6].correct).toContain("理髪店");
    expect(simulations[2].slice(15, 17).map(q => q.correct)).toEqual(["町", "不便"]);
    expect(simulations[2][29].correct).toBe("入れても");
  });
});

describe("Paket persiapan JFT", () => {
  it("memuat semua soal dengan pilihan unik dan ilustrasi tersedia", () => {
    expect(packs).toHaveLength(19);
    for (const [packIndex, pack] of packs.entries()) {
      expect(pack).toHaveLength(packIndex === 18 ? 35 : [15, 17].includes(packIndex) ? 19 : 20);
      for (const [index, q] of pack.entries()) {
        const volume15 = packIndex === 13;
        const threeChoices =
          (volume15 && ((index >= 5 && index < 10) || index >= 15)) ||
          (packIndex === 14 && (index === 5 || index === 6 || index >= 15)) ||
          packIndex === 18 ||
          (packIndex === 15 && index === 15);
        expect(q.choices).toHaveLength(threeChoices ? 3 : 4);
        expect(new Set(q.choices).size).toBe(q.choices.length);
        expect(q.choices).toContain(q.correct);
        expect(q.note.trim()).toBeTruthy();
        expect(q.prompt.trim()).toBeTruthy();
        if (index < (packIndex === 18 ? 10 : 5) || (volume15 && index >= 15 && index < 18) || (packIndex === 14 && index >= 15)) {
          expect(q.image).toBeTruthy();
          expect(existsSync("public" + q.image)).toBe(true);
        } else {
          expect(q.prompt).toMatch(/＿|【.+】/);
        }
      }
    }
  });

  it("menjaga koreksi kunci Volume 6 dan kanji toko tutup Volume 7", () => {
    const numbers = [4, 5, 8, 9, 10, 11, 12, 13, 15];
    expect(numbers.map(n => packs[4][n - 1].correct)).toEqual([
      "夏", "じしょ", "よもう", "しずかな", "かんたんな", "かなしい", "にちじ", "こめ", "かくにん",
    ]);
    expect(packs[5][2].correct).toBe("閉まります");
  });

  it("memakai bentuk kata sifat yang sesuai sebelum もの di Volume 9", () => {
    expect(packs[7][18].prompt).toContain("＿もの");
    expect(packs[7][18].correct).toBe("すきな");
  });

  it("menjaga urutan jawaban percakapan Volume 18 yang kuncinya tidak lengkap", () => {
    expect(packs[16].slice(15).map(q => q.correct)).toEqual([
      "おれい", "びっくりした", "こちらこそ", "いじめて", "あんしんして",
    ]);
  });

  it("menjaga kunci soal tertulis Volume 19 dan 20", () => {
    expect(packs[17].map(q => q.correct)).toEqual(
      "ならびます なげる おりる いちご 走る 出る おいし した 帰る とかい ことり すいどう ちゅうがっこう きゅうに 来なくて おそくなるなら それで 行くなら いそがしくても".split(" ")
    );
    expect(packs[18].map(q => q.correct)).toEqual(
      "神社に行きたい 掃除 大変でした お菓子 電池 ネクタイ 朝 刺身 倉庫 給湯室 せんしゅう ぶたにく 痛 すうじ わるい おと 夕方 合格 薬 病気 勉強しています 降るでしょう 暑かったです 曲がって 前に 暇な 紹介しましょうか 甘そうな 混んでいて 質問しても どうされましたか どうしていますか どうしたんですか といいます 大切にします".split(" ")
    );
  });

  it("memakai bacaan yang dikoreksi pada Tobimas", () => {
    expect(packs[1][0].correct).toBe("とぶ");
    expect(packs[1][13].correct).toBe("ほっかいどう");
  });
});

describe("Hyougen Irodori", () => {
  it("memuat 226 ungkapan lengkap dengan arti dan kegunaan", () => {
    expect(hyougenIrodori).toHaveLength(226);
    for (const row of hyougenIrodori) {
      expect(row).toHaveLength(3);
      expect(row.every((cell) => cell.trim().length > 0)).toBe(true);
    }
  });
});

describe("Pola Kalimat JFT 1", () => {
  it("memuat 82 pola kalimat dengan arti dan contoh kalimat", () => {
    expect(polaKalimat).toHaveLength(82);
    for (const item of polaKalimat) {
      expect(item.group.trim()).toBeTruthy();
      expect(item.pattern.trim()).toBeTruthy();
      expect(item.meaning.trim()).toBeTruthy();
      expect(item.examples.length).toBeGreaterThan(0);
      for (const ex of item.examples) {
        expect(ex.ja.trim()).toBeTruthy();
        expect(ex.id.trim()).toBeTruthy();
      }
    }
  });
});
