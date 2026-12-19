import { useMemo, useState } from "react";
import { comboRows, fitLabel, fwRole, groupByFramework, mapLangs, type Fit } from "../data/combos";
import { SectionHead } from "./parts";

const fitStyle: Record<Fit, string> = {
  3: "bg-moss text-paper border-moss",
  2: "bg-moss-soft text-moss border-transparent",
  1: "bg-transparent text-sub border-line border-dashed",
};

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-sub">
      {([3, 2, 1] as Fit[]).map((f) => (
        <span key={f} className="inline-flex items-center gap-2">
          <span className={`inline-block h-3.5 w-6 rounded-sm border ${fitStyle[f]}`} aria-hidden />
          {fitLabel[f]}
        </span>
      ))}
    </div>
  );
}

/** 言語 → フレームワーク → 作れるもの、を枝分かれで見せる図 */
function Flow({ langId }: { langId: string }) {
  const lang = mapLangs.find((l) => l.id === langId)!;
  const groups = useMemo(() => groupByFramework(langId), [langId]);

  return (
    <div className="grid gap-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-0">
      {/* 言語 */}
      <div className="self-start rounded-lg border border-ink/80 bg-card p-5 md:sticky md:top-24 md:mr-0">
        <p className="text-xs text-sub">言語</p>
        <p className="mt-1 font-serif text-2xl font-bold">{lang.name}</p>
        <p className="mt-3 text-sm">{lang.summary}</p>
        <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-sub">
          <span className="mb-1 block text-clay">画面側は</span>
          {lang.front}
        </p>
      </div>

      {/* 枝 */}
      <div className="relative md:pl-10">
        {/* 言語から伸びる幹（広い画面のみ） */}
        <span className="absolute top-8 left-0 hidden h-0.5 w-5 bg-moss md:block" aria-hidden />
        <ul className="relative space-y-3 border-l-2 border-moss pl-5 md:ml-0">
          {groups.map((g) => (
            <li key={g.fw} className="relative">
              {/* 幹から各フレームワークへの枝 */}
              <span className="absolute top-6 -left-5 h-0.5 w-5 bg-moss" aria-hidden />
              <div className="grid items-center gap-2 sm:grid-cols-[11rem_1.75rem_minmax(0,1fr)] sm:gap-0">
                <div className={`rounded-md border px-3 py-2 ${g.best === 3 ? "border-moss bg-card" : "border-line bg-card"}`}>
                  <p className="font-bold leading-tight">{g.fw}</p>
                  {fwRole[g.fw] && <p className="text-xs text-sub">{fwRole[g.fw]}</p>}
                </div>
                <span className="hidden items-center sm:flex" aria-hidden>
                  <span className="h-px flex-1 bg-sub/60" />
                  <span className="-ml-1 text-xs leading-none text-sub">▸</span>
                </span>
                <ul className="flex flex-wrap gap-1.5 sm:pl-1">
                  {g.sites.map((s) => (
                    <li
                      key={s.site}
                      title={fitLabel[s.fit]}
                      className={`rounded border px-2.5 py-1 text-[0.82rem] leading-snug ${fitStyle[s.fit]}`}
                    >
                      {s.site}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** 言語 × 作りたいもの の一覧表 */
function Matrix({ langId, onPick }: { langId: string; onPick: (id: string) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-card">
      <table className="w-full min-w-[60rem] table-fixed border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-line">
            <th className="sticky left-0 z-[1] w-44 bg-card px-4 py-3 font-normal text-sub">作りたいもの ＼ 言語</th>
            {mapLangs.map((l) => (
              <th key={l.id} className={`px-1.5 py-2 font-normal ${l.id === langId ? "bg-clay-soft" : ""}`}>
                <button
                  type="button"
                  onClick={() => onPick(l.id)}
                  aria-pressed={l.id === langId}
                  className={`w-full rounded px-1 py-1 text-[0.8rem] font-bold transition-colors ${
                    l.id === langId ? "text-clay" : "text-ink hover:text-clay"
                  }`}
                >
                  {l.name}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comboRows.map((row) => (
            <tr key={row.site} className="border-b border-line last:border-b-0">
              <th scope="row" className="sticky left-0 z-[1] bg-card px-4 py-2 text-[0.85rem] font-bold whitespace-nowrap">
                {row.site}
              </th>
              {mapLangs.map((l) => {
                const cell = row.cells[l.id];
                const selected = l.id === langId;
                return (
                  <td key={l.id} className={`px-1.5 py-1.5 align-middle ${selected ? "bg-clay-soft" : ""}`}>
                    {cell ? (
                      <span
                        title={fitLabel[cell.fit]}
                        className={`block rounded border px-1.5 py-1 text-center leading-snug ${fitStyle[cell.fit]}`}
                      >
                        {cell.fw.join("・")}
                      </span>
                    ) : (
                      <span className="block text-center text-line" aria-label="向いていない">―</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComboMap() {
  const [langId, setLangId] = useState("ts");

  const pick = (id: string) => setLangId(id);

  return (
    <section className="mt-24">
      <SectionHead
        id="map"
        no="一"
        title="組み合わせの地図"
        lead="言語を選ぶと、使うフレームワークと、それで作るのに向いているサイトが枝分かれで見えます。色が濃いほど相性がよい組み合わせです。"
      />

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="言語を選ぶ">
        {mapLangs.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => pick(l.id)}
            aria-pressed={l.id === langId}
            className={`rounded-md border px-4 py-2 text-sm font-bold transition-colors ${
              l.id === langId ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink hover:border-sub"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <Legend />
      </div>

      <Flow langId={langId} />

      <div className="mt-16">
        <h3 className="font-serif text-lg font-bold">全部を一枚の表で</h3>
        <p className="mt-1 mb-5 text-sm text-sub">
          縦に作りたいもの、横に言語。マスの中が使うフレームワークです。言語名を押すとその列に色が付き、上の図もその言語に切り替わります。
        </p>
        <Matrix
          langId={langId}
          onPick={pick}
        />
      </div>
    </section>
  );
}
