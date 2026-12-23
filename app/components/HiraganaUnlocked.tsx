"use client";

import KanaCard from "./KanaCard";
import {
  hiraganaList,
  hiraganaRows,
  hiraganaDakutenRows,
  hiraganaHandakutenRows,
} from "../data/hiragana";
import { unlocked, useLevel } from "@/utils/hiraganaLevel";

export default function HiraganaUnlocked({ salah }: { salah?: string }) {
  const level = useLevel();
  if (level === null) return null;
  const open = new Set(unlocked(level).map((h) => h.char));
  const wrong = hiraganaList.find((h) => h.char === salah);
  const sections = [
    { title: "Hiragana Dasar", mark: "", rows: hiraganaRows },
    { title: "Dakuten", mark: "(゛)", rows: hiraganaDakutenRows },
    { title: "Handakuten", mark: "(゜)", rows: hiraganaHandakutenRows },
  ];

  return (
    <section className="px-4 sm:px-6 py-12 max-w-4xl mx-auto">
      {wrong && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3 mb-6 text-center">
          <p className="text-rose-400 font-semibold text-sm">Kurang tepat</p>
          <p className="text-white text-sm mt-1">
            {wrong.char} dibaca {wrong.romaji.toUpperCase()}. Game diulang dari soal pertama.
          </p>
        </div>
      )}

      {sections.map(({ title, mark, rows }) => {
        const visible = rows.filter((row) => row.some((h) => h && open.has(h.char)));
        if (visible.length === 0) return null;
        return (
          <div key={title} className="mt-12 first:mt-0">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">
              {title}{" "}
              {mark && <span className="text-slate-500 text-base font-normal">{mark}</span>}
            </h2>
            <div className="space-y-3">
              {visible.map((row, i) => (
                <div key={i} className="grid grid-cols-5 gap-2 sm:gap-4">
                  {row.map((item, j) => (
                    <KanaCard key={item?.char ?? j} char={item?.char} romaji={item?.romaji} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
