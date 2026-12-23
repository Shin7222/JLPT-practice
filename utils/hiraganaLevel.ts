import { useSyncExternalStore } from "react";
import { hiraganaRows, hiraganaDakutenRows, hiraganaHandakutenRows } from "@/app/data/hiragana";
import { KanaItem } from "@/types/kana";

const KEY = "hiragana-level";
const rows: KanaItem[][] = [...hiraganaRows, ...hiraganaDakutenRows, ...hiraganaHandakutenRows].map(
  (row) => row.filter((item): item is NonNullable<typeof item> => item !== null),
);
// baris わ/を dan ん digabung menjadi satu kelompok
export const groups: KanaItem[][] = [...rows.slice(0, 9), [...rows[9], ...rows[10]], ...rows.slice(11)];

export const unlocked = (level: number) => groups.slice(0, level).flat();

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
const read = () => {
  const n = Math.floor(Number(localStorage.getItem(KEY))) || 1;
  return Math.min(Math.max(n, 1), groups.length + 1);
};

export function saveLevel(level: number) {
  localStorage.setItem(KEY, String(level));
  listeners.forEach((fn) => fn());
}

// null saat render di server
export function useLevel() {
  return useSyncExternalStore<number | null>(subscribe, read, () => null);
}
