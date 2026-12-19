import { useMemo, useState } from "react";
import { libraryGroups, type Library } from "../data/libraries";
import { Chip, RankMark, SearchBox, SectionHead } from "./parts";

function matches(lib: Library, q: string) {
  if (!q) return true;
  const text = `${lib.name} ${lib.lang} ${lib.desc} ${lib.use}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => text.includes(w));
}

export function Libraries() {
  const [group, setGroup] = useState<string>("all");
  const [q, setQ] = useState("");

  const visible = useMemo(
    () =>
      libraryGroups
        .filter((g) => group === "all" || g.id === group)
        .map((g) => ({ ...g, items: g.items.filter((i) => matches(i, q)) }))
        .filter((g) => g.items.length > 0),
    [group, q],
  );

  const total = libraryGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <section className="mt-24">
      <SectionHead
        id="libraries"
        no="三"
        title="ライブラリ・道具をえらぶ"
        lead={
          <>
            役割ごとに {total} 個を並べました。◎ は「今これを選べばまず困らない定番」、
            ○ は「有力な選択肢」、△ は「用途がはまれば強い」の目安です。
          </>
        }
      />

      <div className="mb-8 flex flex-col gap-4">
        <SearchBox value={q} onChange={setQ} placeholder="名前や用途でさがす（例：Vue 管理画面）" />
        <div className="flex flex-wrap gap-2">
          <Chip active={group === "all"} onClick={() => setGroup("all")}>
            すべて
          </Chip>
          {libraryGroups.map((g) => (
            <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)}>
              {g.title.replace(/（.*?）/, "")}
            </Chip>
          ))}
        </div>
      </div>

      {visible.length === 0 && <p className="py-10 text-sub">見つかりませんでした。言葉を変えてみてください。</p>}

      <div className="space-y-14">
        {visible.map((g) => (
          <div key={g.id}>
            <h3 className="font-serif text-lg font-bold">{g.title}</h3>
            <p className="mt-1 text-sm text-sub">{g.lead}</p>

            <div className="mt-5 overflow-hidden rounded-lg border border-line bg-card">
              {/* 見出し行（広い画面のみ） */}
              <div className="hidden grid-cols-[2.5rem_minmax(10rem,14rem)_1fr_minmax(10rem,15rem)] gap-4 border-b border-line px-5 py-2.5 text-xs text-sub md:grid">
                <span>評価</span>
                <span>名前</span>
                <span>どんなもの</span>
                <span>使いどころ</span>
              </div>
              <ul>
                {g.items.map((lib) => (
                  <li
                    key={lib.name}
                    className="grid gap-1 border-b border-line px-5 py-4 last:border-b-0 md:grid-cols-[2.5rem_minmax(10rem,14rem)_1fr_minmax(10rem,15rem)] md:gap-4"
                  >
                    <span className="hidden pt-0.5 md:block">
                      <RankMark rank={lib.rank} />
                    </span>
                    <div>
                      <p className="font-bold">
                        <span className="mr-1.5 md:hidden">
                          <RankMark rank={lib.rank} />
                        </span>
                        {lib.name}
                      </p>
                      <p className="text-xs text-sub">{lib.lang}</p>
                    </div>
                    <p className="text-[0.95rem]">{lib.desc}</p>
                    <p className="text-sm text-moss">{lib.use}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
