"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KanaItem } from "@/types/kana";
import { groups, saveLevel, unlocked, useLevel } from "@/utils/hiraganaLevel";

function shuffle<T>(array: T[]): T[] {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// setiap huruf terbuka muncul 10 kali: jumlah soal = huruf terbuka x 10
function buildQueue(level: number) {
  const list = unlocked(level);
  return shuffle(list.flatMap((h) => Array<KanaItem>(10).fill(h))).map(
    (correct) => ({
      correct,
      options: shuffle([
        correct,
        ...shuffle(list.filter((h) => h.char !== correct.char)).slice(0, 3),
      ]),
    }),
  );
}

const buttonClass =
  "block w-full text-center bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-xl transition-colors";

export default function HiraganaQuiz() {
  const level = useLevel();
  const [round, setRound] = useState(0);
  if (level === null) return null;
  return <Round key={round} level={level} onNext={() => setRound(round + 1)} />;
}

function Round({ level, onNext }: { level: number; onNext: () => void }) {
  const router = useRouter();
  const [queue] = useState(() =>
    level > groups.length ? [] : buildQueue(level),
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | null>(null);
  const [won, setWon] = useState(false);
  const question = queue[index];
  const score = index + (feedback ? 1 : 0);

  function handleAnswer(option: KanaItem) {
    if (feedback) return;
    if (option.romaji !== question.correct.romaji) {
      router.replace(
        `/study/hiragana?salah=${encodeURIComponent(question.correct.char)}`,
      );
      return;
    }
    setSelected(option.romaji);
    setFeedback("correct");
    setTimeout(() => {
      if (index + 1 === queue.length) {
        setWon(true);
        saveLevel(level + 1);
        return;
      }
      setIndex(index + 1);
      setSelected(null);
      setFeedback(null);
    }, 700);
  }

  if (won || !question) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 space-y-3">
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 text-center">
          <p className="text-emerald-400 font-semibold text-sm">
            {level > groups.length
              ? "Semua huruf sudah terbuka!"
              : "Huruf baru terbuka!"}
          </p>
        </div>
        <Link href="/study/hiragana" className={buttonClass}>
          Lihat Hiragana
        </Link>
        {level <= groups.length && (
          <button onClick={onNext} className={buttonClass}>
            Lanjut Main
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="flex justify-between text-sm text-slate-400 mb-8">
        <span>
          Skor: <span className="text-white font-semibold">{score}</span> /{" "}
          {queue.length}
        </span>
        <span>Soal ke-{index + 1}</span>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl py-16 flex items-center justify-center mb-6">
        <span className="text-7xl text-white">{question.correct.char}</span>
      </div>

      {feedback === "correct" && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 mb-4 text-center">
          <p className="text-emerald-400 font-semibold text-sm">Benar!</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-4">
        {question.options.map((option) => {
          const isSelected = selected === option.romaji;
          const isCorrectAnswer = option.romaji === question.correct.romaji;

          let style =
            "border-slate-800 bg-slate-900 hover:border-indigo-500/50";

          if (feedback) {
            if (isCorrectAnswer) {
              style = "border-emerald-500 bg-emerald-500/10";
            } else if (isSelected && !isCorrectAnswer) {
              style = "border-rose-500 bg-rose-500/10";
            } else {
              style = "border-slate-800 bg-slate-900 opacity-50";
            }
          }

          return (
            <button
              key={option.romaji}
              onClick={() => handleAnswer(option)}
              disabled={!!feedback}
              className={`border rounded-xl py-4 text-white font-semibold text-lg transition-colors ${style}`}
            >
              {option.romaji.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
