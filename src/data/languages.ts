export type Rank = 1 | 2 | 3;

export type Language = {
  id: string;
  name: string;
  /** フロント / バック / 両方 */
  side: "front" | "back" | "both" | "base";
  rank: Rank;
  learn: Rank; // 学びやすさ 3=やさしい
  summary: string;
  goodFor: string[];
  frameworks: string[];
  note?: string;
};

export const sideLabel: Record<Language["side"], string> = {
  base: "土台",
  front: "フロント",
  back: "サーバー",
  both: "フロント・サーバー両方",
};

export const languages: Language[] = [
  {
    id: "html-css",
    name: "HTML / CSS",
    side: "base",
    rank: 3,
    learn: 3,
    summary:
      "どの道を選んでも必ず通る土台。最近の CSS は入れ子・コンテナクエリ・:has() などが使え、昔よりずっと書きやすくなっています。",
    goodFor: ["すべてのサイト", "LP の作り込み", "アクセシビリティの基礎"],
    frameworks: ["Tailwind CSS", "Sass", "CSS Modules"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    side: "both",
    rank: 3,
    learn: 2,
    summary:
      "今の Web 開発の標準語。JavaScript に「型」を足したもので、エディタの補完が効き、間違いに早く気づけます。フロントもサーバーも一つの言語で書けるのが最大の強み。",
    goodFor: ["ほぼすべての Web サイト・アプリ", "チーム開発", "長く育てるサービス"],
    frameworks: ["React / Next.js", "Vue / Nuxt", "Svelte / SvelteKit", "Astro", "Hono", "NestJS"],
    note: "これから始めるなら、まずこれ一本で十分です。",
  },
  {
    id: "javascript",
    name: "JavaScript",
    side: "both",
    rank: 2,
    learn: 3,
    summary:
      "ブラウザが直接理解する言語。小さな動きを付けるだけなら型なしの JS で十分ですが、規模が大きくなるなら TypeScript に移るのがおすすめです。",
    goodFor: ["静的サイトにちょっとした動き", "WordPress のテーマ", "学習の入口"],
    frameworks: ["Alpine.js", "htmx（HTML 側）", "jQuery（既存サイトの保守）"],
  },
  {
    id: "python",
    name: "Python",
    side: "back",
    rank: 3,
    learn: 3,
    summary:
      "読みやすく、AI・データ分析の道具が圧倒的に揃っている言語。AI を組み込んだサービスや、データを扱う管理画面のサーバー側に強いです。",
    goodFor: ["AI 機能付きサービス", "データ分析ダッシュボード", "業務システム", "API サーバー"],
    frameworks: ["FastAPI", "Django", "Flask", "Streamlit"],
  },
  {
    id: "go",
    name: "Go",
    side: "back",
    rank: 3,
    learn: 2,
    summary:
      "シンプルな文法で、速くて軽いサーバーが書ける言語。アクセスの多い API や、マイクロサービスでよく選ばれます。",
    goodFor: ["高負荷な API", "リアルタイム通信", "SaaS のバックエンド"],
    frameworks: ["標準ライブラリ net/http", "Echo", "Gin", "chi", "connect-go"],
  },
  {
    id: "php",
    name: "PHP",
    side: "back",
    rank: 2,
    learn: 3,
    summary:
      "Web の世界で今も大きなシェアを持つ言語。WordPress と Laravel の存在が大きく、日本では受託開発・中小企業サイトの現場でまだまだ現役です。",
    goodFor: ["WordPress サイト", "中小規模の業務システム", "予約・会員サイト"],
    frameworks: ["Laravel", "WordPress", "Symfony"],
  },
  {
    id: "ruby",
    name: "Ruby",
    side: "back",
    rank: 2,
    learn: 3,
    summary:
      "Rails によって少人数でも早くサービスを形にできる言語。日本生まれで国内の情報も多く、スタートアップの初期開発に根強い人気があります。",
    goodFor: ["スタートアップの MVP", "EC・マッチング", "社内ツール"],
    frameworks: ["Ruby on Rails", "Hotwire（Turbo / Stimulus）", "Sinatra"],
  },
  {
    id: "java-kotlin",
    name: "Java / Kotlin",
    side: "back",
    rank: 2,
    learn: 1,
    summary:
      "大規模・堅牢さが求められる現場の定番。金融・大企業の基幹システムで多く使われます。新しく書くなら Kotlin が書きやすいです。",
    goodFor: ["大企業の業務システム", "金融・保険", "長期運用の大規模サービス"],
    frameworks: ["Spring Boot", "Ktor", "Quarkus"],
  },
  {
    id: "csharp",
    name: "C#",
    side: "both",
    rank: 2,
    learn: 2,
    summary:
      "Microsoft の言語。ASP.NET Core は速く、Azure との相性が抜群。Blazor を使えばフロントまで C# で書けます。",
    goodFor: ["社内システム（Microsoft 環境）", "業務 Web アプリ", "ゲーム関連サービス"],
    frameworks: ["ASP.NET Core", "Blazor"],
  },
  {
    id: "rust",
    name: "Rust",
    side: "both",
    rank: 1,
    learn: 1,
    summary:
      "とにかく速く、安全。学ぶのは大変ですが、画像処理や重い計算をブラウザで動かす（WebAssembly）ときや、超高速な API に向いています。",
    goodFor: ["WebAssembly で重い処理", "高速 API", "開発ツールそのもの"],
    frameworks: ["Axum", "Actix Web", "Leptos", "wasm-bindgen"],
  },
  {
    id: "elixir",
    name: "Elixir",
    side: "back",
    rank: 1,
    learn: 1,
    summary:
      "同時接続に強い言語。Phoenix LiveView を使うと JavaScript をほぼ書かずにリアルタイムな画面が作れます。",
    goodFor: ["チャット", "ライブ配信のコメント", "リアルタイム共同作業"],
    frameworks: ["Phoenix", "Phoenix LiveView"],
  },
  {
    id: "dart",
    name: "Dart",
    side: "front",
    rank: 1,
    learn: 2,
    summary:
      "Flutter の言語。スマホアプリと同じコードで Web 版も出せます。ただし検索に出したい一般的な Web サイトには不向きです。",
    goodFor: ["アプリと共通の Web 版", "社内向けの操作画面"],
    frameworks: ["Flutter Web"],
  },
  {
    id: "sql",
    name: "SQL",
    side: "back",
    rank: 3,
    learn: 2,
    summary:
      "データベースを扱う共通語。どの言語を選んでも、会員・商品・予約などのデータを持つなら必ず出てきます。ORM に任せきりにせず、基本は読めるようにしておくと安心です。",
    goodFor: ["データを保存するすべてのサイト"],
    frameworks: ["PostgreSQL", "MySQL", "SQLite"],
  },
];
