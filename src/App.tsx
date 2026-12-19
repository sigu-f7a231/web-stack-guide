import { ComboMap } from "./components/ComboMap";
import { Languages } from "./components/Languages";
import { Libraries } from "./components/Libraries";
import { SectionHead, ThemeToggle } from "./components/parts";
import { SiteTypes } from "./components/SiteTypes";

const nav = [
  { href: "#map", label: "地図" },
  { href: "#languages", label: "言語" },
  { href: "#libraries", label: "道具" },
  { href: "#sites", label: "サイト別" },
  { href: "#guide", label: "早見表" },
];

const paths = [
  {
    title: "見せるサイト",
    examples: "LP・ポートフォリオ・コーポレート・ブログ",
    stack: "TypeScript + Astro + Tailwind CSS",
    why: "ほぼ HTML だけを届けるので、とにかく速くて壊れにくい。更新は microCMS などで。",
  },
  {
    title: "使うアプリ",
    examples: "SaaS・EC・講座・予約・会員サイト",
    stack: "TypeScript + Next.js（React）または Nuxt（Vue）",
    why: "画面もサーバー処理も一つの言語で。情報量も部品も一番多い組み合わせです。",
  },
  {
    title: "裏側の画面",
    examples: "管理画面・ダッシュボード・社内ツール",
    stack: "TypeScript + Vite + React + shadcn/ui",
    why: "検索に出す必要がないので、シンプルな SPA で十分。表とフォームの部品が豊富です。",
  },
];

const guide: [string, string, string][] = [
  ["はじめて Web サイトを作る", "HTML / CSS → TypeScript", "Astro + Tailwind CSS"],
  ["React を学んで仕事にしたい", "TypeScript", "React → Next.js、shadcn/ui、TanStack Query"],
  ["読みやすさ重視・Vue が好き", "TypeScript", "Vue → Nuxt、Pinia、Nuxt UI"],
  ["とにかく速く・小さく作りたい", "TypeScript", "Svelte / SvelteKit"],
  ["AI を使ったサービスを作る", "TypeScript / Python", "Next.js + Vercel AI SDK、または FastAPI"],
  ["WordPress 案件が多い制作会社", "PHP / JavaScript", "WordPress（必要ならヘッドレス + Astro）"],
  ["少人数で早くサービスを出したい", "Ruby / PHP / TypeScript", "Rails、Laravel、Next.js + Supabase"],
  ["アクセスが非常に多い API", "Go / Rust", "Go 標準ライブラリ・Echo、Axum"],
  ["大企業の業務システム", "Java / Kotlin / C#", "Spring Boot、ASP.NET Core"],
  ["チャットなどリアルタイム", "TypeScript / Elixir", "Supabase Realtime・PartyKit、Phoenix"],
];

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-serif text-[0.95rem] font-bold tracking-wider">
            Web をつくる道具帖
          </a>
          <nav className="flex items-center gap-4 text-sm text-sub sm:gap-6">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hidden transition-colors hover:text-ink sm:inline">
                {n.label}
              </a>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-24">
        {/* はじめに */}
        <section className="pt-16 sm:pt-24">
          <p className="text-sm text-sub">2026 年冬 版</p>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-snug sm:text-[2.6rem] sm:leading-snug">
            何で作ればいいか、
            <br />
            迷ったときの道具帖。
          </h1>
          <p className="mt-6 max-w-2xl text-[1.02rem] text-sub">
            Web サイトを作る言語やライブラリは、増えすぎて選ぶだけで疲れてしまいます。
            ここでは今の定番と、作りたいサイトごとのおすすめの組み合わせを、なるべく平たい言葉でまとめました。
            正解は一つではないので、気になるところから拾い読みしてください。
          </p>

          <div className="mt-14">
            <h2 className="font-serif text-lg font-bold">まず結論から</h2>
            <p className="mt-1 text-sm text-sub">言語は TypeScript を軸に。あとは作るものの性格で三つに分かれます。</p>
            <ol className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
              {paths.map((p, i) => (
                <li key={p.title} className="bg-card p-6">
                  <p className="font-serif text-sm text-clay">{["その一", "その二", "その三"][i]}</p>
                  <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-xs text-sub">{p.examples}</p>
                  <p className="mt-4 font-bold text-moss">{p.stack}</p>
                  <p className="mt-2 text-sm text-sub">{p.why}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ComboMap />
        <Languages />
        <Libraries />
        <SiteTypes />

        {/* 早見表 */}
        <section className="mt-24">
          <SectionHead
            id="guide"
            no="五"
            title="迷ったときの早見表"
            lead="自分の状況に近い行を探してみてください。左から順に読むと、そのまま選び方になります。"
          />
          <div className="overflow-x-auto rounded-lg border border-line bg-card">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="border-b border-line text-xs text-sub">
                <tr>
                  <th className="px-5 py-3 font-normal">こんなとき</th>
                  <th className="px-5 py-3 font-normal">言語</th>
                  <th className="px-5 py-3 font-normal">フレームワーク・道具</th>
                </tr>
              </thead>
              <tbody>
                {guide.map(([when, lang, tools]) => (
                  <tr key={when} className="border-b border-line last:border-b-0">
                    <td className="px-5 py-3.5">{when}</td>
                    <td className="px-5 py-3.5 text-sub">{lang}</td>
                    <td className="px-5 py-3.5 text-moss">{tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-8 text-sm md:grid-cols-2">
            <div>
              <h3 className="font-serif text-base font-bold">選ぶときに大事なこと</h3>
              <ul className="mt-3 space-y-2 text-sub">
                <li>・新しさより「情報が多いか」。困ったときに調べて答えが出る道具が一番です。</li>
                <li>・決済・認証・動画配信は自作しない。専門のサービスに任せると安全で早い。</li>
                <li>・最初から分けすぎない。一つの言語・一つのリポジトリで始めて、困ってから分ける。</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold">学ぶ順番の一例</h3>
              <ol className="mt-3 space-y-2 text-sub">
                <li>1. HTML / CSS でリンク集やポートフォリオを作る</li>
                <li>2. TypeScript と Tailwind CSS を覚えて Astro でブログを作る</li>
                <li>3. React か Vue を選び、管理画面風の小さなアプリを作る</li>
                <li>4. Next.js / Nuxt とデータベースで、ログイン付きのサービスを作る</li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-8 text-xs text-sub sm:flex-row sm:justify-between">
          <p>Web をつくる道具帖 — TypeScript と Tailwind CSS で作っています。</p>
          <p>評価は 2026 年 12 月時点の目安です。</p>
        </div>
      </footer>
    </div>
  );
}
