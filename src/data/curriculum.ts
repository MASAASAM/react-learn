import type { CurriculumModule } from '../types/learning';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'setup',
    orderNumber: '01',
    title: '環境構築とインストール',
    shortTitle: '環境構築',
    description:
      'Node.js 26 LTS の導入から Vite 8 による React + TypeScript プロジェクト作成、tsconfig.json / tsconfig.app.json / tsconfig.node.json の3ファイル構成と VS Code・Linter 設定までを習得します。',
    sections: [
      {
        id: 'setup-nodejs',
        moduleId: 'setup',
        orderLabel: '1.1',
        title: 'Node.js・バージョン管理とパッケージマネージャ',
        summary:
          'React開発の土台となる最新の Node.js Active LTS（Node.js 26）の導入方法・リリーススケジュール、および npm / pnpm / yarn の違いを学びます。',
        level: '初級',
        estimatedMinutes: 10,
        concepts: [
          {
            heading: 'なぜ Node.js が必要なのか・最新 LTS の選び方',
            body: 'React自体はブラウザで動くJavaScriptライブラリですが、JSXやTypeScriptの変換、開発サーバーの起動、npmパッケージの管理にはローカルのNode.jsランタイムを使用します。新規プロジェクトでは最新の Active LTS を選ぶのが原則です。',
            points: [
              '最新の Active LTS は Node.js 26（Lithium / 2026年10月〜2029年4月サポート・npm 11 同梱）です。新規開発では v26 LTS を導入しましょう',
              'Node.js 24 は Maintenance LTS、Node.js 22 は 2027年4月末でサポート終了（EOL）予定です。Node.js 20 以前はすでに EOL のため利用を避けてください',
              'Node.js 27 以降は年1回メジャーリリース（毎年4月安定版・10月 Active LTS 昇格、偶数/奇数の区別を廃止し全ラインが 30ヶ月 Active LTS / 計36ヶ月サポート）へ移行しています',
              '複数プロジェクトを行き来する場合は fnm や nvm でバージョンを切り替えられるようにし、node -v / npm -v で確認します',
            ],
          },
          {
            heading: 'npm / pnpm / yarn の選び方（Node.js 25+ の Corepack 変更点）',
            body: 'Node.jsを入れると標準で npm（Node.js 26 では npm 11系）が付属します。実務では高速かつ省容量な pnpm も広く採用されていますが、Node.js 25 以降では Corepack が標準同梱されなくなった点に注意が必要です。',
            points: [
              'npm: Node.js 標準搭載（v11系）。追加インストール不要で最も情報が豊富',
              'pnpm: ハードリンクで依存パッケージを共有し高速・省容量。Node.js 26 では npm install -g pnpm（または単独インストーラ）で導入するのが推奨です',
              'yarn: 既存プロジェクトやモノレポ運用で採用例あり。Corepack を使う場合は npm install -g corepack で別途導入します',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'terminal',
            language: 'bash',
            caption: 'Node.js 26 Active LTS の確認と pnpm の導入手順（Node.js 25+ 対応）',
            code: `# 1. Node.js (Active LTS) と npm のバージョン確認
node -v   # 例: v26.15.1 (Active LTS / Lithium)
npm -v    # 例: 11.x

# 2. pnpm を使う場合（Node.js 25+ では corepack が標準非同梱のため直接導入）
npm install -g pnpm
pnpm -v

# （Corepack 経由で管理したい場合は別途インストール）
# npm install -g corepack && corepack enable`,
          },
        ],
        bestPractices: [
          'プロジェクトルートに .nvmrc（例: 26）や package.json の engines / packageManager フィールドを用意するとチーム間で環境を統一できます。',
          '1つのプロジェクト内で npm と pnpm を混在させず、ロックファイル（package-lock.json / pnpm-lock.yaml）を1種類に保ちましょう。',
        ],
        tryInEditorTitle: '環境チェックリストコンポーネント',
        tryInEditorCode: `import React, { useState } from 'react';

interface SetupItem {
  id: string;
  name: string;
  command: string;
  checked: boolean;
}

export default function App() {
  const [items, setItems] = useState<SetupItem[]>([
    { id: 'node', name: 'Node.js 26 Active LTS (最低 v24 LTS 以上)', command: 'node -v', checked: true },
    { id: 'pkg', name: 'npm (v11系) または pnpm', command: 'npm -v', checked: false },
    { id: 'git', name: 'Git の導入', command: 'git --version', checked: false },
    { id: 'vscode', name: 'VS Code + ESLint 拡張機能', command: 'code -v', checked: false },
  ]);

  const toggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const doneCount = items.filter((i) => i.checked).length;

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-bold text-slate-900">開発環境チェックリスト</h2>
        <span className="text-sm font-mono text-sky-700">
          {doneCount} / {items.length} 完了
        </span>
      </div>
      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
        {items.map((item) => (
          <li key={item.id} className="p-3 flex items-center justify-between gap-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggle(item.id)}
                className="w-4 h-4 accent-sky-600"
              />
              <span className={item.checked ? 'line-through text-slate-400 text-sm' : 'text-slate-800 text-sm font-medium'}>
                {item.name}
              </span>
            </label>
            <code className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
              {item.command}
            </code>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-setup-nodejs',
          question:
            'React の新規開発環境を構築する際、Node.js のバージョンとして推奨されるのはどれですか？',
          options: [
            '最新の実験的 Alpha / ナイトリービルド',
            'Active LTS（長期サポート版：Node.js 26 LTS など）',
            'Node.js はブラウザアプリなので不要',
            'すでにサポート終了（EOL）した Node.js 20 以前',
          ],
          correctIndex: 1,
          explanation:
            'Active LTS（現在は Node.js 26 LTS）は長期のセキュリティ修正と安定性が保証されており、Vite 8 や Next.js 16 などの主要ツールも現役 LTS を基準にサポートしています。',
        },
      },
      {
        id: 'setup-vite',
        moduleId: 'setup',
        orderLabel: '1.2',
        title: 'Vite 8 による React + TypeScript プロジェクト作成',
        summary:
          '現代の React SPA 開発の標準ツール Vite 8（Rolldown ベース）でプロジェクトを作成し、3つの tsconfig ファイルを含む最新ディレクトリ構成を理解します。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: 'create-react-app ではなく Vite 8 を使う理由',
            body: 'かつて使われていた Create React App (CRA) は現在非推奨です。Vite 8 は Rust 製の次世代バンドラ Rolldown を採用しており、開発サーバーの起動・HMR・本番ビルドのすべてが高速に完了します。',
          },
          {
            heading: 'react-ts テンプレートで生成される主要ファイル',
            body: 'Vite の react-ts テンプレートでは、ブラウザ実行コード（src/）と Node.js 実行コード（vite.config.ts）の型環境を分離するため、tsconfig が3ファイルに分かれています。',
            points: [
              'index.html: アプリの入り口となるHTML。<div id="root"></div> に React が描画される',
              'src/main.tsx / src/App.tsx: createRoot でマウントするエントリーポイントとルートコンポーネント',
              'tsconfig.json: Project References のルート定義のみを記述（"files": [] と references のみ。compilerOptions は直接書かない）',
              'tsconfig.app.json: src/ 配下の React フロントエンド用 TypeScript 設定（DOM 型・vite/client・erasableSyntaxOnly など）',
              'tsconfig.node.json: vite.config.ts など Node.js 側設定ファイル用の TypeScript 設定',
              'vite.config.ts / .oxlintrc.json: Vite 8（@vitejs/plugin-react は Oxc ベース）設定と標準リンター Oxlint 設定',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'terminal',
            language: 'bash',
            caption: 'Vite で React + TypeScript アプリを作成して起動する',
            code: `# プロジェクト作成（react-ts テンプレートを指定）
npm create vite@latest my-react-app -- --template react-ts

# ディレクトリ移動 & 依存関係インストール
cd my-react-app
npm install

# 開発サーバーを起動（デフォルト: http://localhost:5173）
npm run dev`,
          },
          {
            filename: 'src/main.tsx',
            language: 'tsx',
            caption: 'React 19 のエントリーポイント構成',
            code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
          },
        ],
        bestPractices: [
          '開発時は StrictMode を有効にしたままにしておくと、副作用のクリーンアップ漏れや非推奨APIの検出に役立ちます。',
          '本番公開時は npm run build を実行し、dist フォルダに出力された最適化済みアセットをデプロイします。',
        ],
        tryInEditorTitle: 'Vite プロジェクト構成ビューア',
        tryInEditorCode: `import React, { useState } from 'react';

interface FileNode {
  path: string;
  role: string;
}

const FILES: FileNode[] = [
  { path: 'index.html', role: 'HTMLのエントリーポイント。<div id="root"> を定義します。' },
  { path: 'src/main.tsx', role: 'React 19 の createRoot() で DOM へアプリを描画します。' },
  { path: 'src/App.tsx', role: 'ルートコンポーネント。ページや状態管理の起点です。' },
  { path: 'tsconfig.json', role: 'Project References のルート。tsconfig.app.json と tsconfig.node.json を参照するのみで、compilerOptions は書きません。' },
  { path: 'tsconfig.app.json', role: 'src/ 配下の React アプリ用コンパイラ設定（DOM型・JSX・erasableSyntaxOnly 等）を記述します。' },
  { path: 'tsconfig.node.json', role: 'vite.config.ts など Node.js 実行ファイル向けの型設定（types: ["node"] 等）を記述します。' },
  { path: 'vite.config.ts', role: 'Vite 8 のプラグイン・プロキシ・ビルド設定を記述します。' },
  { path: '.oxlintrc.json', role: 'Vite 8 公式テンプレート標準の高速リンター Oxlint 設定（react / typescript / oxc プラグイン）。' },
  { path: 'package.json', role: '依存ライブラリと dev / build（tsc -b && vite build） / lint（oxlint）スクリプトを管理します。' },
];

export default function App() {
  const [selected, setSelected] = useState<FileNode>(FILES[0]);

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">Vite + React ファイル構成</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 bg-white">
          {FILES.map((file) => (
            <button
              key={file.path}
              onClick={() => setSelected(file)}
              className={\`w-full text-left px-3 py-2.5 text-xs font-mono transition-colors \${
                selected.path === file.path
                  ? 'bg-sky-50 text-sky-800 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }\`}
            >
              {file.path}
            </button>
          ))}
        </div>
        <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
          <div className="text-xs font-mono text-sky-700 mb-1">{selected.path}</div>
          <p className="text-sm text-slate-700 leading-relaxed">{selected.role}</p>
        </div>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-setup-vite',
          question:
            'Vite の React + TypeScript プロジェクトで、ブラウザ画面のルートDOM要素（#root）へ React をマウントしているファイルは通常どれですか？',
          options: [
            'vite.config.ts',
            'src/main.tsx',
            'package.json',
            'tsconfig.json',
          ],
          correctIndex: 1,
          explanation:
            'src/main.tsx が document.getElementById("root") を取得し、createRoot(...).render(<App />) で React ツリーを描画します。',
        },
      },
      {
        id: 'setup-editor',
        moduleId: 'setup',
        orderLabel: '1.3',
        title: 'tsconfig.app.json 構成（Project References）と VS Code・Linter 設定',
        summary:
          'Vite の3ファイル分割構成（tsconfig.json / tsconfig.app.json / tsconfig.node.json）と TypeScript 6/7 の最新仕様、および ESLint Flat Config / Biome 等の開発環境を学びます。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: '重要: Vite では compilerOptions を tsconfig.json に直接書かない',
            body: '現在の Vite（react-ts テンプレート）は TypeScript の Project References（プロジェクト参照）を標準採用しています。ルートの tsconfig.json には "files": [] と "references" だけを書き、実際の React アプリ用の compilerOptions は tsconfig.app.json に、vite.config.ts などの Node 側設定は tsconfig.node.json に分離するのが標準です。',
            points: [
              'tsconfig.json: ルートの参照ハブ専用（"files": [] と references のみ）。ここに compilerOptions を書くと、ブラウザコードと Node コードの型（DOM vs node）が混ざる原因になる',
              'tsconfig.app.json: src/ 配下のフロントエンド用。DOM 型や "types": ["vite/client"]、"jsx": "react-jsx" を定義する',
              'tsconfig.node.json: vite.config.ts などの設定ファイル用。"types": ["node"] と Node ESM 解決を定義する',
              'ビルドコマンドは "tsc -b && vite build"（-b は Project References 全体をビルド・型検証するフラグ）を使う',
            ],
          },
          {
            heading: 'tsconfig.app.json の最新オプションと TypeScript 6 / 7 のデフォルト変更',
            body: 'TypeScript 6.0 / 7.0（Go 製ネイティブコンパイラ tsgo 世代）では "strict": true や ESM 前提の "module": "esnext" がデフォルトで有効になり、レガシー設定（target: "es5"・baseUrl・moduleResolution: "node" 等）は廃止されました。現在の tsconfig.app.json で本当に意識すべきオプションは次の通りです。',
            points: [
              'erasableSyntaxOnly: true — Vite 8 や Node.js 標準の「型消去（Type Stripping）」と整合させる重要設定。enum や namespace、クラス引数プロパティなどコード生成を伴う TS 独自構文を禁止し、as const やユニオン型を促す',
              'verbatimModuleSyntax: true — 型のみのインポートに import type を強制し、バンドラによる安全な除去を保証する',
              'types のデフォルトが [] に変更（TS 6/7） — 自動で全 @types を読まないため、tsconfig.app.json には "types": ["vite/client"]、tsconfig.node.json には "types": ["node"] を明示する',
              'strict は TS 6/7 でデフォルト true のため手動追記は不要。さらに厳格にする実務オプションとして "noUncheckedIndexedAccess": true（配列・辞書の添字アクセスを T | undefined 化）や "noUnusedLocals": true を tsconfig.app.json に加える',
            ],
          },
          {
            heading: 'VS Code 拡張機能と Linter / Formatter（Oxlint・ESLint v10・Biome v2）',
            body: 'Vite 8 の公式 react-ts テンプレートでは、Rust 製高速リンター Oxlint（.oxlintrc.json）が標準採用されました。一方、ESLint は v10 で旧 .eslintrc 形式が完全廃止され Flat Config（eslint.config.js）必須となり、eslint-plugin-react-hooks v7 が React Compiler 診断も統合しています。Biome v2 と合わせて用途別に選択します。',
            points: [
              'Oxlint（.oxlintrc.json）: Vite 8 公式テンプレート標準。react/rules-of-hooks などを超高速検証でき、options.typeAware: true で型認識リントにも対応',
              'ESLint v10（eslint.config.js）+ Prettier: eslint/config の defineConfig と eslint-plugin-react-hooks v7 で豊富なエコシステム規則を運用',
              'Biome v2: Rust 製の Formatter + Linter 一体型。tsc なしで型認識リントを実行でき、モノレポのネスト biome.json にも対応',
              'Tailwind CSS IntelliSense / Pretty TypeScript Errors: クラス名補完と複雑な型エラーの可読化',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'tsconfig.json（プロジェクトルート：参照定義のみ）',
            language: 'json',
            caption: 'Vite 標準のルート tsconfig.json — compilerOptions は書かず references のみ定義する',
            code: `{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}`,
          },
          {
            filename: 'tsconfig.app.json（src/ フロントエンド用：vitejs/vite 公式テンプレート準拠）',
            language: 'json',
            caption: 'React アプリ本体のコンパイラ設定（TS 6/7 で strict: true はデフォルト有効）',
            code: `{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting（必要に応じて noUncheckedIndexedAccess: true も追加可） */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`,
          },
          {
            filename: 'tsconfig.node.json（vite.config.ts など Node 側用：vitejs/vite 公式テンプレート準拠）',
            language: 'json',
            caption: 'Vite 設定ファイル専用の TypeScript 設定（module: "nodenext" と types: ["node"]）',
            code: `{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023"],
    "types": ["node"],
    "skipLibCheck": true,

    /* Node ESM mode */
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}`,
          },
          {
            filename: '.vscode/settings.json',
            language: 'json',
            caption: '保存時に自動フォーマットと ESLint 修正を走らせる設定',
            code: `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}`,
          },
        ],
        bestPractices: [
          'Vite の React + TS プロジェクトでアプリ側の型設定を変更するときは、ルートの tsconfig.json ではなく必ず tsconfig.app.json（vite.config.ts 側なら tsconfig.node.json）を編集します。',
          'erasableSyntaxOnly: true の環境では TypeScript 独自の enum や namespace が禁止されるため、文字列リテラルユニオン型や as const オブジェクトを使う設計に統一しましょう。',
          '型チェックは単体の tsc ではなくプロジェクト参照を辿る tsc -b（tsconfig.app.json と tsconfig.node.json の両方を検証）で実行します。',
        ],
        tryInEditorTitle: 'tsconfig.app.json 設定シミュレーター',
        tryInEditorCode: `import React, { useState } from 'react';

export default function App() {
  const [erasableOnly, setErasableOnly] = useState(true);
  const [uncheckedIndex, setUncheckedIndex] = useState(true);
  const [noUnused, setNoUnused] = useState(true);
  const [verbatimSyntax, setVerbatimSyntax] = useState(true);

  const appConfig = {
    compilerOptions: {
      target: 'es2023',
      lib: ['ES2023', 'DOM'],
      module: 'esnext',
      moduleResolution: 'bundler',
      jsx: 'react-jsx',
      types: ['vite/client'],
      verbatimModuleSyntax: verbatimSyntax,
      erasableSyntaxOnly: erasableOnly,
      noUnusedLocals: noUnused,
      ...(uncheckedIndex ? { noUncheckedIndexedAccess: true } : {}),
      noEmit: true,
    },
    include: ['src'],
  };

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">tsconfig.app.json プレビュー（Vite 8 + TS 7）</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          ルートの tsconfig.json は Project References のみ記述し、src/ の設定は tsconfig.app.json に書きます（TS 6/7 では strict: true がデフォルト）。
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={erasableOnly}
            onChange={(e) => setErasableOnly(e.target.checked)}
            className="accent-sky-600"
          />
          <span>erasableSyntaxOnly</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={uncheckedIndex}
            onChange={(e) => setUncheckedIndex(e.target.checked)}
            className="accent-sky-600"
          />
          <span>noUncheckedIndexedAccess</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={noUnused}
            onChange={(e) => setNoUnused(e.target.checked)}
            className="accent-sky-600"
          />
          <span>noUnusedLocals</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={verbatimSyntax}
            onChange={(e) => setVerbatimSyntax(e.target.checked)}
            className="accent-sky-600"
          />
          <span>verbatimModuleSyntax</span>
        </label>
      </div>
      <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs overflow-x-auto">
        {JSON.stringify(appConfig, null, 2)}
      </pre>
      <p className="text-xs text-slate-600">
        {erasableOnly
          ? 'erasableSyntaxOnly 有効: enum や namespace 等のコード生成構文を禁止し、型消去（Type Stripping）と完全互換を保ちます。'
          : 'erasableSyntaxOnly 無効: レガシーな enum 構文は通りますが、最新の Vite / Node.js 型消去前提では true が推奨されます。'}
      </p>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-setup-editor',
          question:
            'Vite の react-ts テンプレート（Project References 構成）において、src/ 配下の React コード用 compilerOptions（jsx や erasableSyntaxOnly 等）を記述するファイルはどれですか？',
          options: [
            'tsconfig.json の直下にすべて書く（tsconfig.app.json は使わない）',
            'tsconfig.app.json（ルートの tsconfig.json は references のみ記述し、vite.config.ts 用は tsconfig.node.json に分ける）',
            'tsconfig.node.json に React と DOM の設定を書く',
            'package.json の compilerOptions フィールドに書く',
          ],
          correctIndex: 1,
          explanation:
            '現在の Vite 標準テンプレートは Project References を採用しており、ルートの tsconfig.json には "files": [] と references のみを記述し、React アプリ用設定は tsconfig.app.json、vite.config.ts 用は tsconfig.node.json へ明確に分離します。',
        },
      },
    ],
  },
  {
    id: 'react-core',
    orderNumber: '02',
    title: 'React 基礎と Hooks',
    shortTitle: 'React基礎',
    description:
      '宣言的UIの考え方、JSX、コンポーネント分割とProps、useState / useEffect をはじめとする主要Hooksの仕組みを実践的に学びます。',
    sections: [
      {
        id: 'react-jsx-components',
        moduleId: 'react-core',
        orderLabel: '2.1',
        title: 'JSX のルールとコンポーネント・Props 設計',
        summary:
          'UIを再利用可能な関数コンポーネントへ分割し、親から子へ一方向にデータ（Props）を渡すReactの基本設計を身につけます。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: '宣言的UIと JSX の3つの基本ルール',
            body: 'Reactは「状態（データ）がこうなったら画面はこう見えるべき」という宣言的な記述を行います。JSXはHTMLに似ていますが、実体はJavaScript式です。',
            points: [
              '1つのルート要素（またはフラグメント <>...</>）で囲んで返す',
              'class ではなく className、for ではなく htmlFor を使用する',
              '波括弧 { ... } の中に任意の JavaScript 式（変数・三項演算子・map）を埋め込める',
            ],
          },
          {
            heading: 'Props は読み取り専用（イミュータブル）',
            body: '親コンポーネントから受け取った Props は子コンポーネント内で直接書き換えてはいけません。値を変更したい場合は、親からコールバック関数を Props として渡します。',
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/CourseCard.tsx',
            language: 'tsx',
            caption: 'Props を受け取る再利用可能な関数コンポーネント',
            code: `interface CourseCardProps {
  title: string;
  minutes: number;
  completed?: boolean;
  onSelect: () => void;
}

export function CourseCard({
  title,
  minutes,
  completed = false,
  onSelect,
}: CourseCardProps) {
  return (
    <article className="p-4 border border-slate-200 rounded-lg bg-white">
      <div className="text-xs text-slate-500">
        約{minutes}分 · {completed ? '完了済み' : '未完了'}
      </div>
      <h3 className="mt-1 font-semibold text-slate-900">{title}</h3>
      <button
        onClick={onSelect}
        className="mt-3 text-sm font-medium text-sky-700 hover:underline"
      >
        レッスンを開く
      </button>
    </article>
  );
}`,
          },
        ],
        bestPractices: [
          'コンポーネント名は必ず大文字始まり（PascalCase）にします。小文字始まりは通常のHTMLタグとみなされます。',
          '配列を map() で描画する際は、インデックス番号ではなく一意で安定した id を key 属性に指定しましょう。',
          'React 19 以降では ref も通常の Prop として直接受け取れるようになったため、従来の React.forwardRef ラッパーは不要です。',
        ],
        tryInEditorTitle: 'Props とリスト描画の実践',
        tryInEditorCode: `import React, { useState } from 'react';

interface Member {
  id: number;
  name: string;
  role: string;
}

function MemberRow({ member, selected, onSelect }: {
  member: Member;
  selected: boolean;
  onSelect: (m: Member) => void;
}) {
  return (
    <button
      onClick={() => onSelect(member)}
      className={\`w-full text-left px-4 py-3 border rounded-lg transition-colors \${
        selected
          ? 'border-sky-600 bg-sky-50 text-sky-900'
          : 'border-slate-200 bg-white hover:bg-slate-50'
      }\`}
    >
      <div className="font-semibold text-sm">{member.name}</div>
      <div className="text-xs text-slate-500 mt-0.5">{member.role}</div>
    </button>
  );
}

const MEMBERS: Member[] = [
  { id: 1, name: '佐藤 健太', role: 'フロントエンドエンジニア' },
  { id: 2, name: '鈴木 美咲', role: 'UI デザイナー' },
  { id: 3, name: '高橋 亮', role: 'バックエンドエンジニア' },
];

export default function App() {
  const [active, setActive] = useState<Member>(MEMBERS[0]);

  return (
    <div className="p-5 max-w-md mx-auto space-y-3">
      <h2 className="text-lg font-bold text-slate-900">チームメンバー一覧</h2>
      <div className="space-y-2">
        {MEMBERS.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            selected={active.id === member.id}
            onSelect={setActive}
          />
        ))}
      </div>
      <p className="text-sm text-slate-600 pt-2">
        選択中: <strong className="text-slate-900">{active.name}</strong>（{active.role}）
      </p>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-react-jsx',
          question:
            '配列データから JSX のリストを map() で生成するとき、React が差分更新を正しく追跡するために指定すべき属性はどれですか？',
          options: ['id', 'key', 'index', 'ref'],
          correctIndex: 1,
          explanation:
            'key 属性に各要素固有の安定した識別子（データベースIDなど）を指定することで、要素の追加・並び替え・削除時に状態が正しく維持されます。',
        },
      },
      {
        id: 'react-state-events',
        moduleId: 'react-core',
        orderLabel: '2.2',
        title: 'useState による状態管理とイミュータブル更新',
        summary:
          'コンポーネント内部の動的な状態（State）の持ち方と、オブジェクトや配列を破壊せずに更新するパターンを学びます。',
        level: '初級',
        estimatedMinutes: 18,
        concepts: [
          {
            heading: 'なぜ直接代入ではなくセッター関数を呼ぶのか',
            body: '通常のローカル変数を書き換えても React は画面を再レンダリングしません。useState が返すセッター関数（setCount など）を呼ぶことで、React に再描画を予約します。',
          },
          {
            heading: 'オブジェクト・配列のイミュータブル（非破壊的）更新',
            body: 'state の配列に .push() で直接要素を追加しても参照が変わらないため再描画されません。スプレッド構文（...）や map / filter で新しい配列・オブジェクトを生成して渡します。',
            points: [
              '追加: setItems(prev => [...prev, newItem])',
              '削除: setItems(prev => prev.filter(item => item.id !== targetId))',
              '更新: setItems(prev => prev.map(item => item.id === id ? { ...item, done: true } : item))',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/Counter.tsx',
            language: 'tsx',
            caption: '関数型アップデートを使った安全な状態更新',
            code: `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState<number>(0);

  // 直前の状態に依存する場合は関数形式 (prev => ...) を使う
  const incrementThree = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div className="flex items-center gap-3">
      <button onClick={() => setCount((prev) => prev - 1)}>-1</button>
      <span className="font-mono tabular-nums">{count}</span>
      <button onClick={incrementThree}>+3</button>
    </div>
  );
}`,
          },
        ],
        bestPractices: [
          '既存の State から計算できる値（例: 完了済みタスクの件数や合計金額）は別の useState にせず、レンダリング時に計算する「派生状態」にしましょう。',
          '同じ更新イベント内で複数回セッターを呼ぶ場合は、setCount(prev => prev + 1) のように関数型アップデートを使用します。',
        ],
        tryInEditorTitle: 'イミュータブルな買い物リスト',
        tryInEditorCode: `import React, { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export default function App() {
  const [items, setItems] = useState<CartItem[]>([
    { id: 1, name: 'TypeScript 実践入門書', price: 3200, qty: 1 },
    { id: 2, name: 'メカニカルキーボード', price: 14800, qty: 1 },
  ]);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">カート計算デモ</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="p-3 border border-slate-200 rounded-lg bg-white flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-900">{item.name}</div>
              <div className="text-xs text-slate-500 font-mono">¥{item.price.toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 border border-slate-200 rounded text-sm hover:bg-slate-50">-</button>
              <span className="w-6 text-center font-mono text-sm">{item.qty}</span>
              <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 border border-slate-200 rounded text-sm hover:bg-slate-50">+</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
        <span className="text-sm text-slate-600">合計金額（派生状態）</span>
        <span className="text-xl font-bold font-mono text-slate-900">¥{total.toLocaleString()}</span>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-react-state',
          question:
            'useState で管理している配列 todos に新しい要素 newTodo を追加する正しい書き方はどれですか？',
          options: [
            'todos.push(newTodo); setTodos(todos);',
            'setTodos((prev) => [...prev, newTodo]);',
            'todos[todos.length] = newTodo;',
            'setTodos(todos.splice(0, 0, newTodo));',
          ],
          correctIndex: 1,
          explanation:
            'スプレッド構文で新しい配列参照を作成してセッターへ渡すことで、Reactが状態変化を検知し安全に再レンダリングを行います。',
        },
      },
      {
        id: 'react-effects-hooks',
        moduleId: 'react-core',
        orderLabel: '2.3',
        title: 'useEffect・useRef・パフォーマンス Hooks とカスタムフック',
        summary:
          '外部システムとの同期を担う useEffect の依存配列とクリーンアップ、DOM参照の useRef、再利用可能なカスタムフックの作り方を学びます。',
        level: '中級',
        estimatedMinutes: 20,
        concepts: [
          {
            heading: 'useEffect の本来の役割とクリーンアップ',
            body: 'useEffect は「外部システム（タイマー、WebSocket、イベントリスナー、localStorage、API通信）とReactの状態を同期する」ためのフックです。購読やタイマーを開始したら、必ず戻り値の関数で後片付け（クリーンアップ）を行います。',
            points: [
              '依存配列 [] : 初回マウント時に1度だけ実行、アンマウント時にクリーンアップ',
              '依存配列 [query] : 初回および query が変化するたびに再実行',
              '単なる値の計算やユーザーイベント処理には useEffect を使わない',
            ],
          },
          {
            heading: 'useRef とカスタムフック',
            body: 'useRef は再レンダリングを引き起こさずに値を保持したり、input要素へ直接 focus() する際に使います。また、use〜 で始まる関数にロジックを切り出すことでカスタムフックとして複数コンポーネントで再利用できます。',
          },
          {
            heading: 'React 19.0〜19.3 で追加されたモダン Hooks・組み込みコンポーネント',
            body: 'React 19 系（最新 19.3）では、従来 useEffect や手動 State で煩雑になりがちだったパターンを安全に解決する公式 API が拡充されています。',
            points: [
              'useActionState / useOptimistic（React 19.0）: フォームの非同期送信状態（pending・結果）や楽観的 UI 更新を宣言的に記述できる',
              'useEffectEvent（React 19.2）: useEffect 内で最新の props / state を参照しつつ、その値の変化で Effect 全体を再接続させずに済む公式フック',
              '<Activity mode="visible" | "hidden">（React 19.2）: フォーム入力やスクロール位置などの State を保持したまま非表示 UI の Effect を停止・低優先度化できる',
              '<ViewTransition> / Fragment Refs（React 19.3）: ブラウザ標準の View Transitions API と連携した画面遷移・並び替えアニメーションと Fragment への ref 付与を安定サポート',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/hooks/useDebounce.ts',
            language: 'ts',
            caption: '検索入力の連続発火を抑えるカスタムフック',
            code: `import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);

    // 次の実行前またはアンマウント時にタイマーを破棄
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}`,
          },
        ],
        bestPractices: [
          'useEffect 内で参照している props や state は漏れなく依存配列に含めましょう（ESLint の react-hooks/exhaustive-deps が自動検知します）。',
          '重い計算をメモ化する useMemo や関数参照を安定させる useCallback は、計測してボトルネックがある場合や memo 化された子へ渡す際に使います。',
        ],
        tryInEditorTitle: 'タイマーと useRef フォーカス実習',
        tryInEditorCode: `import React, { useEffect, useRef, useState } from 'react';

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="p-5 max-w-md mx-auto space-y-5">
      <div className="p-4 border border-slate-200 rounded-lg bg-white text-center space-y-3">
        <div className="text-xs text-slate-500">学習ストップウォッチ (useEffect)</div>
        <div className="text-3xl font-bold font-mono text-slate-900">
          {String(Math.floor(seconds / 60)).padStart(2, '0')}:
          {String(seconds % 60).padStart(2, '0')}
        </div>
        <div className="flex justify-center gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="px-4 py-1.5 text-sm font-medium bg-sky-600 text-white rounded-md hover:bg-sky-700"
          >
            {running ? '一時停止' : 'スタート'}
          </button>
          <button
            onClick={() => { setRunning(false); setSeconds(0); }}
            className="px-4 py-1.5 text-sm font-medium border border-slate-200 rounded-md hover:bg-slate-50"
          >
            リセット
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          placeholder="学習メモを入力..."
          className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md"
        />
        <button
          onClick={() => inputRef.current?.focus()}
          className="px-3 py-2 text-xs font-medium border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
        >
          入力欄にフォーカス
        </button>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-react-effects',
          question:
            'useEffect の中で setInterval を開始した場合、メモリリークや二重実行を防ぐために必ず行うべき処理はどれですか？',
          options: [
            'useEffect の戻り値として clearInterval を呼ぶクリーンアップ関数を返す',
            '依存配列を省略して毎回実行する',
            'window.location.reload() を呼ぶ',
            'setInterval の代わりに while ループを使う',
          ],
          correctIndex: 0,
          explanation:
            'クリーンアップ関数を返すことで、コンポーネントのアンマウント時や依存配列の変化時に古いタイマーが確実に解除されます。',
        },
      },
      {
        id: 'react-performance-antipatterns',
        moduleId: 'react-core',
        orderLabel: '2.4',
        title: '処理が重くなる悪い実装例と React Compiler による最新最適化',
        summary:
          'React アプリが極端に遅くなる代表的なアンチパターンと、以前はNGとされていたものの現在では React Compiler により自動最適化される書き方の違いを体系的に学びます。',
        level: '実践',
        estimatedMinutes: 22,
        concepts: [
          {
            heading: 'なぜ React アプリは遅くなるのか？',
            body: 'React の処理が重くなる主な原因は「DOM ごと破棄・再生成される再マウント」「無関係な広いツリーへの過剰な再レンダリング」「数千件の DOM ノード一括生成」「直列の通信待ち（ウォーターフォール）」の 4 つに大別されます。',
            points: [
              '再レンダリング自体は軽量なことが多いが、毎回アンマウント＆再マウントが起きると DOM 生成と State 初期化で一気に重くなる',
              '上位コンポーネントに高頻度で変わる State（マウス座標・文字入力など）を置くと、巨大な配下ツリー全体が巻き込まれる',
              '派生データを useEffect + setState で同期すると、1回の操作で不要な2回レンダリングが発生する',
            ],
          },
          {
            heading: 'React Compiler v1.0（React 19 以降）が変えた最適化の常識',
            body: '従来の React では「Props にインライン関数やオブジェクトを渡すと子コンポーネントが毎回再描画される」「計算結果を useMemo で囲わないと重い」という理由から、開発者が手動で React.memo / useCallback / useMemo を書く必要がありました。正式リリースされた React Compiler v1.0（babel-plugin-react-compiler）を導入した環境（Next.js 16 / Expo / Vite 8 等）では、ビルド時の静的解析によって値・関数・JSX を細粒度で自動メモ化してくれます。',
            points: [
              'インライン関数・インラインオブジェクト・一般的な派生計算の多くは React Compiler v1.0 が自動でキャッシュする',
              'ただし「コンポーネント内で別コンポーネントを定義」「不正な key」「useEffect の二重描画」「巨大な未仮想化リスト」「直列 await」などの設計上の悪い実装はコンパイラでは解消できない',
              '重要: React のルール違反（レンダリング中の直接ミューテーションや ref.current の読み書き）があると、コンパイラはそのコンポーネントの最適化を安全のためスキップする（eslint-plugin-react-hooks の推奨プリセットで自動検出可能）',
            ],
          },
        ],
        performanceCases: [
          {
            id: 'perf-nested-component',
            title: 'コンポーネントの中で別コンポーネントを定義してしまう',
            status: 'still-bad',
            statusLabel: '現在もNG · コンパイラでは解消不可',
            impactSummary: '親の再描画のたびに子 DOM が破棄＆再生成され、フォーカスや内部 State も毎回消滅',
            whySlow:
              '親関数コンポーネントの本体内で子コンポーネント関数を宣言すると、親が再レンダリングされるたびに「まったく別の関数参照」が生成されます。React は型が変わったと判定し、子の DOM ツリーごとアンマウントして最初から作り直します。',
            compilerNote:
              'React Compiler を有効にしていても、ネスト定義されたコンポーネントのアンマウント＆再マウントは解消されません。必ずモジュールトップレベル（親の外）で定義してください。',
            badCode: `// ❌ 悪い例: 親のレンダリングごとに ChildInput が別コンポーネント扱いになる
function Parent() {
  const [count, setCount] = useState(0);

  function ChildInput() {
    const [text, setText] = useState('');
    return <input value={text} onChange={(e) => setText(e.target.value)} />;
  }

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <ChildInput /> {/* count が増えるたびに入力内容とフォーカスが消失 */}
    </div>
  );
}`,
            goodCode: `// ✅ 良い例: 子コンポーネントは親の外（トップレベル）で定義する
function ChildInput() {
  const [text, setText] = useState('');
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <ChildInput /> {/* 再マウントされず入力状態も維持される */}
    </div>
  );
}`,
          },
          {
            id: 'perf-unstable-key',
            title: 'key に Math.random() や並び替え・削除されるリストの index を使う',
            status: 'still-bad',
            statusLabel: '現在もNG · コンパイラでは解消不可',
            impactSummary: 'リスト全体の DOM 再構築や入力状態のズレを引き起こし、描画コストが急増',
            whySlow:
              'key={Math.random()} は毎レンダリングで全要素の key が変わるため、1件の変更でも全行の DOM が作り直されます。また先頭挿入・削除・ソートを行うリストで key={index} を使うと、React が別アイテムの DOM を誤って再利用し、全行の再計算と表示バグを招きます。',
            compilerNote:
              'key による差分検知（Reconciliation）はランタイムの設計仕様であり、コンパイラは一意 ID を自動補完できません。必ずデータベース ID などの安定した一意キーを指定します。',
            badCode: `// ❌ 悪い例: 毎回ランダムな key で全要素が再マウントされる
{items.map((item) => (
  <Row key={Math.random()} item={item} />
))}

// ❌ 並び替え・削除があるリストでの index 指定もNG
{items.map((item, index) => (
  <EditableRow key={index} item={item} />
))}`,
            goodCode: `// ✅ 良い例: データ固有の安定した一意 ID を key に使う
{items.map((item) => (
  <EditableRow key={item.id} item={item} />
))}`,
          },
          {
            id: 'perf-effect-derived',
            title: '派生状態を useEffect + useState で同期してしまう',
            status: 'still-bad',
            statusLabel: '現在もNG · コンパイラでは解消不可',
            impactSummary: '1回の状態変更につき不要な2回レンダリングと中間状態のチラつきが発生',
            whySlow:
              'items や query が変わったときに useEffect 内で setFiltered(...) を呼ぶと、「古い filtered で一度描画 → Effect 実行 → 新しい filtered で再描画」という無駄な 2 段階レンダリングが必ず走ります。',
            compilerNote:
              'useEffect は外部同期用の副作用として扱われるため、React Compiler が自動で取り除くことはありません。レンダリング中の直接計算へ書き換えることで 1 回の描画で完結し、さらにコンパイラによる自動メモ化の恩恵も受けられます。',
            badCode: `// ❌ 悪い例: useEffect で派生 State を更新（毎回 2 回描画される）
const [filtered, setFiltered] = useState<Item[]>([]);

useEffect(() => {
  setFiltered(items.filter((item) => item.name.includes(query)));
}, [items, query]);`,
            goodCode: `// ✅ 良い例: レンダリング中に直接計算する（1 回の描画で完了）
const filtered = items.filter((item) => item.name.includes(query));

// ※ コンパイラ未導入で計算が非常に重い場合のみ useMemo を検討`,
          },
          {
            id: 'perf-huge-list-state',
            title: '高頻度更新 State の上位配置 & 数千件リストの非仮想化描画',
            status: 'still-bad',
            statusLabel: '現在もNG · 設計改善が必要',
            impactSummary: '数千〜数万の DOM ノード生成でメインスレッドが詰まり、入力やスクロールがカクつく',
            whySlow:
              'ブラウザは画面外にある大量の DOM 要素でもレイアウト計算とペイントコストを支払います。さらに検索入力などの高頻度 State を巨大な親コンポーネントに置くと、キー入力のたびに重たい再描画がブロックします。',
            compilerNote:
              'React Compiler は変化していない子コンポーネントの再描画スキップには役立ちますが、1万件の DOM を画面に一括生成する負荷や、O(n²) の非効率なアルゴリズムまでは解決できません。State の局所化・リスト仮想化（@tanstack/react-virtual 等）・useDeferredValue を組み合わせます。',
            badCode: `// ❌ 悪い例: 10,000 件すべてをそのまま DOM 出力し、親の入力で毎回同期更新
function HeavyTable({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState('');
  const matched = rows.filter((r) => r.title.includes(query));

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {matched.map((r) => <div key={r.id}>{r.title}</div>)}
    </div>
  );
}`,
            goodCode: `// ✅ 良い例: useDeferredValue で入力応答を優先 + 表示件数制限 / 仮想化
function HeavyTable({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const matched = rows.filter((r) => r.title.includes(deferredQuery));

  // 実務では @tanstack/react-virtual で画面内のみ描画、またはページネーション
  const visible = matched.slice(0, 100);
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {visible.map((r) => <div key={r.id}>{r.title}</div>)}
    </div>
  );
}`,
          },
          {
            id: 'perf-waterfall',
            title: '独立した API 通信を直列 await する（リクエストウォーターフォール）',
            status: 'still-bad',
            statusLabel: '現在もNG · コンパイラでは解消不可',
            impactSummary: '通信待ち時間が足し算で増大し、画面表示完了まで数秒待たされる',
            whySlow:
              'お互いに依存関係のない複数の fetch を順番に await すると、1つ目が終わるまで2つ目が開始されません（例: 300ms + 300ms + 300ms = 900ms）。',
            compilerNote:
              '非同期通信の並列化はコンパイラが自動変換しないため、Promise.all() での並列取得や TanStack Query / Server Components での並列フェッチを明示的に書きます。',
            badCode: `// ❌ 悪い例: 独立した API を直列に待機（合計時間が加算される）
const user = await fetchUser(id);
const courses = await fetchCourses(id);
const badges = await fetchBadges(id);`,
            goodCode: `// ✅ 良い例: 依存関係がない通信は Promise.all で並列実行
const [user, courses, badges] = await Promise.all([
  fetchUser(id),
  fetchCourses(id),
  fetchBadges(id),
]);`,
          },
          {
            id: 'perf-inline-callback',
            title: 'Props にインラインのアロー関数を渡す (onClick={() => ...})',
            status: 'compiler-optimized',
            statusLabel: '以前は悪い例 → React Compiler で自動最適化',
            impactSummary: '旧実装では毎回関数が再生成され React.memo が無効化されていたが、コンパイラ導入環境では解消',
            whySlow:
              '従来の React では、レンダリングのたびに新しい関数オブジェクト () => handleSelect(id) が作られるため、せっかく React.memo で包んだ子コンポーネントも Props の参照不一致により毎回再レンダリングされてしまいました。',
            compilerNote:
              '【コンパイラ最適化により解消】React Compiler 有効環境では、依存値が変わらない限りインライン関数と JSX がビルド時に自動メモ化されます。手動の useCallback を書かなくても不要な再描画が抑えられます。※ ただし React Compiler 未導入の既存プロジェクトでは、重い React.memo 子コンポーネントへ渡す際に引き続き useCallback が有効です。',
            badCode: `// 以前の常識: コンパイラ未導入環境では毎回新しい関数が作られ、
// React.memo(HeavyItem) のメモ化が効かなくなるため避けられていた
function List({ items, onSelect }: Props) {
  return items.map((item) => (
    <HeavyItem
      key={item.id}
      item={item}
      onSelect={() => onSelect(item.id)}
    />
  ));
}`,
            goodCode: `// ✅ React Compiler 導入環境: インラインのままシンプルに書いて自動最適化される
function List({ items, onSelect }: Props) {
  return items.map((item) => (
    <HeavyItem
      key={item.id}
      item={item}
      onSelect={() => onSelect(item.id)}
    />
  ));
}

// ※ コンパイラ未導入かつ計測上ボトルネックな場合のみ
// useCallback + React.memo を手動適用する`,
          },
          {
            id: 'perf-inline-object',
            title: 'Props にインラインのオブジェクト・配列リテラルを渡す',
            status: 'compiler-optimized',
            statusLabel: '以前は悪い例 → React Compiler で自動最適化',
            impactSummary: '旧実装では {} / [] の参照変化で子や useEffect が毎回再実行されていたが、コンパイラが自動キャッシュ',
            whySlow:
              'JavaScript では { color: "sky" } === { color: "sky" } が false のため、従来の React では Props や useEffect 依存配列にインラインオブジェクトを渡すと毎レンダリングで「変更あり」と判定されていました。',
            compilerNote:
              '【コンパイラ最適化により解消】React Compiler は中身のプロパティが変わっていないオブジェクトや配列リテラルを自動メモ化し、同一参照を維持します。ただしコンパイラ未導入環境では再生成される点に注意し、コンポーネント外に出せる完全な定数オブジェクトは外に置くと意図も明確です。',
            badCode: `// 以前の常識: 毎回新しいオブジェクト参照になり、
// 子の再描画や useEffect の再発火を引き起こしていた
function Dashboard({ theme }: { theme: string }) {
  return (
    <Chart
      options={{ animate: true, theme }}
      margins={[16, 24, 16, 24]}
    />
  );
}`,
            goodCode: `// ✅ React Compiler 導入環境: そのまま書いても theme が不変なら参照が維持される
// さらに不変の定数配列はモジュール外に定義しておくと環境を問わず安全
const DEFAULT_MARGINS = [16, 24, 16, 24] as const;

function Dashboard({ theme }: { theme: string }) {
  return (
    <Chart
      options={{ animate: true, theme }}
      margins={DEFAULT_MARGINS}
    />
  );
}`,
          },
          {
            id: 'perf-manual-usememo',
            title: '配列フィルタ・集計を useMemo で囲まずにそのまま記述する',
            status: 'compiler-optimized',
            statusLabel: '以前は悪い例 → React Compiler で自動最適化',
            impactSummary: '旧実装では無関係な State 更新でも毎回再計算されたが、コンパイラが依存関係を解析して自動メモ化',
            whySlow:
              '従来の React では、コンポーネント内の別の State（例: モーダル開閉フラグ）が変わっただけでも、useMemo されていない items.filter(...).sort(...) が毎回最初から再計算されていました。一方で手動の useMemo は依存配列の書き漏れバグやコード肥大化を招きやすい課題がありました。',
            compilerNote:
              '【コンパイラ最適化により解消】React Compiler は items や keyword が変わっていない再レンダリングで計算結果を自動キャッシュします。ただし、コンパイラ未導入プロジェクトで数千件規模の重い集計を行う場合や、参照安定性が外部ライブラリの要件になっている場合は引き続き useMemo が役立ちます。',
            badCode: `// 以前の常識: コンパイラなしでは isOpen が変わるたびにも再計算されるため、
// 手動で useMemo(..., [items, keyword]) を書く必要があった
function Catalog({ items, keyword }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const sorted = items
    .filter((i) => i.name.includes(keyword))
    .sort((a, b) => a.price - b.price);

  return <CatalogView items={sorted} open={isOpen} onToggle={() => setIsOpen((v) => !v)} />;
}`,
            goodCode: `// ✅ React Compiler 導入環境: 素直な記述のまま、
// items / keyword が不変なら sorted の再計算が自動スキップされる
function Catalog({ items, keyword }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const sorted = items
    .filter((i) => i.name.includes(keyword))
    .sort((a, b) => a.price - b.price);

  return <CatalogView items={sorted} open={isOpen} onToggle={() => setIsOpen((v) => !v)} />;
}`,
          },
        ],
        codeExamples: [
          {
            filename: 'vite.config.ts (Vite 8 + @vitejs/plugin-react v6 以降)',
            language: 'ts',
            caption: '@vitejs/plugin-react 公式手順: @rolldown/plugin-babel + reactCompilerPreset（安定版）',
            code: `import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 事前に @rolldown/plugin-babel / @babel/core / babel-plugin-react-compiler を導入
// （※ @vitejs/plugin-react v6+ では実験的な Rust 移植版 react({ compiler: true }) も提供）
export default defineConfig({
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
});`,
          },
        ],
        bestPractices: [
          'まず「コンポーネント内のネスト定義」「不安定な key」「useEffect での派生状態同期」「巨大リストの非仮想化」「直列 await」といった設計上のボトルネックを無くすことが最優先です。',
          'React Compiler の自動最適化を最大限に活かすため、レンダリング中の Props / State の直接ミューテーションなど「React のルール（Rules of React）」違反を避けましょう（eslint-plugin-react-hooks で自動検査できます）。',
          '闇雲にすべての関数へ useCallback / useMemo を書くのではなく、React DevTools の Profiler で実際に遅い箇所を計測してから対処するのが実務の鉄則です。',
        ],
        tryInEditorTitle: '悪い実装（内部コンポーネント定義）の再マウント体験',
        tryInEditorCode: `import React, { useEffect, useState } from 'react';

// ✅ 良い例: 親の外で定義したコンポーネント
function GoodChildInput({ onMount }: { onMount: () => void }) {
  const [text, setText] = useState('');
  useEffect(() => {
    onMount();
  }, []);

  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="入力して親カウントを増やしてください"
      className="w-full px-3 py-2 text-sm border border-emerald-300 rounded-md bg-white"
    />
  );
}

export default function App() {
  const [parentCount, setParentCount] = useState(0);
  const [badMounts, setBadMounts] = useState(0);
  const [goodMounts, setGoodMounts] = useState(0);

  // ❌ 悪い例: 親コンポーネントの中で子コンポーネントを定義してしまう
  function BadChildInput() {
    const [text, setText] = useState('');
    useEffect(() => {
      setBadMounts((c) => c + 1);
    }, []);

    return (
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="入力して親カウントを増やすと消えます"
        className="w-full px-3 py-2 text-sm border border-rose-300 rounded-md bg-white"
      />
    );
  }

  return (
    <div className="p-5 max-w-lg mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">再マウントの体感比較</h2>
        <button
          onClick={() => setParentCount((c) => c + 1)}
          className="px-4 py-2 text-xs font-semibold bg-sky-700 text-white rounded-lg hover:bg-sky-800"
        >
          親を再レンダリング ({parentCount})
        </button>
      </div>

      <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-bold text-rose-800">悪い例: 親の内部で定義</span>
          <span className="font-mono text-rose-700">マウント回数: {badMounts}回</span>
        </div>
        <BadChildInput />
        <p className="text-xs text-rose-700">
          親ボタンを押すたびに DOM が作り直され、入力文字が消えてマウント回数が増えます。
        </p>
      </div>

      <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-bold text-emerald-800">良い例: 親の外で定義</span>
          <span className="font-mono text-emerald-700">マウント回数: {goodMounts}回</span>
        </div>
        <GoodChildInput onMount={() => setGoodMounts((c) => c + 1)} />
        <p className="text-xs text-emerald-800">
          親が何度再レンダリングしても初回1回しかマウントされず、入力内容が保持されます。
        </p>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-react-perf',
          question:
            'React Compiler を導入した最新環境でも「自動最適化では解決できず、依然として深刻なパフォーマンス劣化やバグを引き起こす」悪い実装はどれですか？',
          options: [
            'Props にインラインのアロー関数 onClick={() => handleSelect(id)} を渡す',
            '親コンポーネントの関数本体の中で子コンポーネント関数を定義して描画する',
            'レンダリング中に items.filter(...) を useMemo で囲わずに書く',
            'Props にインラインのオブジェクト style={{ padding: 8 }} を渡す',
          ],
          correctIndex: 1,
          explanation:
            'インライン関数・インラインオブジェクト・派生計算のメモ化は React Compiler が自動最適化してくれますが、コンポーネント内で別コンポーネントを定義すると毎回アンマウント＆DOM再生成が起きるため現在でも必ず避けるべきアンチパターンです。',
        },
      },
    ],
  },
  {
    id: 'typescript',
    orderNumber: '03',
    title: 'TypeScript 実践入門',
    shortTitle: 'TypeScript',
    description:
      '型推論・ユニオン型・interfaceとtypeの使い分けから、ReactのProps・イベント型・ジェネリクス・ユーティリティ型までを体系的に習得します。',
    sections: [
      {
        id: 'ts-basics',
        moduleId: 'typescript',
        orderLabel: '3.1',
        title: '基本型・ユニオン型・リテラル型と interface / type',
        summary:
          'JavaScriptに静的型付けを加えるTypeScriptの核となる型表現と、実務で頻出する判別可能なユニオン型を学びます。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: '型推論を活かしつつ境界に型を明示する',
            body: 'const count = 0 のように初期値から明らかな変数は TypeScript が自動で number と推論してくれます。関数の引数・戻り値や API データの構造など「境界」に明確な型を定義するのが実践的です。',
            points: [
              'プリミティブ型: string, number, boolean, null, undefined',
              'リテラル型 + ユニオン型: type Status = "idle" | "loading" | "success" | "error"',
              '判別可能なユニオン型（Discriminated Union）で状態ごとの必須プロパティを厳密に表現できる',
            ],
          },
          {
            heading: 'interface と type エイリアスの使い分け',
            body: 'オブジェクトの形状を定義する点ではどちらも似ていますが、ユニオン型やタプル・条件型は type でしか書けません。チームでルールを統一するのが最も重要です。',
          },
        ],
        codeExamples: [
          {
            filename: 'src/types/status.ts',
            language: 'ts',
            caption: '判別可能なユニオン型（Discriminated Union）で安全な状態分岐',
            code: `type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function renderMessage(state: FetchState<string[]>): string {
  switch (state.status) {
    case 'idle':
      return '待機中です';
    case 'loading':
      return '読み込み中...';
    case 'success':
      // ここでは state.data が確実に string[] 型と推論される
      return \`\${state.data.length}件取得しました\`;
    case 'error':
      // ここでは state.message が確実に string 型と推論される
      return \`エラー: \${state.message}\`;
  }
}`,
          },
        ],
        bestPractices: [
          'any は型チェックを完全に放棄してしまうため避け、型が不明な外部データには unknown を使って型ガードで絞り込みましょう。',
          '文字列を自由入力にせず "idle" | "loading" | "error" のようなリテラルユニオン型にすると、タイポをコンパイル時に即発見できます。',
        ],
        tryInEditorTitle: '判別可能なユニオン型の状態切り替え',
        tryInEditorCode: `import React, { useState } from 'react';

type LoadState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; items: string[] }
  | { status: 'error'; message: string };

export default function App() {
  const [state, setState] = useState<LoadState>({ status: 'idle' });

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">Discriminated Union デモ</h2>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setState({ status: 'idle' })} className="px-3 py-1.5 text-xs border border-slate-200 rounded bg-white hover:bg-slate-50">Idle</button>
        <button onClick={() => setState({ status: 'loading' })} className="px-3 py-1.5 text-xs border border-slate-200 rounded bg-white hover:bg-slate-50">Loading</button>
        <button onClick={() => setState({ status: 'success', items: ['React 19.3', 'TypeScript 7', 'Vite 8'] })} className="px-3 py-1.5 text-xs border border-slate-200 rounded bg-white hover:bg-slate-50">Success</button>
        <button onClick={() => setState({ status: 'error', message: '通信がタイムアウトしました' })} className="px-3 py-1.5 text-xs border border-slate-200 rounded bg-white hover:bg-slate-50">Error</button>
      </div>

      <div className="p-4 border border-slate-200 rounded-lg bg-white text-sm">
        {state.status === 'idle' && <p className="text-slate-500">ボタンを押して状態を切り替えてください。</p>}
        {state.status === 'loading' && <p className="text-sky-700 font-medium">データを取得しています...</p>}
        {state.status === 'success' && (
          <ul className="list-disc pl-5 space-y-1 text-slate-800">
            {state.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
        {state.status === 'error' && <p className="text-rose-700 font-medium">エラー: {state.message}</p>}
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-ts-basics',
          question:
            '型が事前に分からない外部JSONデータなどを受け取る際、any の代わりに使うべき安全な型はどれですか？',
          options: ['never', 'unknown', 'void', 'object'],
          correctIndex: 1,
          explanation:
            'unknown 型はそのままプロパティアクセスや演算ができず、typeof や型ガードで型を絞り込んでから使うことを強制するため安全です。',
        },
      },
      {
        id: 'ts-react-props',
        moduleId: 'typescript',
        orderLabel: '3.2',
        title: 'React コンポーネントの Props・イベント・children 型定義',
        summary:
          'React + TypeScript 開発で毎日使う Props 定義、ReactNode、イベントハンドラ（ChangeEvent / FormEvent）の正確な書き方を習得します。',
        level: '中級',
        estimatedMinutes: 18,
        concepts: [
          {
            heading: 'よく使う React 標準型（React 19 対応）',
            body: 'React パッケージにはコンポーネントやDOMイベント用の型定義が豊富に用意されています。React 19 以降では ref が通常の Prop になったため、ComponentProps<"button"> を使うだけで ref を含む標準属性をシンプルに継承できます。',
            points: [
              'React.ReactNode: JSX・文字列・数値・配列・null など children に渡せるあらゆる描画要素',
              'React.ChangeEvent<HTMLInputElement>: input 要素の onChange イベント型',
              'React.FormEvent<HTMLFormElement>: 従来の onSubmit ハンドラ用イベント型（なお React 19 の <form action={formAction}> + useActionState を使う場合は FormData を直接受け取るため FormEvent や e.preventDefault() が不要になる）',
              'React.ComponentProps<"button">: ref を含むネイティブ HTML ボタン属性をすべて継承する型（React 19 では forwardRef 不要）',
            ],
          },
          {
            heading: 'erasableSyntaxOnly: true 時代の型定義（enum より as const / ユニオン型）',
            body: 'Vite 8 の tsconfig.app.json や Node.js の型消去（Type Stripping）環境では erasableSyntaxOnly: true が有効なため、実行時コードを生成する TypeScript 独自の enum や namespace はコンパイルエラーになります。定数セットにはリテラルユニオン型または as const オブジェクトを使いましょう。',
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/ActionButton.tsx',
            language: 'tsx',
            caption: 'React 19 対応: ComponentProps<"button"> で ref も含めて継承するカスタムボタン',
            code: `import type { ComponentProps, ReactNode } from 'react';

interface ActionButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  children,
  className = '',
  ref,
  ...rest
}: ActionButtonProps) {
  const base = 'px-4 py-2 text-sm font-medium rounded-lg transition-colors';
  const style =
    variant === 'primary'
      ? 'bg-sky-700 text-white hover:bg-sky-800'
      : 'border border-slate-300 text-slate-800 hover:bg-slate-50';

  return (
    <button ref={ref} className={\`\${base} \${style} \${className}\`} {...rest}>
      {children}
    </button>
  );
}`,
          },
        ],
        bestPractices: [
          'インラインで onChange={(e) => ...} と書くと TypeScript が e の型を自動推論します。関数を外に出すときだけ React.ChangeEvent<HTMLInputElement> を明記しましょう。',
          'tsconfig.app.json の verbatimModuleSyntax: true 環境では、型のみのインポートに必ず import type { ... } を使うルールが強制されます。',
          'erasableSyntaxOnly: true に適合させるため、enum は使わず "primary" | "secondary" のようなユニオン型か as const オブジェクトで定義しましょう。',
        ],
        tryInEditorTitle: '型安全なフォーム送信とイベント型',
        tryInEditorCode: `import React, { useState } from 'react';

interface ProfileForm {
  username: string;
  level: 'beginner' | 'intermediate' | 'advanced';
}

export default function App() {
  const [form, setForm] = useState<ProfileForm>({
    username: '',
    level: 'beginner',
  });
  const [submitted, setSubmitted] = useState<ProfileForm | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.username.trim()) return;
    setSubmitted(form);
  };

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">型安全フォーム</h2>
      <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 border border-slate-200 rounded-lg">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">ユーザー名</label>
          <input
            type="text"
            value={form.username}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((prev) => ({ ...prev, username: e.target.value }))
            }
            placeholder="例: Yamada"
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">学習レベル</label>
          <select
            value={form.level}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                level: e.target.value as ProfileForm['level'],
              }))
            }
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-white"
          >
            <option value="beginner">初級 (beginner)</option>
            <option value="intermediate">中級 (intermediate)</option>
            <option value="advanced">上級 (advanced)</option>
          </select>
        </div>
        <button type="submit" className="w-full py-2 text-sm font-medium bg-sky-700 text-white rounded-md hover:bg-sky-800">
          登録する
        </button>
      </form>

      {submitted && (
        <div className="p-3 border border-emerald-200 bg-emerald-50 rounded-lg text-sm text-emerald-900">
          登録完了: {submitted.username}（{submitted.level}）
        </div>
      )}
    </div>
  );
}`,
        quiz: {
          id: 'quiz-ts-props',
          question:
            'コンポーネントの children プロパティに文字列・JSX要素・配列などを柔軟に受け取りたい場合、最も適切な型はどれですか？',
          options: ['string', 'React.ReactNode', 'HTMLElement', 'Function'],
          correctIndex: 1,
          explanation:
            'React.ReactNode は JSX 要素だけでなく、文字列・数値・boolean・null・Fragment・配列など React が描画可能なすべての値を表現できます。',
        },
      },
      {
        id: 'ts-generics-utils',
        moduleId: 'typescript',
        orderLabel: '3.3',
        title: 'ジェネリクス (<T>) とユーティリティ型',
        summary:
          'あらゆるデータ型に対応できる汎用コンポーネント・Hooksを作るジェネリクスと、既存の型を再利用する Partial / Pick / Omit / Record を学びます。',
        level: '実践',
        estimatedMinutes: 20,
        concepts: [
          {
            heading: 'ジェネリクスとは「型の引数」',
            body: 'useState<User | null>(null) の <User | null> がまさにジェネリクスです。使う側が具体的な型を指定できるため、型安全性を保ったまま汎用的なテーブルやセレクトボックスを設計できます。',
          },
          {
            heading: '実務で毎日使う4大ユーティリティ型',
            body: '似た型を何度も手書きせず、元のモデル型から変換して派生型を作ることで保守性が大きく高まります。',
            points: [
              'Partial<T>: すべてのプロパティを省略可能にする（更新フォームのパッチ用など）',
              'Pick<T, K>: 指定したキーだけを抜き出した型を作る',
              'Omit<T, K>: 指定したキーを除いた型を作る（新規作成時に id を除外するなど）',
              'Record<K, V>: キー K と値 V の辞書オブジェクト型を作る',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/types/user.ts',
            language: 'ts',
            caption: 'ユーティリティ型とジェネリックな API レスポンス型',
            code: `interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
}

// 新規作成フォームでは id を除外する
type CreateUserInput = Omit<User, 'id'>;

// 部分更新ではすべての項目を任意にする
type UpdateUserInput = Partial<CreateUserInput>;

// 一覧表示で必要な項目だけを抽出
type UserSummary = Pick<User, 'id' | 'name'>;

// ジェネリックな一覧レスポンス型
interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
}`,
          },
        ],
        bestPractices: [
          'useState で初期値が null や空配列 [] のときは、必ず useState<User | null>(null) や useState<Task[]>([]) のようにジェネリクスで型を明示しましょう。',
          '型定義を重複させず Pick / Omit で単一のモデル型から派生させると、仕様変更時の修正漏れを防げます。',
        ],
        tryInEditorTitle: 'ジェネリック Select リストコンポーネント',
        tryInEditorCode: `import React, { useState } from 'react';

interface GenericListProps<T extends { id: string }> {
  items: T[];
  selectedId: string;
  onSelect: (item: T) => void;
  renderLabel: (item: T) => string;
}

function GenericList<T extends { id: string }>({
  items,
  selectedId,
  onSelect,
  renderLabel,
}: GenericListProps<T>) {
  return (
    <div className="space-y-1.5">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className={\`w-full text-left px-3 py-2 rounded-md border text-sm \${
            item.id === selectedId
              ? 'border-sky-600 bg-sky-50 text-sky-900 font-medium'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
          }\`}
        >
          {renderLabel(item)}
        </button>
      ))}
    </div>
  );
}

interface Framework {
  id: string;
  name: string;
  year: number;
}

const FRAMEWORKS: Framework[] = [
  { id: 'next', name: 'Next.js', year: 2016 },
  { id: 'vite', name: 'Vite', year: 2020 },
  { id: 'astro', name: 'Astro', year: 2021 },
];

export default function App() {
  const [picked, setPicked] = useState<Framework>(FRAMEWORKS[0]);

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">GenericList&lt;Framework&gt;</h2>
      <GenericList
        items={FRAMEWORKS}
        selectedId={picked.id}
        onSelect={setPicked}
        renderLabel={(fw) => \`\${fw.name} (\${fw.year}年登場)\`}
      />
      <p className="text-xs text-slate-600">
        選択中のID: <code className="font-mono text-sky-700">{picked.id}</code>
      </p>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-ts-generics',
          question:
            '既存の interface Article { id: string; title: string; body: string } から id を除いた型を作りたいときに使うユーティリティ型はどれですか？',
          options: [
            'Partial<Article>',
            'Omit<Article, "id">',
            'Record<Article, "id">',
            'Required<Article>',
          ],
          correctIndex: 1,
          explanation:
            'Omit<T, K> は型 T から指定したプロパティ K を取り除いた新しいオブジェクト型を生成します。',
        },
      },
      {
        id: 'general-programming-antipatterns',
        moduleId: 'typescript',
        orderLabel: '3.4',
        title: '言語を問わず避けるべきプログラミング全般のアンチパターンと解消法',
        summary:
          '異なるスコープでの変数名重複（シャドーイング）、マジックナンバー、深いネスト、引数の破壊的変更、例外の握りつぶしなど、特定言語に限らずバグと保守性低下を招く典型的な悪い書き方と具体的な解消手順を学びます。',
        level: '中級',
        estimatedMinutes: 25,
        concepts: [
          {
            heading: 'なぜ「言語共通のアンチパターン」を学ぶべきか',
            body: '構文エラーや型エラーはコンパイラが教えてくれますが、「動くけれど読みにくく、将来の改修でバグを生むコード」はコンパイラを通過してしまいます。React や TypeScript に限らず、Python・Java・Go・C# などあらゆる言語で共通する悪い書き方とその解消パターンを押さえることで、コード品質が一段上がります。',
            points: [
              'スコープ違いの同名変数（変数シャドーイング）は、人間の認知負荷を高め誤参照バグの温床になる',
              'マジックナンバーや否定形フラグ、深い入れ子構造は仕様変更時の見落としを誘発する',
              '引数の直接書き換え（暗黙の副作用）や例外の握りつぶしは、原因追跡が最も困難な障害を生む',
            ],
          },
          {
            heading: 'コンパイラだけでは防げない問題をツールと設計で防ぐ',
            body: 'TypeScript などのコンパイラは型整合性は検証しますが、変数シャドーイングや空の catch ブロック、巨大関数の多くは仕様上「正当な構文」としてエラーになりません。ESLint などのリンタールールとレビュー観点（命名・早期リターン・純粋関数化）を組み合わせて防ぐのが実務の定石です。',
          },
        ],
        comparisonMeta: {
          heading: 'プログラミング全般のアンチパターンと具体的な解消法',
          subtitle:
            '言語を問わず現場で頻出する7つのアンチパターンについて、原因・解消手順・Before/After コード・ツール検知の可否を整理しています。',
          noteTitle: 'コンパイラ・リンターでの検知と運用のポイント',
          filterMode: 'general',
        },
        performanceCases: [
          {
            id: 'gp-variable-shadowing',
            title: '異なるスコープで同じ変数名を使い回す（変数シャドーイング）',
            status: 'naming-scope',
            statusLabel: '命名・スコープ · バグ誘発度 高',
            impactSummary: '外側の変数が内側から隠され、意図しないスコープの値を参照・更新してしまう',
            whySlow:
              '外側の関数スコープに user や data があるのに、内側のコールバック（map / filter / if / catch）でも同じ変数名 user や data を再宣言する書き方を「変数シャドーイング（Variable Shadowing）」と呼びます。内側では外側の変数が完全に隠れるため、コードを少し移動しただけで参照先がすり替わる深刻なバグが起きます。',
            resolutionSteps: [
              '外側と内側で役割の違いが分かる具体的な名前にリネームする（例: user → loginUser / memberUser、data → rawResponse / parsedItems）',
              'コールバックやループ変数に data・item・value のような汎用的すぎる名前を重ねて使わない',
              'ESLint の @typescript-eslint/no-shadow ルールを error にして、シャドーイングを書いた瞬間にエディタ上で警告させる',
            ],
            compilerNote:
              'JavaScript / TypeScript・Java・C#・Rust など多くの言語では、異なるスコープでの同名変数は構文仕様上「合法」のためコンパイラエラーになりません。人間の目だけに頼らず、必ずリンター（no-shadow）で機械的に禁止しましょう。',
            badCode: `// ❌ 悪い例: 外側と内側で同じ名前 user / total を使い回している
function findTeamMember(user: User, members: User[]) {
  const result = members.find((user) => {
    // ここで比較している user は両方とも内側の仮引数になってしまい常に true！
    return user.id === user.id;
  });

  if (result) {
    const user = result.name; // さらに別型(string)で上書き宣言
    console.log(user);
  }
  return result;
}`,
            goodCode: `// ✅ 解消例: スコープごとの役割が明確な別名を付ける
function findTeamMember(targetUser: User, members: User[]) {
  const matchedMember = members.find(
    (member) => member.id === targetUser.id
  );

  if (matchedMember) {
    const memberName = matchedMember.name;
    console.log(memberName);
  }
  return matchedMember;
}`,
          },
          {
            id: 'gp-magic-numbers',
            title: '意味の説明がない直書きの数値・文字列（マジックナンバー）',
            status: 'naming-scope',
            statusLabel: '命名・スコープ · 保守性低下',
            impactSummary: '数値の業務上の意味が分からず、仕様変更時の修正漏れや条件ミスが発生する',
            whySlow:
              'status === 2 や price * 1.1、timeout = 86400000 のように、文脈を知らない人が見て意味を推測できないリテラルをコード中に散在させると、数ヶ月後の自分やチームメンバーが安全に変更できなくなります。',
            resolutionSteps: [
              '意味のある名前付き定数（UPPER_SNAKE_CASE など）として定義し、単位や意図を含める（例: SESSION_TIMEOUT_MS = 24 * 60 * 60 * 1000）',
              '状態コードは数値のまま扱わず、as const オブジェクトや文字列ユニオン型（"draft" | "published" | "archived"）で表現する',
              '同じルール（税率・上限件数など）は1箇所の定数ファイルへ集約し、全箇所から参照する',
            ],
            compilerNote:
              'コンパイラは「1.1 が消費税なのか手数料なのか」を判断できません。文字列ユニオン型や定数オブジェクトに置き換えることで、初めて TypeScript の型チェックによるタイポ防止や網羅性チェックが効くようになります。',
            badCode: `// ❌ 悪い例: 2 や 1.1、5000 が何を意味するか不明
function calcOrderTotal(price: number, status: number): number {
  if (status === 2) return 0;
  const taxed = price * 1.1;
  return taxed < 5000 ? taxed + 550 : taxed;
}`,
            goodCode: `// ✅ 解消例: 名前付き定数とユニオン型で業務ルールを明文化
type OrderStatus = 'active' | 'cancelled';

const TAX_RATE = 1.1;
const FREE_SHIPPING_THRESHOLD_YEN = 5000;
const SHIPPING_FEE_YEN = 550;

function calcOrderTotal(priceYen: number, status: OrderStatus): number {
  if (status === 'cancelled') return 0;
  const taxedPrice = Math.round(priceYen * TAX_RATE);
  return taxedPrice < FREE_SHIPPING_THRESHOLD_YEN
    ? taxedPrice + SHIPPING_FEE_YEN
    : taxedPrice;
}`,
          },
          {
            id: 'gp-poor-naming-negative-bool',
            title: '意図が伝わらない省略名・否定形の真偽値フラグ',
            status: 'naming-scope',
            statusLabel: '命名・スコープ · 誤読バグ',
            impactSummary: '!isNotDisabled のような二重否定が生まれ、条件判定を逆にしてしまう',
            whySlow:
              'a / tmp / data2 / flag のような名前は中身を推測するために前後のコードを読む必要があり、isNotHidden や disableCache = false のような否定形フラグは if (!isNotHidden) の二重否定を引き起こしてバグを量産します。',
            resolutionSteps: [
              '真偽値は必ず肯定形（isVisible, hasAccess, canEdit, shouldRetry）で命名する',
              'data2・info・temp のような曖昧な名詞を避け、何を保持しているか（filteredCourses, submittedProfile）をそのまま書く',
              '配列は複数形（users）、単一要素は単数形（user）に統一する',
            ],
            compilerNote:
              '命名の分かりやすさはコンパイラでは検証できません。コードレビューで「否定形の boolean がないか」「型を見なくても変数名だけで中身が想像できるか」を確認しましょう。',
            badCode: `// ❌ 悪い例: 意味のない名前と否定形フラグによる二重否定
const flg = false;
const isNotAvailable = !stock;

if (!isNotAvailable && !flg) {
  submit(d);
}`,
            goodCode: `// ✅ 解消例: 肯定形の真偽値と具体的な名詞で直感的に読めるようにする
const isSubmitting = false;
const isInStock = stockCount > 0;

if (isInStock && !isSubmitting) {
  submitOrder(orderPayload);
}`,
          },
          {
            id: 'gp-deep-nesting',
            title: '条件分岐の深いネスト（アローコード / 入れ子地獄）',
            status: 'structure-sideeffect',
            statusLabel: '構造・副作用・例外 · 可読性低下',
            impactSummary: 'どの else がどの if に対応するか追えず、条件漏れや改修ミスが起きる',
            whySlow:
              '正常系の処理を if の内側にどんどん押し込むと、インデントが右へ突き出す「矢印型（アローコード）」になり、複数の前提条件を頭の中で同時に記憶しながら読む羽目になります。',
            resolutionSteps: [
              '異常系・前提条件を満たさないケースを関数の先頭で弾く「早期リターン（ガード節）」に書き換える',
              '複雑な条件式は意味のある名前の変数や判定関数（const canCheckout = ...）に切り出す',
              'ネストが 3 段を超えそうになったら、内側の処理を独立した小さな関数へ分割する',
            ],
            compilerNote:
              'ESLint の max-depth ルールでネストの深さ上限（例: 3段まで）を設定できます。また TypeScript は早期リターン後の変数を自動で絞り込み（Narrowing）してくれるため、型安全性とも非常に相性が良いです。',
            badCode: `// ❌ 悪い例: 正常系が深いネストの奥に埋もれている
function publishArticle(user: User | null, article: Article | null) {
  if (user) {
    if (user.role === 'editor') {
      if (article) {
        if (article.title.trim().length > 0) {
          return saveAndPublish(article);
        } else {
          return 'タイトルが空です';
        }
      }
    } else {
      return '権限がありません';
    }
  }
  return 'ログインが必要です';
}`,
            goodCode: `// ✅ 解消例: 早期リターン（ガード節）でフラットな構造にする
function publishArticle(user: User | null, article: Article | null) {
  if (!user) return 'ログインが必要です';
  if (user.role !== 'editor') return '権限がありません';
  if (!article) return '記事が見つかりません';
  if (!article.title.trim()) return 'タイトルが空です';

  return saveAndPublish(article);
}`,
          },
          {
            id: 'gp-hidden-mutation',
            title: '引数のオブジェクト・配列を関数内で直接書き換える（暗黙の副作用）',
            status: 'structure-sideeffect',
            statusLabel: '構造・副作用・例外 · 追跡困難バグ',
            impactSummary: '呼び出し元のデータが予期せず破壊され、別画面やReact再描画に原因不明の不具合が出る',
            whySlow:
              '「並び替えた配列を返すだけ」に見える関数の中で items.sort() や user.score = 0 を実行すると、呼び出し元が保持している元の配列・オブジェクトまで書き換わってしまいます。特に JavaScript の sort() / reverse() / splice() は破壊的メソッドのため定番の落とし穴です。',
            resolutionSteps: [
              '関数の引数には TypeScript の readonly（readonly Item[] や Readonly<User>）を付けて破壊的操作をコンパイルエラーにする',
              '配列を並び替えるときは [...items].sort(...) または非破壊の items.toSorted(...) を使う',
              'オブジェクトを更新するときは元のオブジェクトを変更せず、スプレッド構文 { ...user, score: nextScore } で新しいオブジェクトを返す',
            ],
            compilerNote:
              'TypeScript で引数型に readonly 修飾子（readonly Item[]）を付けておけば、関数内で .sort() や .push() を呼んだ瞬間にコンパイラが型エラーで防いでくれます。',
            badCode: `// ❌ 悪い例: 引数 scores を破壊的に並び替えている（呼び出し元の配列も変わる）
function getTopThree(scores: number[]): number[] {
  scores.sort((a, b) => b - a);
  return scores.slice(0, 3);
}`,
            goodCode: `// ✅ 解消例: readonly で保護し、元の配列を変更せず新しい配列を返す
function getTopThree(scores: readonly number[]): number[] {
  return [...scores].sort((a, b) => b - a).slice(0, 3);
}`,
          },
          {
            id: 'gp-swallowed-exception',
            title: '例外の握りつぶし（空の catch ブロック）',
            status: 'structure-sideeffect',
            statusLabel: '構造・副作用・例外 · 障害隠蔽',
            impactSummary: 'エラーが起きているのに黙って続行し、データ破損や原因不明の不具合になる',
            whySlow:
              'try { ... } catch (e) {} のように例外を何もせず無視すると、API 失敗・JSON パースエラー・ストレージ容量超過などが起きてもログに一切残らず、本番障害の調査に何倍もの時間がかかります。',
            resolutionSteps: [
              'catch ブロックでは「原因ログの記録」「ユーザーへのエラー表示」「安全なフォールバック返却（意図をコメント明記）」のいずれかを必ず行う',
              '復旧できないエラーは無理に握りつぶさず、文脈情報を添えて上位へ再スロー（throw new Error(..., { cause: err })）する',
              'ESLint の no-empty ルールを有効にし、空の catch ブロックを禁止する',
            ],
            compilerNote:
              'TypeScript / JavaScript では空の catch ブロックはコンパイルエラーになりません。ESLint の no-empty ルールやコードレビューで確実に排除しましょう。',
            badCode: `// ❌ 悪い例: 失敗しても何事もなかったように黙って処理を終える
async function saveProfile(payload: Profile) {
  try {
    await fetch('/api/profile', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch (e) {
    // 何もしない（障害に気づけない）
  }
}`,
            goodCode: `// ✅ 解消例: ステータス確認・ログ記録・呼び出し元へのエラー通知を行う
async function saveProfile(payload: Profile): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(\`保存に失敗しました (HTTP \${res.status})\`);
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : '通信エラーが発生しました';
    console.error('saveProfile failed:', err);
    return { ok: false, error: message };
  }
}`,
          },
          {
            id: 'gp-god-function-dry',
            title: '責務過多な巨大関数（神関数）とコピペ重複（DRY 違反）',
            status: 'structure-sideeffect',
            statusLabel: '構造・副作用・例外 · 変更困難',
            impactSummary: '1箇所の仕様変更で複数箇所を修正する羽目になり、テストも書けなくなる',
            whySlow:
              '入力検証・金額計算・API通信・エラー整形・画面表示を1つの長大な関数に詰め込んだり、同じ計算ロジックを複数ファイルへコピペすると、変更時の修正漏れとバグ混入率が急増します。',
            resolutionSteps: [
              '「入力の検証」「データ変換・計算」「通信・保存」のように、1関数1責務（単一責任の原則）で小さく分割する',
              '2〜3箇所以上で同じビジネスルール（例: 税込計算や日付フォーマット）が出てきたら、共通の純粋関数へ抽出して単体テストを書く',
              '無理な早期抽象化は避け、「意味が同じルール」だけを共通化する（見た目が似ているだけの別ルールは混ぜない）',
            ],
            compilerNote:
              '関数の長さや責務の混在はコンパイラでは検知できません。関数名が「〜して〜して〜する」と長くならずに一言で表せるかを分割の目安にしましょう。',
            badCode: `// ❌ 悪い例: 検証・計算・送信が1関数に混在し、別画面にも同じ税込計算をコピペ
async function handleCheckout(items: CartItem[], email: string) {
  if (!email.includes('@')) throw new Error('メール不正');
  let sum = 0;
  for (const i of items) { sum += Math.round(i.price * 1.1) * i.qty; }
  const res = await fetch('/api/orders', { method: 'POST', body: JSON.stringify({ email, sum }) });
  return res.json();
}`,
            goodCode: `// ✅ 解消例: 責務ごとに純粋関数と通信関数を分離して再利用・テスト可能にする
function validateEmail(email: string): boolean {
  return email.trim().includes('@');
}

function calcTaxIncludedTotal(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + Math.round(item.price * 1.1) * item.qty, 0);
}

async function handleCheckout(items: readonly CartItem[], email: string) {
  if (!validateEmail(email)) throw new Error('有効なメールアドレスを入力してください');
  const total = calcTaxIncludedTotal(items);
  return postOrder({ email, total });
}`,
          },
        ],
        codeExamples: [
          {
            filename: 'eslint.config.js（ESLint Flat Config + typescript-eslint 公式構成）',
            language: 'ts',
            caption: 'defineConfig と typescript-eslint を使い、変数シャドーイング・空 catch・深いネストを自動検出する例',
            code: `// @ts-check
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['**/*.{ts,tsx}'],
  extends: [js.configs.recommended, tseslint.configs.recommended],
  rules: {
    // 異なるスコープでの変数名重複（シャドーイング）を禁止（コア規則を無効化し TS 版を有効化）
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',
    // 空の catch ブロックによる例外握りつぶしを禁止
    'no-empty': ['error', { allowEmptyCatch: false }],
    // ネストの深さを3段までに制限
    'max-depth': ['warn', 3],
    // 再代入しない変数は const を強制
    'prefer-const': 'error',
  },
});`,
          },
        ],
        bestPractices: [
          '「変数シャドーイング禁止（no-shadow）」「空 catch 禁止」「readonly によるミューテーション防止」は、気合いに頼らず ESLint と TypeScript の型設定で仕組み化しましょう。',
          'コードを書いた直後に「変数名だけでスコープと役割が区別できるか」「早期リターンでインデントを浅くできないか」の 2 点を見直すだけで、読みやすさと安全性が大きく向上します。',
        ],
        tryInEditorTitle: '変数シャドーイングのバグ再現と解消デモ',
        tryInEditorCode: `import React, { useState } from 'react';

interface Member {
  id: number;
  name: string;
}

const MEMBERS: Member[] = [
  { id: 1, name: '佐藤（管理者）' },
  { id: 2, name: '鈴木（開発）' },
  { id: 3, name: '高橋（デザイン）' },
];

// ❌ 悪い例: 内側の仮引数も同じ名前 member にしてシャドーイングが発生
function findWithShadowingBug(member: Member, list: Member[]): Member | undefined {
  // 内側の member が外側の member を隠してしまい、
  // member.id === member.id が常に true になって必ず先頭要素が返る！
  return list.find((member) => member.id === member.id);
}

// ✅ 解消例: 役割が明確な別の変数名（targetMember / candidate）を付ける
function findSafely(targetMember: Member, list: Member[]): Member | undefined {
  return list.find((candidate) => candidate.id === targetMember.id);
}

export default function App() {
  const [selectedId, setSelectedId] = useState<number>(3);
  const target = MEMBERS.find((m) => m.id === selectedId) ?? MEMBERS[0];

  const badResult = findWithShadowingBug(target, MEMBERS);
  const goodResult = findSafely(target, MEMBERS);

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <h2 className="text-base font-bold text-slate-900">変数シャドーイングのバグ体験</h2>
      <div className="flex flex-wrap gap-2">
        {MEMBERS.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedId(m.id)}
            className={\`px-3 py-1.5 text-xs font-medium rounded-lg border \${
              selectedId === m.id
                ? 'border-sky-600 bg-sky-50 text-sky-900'
                : 'border-slate-200 bg-white text-slate-700'
            }\`}
          >
            検索対象: {m.name}
          </button>
        ))}
      </div>

      <div className="p-4 border border-rose-200 rounded-xl bg-rose-50/60 space-y-1">
        <div className="text-xs font-bold text-rose-800">悪い例（同名変数シャドーイング）の結果</div>
        <div className="text-sm font-semibold text-rose-950">{badResult?.name}</div>
        <p className="text-xs text-rose-700">
          誰を選んでも外側の引数が隠され、常に先頭の「佐藤」が返ってしまいます。
        </p>
      </div>

      <div className="p-4 border border-emerald-200 rounded-xl bg-emerald-50/60 space-y-1">
        <div className="text-xs font-bold text-emerald-800">解消例（明確に別名を付けた場合）の結果</div>
        <div className="text-sm font-semibold text-emerald-950">{goodResult?.name}</div>
        <p className="text-xs text-emerald-800">
          targetMember と candidate を明確に分けたため、正しく選択対象を取得できます。
        </p>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-general-antipatterns',
          question:
            '外側のスコープにある変数と同名の変数を内側のブロックやコールバック引数で再宣言してしまい、外側の変数が参照できなくなるアンチパターンを何と呼びますか？また主な対策として正しいものはどれですか？',
          options: [
            '変数シャドーイングと呼び、役割が分かる別名を付けつつ ESLint の no-shadow で自動検知する',
            'ホイスティングと呼び、すべて var で宣言すれば解消する',
            'メモ化と呼び、React Compiler を導入すれば自動で別名へ変換される',
            'ポリモーフィズムと呼び、同じ変数名を使い回すほどメモリ効率が上がる',
          ],
          correctIndex: 0,
          explanation:
            '異なるスコープでの変数名重複は「変数シャドーイング」と呼ばれ、コンパイラは構文エラーにしません。役割に応じた具体的な命名と ESLint の no-shadow / @typescript-eslint/no-shadow ルールで確実に防ぐのがベストプラクティスです。',
        },
      },
    ],
  },
  {
    id: 'api',
    orderNumber: '04',
    title: 'API 連携と非同期データ取得',
    shortTitle: 'API連携',
    description:
      'REST API の基本から fetch + async/await による型安全な通信、ローディング/エラー/中断制御（AbortController）、TanStack Query までを学びます。',
    sections: [
      {
        id: 'api-fetch-async',
        moduleId: 'api',
        orderLabel: '4.1',
        title: 'fetch API・async/await と HTTP メソッドの基本',
        summary:
          'ブラウザ標準の fetch API を使い、REST API と JSON データをやり取りする実践的な書き方とエラー判定の注意点を学びます。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: 'REST API の4つの基本操作（CRUD）',
            body: 'フロントエンドは HTTP メソッドとエンドポイント URL の組み合わせでバックエンドサーバーと通信します。',
            points: [
              'GET: データの取得（一覧取得・詳細取得）',
              'POST: 新しいリソースの作成（リクエストボディに JSON を送信）',
              'PUT / PATCH: 既存リソースの全体置換（PUT）または部分更新（PATCH）',
              'DELETE: 指定したリソースの削除',
            ],
          },
          {
            heading: 'fetch で忘れがちな response.ok チェック',
            body: 'fetch() は 404 Not Found や 500 Internal Server Error でも Promise が reject（例外発生）になりません。必ず if (!res.ok) throw new Error(...) でHTTPエラーを明示的にハンドリングします。',
          },
        ],
        codeExamples: [
          {
            filename: 'src/api/tasks.ts',
            language: 'ts',
            caption: '型安全な GET / POST ヘルパー関数の実装例',
            code: `export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export async function fetchTasks(): Promise<Task[]> {
  const res = await fetch('/api/tasks');
  if (!res.ok) {
    throw new Error(\`取得に失敗しました (HTTP \${res.status})\`);
  }
  return (await res.json()) as Task[];
}

export async function createTask(title: string): Promise<Task> {
  const res = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, completed: false }),
  });
  if (!res.ok) {
    throw new Error(\`作成に失敗しました (HTTP \${res.status})\`);
  }
  return (await res.json()) as Task;
}`,
          },
        ],
        bestPractices: [
          'API キーなどの秘密情報はフロントエンドの fetch ヘッダーに直書きせず、自前のバックエンド（/api/* プロキシ）経由で呼び出しましょう。',
          'JSON を送信する POST / PATCH では必ず headers に "Content-Type": "application/json" を付与します。',
        ],
        tryInEditorTitle: '擬似 fetch + async/await 体験',
        tryInEditorCode: `import React, { useState } from 'react';

interface Article {
  id: number;
  title: string;
  category: string;
}

// ネットワーク通信を模擬する非同期関数
function mockFetchArticles(shouldFail: boolean): Promise<Article[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('HTTP 503: サーバーが一時的に混雑しています'));
      } else {
        resolve([
          { id: 1, title: 'React 19 の新機能まとめ', category: 'React' },
          { id: 2, title: 'TypeScript 型パズル入門', category: 'TypeScript' },
          { id: 3, title: 'REST API 設計ベストプラクティス', category: 'API' },
        ]);
      }
    }, 650);
  });
}

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async (fail: boolean) => {
    setLoading(true);
    setError(null);
    try {
      const data = await mockFetchArticles(fail);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラー');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">API フェッチ状態管理</h2>
      <div className="flex gap-2">
        <button onClick={() => load(false)} disabled={loading} className="px-3 py-1.5 text-sm bg-sky-700 text-white rounded-md hover:bg-sky-800 disabled:opacity-50">
          正常取得 (200 OK)
        </button>
        <button onClick={() => load(true)} disabled={loading} className="px-3 py-1.5 text-sm border border-rose-300 text-rose-700 rounded-md hover:bg-rose-50 disabled:opacity-50">
          エラー再現 (503)
        </button>
      </div>

      {loading && <p className="text-sm text-sky-700">通信中...</p>}
      {error && <p className="p-3 text-sm bg-rose-50 border border-rose-200 text-rose-800 rounded-lg">{error}</p>}
      {!loading && !error && articles.length > 0 && (
        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
          {articles.map((a) => (
            <li key={a.id} className="p-3">
              <div className="text-xs text-slate-500">{a.category}</div>
              <div className="text-sm font-medium text-slate-900">{a.title}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
        quiz: {
          id: 'quiz-api-fetch',
          question:
            'ブラウザ標準の fetch() がサーバーから HTTP 404 エラーを受け取ったときの挙動として正しいものはどれですか？',
          options: [
            '自動的に例外（reject）が投げられ catch ブロックへ入る',
            'Promise は成功（resolve）し、response.ok が false になる',
            '自動的に3回までリトライされる',
            'null が返却される',
          ],
          correctIndex: 1,
          explanation:
            'fetch はネットワーク切断などの通信障害時のみ reject されます。4xx / 5xx 応答は response.ok === false を自分で確認して例外を投げる必要があります。',
        },
      },
      {
        id: 'api-state-patterns',
        moduleId: 'api',
        orderLabel: '4.2',
        title: '3状態設計と AbortController によるレースコンディション対策',
        summary:
          'useEffect 内でのデータ取得時に起きやすい競合状態（古い通信結果で最新結果を上書きするバグ）を防ぐ安全な設計を学びます。',
        level: '中級',
        estimatedMinutes: 18,
        concepts: [
          {
            heading: '必ず用意する 3つの UI 状態',
            body: '非同期通信を伴う画面では、データ取得成功時だけでなく「読み込み中（Loading）」「エラー発生時（Error + 再試行ボタン）」「データ0件時（Empty State）」を設計することで実用的な品質になります。',
          },
          {
            heading: 'AbortController で不要なリクエストを中断',
            body: '検索キーワードを素早く打ち替えると、1回目のリクエストが2回目より遅く返って画面が古い結果に戻ることがあります。useEffect のクリーンアップで controller.abort() を呼ぶことで古い通信をキャンセルできます。',
          },
        ],
        codeExamples: [
          {
            filename: 'src/hooks/useUserSearch.ts',
            language: 'tsx',
            caption: 'AbortController を使った競合しない検索フック',
            code: `import { useEffect, useState } from 'react';

export function useUserSearch(query: string) {
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    fetch(\`/api/users?q=\${encodeURIComponent(query)}\`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('検索エラー');
        return res.json();
      })
      .then((data: string[]) => setResults(data))
      .catch((err: unknown) => {
        // 中断による AbortError は正常なキャンセルなので無視
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query]);

  return { results, loading };
}`,
          },
        ],
        bestPractices: [
          'useEffect のコールバック自体を async () => {} にはできません（Promiseを返すとクリーンアップ関数とみなされないため）。内部で async 関数を定義して呼び出しましょう。',
          'エラー表示には原因だけでなく「再試行」ボタンを添えるとユーザーの離脱を防げます。',
        ],
        tryInEditorTitle: 'リアルタイム絞り込み & 空状態UI',
        tryInEditorCode: `import React, { useMemo, useState } from 'react';

const DOCS = [
  { id: 1, title: 'useState の基本', tag: 'Hooks' },
  { id: 2, title: 'useEffect とクリーンアップ', tag: 'Hooks' },
  { id: 3, title: 'AbortController の使い方', tag: 'API' },
  { id: 4, title: 'TypeScript ジェネリクス', tag: 'TypeScript' },
];

export default function App() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOCS;
    return DOCS.filter(
      (d) => d.title.toLowerCase().includes(q) || d.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="p-5 max-w-md mx-auto space-y-3">
      <h2 className="text-lg font-bold text-slate-900">ドキュメント検索（空状態ハンドリング）</h2>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="例: Hooks, API, TypeScript..."
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-white"
      />
      {filtered.length === 0 ? (
        <div className="p-6 text-center border border-slate-200 rounded-lg bg-slate-50 space-y-2">
          <p className="text-sm text-slate-600">「{query}」に一致する項目は見つかりませんでした。</p>
          <button onClick={() => setQuery('')} className="text-xs font-medium text-sky-700 hover:underline">
            検索条件をクリア
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
          {filtered.map((doc) => (
            <li key={doc.id} className="px-3 py-2.5 flex justify-between text-sm">
              <span className="text-slate-900 font-medium">{doc.title}</span>
              <span className="text-xs text-slate-500">{doc.tag}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
        quiz: {
          id: 'quiz-api-patterns',
          question:
            'useEffect 内の fetch 通信で、検索条件が変わったときに古い通信リクエストをキャンセルするために使うブラウザ標準 API はどれですか？',
          options: [
            'AbortController',
            'EventEmitter',
            'ResizeObserver',
            'MutationObserver',
          ],
          correctIndex: 0,
          explanation:
            'AbortController の signal を fetch に渡し、クリーンアップ関数で controller.abort() を呼ぶことで不要な通信を安全に中断できます。',
        },
      },
      {
        id: 'api-tanstack-query',
        moduleId: 'api',
        orderLabel: '4.3',
        title: 'TanStack Query (React Query) によるサーバー状態管理',
        summary:
          '実務のReactアプリで定番となっているデータ取得ライブラリ TanStack Query が、なぜ useEffect 手書きより優れているのかを学びます。',
        level: '実践',
        estimatedMinutes: 16,
        concepts: [
          {
            heading: 'クライアント状態とサーバー状態を分ける（TanStack Query v5）',
            body: 'モーダルの開閉や入力中のフォームは「クライアント状態」、APIから取得するデータは「サーバー状態」です。サーバー状態はキャッシュ・重複リクエスト排除・バックグラウンド再取得が難しく、TanStack Query v5 のような専用ライブラリに任せるのが現代の標準です。',
            points: [
              'v5 では単一オブジェクト引数 useQuery({ queryKey, queryFn, staleTime, gcTime }) に統一（旧 cacheTime は gcTime へ改名）',
              '初回データ未取得状態は isPending（バックグラウンド再取得中は isFetching）で明確に区別できる',
              'queryKey ごとに自動キャッシュし、複数コンポーネントの同一リクエストを1回に統合',
              'useMutation + invalidateQueries でデータ更新後に一覧を自動最新化',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/ProjectList.tsx',
            language: 'tsx',
            caption: 'TanStack Query v5 の useQuery / useMutation の記述イメージ',
            code: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks, createTask } from '../api/tasks';

export function ProjectList() {
  const queryClient = useQueryClient();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: 60_000,       // 1分間はキャッシュを新鮮とみなす
    gcTime: 5 * 60_000,      // 未使用キャッシュをメモリ保持する時間（旧 cacheTime）
  });

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      // 追加成功後に tasks キャッシュを自動再取得
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  if (isPending) return <p>読み込み中...</p>;
  if (isError) return <p>エラー: {error.message}</p>;

  return (
    <div>
      <button onClick={() => mutation.mutate('新しいタスク')}>追加</button>
      <ul>
        {data.map((task) => <li key={task.id}>{task.title}</li>)}
      </ul>
    </div>
  );
}`,
          },
        ],
        bestPractices: [
          '小規模な学習アプリではまず標準の fetch + async/await の仕組みを理解し、複数画面で同じAPIデータを共有する段階で TanStack Query（または SWR）を導入しましょう。',
          'queryKey は ["users", userId] のようにパラメータを含めた配列で管理すると、キャッシュの無効化が直感的に行えます。',
        ],
        tryInEditorTitle: 'シンプルなキャッシュ機構の仕組み体験',
        tryInEditorCode: `import React, { useRef, useState } from 'react';

export default function App() {
  const cacheRef = useRef<Record<string, { value: string; time: string }>>({});
  const [key, setKey] = useState('users');
  const [log, setLog] = useState<string>('キーを選んで取得してください');

  const fetchWithCache = (resource: string) => {
    setKey(resource);
    const cached = cacheRef.current[resource];
    if (cached) {
      setLog(\`[キャッシュHIT] \${resource} -> \${cached.value} (取得時刻: \${cached.time})\`);
      return;
    }
    const now = new Date().toLocaleTimeString('ja-JP');
    const value = resource === 'users' ? '12名のユーザー' : '8件のプロジェクト';
    cacheRef.current[resource] = { value, time: now };
    setLog(\`[新規API通信] \${resource} -> \${value} (取得時刻: \${now})\`);
  };

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">クエリキャッシュの動き</h2>
      <div className="flex gap-2">
        <button onClick={() => fetchWithCache('users')} className="px-3 py-1.5 text-sm bg-sky-700 text-white rounded-md">
          /api/users を取得
        </button>
        <button onClick={() => fetchWithCache('projects')} className="px-3 py-1.5 text-sm border border-slate-200 rounded-md bg-white hover:bg-slate-50">
          /api/projects を取得
        </button>
      </div>
      <div className="p-3 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed">
        選択中: {key}
        <br />
        {log}
      </div>
      <p className="text-xs text-slate-500">同じボタンを2回押すとキャッシュから即座に返る仕組みを確認できます。</p>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-api-tanstack',
          question:
            'TanStack Query でデータ更新（POST/DELETEなど）が成功した直後に、関連する一覧キャッシュを再取得させるメソッドはどれですか？',
          options: [
            'queryClient.invalidateQueries()',
            'window.localStorage.clear()',
            'React.forceUpdate()',
            'useState.reset()',
          ],
          correctIndex: 0,
          explanation:
            'queryClient.invalidateQueries({ queryKey: [...] }) を呼ぶことで該当キーのキャッシュが古いとマークされ、最新のサーバーデータが自動再取得されます。',
        },
      },
    ],
  },
  {
    id: 'frameworks',
    orderNumber: '05',
    title: '有名なフレームワークとエコシステム',
    shortTitle: 'フレームワーク',
    description:
      'Next.js・React Router (Remix)・Astro・Vite SPA・Expo などの主要フレームワークの違いと、状態管理・フォーム・CSS選定を学びます。',
    sections: [
      {
        id: 'fw-nextjs',
        moduleId: 'frameworks',
        orderLabel: '5.1',
        title: 'Next.js 16 (App Router) — フルスタック React の筆頭',
        summary:
          'Turbopack 標準化・Cache Components（"use cache"）・proxy.ts・React Compiler 統合を備えた Next.js 16 の最新アーキテクチャを理解します。',
        level: '中級',
        estimatedMinutes: 18,
        concepts: [
          {
            heading: 'Next.js 16 の主要アーキテクチャと刷新ポイント',
            body: 'React 自体は UI 描画ライブラリであり、ルーティング・SSR・キャッシュ制御・ネットワーク境界は含みません。Next.js 16 はこれらを統合し、Rust 製バンドラ Turbopack を開発・本番ビルド両方のデフォルトに採用するとともに、明示的なキャッシュ設計へ刷新されました。',
            points: [
              'Server / Client Components: デフォルトは Server Component。useState や onClick など対話が必要な末端部品だけ "use client" を宣言',
              'Cache Components & "use cache": デフォルト動的レンダリングとなり、キャッシュしたい関数・コンポーネントに "use cache" と cacheLife() を明示するオプトイン方式へ統一（next.config.ts で cacheComponents: true）',
              '非同期 Request API: 動的ルートの params / searchParams や cookies() / headers() はすべて Promise のため必ず await する',
              'proxy.ts（旧 middleware.ts の後継）: ネットワーク境界でのリダイレクト・ヘッダー処理を担う Node.js ランタイム標準ファイルへ移行',
              'Turbopack 標準採用 & React Compiler 統合: next.config.ts に reactCompiler: true を指定するだけで自動メモ化に対応',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'app/courses/[category]/page.tsx',
            language: 'tsx',
            caption: 'Next.js 16: "use cache"・cacheLife・非同期 await params を使った Server Component 例',
            code: `import { cacheLife } from 'next/cache';

async function getCourses(category: string) {
  'use cache';
  cacheLife('hours'); // プリセットまたはカスタム寿命を明示

  const res = await fetch(\`https://api.example.com/courses?category=\${encodeURIComponent(category)}\`);
  if (!res.ok) throw new Error('取得に失敗しました');
  return (await res.json()) as { id: string; title: string }[];
}

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  // Next.js 16 では params / searchParams は必ず await する
  const { category } = await params;
  const courses = await getCourses(category);

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold">{category} コース一覧</h1>
      <ul className="mt-4 space-y-2">
        {courses.map((c) => (
          <li key={c.id}>{c.title}</li>
        ))}
      </ul>
    </main>
  );
}`,
          },
          {
            filename: 'next.config.ts',
            language: 'ts',
            caption: 'Next.js 16 で Cache Components と React Compiler を有効化する設定例',
            code: `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactCompiler: true,
};

export default nextConfig;`,
          },
        ],
        bestPractices: [
          'Next.js App Router ではページ全体を "use client" にせず、インタラクティブなボタンやフォームだけ小さな Client Component に切り出すのが鉄則です。',
          'Next.js 16 の Cache Components では "use cache" と cacheLife() でキャッシュ境界を明示できるため、意図しない古いデータ配信を防げます。',
          'リクエスト前のリダイレクトやヘッダー制御には、非推奨となった middleware.ts ではなく proxy.ts（export function proxy(request: NextRequest)）を使いましょう。',
        ],
        tryInEditorTitle: 'Server / Client 境界の設計チェック',
        tryInEditorCode: `import React, { useState } from 'react';

interface Block {
  name: string;
  needsInteraction: boolean;
  reason: string;
}

const BLOCKS: Block[] = [
  { name: '記事本文・メタデータ取得', needsInteraction: false, reason: 'DB直接取得ができJS送信量を減らせるため Server Component が最適' },
  { name: 'いいねボタン (useState)', needsInteraction: true, reason: 'クリックイベントと状態を持つため "use client" が必要' },
  { name: '検索フィルタ入力欄', needsInteraction: true, reason: 'onChange とブラウザ入力状態を扱うため Client Component' },
  { name: 'フッターの静的リンク集', needsInteraction: false, reason: '対話処理がないため Server Component のままで高速' },
];

export default function App() {
  const [filter, setFilter] = useState<'all' | 'server' | 'client'>('all');

  const visible = BLOCKS.filter((b) => {
    if (filter === 'server') return !b.needsInteraction;
    if (filter === 'client') return b.needsInteraction;
    return true;
  });

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">RSC 設計ガイド</h2>
      <div className="flex gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {(['all', 'server', 'client'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={\`px-3 py-1 text-xs font-medium rounded-md \${
              filter === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }\`}
          >
            {tab === 'all' ? 'すべて' : tab === 'server' ? 'Server Component' : 'Client Component'}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {visible.map((b) => (
          <div key={b.name} className="p-3 border border-slate-200 rounded-lg bg-white">
            <div className="flex justify-between items-baseline">
              <span className="font-semibold text-sm text-slate-900">{b.name}</span>
              <span className="text-xs font-mono text-sky-700">
                {b.needsInteraction ? '"use client"' : 'Server'}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">{b.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-fw-nextjs',
          question:
            'Next.js App Router において、useState や onClick などのブラウザ対話機能を使うコンポーネントの先頭に記述するディレクティブはどれですか？',
          options: ['"use server"', '"use client"', '"use strict"', '"use browser"'],
          correctIndex: 1,
          explanation:
            'App Router ではデフォルトが Server Component のため、Hooks やブラウザイベントを扱うファイル先頭に "use client" を明記します。',
        },
      },
      {
        id: 'fw-remix-astro',
        moduleId: 'frameworks',
        orderLabel: '5.2',
        title: 'React Router v8・Astro 7・Vite 8 SPA・Expo SDK 58 の比較',
        summary:
          'プロジェクトの目的（管理画面・ブログ・ネイティブアプリ・Web標準重視）に応じた最新の React 系フレームワーク選定軸を学びます。',
        level: '中級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: '用途別の主要フレームワーク地図',
            body: 'すべての案件に同じフレームワークが最適とは限りません。要件に合わせて適切なツールを選ぶ判断軸を持ちましょう。',
            points: [
              'Vite 8 + React 19 (SPA): Rolldown バンドラ＆Oxc ベースで起動・ビルドとも超高速。ログイン必須の社内管理画面やツール系アプリに最適',
              'Next.js 16: Turbopack 標準・Cache Components（"use cache"）・RSC を備えたフルスタック Web サービスの筆頭',
              'React Router v8 (Framework Mode): v7 の Future Flags を標準化（Node 22.22+ 対応）。app/routes.ts と +types 自動型生成・loader / action による Web 標準設計',
              'Astro 7: Vite 8 へ移行したコンテンツ最速フレームワーク。Live Content Collections・Fonts API・CSP・JSX 準拠 compressHTML・Zod 4（astro/zod）を標準搭載',
              'Expo SDK 58 (React Native 0.88 + React 19): iOS / Android ネイティブアプリを Expo Router や公式ネイティブモジュールで構築',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'terminal',
            language: 'bash',
            caption: '主要フレームワーク別の初期セットアップコマンド',
            code: `# Next.js 16 (App Router + TypeScript + Tailwind + React Compiler)
npx create-next-app@latest my-next-app

# React Router v8 (Framework Mode)
npx create-react-router@latest my-router-app

# Astro 7 (React インテグレーション対応)
npm create astro@latest my-astro-site

# Expo SDK 58 (React Native で iOS / Android アプリ作成)
npx create-expo-app@latest my-mobile-app`,
          },
        ],
        bestPractices: [
          '最初は Vite + React + TypeScript で React 本体の基礎を固めてから Next.js に進むと、サーバー側とクライアント側の境界で混乱しにくくなります。',
          '専用のフレームワーク比較ページ（「フレームワーク」タブ）で要件別診断も試してみましょう。',
        ],
        tryInEditorTitle: 'プロジェクト要件からフレームワーク選定',
        tryInEditorCode: `import React, { useState } from 'react';

type Goal = 'spa' | 'seo' | 'blog' | 'mobile';

const RECOMMENDATIONS: Record<Goal, { name: string; reason: string; cmd: string }> = {
  spa: {
    name: 'Vite + React',
    reason: '設定がシンプルで起動が超高速。ダッシュボードやツール系SPAに最適です。',
    cmd: 'npm create vite@latest my-app -- --template react-ts',
  },
  seo: {
    name: 'Next.js (App Router)',
    reason: 'SSR・SSG・メタデータ最適化が標準装備。検索流入が重要なWebサービスに最適です。',
    cmd: 'npx create-next-app@latest my-app',
  },
  blog: {
    name: 'Astro + React Islands',
    reason: '標準でJavaScript送信量ゼロ。記事やLPを圧倒的な速度で配信できます。',
    cmd: 'npm create astro@latest my-blog',
  },
  mobile: {
    name: 'Expo (React Native)',
    reason: 'ReactとTypeScriptのまま iOS / Android アプリを1つのコードベースで構築できます。',
    cmd: 'npx create-expo-app@latest my-mobile',
  },
};

export default function App() {
  const [goal, setGoal] = useState<Goal>('spa');
  const rec = RECOMMENDATIONS[goal];

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">フレームワーク選定ミニ診断</h2>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['spa', '管理画面・ツール'],
            ['seo', '公開Webサービス'],
            ['blog', 'ブログ・LP'],
            ['mobile', 'スマホアプリ'],
          ] as [Goal, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setGoal(id)}
            className={\`px-3 py-2 text-xs font-medium rounded-md border \${
              goal === id ? 'border-sky-600 bg-sky-50 text-sky-900' : 'border-slate-200 bg-white text-slate-700'
            }\`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="p-4 border border-slate-200 rounded-lg bg-white space-y-2">
        <div className="font-bold text-slate-900">おすすめ: {rec.name}</div>
        <p className="text-sm text-slate-600">{rec.reason}</p>
        <code className="block p-2 text-xs bg-slate-900 text-slate-100 rounded overflow-x-auto">
          {rec.cmd}
        </code>
      </div>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-fw-compare',
          question:
            'ブログやドキュメントサイトなど静的コンテンツが中心で、必要な部分だけ React コンポーネントを動かす（Islands Architecture）フレームワークはどれですか？',
          options: ['Astro', 'Expo', 'Express', 'Electron'],
          correctIndex: 0,
          explanation:
            'Astro は Islands Architecture を採用しており、デフォルトではHTML/CSSのみを出力し、対話が必要なコンポーネントだけを選択的にハイドレーションします。',
        },
      },
      {
        id: 'fw-ecosystem',
        moduleId: 'frameworks',
        orderLabel: '5.3',
        title: '状態管理・フォーム・スタイリングの定番エコシステム',
        summary:
          'Zustand / Redux Toolkit、React Hook Form + Zod、Tailwind CSS など、実務の React + TypeScript 開発で組み合わされる周辺ライブラリを整理します。',
        level: '実践',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: 'カテゴリ別の実務スタンダード',
            body: 'React はエコシステムが非常に豊富です。すべてを一度に覚える必要はありませんが、各ライブラリの最新メジャー版（Zod v4・Tailwind CSS v4 等）の書き方を押さえておくと現場で迷いません。',
            points: [
              'グローバル状態管理: Zustand v5（React 標準の useSyncExternalStore 採用・軽量）、Jotai（アトム単位）、Redux Toolkit（大規模向け）',
              'フォーム + バリデーション: React Hook Form + Zod v4（z.email() などトップレベル関数でツリーシェイク対応、軽量な zod/mini や標準 z.toJSONSchema() を内蔵）',
              'スタイリング: Tailwind CSS v4（tailwind.config.js 不要、CSS 内で @import "tailwindcss"; と @theme でトークン定義）、CSS Modules',
              'テスト: Vitest 5（Vite 8 対応・高速並列テスト）+ React Testing Library、Playwright（E2E）',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/schemas/signup.ts',
            language: 'ts',
            caption: 'Zod v4: トップレベル形式バリデータ z.email() と型推論 z.infer の例',
            code: `import * as z from 'zod';

export const signupSchema = z.object({
  // Zod v4 では z.string().email() は非推奨となり、トップレベルの z.email() が推奨
  email: z.email('正しいメールアドレスを入力してください'),
  password: z.string().min(8, 'パスワードは8文字以上にしてください'),
});

// スキーマ定義から TypeScript の型を自動抽出（二重管理を防止）
export type SignupFormValues = z.infer<typeof signupSchema>;

// Zod v4 標準で JSON Schema への変換も可能
export const signupJsonSchema = z.toJSONSchema(signupSchema);`,
          },
        ],
        bestPractices: [
          'まず React 標準の useState と Props バケツリレー解消のための Context を使い、本当に必要になったときに Zustand などの外部状態管理を導入しましょう。',
          'Zod v4 ではフォーマット検証が z.email() / z.url() / z.uuid() のようにトップレベル関数化されました。クライアントバンドル容量を極限まで抑えたい場合は zod/mini も選択できます。',
          'Tailwind CSS v4 では @tailwindcss/vite プラグインと CSS の @import "tailwindcss"; / @theme を使う CSS ファースト構成が標準です。',
        ],
        tryInEditorTitle: 'シンプルなバリデーション付き登録フォーム',
        tryInEditorCode: `import React, { useState } from 'react';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [done, setDone] = useState(false);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.includes('@')) nextErrors.email = '有効なメールアドレスを入力してください';
    if (password.length < 8) nextErrors.password = 'パスワードは8文字以上で入力してください';

    setErrors(nextErrors);
    setDone(Object.keys(nextErrors).length === 0);
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      <h2 className="text-lg font-bold text-slate-900 mb-3">バリデーション実践フォーム</h2>
      <form onSubmit={validateAndSubmit} className="space-y-3 p-4 border border-slate-200 rounded-lg bg-white">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">メールアドレス</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md"
            placeholder="dev@example.com"
          />
          {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">パスワード（8文字以上）</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md"
          />
          {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password}</p>}
        </div>
        <button type="submit" className="w-full py-2 text-sm font-medium bg-sky-700 text-white rounded-md hover:bg-sky-800">
          バリデーション実行
        </button>
        {done && (
          <p className="text-xs font-medium text-emerald-700 pt-1">
            すべての入力チェックに合格しました。
          </p>
        )}
      </form>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-fw-ecosystem',
          question:
            'React Hook Form と組み合わせて、入力バリデーションのルール定義から TypeScript の型も自動生成できる人気ライブラリはどれですか？',
          options: ['Zod', 'Lodash', 'Moment.js', 'jQuery'],
          correctIndex: 0,
          explanation:
            'Zod は TypeScript ファーストのスキーマ検証ライブラリで、z.infer<typeof schema> によりバリデーションと型定義を一元管理できます。',
        },
      },
    ],
  },
];
