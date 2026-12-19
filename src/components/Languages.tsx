import { languages, sideLabel, type Language } from "../data/languages";
import { RankMark, SectionHead, Tag } from "./parts";

const learnText = ["", "じっくり", "ふつう", "入りやすい"];

function LanguageRow({ lang }: { lang: Language }) {
  return (
    <li className="grid gap-4 border-b border-line py-8 last:border-b-0 md:grid-cols-[13rem_1fr]">
      <div>
        <h3 className="font-serif text-xl font-bold">{lang.name}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sub">
          <RankMark rank={lang.rank} withLabel />
        </div>
        <dl className="mt-3 space-y-1 text-sm text-sub">
          <div className="flex gap-2">
            <dt className="shrink-0">担当</dt>
            <dd className="text-ink">{sideLabel[lang.side]}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0">学び</dt>
            <dd className="text-ink">{learnText[lang.learn]}</dd>
          </div>
        </dl>
      </div>
      <div>
        <p>{lang.summary}</p>
        {lang.note && (
          <p className="mt-3 border-l-2 border-clay pl-3 text-sm text-clay">{lang.note}</p>
        )}
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-sub">向いているもの</p>
            <div className="flex flex-wrap gap-1.5">
              {lang.goodFor.map((g) => (
                <Tag key={g} tone="moss">{g}</Tag>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-sub">よく組み合わせるもの</p>
            <div className="flex flex-wrap gap-1.5">
              {lang.frameworks.map((f) => (
                <Tag key={f}>{f}</Tag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Languages() {
  return (
    <section className="mt-24">
      <SectionHead
        id="languages"
        no="二"
        title="言語をえらぶ"
        lead={
          <>
            Web サイトは「画面（フロント）」と「裏側の処理（サーバー）」でできています。
            フロントは TypeScript 一択に近く、サーバー側は作りたいものやチームの経験で選びます。
          </>
        }
      />
      <ul>
        {languages.map((l) => (
          <LanguageRow key={l.id} lang={l} />
        ))}
      </ul>
    </section>
  );
}
