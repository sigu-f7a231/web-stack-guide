import { useMemo, useState } from "react";
import { categories, levelLabel, siteTypes, type CategoryId, type SiteType, type Stack } from "../data/siteTypes";
import { Chip, SearchBox, SectionHead, Tag } from "./parts";

function StackBlock({ title, stack, tone }: { title: string; stack: Stack; tone: "moss" | "indigo" }) {
  return (
    <div>
      <p className={`text-xs ${tone === "moss" ? "text-moss" : "text-indigo"}`}>{title}</p>
      <p className="mt-1 font-bold">
        {stack.lang}
        <span className="mx-2 text-sub">／</span>
        {stack.base}
      </p>
      {stack.libs.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stack.libs.map((l) => (
            <Tag key={l} tone={tone}>{l}</Tag>
          ))}
        </div>
      )}
    </div>
  );
}

function LevelBar({ level }: { level: SiteType["level"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-sub" title={`難しさ：${levelLabel[level]}`}>
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-1.5 w-3 rounded-sm ${n <= level ? "bg-clay" : "bg-line"}`} />
        ))}
      </span>
      {levelLabel[level]}
    </span>
  );
}

function SiteCard({ site }: { site: SiteType }) {
  return (
    <details className="group rounded-lg border border-line bg-card transition-colors open:border-sub/50">
      <summary className="cursor-pointer px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold leading-snug">{site.name}</h3>
            <p className="mt-1 text-sm text-sub">{site.what}</p>
          </div>
          <span
            aria-hidden
            className="mt-1 shrink-0 font-serif text-sub transition-transform group-open:rotate-45"
          >
            ＋
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
          <LevelBar level={site.level} />
          <span className="text-xs text-sub">{site.render}</span>
          <span className="text-xs text-moss">
            {site.main.lang}・{site.main.base}
          </span>
        </div>
      </summary>

      <div className="space-y-5 border-t border-line px-5 py-5 text-sm">
        <StackBlock title="おすすめの組み合わせ" stack={site.main} tone="moss" />
        {site.alt && <StackBlock title="ほかの選択肢" stack={site.alt} tone="indigo" />}
        <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[5rem_1fr]">
          <dt className="text-sub">公開先</dt>
          <dd>{site.host}</dd>
          <dt className="text-sub">表示方式</dt>
          <dd>{site.render}</dd>
        </dl>
        <p className="rounded-md bg-paper px-4 py-3 leading-relaxed">
          <span className="mr-2 font-bold text-clay">ひとこと</span>
          {site.point}
        </p>
      </div>
    </details>
  );
}

export function SiteTypes() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return siteTypes.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (!words.length) return true;
      const text = [s.name, s.what, s.point, s.main.lang, s.main.base, ...s.main.libs, s.alt?.base ?? "", s.alt?.lang ?? ""]
        .join(" ")
        .toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [cat, q]);

  const grouped = categories
    .map((c) => ({ ...c, items: list.filter((s) => s.category === c.id) }))
    .filter((c) => c.items.length > 0);

  return (
    <section className="mt-24">
      <SectionHead
        id="sites"
        no="四"
        title="作りたいサイト別の組み合わせ"
        lead={
          <>
            {siteTypes.length} 種類のサイトについて、言語・フレームワーク・ライブラリの組み合わせをまとめました。
            カードを開くと、別の選択肢や作るときの注意も読めます。
          </>
        }
      />

      <div className="mb-8 flex flex-col gap-4">
        <SearchBox value={q} onChange={setQ} placeholder="さがす（例：予約、Laravel、動画）" />
        <div className="flex flex-wrap gap-2">
          <Chip active={cat === "all"} onClick={() => setCat("all")}>
            すべて
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </Chip>
          ))}
        </div>
      </div>

      {grouped.length === 0 && <p className="py-10 text-sub">見つかりませんでした。言葉を変えてみてください。</p>}

      <div className="space-y-12">
        {grouped.map((c) => (
          <div key={c.id}>
            <h3 className="mb-4 flex items-baseline gap-3 font-serif text-lg font-bold">
              {c.label}
              <span className="font-sans text-xs font-normal text-sub">{c.items.length} 件</span>
            </h3>
            <div className="grid items-start gap-3 md:grid-cols-2">
              {c.items.map((s) => (
                <SiteCard key={s.name} site={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
