/** 言語 × 作りたいもの の対応表。組み合わせの地図と一覧表の両方がこのデータから作られます。 */

export type Fit = 3 | 2 | 1; // 3=いちばん向いている 2=向いている 1=作れる

export type MapLang = {
  id: string;
  name: string;
  /** 画面側をどう作るか */
  front: string;
  summary: string;
};

export type Cell = { fw: string[]; fit: Fit };

export type ComboRow = {
  site: string;
  cells: Partial<Record<string, Cell>>;
};

export const fitLabel: Record<Fit, string> = {
  3: "いちばん向いている",
  2: "向いている",
  1: "作れる",
};

export const mapLangs: MapLang[] = [
  {
    id: "ts",
    name: "TypeScript",
    front: "画面もサーバーも TypeScript で書けます",
    summary: "ほぼ全部の種類を一つの言語でまかなえる、いちばん守備範囲の広い選択肢。",
  },
  {
    id: "py",
    name: "Python",
    front: "画面は React / Vue、または htmx で少しずつ動かす",
    summary: "AI・データ・業務システムに強い。管理画面が最初から付く Django が便利。",
  },
  {
    id: "php",
    name: "PHP",
    front: "画面は Blade + Livewire、または Inertia.js + Vue / React",
    summary: "WordPress と Laravel の二本柱。予約・会員・業務システムを手堅く作れる。",
  },
  {
    id: "rb",
    name: "Ruby",
    front: "画面は Hotwire（Turbo / Stimulus）で、JS を書く量を抑える",
    summary: "少人数で素早くサービスを形にしたいときの頼れる相棒。",
  },
  {
    id: "go",
    name: "Go",
    front: "画面は別に React / Vue（Vite）で作り、Go は API に専念",
    summary: "速くて軽いサーバー向き。アクセスの多い API やリアルタイム処理が得意。",
  },
  {
    id: "jvm",
    name: "Java / Kotlin",
    front: "画面は別に React / Vue / Angular で作るのが一般的",
    summary: "大企業・金融など、堅さと長期運用が求められる現場の定番。",
  },
  {
    id: "cs",
    name: "C#",
    front: "Blazor なら画面まで C# で書ける",
    summary: "Microsoft・Azure 環境の業務システムに強い。",
  },
  {
    id: "rs",
    name: "Rust",
    front: "画面は React など。重い処理だけ WebAssembly にする使い方も",
    summary: "性能が最優先の API や、ブラウザで動かす重い処理に。",
  },
  {
    id: "ex",
    name: "Elixir",
    front: "Phoenix LiveView で、JS をほぼ書かずに動く画面が作れる",
    summary: "同時接続とリアルタイムに強い、知る人ぞ知る選択肢。",
  },
];

const c = (fit: Fit, ...fw: string[]): Cell => ({ fit, fw });

export const comboRows: ComboRow[] = [
  {
    site: "LP・ポートフォリオ",
    cells: { ts: c(3, "Astro"), php: c(2, "WordPress"), go: c(2, "Hugo") },
  },
  {
    site: "コーポレートサイト",
    cells: { ts: c(3, "Astro", "Next.js", "Nuxt"), php: c(3, "WordPress"), py: c(1, "Wagtail"), rb: c(1, "Rails") },
  },
  {
    site: "ブログ・メディア",
    cells: { ts: c(3, "Astro", "Next.js"), php: c(3, "WordPress"), py: c(2, "Wagtail"), go: c(2, "Hugo"), rb: c(1, "Rails") },
  },
  {
    site: "ドキュメント",
    cells: { ts: c(3, "Astro Starlight", "VitePress"), py: c(2, "MkDocs"), go: c(2, "Hugo"), rs: c(1, "mdBook") },
  },
  {
    site: "EC サイト",
    cells: { ts: c(3, "Next.js", "Shopify"), php: c(2, "Laravel", "EC-CUBE"), rb: c(2, "Rails"), py: c(1, "Saleor"), jvm: c(1, "Spring Boot") },
  },
  {
    site: "予約サイト",
    cells: { ts: c(3, "Next.js", "Nuxt"), php: c(3, "Laravel"), rb: c(2, "Rails"), py: c(2, "Django"), go: c(1, "Echo") },
  },
  {
    site: "会員制・ファンクラブ",
    cells: { ts: c(3, "Next.js", "Nuxt"), php: c(3, "Laravel"), rb: c(2, "Rails"), py: c(2, "Django") },
  },
  {
    site: "講座プラットフォーム",
    cells: { ts: c(3, "Next.js"), py: c(2, "Django"), php: c(2, "Laravel"), rb: c(2, "Rails"), ex: c(1, "Phoenix") },
  },
  {
    site: "管理画面",
    cells: { ts: c(3, "Vite + React", "Vite + Vue"), py: c(3, "Django Admin"), php: c(3, "Filament"), rb: c(2, "Rails"), cs: c(2, "Blazor"), jvm: c(1, "Spring Boot") },
  },
  {
    site: "SaaS",
    cells: { ts: c(3, "Next.js", "Nuxt"), rb: c(3, "Rails"), go: c(2, "Go API"), php: c(2, "Laravel"), py: c(2, "Django", "FastAPI"), ex: c(2, "Phoenix"), jvm: c(1, "Spring Boot"), cs: c(1, "ASP.NET Core") },
  },
  {
    site: "社内業務システム",
    cells: { py: c(3, "Django"), php: c(3, "Laravel"), cs: c(3, "ASP.NET Core", "Blazor"), jvm: c(2, "Spring Boot"), ts: c(2, "Next.js", "Vite + React"), rb: c(2, "Rails") },
  },
  {
    site: "データ可視化",
    cells: { py: c(3, "Streamlit"), ts: c(3, "Vite + React"), cs: c(1, "Blazor") },
  },
  {
    site: "AI チャット・生成 AI",
    cells: { ts: c(3, "Next.js"), py: c(3, "FastAPI"), go: c(1, "Go API") },
  },
  {
    site: "チャット・リアルタイム",
    cells: { ts: c(3, "Vite + React", "Hono"), ex: c(3, "Phoenix"), go: c(2, "Go API"), php: c(1, "Laravel"), rb: c(1, "Rails"), rs: c(1, "Axum") },
  },
  {
    site: "アクセスの多い API",
    cells: { go: c(3, "Go API"), rs: c(3, "Axum"), jvm: c(2, "Spring Boot"), cs: c(2, "ASP.NET Core"), ts: c(2, "Hono"), ex: c(2, "Phoenix") },
  },
  {
    site: "3D・ブラウザゲーム",
    cells: { ts: c(3, "Three.js", "Phaser"), rs: c(1, "Bevy（Wasm）"), cs: c(1, "Unity WebGL") },
  },
];

/** フレームワークの役割（地図で小さく表示） */
export const fwRole: Record<string, string> = {
  Astro: "静的サイト",
  "Astro Starlight": "ドキュメント",
  VitePress: "ドキュメント",
  "Next.js": "React の全部入り",
  Nuxt: "Vue の全部入り",
  Shopify: "EC サービス",
  "Vite + React": "画面だけ（SPA）",
  "Vite + Vue": "画面だけ（SPA）",
  Hono: "軽い API",
  "Three.js": "3D 描画",
  Phaser: "2D ゲーム",
  WordPress: "CMS",
  Laravel: "全部入り",
  Filament: "管理画面",
  "EC-CUBE": "国産 EC",
  Django: "全部入り",
  "Django Admin": "管理画面",
  FastAPI: "API",
  Streamlit: "分析画面",
  Wagtail: "Django の CMS",
  MkDocs: "ドキュメント",
  Saleor: "EC",
  Rails: "全部入り",
  "Go API": "標準 / Echo / Gin",
  Echo: "API",
  Hugo: "静的サイト",
  "Spring Boot": "全部入り",
  "ASP.NET Core": "全部入り",
  Blazor: "画面も C#",
  "Unity WebGL": "ゲーム",
  Axum: "高速 API",
  mdBook: "ドキュメント",
  "Bevy（Wasm）": "ゲーム",
  Phoenix: "全部入り",
};

/** 選んだ言語について「フレームワーク → 作れるもの」にまとめ直す */
export function groupByFramework(langId: string) {
  const map = new Map<string, { fw: string; best: Fit; sites: { site: string; fit: Fit }[] }>();
  for (const row of comboRows) {
    const cell = row.cells[langId];
    if (!cell) continue;
    for (const fw of cell.fw) {
      const entry = map.get(fw) ?? { fw, best: 1 as Fit, sites: [] };
      entry.sites.push({ site: row.site, fit: cell.fit });
      entry.best = Math.max(entry.best, cell.fit) as Fit;
      map.set(fw, entry);
    }
  }
  return [...map.values()]
    .map((e) => ({ ...e, sites: e.sites.sort((a, b) => b.fit - a.fit) }))
    .sort((a, b) => b.best - a.best || b.sites.length - a.sites.length);
}
