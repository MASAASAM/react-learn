import type { CurriculumModule } from '../types/learning';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'setup',
    orderNumber: '01',
    title: '環境構築とインストール',
    shortTitle: '環境構築',
    description:
      'Node.jsの導入からViteによるReact + TypeScriptプロジェクトの立ち上げ、VS Code・ESLint・tsconfig.jsonの実践設定までをステップごとに習得します。',
    sections: [
      {
        id: 'setup-nodejs',
        moduleId: 'setup',
        orderLabel: '1.1',
        title: 'Node.js・バージョン管理とパッケージマネージャ',
        summary:
          'React開発の土台となるNode.jsのLTS版インストール方法と、npm / pnpm / yarn の違いを学びます。',
        level: '初級',
        estimatedMinutes: 10,
        concepts: [
          {
            heading: 'なぜ Node.js が必要なのか',
            body: 'React自体はブラウザで動くJavaScriptライブラリですが、JSXやTypeScriptの変換、開発サーバーの起動、npmパッケージの管理にはローカルのNode.jsランタイム（LTS推奨）を使用します。',
            points: [
              '公式サイトまたは nvm / fnm で LTS（長期サポート版: Node 20 または 22）を導入する',
              '複数プロジェクトを行き来する場合は fnm や nvm でバージョンを切り替えられるようにする',
              'node -v と npm -v でバージョンが正しく表示されることを確認する',
            ],
          },
          {
            heading: 'npm / pnpm / yarn の選び方',
            body: 'Node.jsを入れると標準で npm が付属します。学習初期は npm で十分ですが、実務では高速かつディスク効率の良い pnpm が広く採用されています。',
            points: [
              'npm: Node.js標準搭載。追加インストール不要で最も情報が豊富',
              'pnpm: ハードリンクで依存パッケージを共有し、インストールが高速で省容量',
              'yarn: モノレポ運用や既存のReactプロジェクトで広く使われている',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'terminal',
            language: 'bash',
            caption: 'fnm を使った Node.js LTS の導入と確認（macOS / Windows 共通）',
            code: `# 1. Node.js のバージョン確認
node -v   # 例: v22.14.0
npm -v    # 例: 10.9.2

# 2. pnpm を使う場合（Node.js同梱の corepack を有効化）
corepack enable
corepack prepare pnpm@latest --activate
pnpm -v`,
          },
        ],
        bestPractices: [
          'プロジェクトルートに .nvmrc または package.json の engines フィールドを用意するとチーム間でNodeバージョンを統一できます。',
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
    { id: 'node', name: 'Node.js LTS (v20以上)', command: 'node -v', checked: true },
    { id: 'pkg', name: 'npm または pnpm', command: 'npm -v', checked: false },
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
            '最新の実験的ナイトリービルド',
            'LTS（長期サポート）版',
            'Node.js はブラウザアプリなので不要',
            '必ず v14 以下のレガシー版',
          ],
          correctIndex: 1,
          explanation:
            'LTS（Long Term Support）版はセキュリティ修正と安定性が保証されており、ViteやNext.jsなどの主要ツールもLTS版を基準にサポートしています。',
        },
      },
      {
        id: 'setup-vite',
        moduleId: 'setup',
        orderLabel: '1.2',
        title: 'Vite による React + TypeScript プロジェクト作成',
        summary:
          '現代のReact SPA開発の標準ツール Vite を使って数秒でプロジェクトを作成し、生成されるファイル構造を理解します。',
        level: '初級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: 'create-react-app ではなく Vite を使う理由',
            body: 'かつて使われていた Create React App (CRA) は現在非推奨です。Vite はネイティブ ES Modules と高速なバンドラを採用しており、開発サーバーの起動や保存時の反映（HMR）が瞬時に完了します。',
          },
          {
            heading: '生成される主要ディレクトリの役割',
            body: 'react-ts テンプレートで作成すると、最小限かつクリーンな構成が生成されます。',
            points: [
              'index.html: アプリの入り口となるHTML。<div id="root"></div> にReactが描画される',
              'src/main.tsx: createRoot で App コンポーネントをDOMにマウントするエントリーポイント',
              'src/App.tsx: 画面のルートコンポーネント。ここから子コンポーネントを分割していく',
              'vite.config.ts: プラグインやパスエイリアス(@/)、プロキシなどを設定するファイル',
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
  { path: 'src/main.tsx', role: 'React の createRoot() で DOM へアプリを描画します。' },
  { path: 'src/App.tsx', role: 'ルートコンポーネント。ページや状態管理の起点です。' },
  { path: 'tsconfig.json', role: 'TypeScript の型チェック厳格度や JSX 設定を記述します。' },
  { path: 'package.json', role: '依存ライブラリと dev / build スクリプトを管理します。' },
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
        title: 'VS Code・ESLint・Prettier・tsconfig.json の実践設定',
        summary:
          'コード品質と開発体験を劇的に高めるエディタ環境と TypeScript コンパイラ設定の要点を学びます。',
        level: '初級',
        estimatedMinutes: 12,
        concepts: [
          {
            heading: 'VS Code に入れておくべき拡張機能',
            body: 'TypeScript の型補完は VS Code に標準搭載されていますが、以下の拡張機能を加えることでバグの早期発見と自動整形が機能します。',
            points: [
              'ESLint: React Hooks のルール違反や未使用変数をリアルタイム警告',
              'Prettier - Code formatter: 保存時にインデント・セミコロン・クォートを自動統一',
              'Tailwind CSS IntelliSense: クラス名の補完と適用されるCSSのホバー確認',
              'Pretty TypeScript Errors: 複雑な型エラーを読みやすく整形して表示',
            ],
          },
          {
            heading: 'tsconfig.json の重要なオプション',
            body: '"strict": true を有効にすることで、null/undefined の参照ミスや暗黙の any をコンパイル前に防げます。',
          },
        ],
        codeExamples: [
          {
            filename: 'tsconfig.json',
            language: 'json',
            caption: 'React + TypeScript で押さえるべき厳格設定',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noEmit": true
  },
  "include": ["src"]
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
          '"jsx": "react-jsx" を設定すると、各ファイルの先頭で毎回 React をインポートしなくても JSX が利用できます。',
          '型エラーを回避するために安易に any や @ts-ignore を使わず、原因となっている型定義を確認する習慣をつけましょう。',
        ],
        tryInEditorTitle: 'tsconfig 設定シミュレーター',
        tryInEditorCode: `import React, { useState } from 'react';

export default function App() {
  const [strict, setStrict] = useState(true);
  const [noUnused, setNoUnused] = useState(true);

  const config = {
    compilerOptions: {
      jsx: 'react-jsx',
      strict,
      noUnusedLocals: noUnused,
      noEmit: true,
    },
  };

  return (
    <div className="p-5 max-w-md mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">tsconfig.json プレビュー</h2>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={strict}
            onChange={(e) => setStrict(e.target.checked)}
            className="accent-sky-600"
          />
          <span>strict モード</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={noUnused}
            onChange={(e) => setNoUnused(e.target.checked)}
            className="accent-sky-600"
          />
          <span>未使用変数を禁止</span>
        </label>
      </div>
      <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs overflow-x-auto">
        {JSON.stringify(config, null, 2)}
      </pre>
      <p className="text-xs text-slate-600">
        {strict
          ? '厳格な型チェックが有効です（null安全性・暗黙any禁止）。'
          : 'strict が無効です。実務では true を強く推奨します。'}
      </p>
    </div>
  );
}`,
        quiz: {
          id: 'quiz-setup-editor',
          question:
            'tsconfig.json で null / undefined チェックや暗黙の any 禁止を一括で有効にするオプションはどれですか？',
          options: ['"allowJs": true', '"strict": true', '"noEmit": false', '"skipLibCheck": true'],
          correctIndex: 1,
          explanation:
            '"strict": true を設定すると strictNullChecks や noImplicitAny などの厳格な型検査オプション群がまとめて有効になります。',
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
        <button onClick={() => setState({ status: 'success', items: ['React 19', 'TypeScript 5', 'Vite'] })} className="px-3 py-1.5 text-xs border border-slate-200 rounded bg-white hover:bg-slate-50">Success</button>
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
            heading: 'よく使う React 標準型',
            body: 'React パッケージにはコンポーネントやDOMイベント用の型定義が豊富に用意されています。',
            points: [
              'React.ReactNode: JSX・文字列・数値・配列・null など children に渡せるあらゆる描画要素',
              'React.ChangeEvent<HTMLInputElement>: input 要素の onChange イベント型',
              'React.FormEvent<HTMLFormElement>: form の onSubmit イベント型',
              'React.ComponentPropsWithoutRef<"button">: ネイティブHTMLボタンの属性をすべて継承する型',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/ActionButton.tsx',
            language: 'tsx',
            caption: 'ネイティブ button 属性を継承した型安全なカスタムボタン',
            code: `import type { ComponentPropsWithoutRef, ReactNode } from 'react';

interface ActionButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  children,
  className = '',
  ...rest
}: ActionButtonProps) {
  const base = 'px-4 py-2 text-sm font-medium rounded-lg transition-colors';
  const style =
    variant === 'primary'
      ? 'bg-sky-700 text-white hover:bg-sky-800'
      : 'border border-slate-300 text-slate-800 hover:bg-slate-50';

  return (
    <button className={\`\${base} \${style} \${className}\`} {...rest}>
      {children}
    </button>
  );
}`,
          },
        ],
        bestPractices: [
          'インラインで onChange={(e) => ...} と書くと TypeScript が e の型を自動推論します。関数を外に出すときだけ React.ChangeEvent<HTMLInputElement> を明記しましょう。',
          '型のみのインポートには import type { ... } from "react" を使うと、バンドルから確実に型情報が除去され意図が明確になります。',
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
            heading: 'クライアント状態とサーバー状態を分ける',
            body: 'モーダルの開閉や入力中のフォームは「クライアント状態」、APIから取得するデータは「サーバー状態」です。サーバー状態はキャッシュ・重複リクエスト排除・バックグラウンド再取得が難しく、専用ライブラリに任せるのが現代の標準です。',
            points: [
              'queryKey ごとに自動でキャッシュし、画面遷移しても瞬時に表示',
              '複数コンポーネントが同じデータを要求しても通信を1回に統合',
              'useMutation + invalidateQueries でデータ更新後に一覧を自動最新化',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/components/ProjectList.tsx',
            language: 'tsx',
            caption: 'TanStack Query の useQuery / useMutation の記述イメージ',
            code: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks, createTask } from '../api/tasks';

export function ProjectList() {
  const queryClient = useQueryClient();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: 60_000, // 1分間はキャッシュを新鮮とみなす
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
        title: 'Next.js (App Router) — フルスタック React の筆頭',
        summary:
          'React公式ドキュメントでも推奨される Next.js の App Router、Server Components (RSC)、SSR / SSG の使い分けを理解します。',
        level: '中級',
        estimatedMinutes: 18,
        concepts: [
          {
            heading: 'なぜ React 単体ではなくフレームワークを使うのか',
            body: 'React 自体は UI 描画ライブラリであり、ルーティング・SEO対策（サーバーサイドレンダリング）・画像最適化・APIルートは含みません。Next.js はこれらを統合したフルスタックフレームワークです。',
            points: [
              'Server Components (RSC): サーバー側でDBやAPIから直接データを取得し、クライアントのJSバンドル量を削減',
              'Client Components ("use client"): useState や onClick などブラウザ対話が必要な部分だけに宣言',
              'ファイルベースルーティング: app/courses/[id]/page.tsx のようにフォルダ構成がそのままURLになる',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'app/courses/page.tsx',
            language: 'tsx',
            caption: 'Next.js App Router の Server Component 例',
            code: `// デフォルトで Server Component（サーバー上で直接 async/await 可能）
export default async function CoursesPage() {
  const res = await fetch('https://api.example.com/courses', {
    next: { revalidate: 3600 }, // 1時間ごとに再検証（ISR）
  });
  const courses: { id: string; title: string }[] = await res.json();

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold">公開コース一覧</h1>
      <ul className="mt-4 space-y-2">
        {courses.map((c) => (
          <li key={c.id}>{c.title}</li>
        ))}
      </ul>
    </main>
  );
}`,
          },
        ],
        bestPractices: [
          'Next.js App Router ではページ全体を "use client" にせず、インタラクティブなボタンやフォームだけ小さな Client Component に切り出すのが鉄則です。',
          'SEO や初回表示速度が重要なECサイト・メディア・SaaS公開画面には Next.js が最適です。',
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
        title: 'React Router v7 (Remix)・Astro・Vite SPA・Expo の比較',
        summary:
          'プロジェクトの目的（管理画面・ブログ・ネイティブアプリ・Web標準重視）に応じた最適なReact系フレームワークの選び方を学びます。',
        level: '中級',
        estimatedMinutes: 15,
        concepts: [
          {
            heading: '用途別の主要フレームワーク地図',
            body: 'すべての案件に同じフレームワークが最適とは限りません。要件に合わせて適切なツールを選ぶ判断軸を持ちましょう。',
            points: [
              'Vite + React (SPA): ログイン必須の社内管理画面、学習ツール、インタラクティブなWebアプリに最速・最適',
              'Next.js: 大規模Webサービス、SEOが必要なSaaS、フルスタックWebアプリのデファクトスタンダード',
              'React Router v7 (Remix統合): Web標準の Request/Response やフォーム送信（loader / action）を重視した設計',
              'Astro: ブログ・LP・ドキュメントなどコンテンツ中心のサイト。必要な島（Islands）だけReactを読み込み超高速',
              'Expo (React Native): React と TypeScript の知識で iOS / Android ネイティブアプリを開発',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'terminal',
            language: 'bash',
            caption: '主要フレームワーク別の初期セットアップコマンド',
            code: `# Next.js (App Router + TypeScript + Tailwind)
npx create-next-app@latest my-next-app

# React Router v7 (旧 Remix 統合フレームワーク)
npx create-react-router@latest my-router-app

# Astro (React インテグレーション対応)
npm create astro@latest my-astro-site

# Expo (React Native で iOS / Android アプリ作成)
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
            body: 'React はエコシステムが非常に豊富です。すべてを一度に覚える必要はありませんが、代表的な選択肢を知っておくと設計の見通しが良くなります。',
            points: [
              'グローバル状態管理: Zustand（軽量・シンプル）、Jotai（アトム単位）、Redux Toolkit（大規模向け）',
              'フォーム + バリデーション: React Hook Form + Zod（TypeScript の型と実行時検証を一元化）',
              'スタイリング: Tailwind CSS（ユーティリティファースト）、CSS Modules（標準CSSのスコープ化）',
              'テスト: Vitest + React Testing Library（ユーザー視点のコンポーネントテスト）、Playwright（E2E）',
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'src/schemas/signup.ts',
            language: 'ts',
            caption: 'Zod でバリデーションスキーマから TypeScript 型を自動生成する例',
            code: `import { z } from 'zod';

export const signupSchema = z.object({
  email: z.string().email('正しいメールアドレスを入力してください'),
  password: z.string().min(8, 'パスワードは8文字以上にしてください'),
});

// スキーマ定義から TypeScript の型を自動抽出（二重管理を防止）
export type SignupFormValues = z.infer<typeof signupSchema>;`,
          },
        ],
        bestPractices: [
          'まず React 標準の useState と Props バケツリレー解消のための Context を使い、本当に必要になったときに Zustand などの外部状態管理を導入しましょう。',
          'Zod のようなスキーマバリデーションライブラリと TypeScript を組み合わせると、APIレスポンスやフォーム入力の実行時安全性も担保できます。',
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
