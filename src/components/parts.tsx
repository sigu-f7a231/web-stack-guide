import { useEffect, useState, type ReactNode } from "react";
import type { Rank } from "../data/languages";

const rankText: Record<Rank, { mark: string; label: string; cls: string }> = {
  3: { mark: "◎", label: "定番・おすすめ", cls: "text-moss" },
  2: { mark: "○", label: "有力な選択肢", cls: "text-indigo" },
  1: { mark: "△", label: "用途がはまれば", cls: "text-sub" },
};

export function RankMark({ rank, withLabel = false }: { rank: Rank; withLabel?: boolean }) {
  const r = rankText[rank];
  return (
    <span className={`inline-flex items-center gap-1 text-sm ${r.cls}`} title={r.label}>
      <span aria-hidden className="font-serif text-lg leading-none">{r.mark}</span>
      <span className={withLabel ? "" : "sr-only"}>{r.label}</span>
    </span>
  );
}

export function SectionHead({ no, title, lead, id }: { no: string; title: string; lead: ReactNode; id: string }) {
  return (
    <header id={id} className="mb-10 border-t border-line pt-10">
      <p className="font-serif text-sm tracking-[0.3em] text-clay">{no}</p>
      <h2 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-3xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-sub">{lead}</p>
    </header>
  );
}

export function Chip({ children, active, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1 text-sm transition-colors ${
        active
          ? "border-ink bg-ink text-paper"
          : "border-line bg-card text-sub hover:border-sub hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function Tag({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "moss" | "clay" | "indigo" }) {
  const tones = {
    plain: "bg-paper text-sub border-line",
    moss: "bg-moss-soft text-moss border-transparent",
    clay: "bg-clay-soft text-clay border-transparent",
    indigo: "bg-indigo-soft text-indigo border-transparent",
  };
  return (
    <span className={`inline-block rounded border px-2 py-0.5 text-[0.8rem] leading-relaxed ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full sm:max-w-xs">
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-line bg-card px-3.5 py-2 text-sm text-ink placeholder:text-sub/70 focus:border-moss focus:outline-none"
      />
    </label>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const root = document.documentElement;
    return root.classList.contains("dark") || (root.dataset.theme === "dark" && !root.classList.contains("light"));
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* 保存できない環境では何もしない */
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      className="rounded-full border border-line px-3 py-1 text-xs text-sub transition-colors hover:text-ink"
      aria-label={dark ? "昼の配色にする" : "夜の配色にする"}
    >
      {dark ? "昼の色" : "夜の色"}
    </button>
  );
}
