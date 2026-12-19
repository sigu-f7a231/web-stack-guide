import type { Rank } from "./languages";

export type Library = {
  name: string;
  lang: string;
  rank: Rank;
  desc: string;
  use: string;
};

export type LibraryGroup = {
  id: string;
  title: string;
  lead: string;
  items: Library[];
};

export const libraryGroups: LibraryGroup[] = [
  {
    id: "ui",
    title: "画面をつくる UI ライブラリ",
    lead: "画面の部品を組み立てるための土台。ここを決めると、ほかの道具も自然と決まってきます。",
    items: [
      { name: "React", lang: "TypeScript", rank: 3, desc: "最も利用者が多い UI ライブラリ。情報・求人・周辺ツールがいちばん豊富。", use: "迷ったらこれ。アプリ系全般" },
      { name: "Vue", lang: "TypeScript", rank: 3, desc: "HTML に近い書き方で読みやすい。日本の現場でも人気が高い。", use: "管理画面・業務アプリ・中規模サイト" },
      { name: "Svelte", lang: "TypeScript", rank: 2, desc: "書く量が少なく、出来上がるコードも軽い。書いていて気持ちがいい。", use: "個人開発・動きのあるサイト" },
      { name: "Angular", lang: "TypeScript", rank: 2, desc: "必要なものが最初から全部入りの大型フレームワーク。", use: "大企業の大規模業務システム" },
      { name: "Solid", lang: "TypeScript", rank: 1, desc: "React に似た書き方で、さらに高速。", use: "性能重視のアプリ" },
      { name: "Preact", lang: "TypeScript", rank: 1, desc: "React とほぼ同じ使い心地で、わずか数 KB。", use: "軽さが大事な埋め込みウィジェット" },
      { name: "Lit", lang: "TypeScript", rank: 1, desc: "Web Components を作るための小さなライブラリ。", use: "どのフレームワークでも使える部品集" },
      { name: "Alpine.js", lang: "JavaScript", rank: 2, desc: "HTML に属性を書くだけで開閉メニューなどが作れる。", use: "静的サイトや WordPress に少し動きを足す" },
      { name: "htmx", lang: "HTML", rank: 2, desc: "JS をほぼ書かず、サーバーから HTML を差し替えて動かす。", use: "Django・Laravel・Rails と組み合わせる" },
    ],
  },
  {
    id: "meta",
    title: "サイト全体をつくるフレームワーク",
    lead: "ページの振り分け（ルーティング）、表示の速さ、検索エンジン対策までまとめて面倒を見てくれる枠組みです。",
    items: [
      { name: "Next.js", lang: "TypeScript（React）", rank: 3, desc: "React の定番フレームワーク。静的ページもサーバー処理も一つで書ける。", use: "SaaS・EC・メディア・コーポレート" },
      { name: "Nuxt", lang: "TypeScript（Vue）", rank: 3, desc: "Vue 版の Next.js。設定が少なく、すぐ書き始められる。", use: "Vue で作るあらゆるサイト" },
      { name: "Astro", lang: "TypeScript", rank: 3, desc: "基本は HTML を出すだけ、必要な部分だけ JS を動かす。表示がとても速い。", use: "LP・ブログ・ポートフォリオ・ドキュメント" },
      { name: "SvelteKit", lang: "TypeScript（Svelte）", rank: 2, desc: "Svelte の公式フレームワーク。小さく速いアプリ向き。", use: "個人サービス・中規模アプリ" },
      { name: "React Router（旧 Remix）", lang: "TypeScript（React）", rank: 2, desc: "Web 標準のフォームや通信に素直な作り。", use: "フォームが多い業務アプリ" },
      { name: "TanStack Start", lang: "TypeScript（React / Solid）", rank: 2, desc: "型安全なルーティングが魅力の新しめの選択肢。", use: "型をきっちり守りたいアプリ" },
      { name: "Vite（素の SPA）", lang: "TypeScript", rank: 3, desc: "フレームワークなしで React / Vue を動かす最速の開発環境。", use: "ログイン後の管理画面・社内ツール" },
      { name: "Qwik", lang: "TypeScript", rank: 1, desc: "初回表示で JS をほとんど読み込まない独自方式。", use: "表示速度が売上に直結する EC" },
    ],
  },
  {
    id: "style",
    title: "見た目をととのえる（CSS）",
    lead: "デザインをコードに落とすための道具。最近は Tailwind CSS が事実上の標準になりつつあります。",
    items: [
      { name: "Tailwind CSS", lang: "CSS", rank: 3, desc: "クラス名を並べてデザインする方式。デザインがぶれにくい。", use: "ほぼすべてのサイト" },
      { name: "CSS Modules", lang: "CSS", rank: 2, desc: "普通の CSS を部品ごとに閉じ込めて書ける。", use: "素の CSS が好きなチーム" },
      { name: "Sass", lang: "CSS", rank: 2, desc: "変数や入れ子が使える CSS の拡張。既存案件で多い。", use: "制作会社の LP・コーポレート" },
      { name: "UnoCSS", lang: "CSS", rank: 1, desc: "Tailwind に似た書き方で、より自由に拡張できる。", use: "Vue / Nuxt 界隈" },
      { name: "Panda CSS / vanilla-extract", lang: "TypeScript", rank: 1, desc: "TypeScript で型付きのスタイルを書く。", use: "デザインシステムを作る会社" },
    ],
  },
  {
    id: "components",
    title: "UI 部品集（ボタン・ダイアログ・表など）",
    lead: "よく使う部品を一から作らずに済ませるための部品集です。",
    items: [
      { name: "shadcn/ui", lang: "React", rank: 3, desc: "部品のコードを自分のプロジェクトにコピーして使う方式。自由に直せる。", use: "Next.js の管理画面・SaaS" },
      { name: "Radix UI / Base UI", lang: "React", rank: 3, desc: "見た目なし・操作性とアクセシビリティだけを持つ部品。", use: "独自デザインの土台" },
      { name: "Mantine", lang: "React", rank: 2, desc: "部品もフックも全部入り。日付選択なども充実。", use: "社内ツールを早く作る" },
      { name: "MUI", lang: "React", rank: 2, desc: "Google のマテリアルデザインに沿った老舗部品集。", use: "業務アプリ・管理画面" },
      { name: "Chakra UI / Ark UI", lang: "React / Vue / Solid", rank: 1, desc: "扱いやすい API の部品集。Ark UI は複数のフレームワークに対応。", use: "中規模アプリ" },
      { name: "Vuetify", lang: "Vue", rank: 2, desc: "Vue の定番部品集。管理画面の部品が揃っている。", use: "Vue の管理画面" },
      { name: "PrimeVue / Element Plus", lang: "Vue", rank: 2, desc: "表・フォームなど業務向け部品が豊富。", use: "Vue の業務システム" },
      { name: "Nuxt UI", lang: "Vue", rank: 2, desc: "Nuxt 公式の Tailwind ベース部品集。", use: "Nuxt のサービス全般" },
      { name: "daisyUI", lang: "CSS（Tailwind）", rank: 2, desc: "Tailwind にクラス一つで部品を足せる。どのフレームワークでも使える。", use: "個人開発・試作" },
      { name: "Headless UI", lang: "React / Vue", rank: 1, desc: "Tailwind 公式の見た目なし部品。", use: "Tailwind で独自 UI" },
    ],
  },
  {
    id: "data",
    title: "データ取得・状態管理",
    lead: "サーバーからデータを取ってくる、画面の状態を覚えておく、といった裏方の仕事を受け持ちます。",
    items: [
      { name: "TanStack Query", lang: "TypeScript", rank: 3, desc: "API 通信のキャッシュ・再取得・読み込み表示をまとめて管理。", use: "API を叩くすべてのアプリ" },
      { name: "Zustand", lang: "React", rank: 3, desc: "とても小さく分かりやすい状態管理。", use: "React アプリ全般" },
      { name: "Pinia", lang: "Vue", rank: 3, desc: "Vue 公式の状態管理。", use: "Vue アプリ全般" },
      { name: "Jotai", lang: "React", rank: 2, desc: "小さな単位で状態を持つ方式。", use: "画面が細かく分かれたアプリ" },
      { name: "Redux Toolkit", lang: "React", rank: 1, desc: "昔からの定番。大規模な既存案件で多い。", use: "既存の大規模アプリの保守" },
      { name: "SWR", lang: "React", rank: 2, desc: "Vercel 製の軽量なデータ取得フック。", use: "Next.js の小〜中規模アプリ" },
      { name: "tRPC / oRPC", lang: "TypeScript", rank: 2, desc: "サーバーの関数を型付きのまま画面から呼べる。", use: "フロントもサーバーも TS のとき" },
      { name: "GraphQL（Apollo / urql）", lang: "TypeScript", rank: 1, desc: "必要なデータだけを問い合わせる API 形式。", use: "画面の種類が多い大きなサービス" },
    ],
  },
  {
    id: "form",
    title: "フォームと入力チェック",
    lead: "問い合わせ・会員登録・決済など、入力を受け付ける場面の必需品です。",
    items: [
      { name: "Zod", lang: "TypeScript", rank: 3, desc: "入力の形を定義し、チェックと型を同時に得られる。", use: "フォーム・API の入力検証" },
      { name: "Valibot", lang: "TypeScript", rank: 2, desc: "Zod に似ていて、より軽い。", use: "軽さを重視する画面" },
      { name: "React Hook Form", lang: "React", rank: 3, desc: "入力のたびに画面を描き直さない、軽快なフォーム管理。", use: "React のフォーム全般" },
      { name: "TanStack Form", lang: "TypeScript", rank: 2, desc: "型安全で、React 以外にも対応したフォーム管理。", use: "複雑なフォーム" },
      { name: "VeeValidate", lang: "Vue", rank: 2, desc: "Vue の定番フォーム検証。", use: "Vue のフォーム" },
      { name: "Conform", lang: "React", rank: 1, desc: "サーバー側処理と相性のよいフォーム管理。", use: "Next.js / React Router のフォーム" },
    ],
  },
  {
    id: "motion",
    title: "動き・アニメーション・3D",
    lead: "LP やアーティストサイトで印象を作る道具。使いすぎると疲れるので、ほどほどが一番です。",
    items: [
      { name: "Motion（旧 Framer Motion）", lang: "React / JS", rank: 3, desc: "宣言的に書ける滑らかなアニメーション。", use: "UI の出入り・ページ遷移" },
      { name: "GSAP", lang: "JavaScript", rank: 3, desc: "細かいタイミング制御ができる、演出の王道。スクロール連動も得意。", use: "LP・ブランドサイト・アーティストサイト" },
      { name: "Lenis", lang: "JavaScript", rank: 2, desc: "スクロールをなめらかにする小さなライブラリ。", use: "世界観を見せたいサイト" },
      { name: "Three.js", lang: "JavaScript", rank: 2, desc: "ブラウザで 3D を描く定番。", use: "3D 演出・製品ビューア" },
      { name: "React Three Fiber", lang: "React", rank: 2, desc: "Three.js を React の部品として書ける。", use: "React で 3D" },
      { name: "Lottie", lang: "JavaScript", rank: 2, desc: "After Effects の動きをそのまま Web で再生。", use: "アイコンやイラストの動き" },
      { name: "View Transitions API", lang: "ブラウザ標準", rank: 2, desc: "ライブラリなしでページ切り替えをなめらかにできる。", use: "Astro・MPA のページ遷移" },
    ],
  },
  {
    id: "backend",
    title: "サーバー（API）をつくる",
    lead: "ログイン・保存・決済などの処理を受け持つ側。言語ごとに定番があります。",
    items: [
      { name: "Hono", lang: "TypeScript", rank: 3, desc: "小さく速い。Cloudflare・Node・Bun などどこでも動く。", use: "API・エッジで動くサーバー" },
      { name: "NestJS", lang: "TypeScript", rank: 2, desc: "きっちりした構成の大型フレームワーク。", use: "チームで作る大きめの API" },
      { name: "Fastify / Express", lang: "TypeScript", rank: 2, desc: "Node.js の定番。Express は情報量、Fastify は速さ。", use: "Node.js の API 全般" },
      { name: "Elysia", lang: "TypeScript（Bun）", rank: 1, desc: "Bun 向けの高速で型安全なフレームワーク。", use: "Bun で作る API" },
      { name: "FastAPI", lang: "Python", rank: 3, desc: "型ヒントから API と説明書が自動で作られる。AI 系と相性抜群。", use: "AI 機能・データ API" },
      { name: "Django", lang: "Python", rank: 3, desc: "管理画面まで最初から付いてくる全部入り。", use: "メディア・業務システム・会員サイト" },
      { name: "Laravel", lang: "PHP", rank: 3, desc: "PHP の定番。認証・決済・キューなど何でも揃う。", use: "予約・EC・業務システム" },
      { name: "Ruby on Rails", lang: "Ruby", rank: 3, desc: "少人数で素早くサービスを作れる。", use: "MVP・マッチング・EC" },
      { name: "Go 標準 / Echo / Gin", lang: "Go", rank: 3, desc: "シンプルで速い API が書ける。", use: "高負荷な API・マイクロサービス" },
      { name: "Spring Boot", lang: "Java / Kotlin", rank: 2, desc: "企業システムの定番。", use: "金融・大規模業務" },
      { name: "ASP.NET Core", lang: "C#", rank: 2, desc: "高速で、Azure と相性がよい。", use: "Microsoft 環境の業務システム" },
      { name: "Axum", lang: "Rust", rank: 1, desc: "Rust の型安全で高速なサーバー。", use: "性能が最優先の API" },
      { name: "Phoenix", lang: "Elixir", rank: 1, desc: "同時接続とリアルタイムに強い。", use: "チャット・ライブ機能" },
    ],
  },
  {
    id: "db",
    title: "データベース・BaaS",
    lead: "データを保存する場所と、それを扱う道具。BaaS を使うとサーバーを自分で書かずに済みます。",
    items: [
      { name: "PostgreSQL", lang: "SQL", rank: 3, desc: "迷ったらこれ。機能が多く信頼性も高い。", use: "ほぼすべてのサービス" },
      { name: "MySQL", lang: "SQL", rank: 2, desc: "長く使われてきた定番。PHP 系の現場で多い。", use: "WordPress・Laravel" },
      { name: "SQLite / Turso", lang: "SQL", rank: 2, desc: "ファイル一つで動く軽いデータベース。", use: "小規模サービス・個人開発" },
      { name: "Drizzle ORM", lang: "TypeScript", rank: 3, desc: "SQL に近い書き方で型安全。軽くてエッジでも動く。", use: "TS のサーバー全般" },
      { name: "Prisma", lang: "TypeScript", rank: 3, desc: "スキーマを書くと型付きのデータ操作が手に入る。", use: "TS のサーバー全般" },
      { name: "Supabase", lang: "TypeScript ほか", rank: 3, desc: "PostgreSQL・認証・ストレージがまとめて使える BaaS。", use: "個人開発〜スタートアップ" },
      { name: "Firebase", lang: "TypeScript ほか", rank: 2, desc: "Google の BaaS。リアルタイム同期が得意。", use: "チャット・小さなアプリ" },
      { name: "Convex", lang: "TypeScript", rank: 1, desc: "データベースとサーバー関数が一体のリアルタイム BaaS。", use: "共同編集・リアルタイムアプリ" },
      { name: "Redis / Valkey", lang: "—", rank: 2, desc: "超高速な一時保存。キャッシュやランキングに。", use: "高負荷サービスの補助" },
    ],
  },
  {
    id: "auth",
    title: "ログイン・認証",
    lead: "自前で作ると危ない部分なので、実績のある道具に任せるのが基本です。",
    items: [
      { name: "Better Auth", lang: "TypeScript", rank: 3, desc: "自分のデータベースに会員情報を持てる、TS の認証ライブラリ。", use: "Next.js / Nuxt / Hono の会員機能" },
      { name: "Auth.js", lang: "TypeScript", rank: 2, desc: "Google・GitHub などのログインを簡単に。", use: "SNS ログイン" },
      { name: "Clerk", lang: "TypeScript", rank: 2, desc: "ログイン画面ごと提供される認証サービス。", use: "早く作りたい SaaS" },
      { name: "Supabase Auth / Firebase Auth", lang: "—", rank: 2, desc: "BaaS 付属の認証。", use: "BaaS を使うとき" },
      { name: "各言語の標準（Laravel Breeze / Django auth / Devise）", lang: "PHP / Python / Ruby", rank: 3, desc: "フレームワーク公式の認証。", use: "サーバー側フレームワークを使うとき" },
    ],
  },
  {
    id: "cms",
    title: "CMS（記事・お知らせの更新）",
    lead: "エンジニア以外の人がサイトを更新できるようにする仕組みです。",
    items: [
      { name: "microCMS", lang: "API", rank: 3, desc: "日本製のヘッドレス CMS。管理画面が日本語で分かりやすい。", use: "国内のコーポレート・お知らせ" },
      { name: "WordPress", lang: "PHP", rank: 3, desc: "世界でいちばん使われている CMS。ヘッドレスでも使える。", use: "ブログ・メディア・中小企業サイト" },
      { name: "Payload CMS", lang: "TypeScript", rank: 2, desc: "Next.js の中に組み込める、TS 製の CMS。", use: "Next.js のサイト" },
      { name: "Sanity", lang: "TypeScript", rank: 2, desc: "編集画面を自由に作り込める。", use: "メディア・ブランドサイト" },
      { name: "Contentful", lang: "API", rank: 2, desc: "大企業での導入が多い老舗ヘッドレス CMS。", use: "多言語・大規模サイト" },
      { name: "Strapi", lang: "TypeScript", rank: 2, desc: "自分のサーバーで動かせるヘッドレス CMS。", use: "データを手元に置きたいとき" },
      { name: "Keystatic / Markdown", lang: "TypeScript", rank: 2, desc: "Git の中に記事を置く方式。サーバー不要。", use: "個人ブログ・ドキュメント" },
      { name: "Shopify", lang: "Liquid / API", rank: 3, desc: "EC 専用のサービス。商品管理・決済まで一式。", use: "ネットショップ" },
    ],
  },
  {
    id: "features",
    title: "機能ごとの便利な道具",
    lead: "サイトの種類によって必要になる、個別の機能の定番です。",
    items: [
      { name: "Stripe", lang: "API", rank: 3, desc: "クレジットカード・サブスク決済の定番。", use: "EC・有料講座・SaaS" },
      { name: "Resend + React Email", lang: "TypeScript", rank: 2, desc: "メール送信とメールのデザインをコードで。", use: "会員登録・通知メール" },
      { name: "TanStack Table / AG Grid", lang: "TypeScript", rank: 3, desc: "並べ替え・絞り込みができる表。", use: "管理画面の一覧" },
      { name: "Recharts / ECharts / Chart.js", lang: "TypeScript", rank: 3, desc: "グラフを描く。", use: "ダッシュボード" },
      { name: "FullCalendar", lang: "TypeScript", rank: 2, desc: "予定表・予約カレンダー。", use: "予約サイト・スケジュール管理" },
      { name: "MapLibre / Leaflet", lang: "TypeScript", rank: 2, desc: "地図を表示する。", use: "店舗検索・不動産・旅行" },
      { name: "Mux / Cloudflare Stream", lang: "API", rank: 2, desc: "動画のアップロードと配信を任せられる。", use: "講座・動画配信" },
      { name: "Socket.IO / Liveblocks / PartyKit", lang: "TypeScript", rank: 2, desc: "リアルタイム通信・共同編集。", use: "チャット・共同作業" },
      { name: "Tiptap / Lexical", lang: "TypeScript", rank: 2, desc: "記事を書くエディタを作る。", use: "ブログ投稿・ドキュメント" },
      { name: "Algolia / Meilisearch / Pagefind", lang: "—", rank: 2, desc: "サイト内検索。Pagefind は静的サイトでも使える。", use: "EC・メディア・ドキュメント" },
      { name: "i18next / next-intl / vue-i18n", lang: "TypeScript", rank: 2, desc: "多言語対応。", use: "海外向けサイト" },
      { name: "Vercel AI SDK", lang: "TypeScript", rank: 3, desc: "AI チャットや生成機能を画面に組み込む。", use: "AI 機能付きサービス" },
    ],
  },
  {
    id: "tooling",
    title: "開発・テスト・公開の道具",
    lead: "書く・確かめる・世に出す、の流れを支える道具です。",
    items: [
      { name: "Vite", lang: "—", rank: 3, desc: "保存した瞬間に画面に反映される、速い開発サーバー兼ビルド。", use: "ほぼすべてのフロント開発" },
      { name: "pnpm / Bun", lang: "—", rank: 3, desc: "速いパッケージ管理。Bun は実行環境も兼ねる。", use: "プロジェクトの土台" },
      { name: "Biome / ESLint + Prettier", lang: "—", rank: 3, desc: "コードの書き方をそろえ、ミスを見つける。", use: "すべてのプロジェクト" },
      { name: "Vitest", lang: "TypeScript", rank: 3, desc: "Vite と同じ設定で動く速いテスト。", use: "関数・部品のテスト" },
      { name: "Playwright", lang: "TypeScript", rank: 3, desc: "本物のブラウザを動かして画面をテスト。", use: "ログイン・購入など大事な流れ" },
      { name: "Storybook", lang: "TypeScript", rank: 2, desc: "部品を一つずつ並べて確認できるカタログ。", use: "デザインシステム・チーム開発" },
      { name: "Vercel", lang: "—", rank: 3, desc: "Next.js の公開先として最も手軽。", use: "Next.js・Nuxt・Astro" },
      { name: "Cloudflare（Pages / Workers）", lang: "—", rank: 3, desc: "世界中で速く、無料枠も大きい。", use: "静的サイト・Hono の API" },
      { name: "Netlify", lang: "—", rank: 2, desc: "静的サイトとフォームが手軽。", use: "LP・ポートフォリオ" },
      { name: "Render / Fly.io / Railway", lang: "—", rank: 2, desc: "サーバーやデータベースを手軽に動かせる。", use: "Django・Rails・Laravel・Go" },
    ],
  },
];
