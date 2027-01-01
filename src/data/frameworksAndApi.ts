import type { FrameworkInfo, MockApiEndpoint } from '../types/learning';

export const FRAMEWORK_LIST: FrameworkInfo[] = [
  {
    id: 'nextjs',
    name: 'Next.js 16 (App Router)',
    tagline: 'Turbopack 標準・Cache Components ("use cache")・React Compiler 統合のフルスタックフレームワーク',
    renderingModes: 'RSC / Cache Components / SSR / SSG / CSR',
    bestFor: 'SaaS・ECサイト・SEO重視の公開Webサービス・大規模チーム開発',
    learningCurve: '中',
    routingStyle: 'ファイルベース（app/ ディレクトリ）+ proxy.ts',
    starterCommand: 'npx create-next-app@latest my-next-app --ts --tailwind --eslint --app --react-compiler',
    strengths: [
      'Rust 製バンドラ Turbopack が開発・本番ビルド両方の標準に昇格し高速ビルドを実現',
      'Cache Components（"use cache" + cacheLife）により明示的なオプトインキャッシュと PPR を統合',
      'next.config.ts の reactCompiler: true で React Compiler v1.0 に公式対応',
    ],
    tradeoffs: [
      'Server / Client Component 境界と Cache Components の設計理解が必要',
      'params / searchParams / cookies() は非同期 await が必須で、旧 middleware.ts は proxy.ts へ移行',
    ],
    sampleFilename: 'app/products/page.tsx',
    sampleCode: `import { cacheLife } from 'next/cache';

async function getProducts() {
  'use cache';
  cacheLife('minutes');

  const res = await fetch('https://api.example.com/products');
  if (!res.ok) throw new Error('商品取得に失敗しました');
  return (await res.json()) as { id: string; name: string }[];
}

export default async function ProductsPage() {
  const items = await getProducts();

  return (
    <section>
      <h1>商品一覧</h1>
      <ul>
        {items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </section>
  );
}`,
    categories: ['fullstack'],
  },
  {
    id: 'vite-react',
    name: 'Vite 8 + React 19',
    tagline: 'Rust 製 Rolldown バンドラ統合で開発も本番ビルドも超高速な SPA の王道',
    renderingModes: 'CSR (Single Page Application)',
    bestFor: '管理画面・ダッシュボード・ブラウザツール・React学習の最初の1歩',
    learningCurve: '低',
    routingStyle: '自由選択（React Router v8 / TanStack Router）',
    starterCommand: 'npm create vite@latest my-react-app -- --template react-ts',
    strengths: [
      'Vite 8 で開発・本番ともに Rolldown へ一本化され、ビルド差異の解消と大幅な高速化を達成',
      'tsconfig.json / tsconfig.app.json / tsconfig.node.json の3ファイル構成と高速リンター Oxlint（.oxlintrc.json）を標準装備',
      '静的ファイル（dist）として任意のホスティング先へ簡単デプロイ可能',
    ],
    tradeoffs: [
      'SSR や高度な SEO 対策が必要な公開メディアサイトには不向き',
      'React Compiler 導入時は @rolldown/plugin-babel + reactCompilerPreset（または実験的な oxc-transform-react）を追加設定する',
    ],
    sampleFilename: 'src/App.tsx',
    sampleCode: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Vite 8 + React 19 + TypeScript 7</h1>
      <button onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>
    </main>
  );
}`,
    categories: ['spa'],
  },
  {
    id: 'react-router-v7',
    name: 'React Router v8 (Framework Mode)',
    tagline: 'app/routes.ts と自動型生成 (+types)・Web 標準 API を軸にした年次リリース世代のフルスタック設計',
    renderingModes: 'SSR / SPA / プリレンダリング',
    bestFor: 'フォーム操作や業務ワークフローが複雑なWebアプリケーション',
    learningCurve: '中',
    routingStyle: 'app/routes.ts ＋ loader / action',
    starterCommand: 'npx create-react-router@latest my-router-app',
    strengths: [
      'v8 で旧 v7 Future Flags がすべてデフォルト化され、Node.js Active LTS / 最新 Maintenance LTS（22.22+）準拠に整理',
      'loader（取得）と action（更新）が明確に分離され、更新後の自動リバリデーションまで一貫処理',
      'react-router typegen による +types 自動型生成で Route.LoaderArgs / ComponentProps が完全型安全',
    ],
    tradeoffs: [
      'Next.js と比べると日本語の最新事例記事はやや少なめ',
      'RSC の採用は Next.js より段階的なアプローチ',
    ],
    sampleFilename: 'app/routes/tasks.tsx',
    sampleCode: `import type { Route } from './+types/tasks';

export async function loader() {
  return { tasks: ['環境構築', 'TypeScript入門'] };
}

export default function TasksRoute({ loaderData }: Route.ComponentProps) {
  return (
    <ul>
      {loaderData.tasks.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}`,
    categories: ['fullstack', 'spa'],
  },
  {
    id: 'astro',
    name: 'Astro 7 (+ React Islands)',
    tagline: 'Vite 8 対応・ゼロJS出力＋Live Content Collections・Fonts API・CSP を備えたコンテンツ最速フレームワーク',
    renderingModes: 'SSG / SSR + Islands Architecture',
    bestFor: '技術ブログ・企業LP・ドキュメントサイト・ポートフォリオ',
    learningCurve: '低',
    routingStyle: 'ファイルベース（src/pages/）',
    starterCommand: 'npm create astro@latest my-astro-site',
    strengths: [
      'Astro 7 で Vite 8 へアップグレードされ、JSX ルール準拠の HTML 空白圧縮（compressHTML: "jsx"）が標準化',
      '静的ページは既定でゼロJS配信。対話部品だけ client:visible 等で React を部分適用可能',
      'Live Content Collections・組み込み Fonts API・ファーストクラス CSP・Zod 4（astro/zod）を標準搭載',
    ],
    tradeoffs: [
      '画面全体が高度に状態連動する複雑なSPA（FigmaやNotion型）には不向き',
    ],
    sampleFilename: 'src/pages/index.astro',
    sampleCode: `---
import Counter from '../components/Counter.tsx';
---
<html>
  <body>
    <h1>高速な静的ページ (Astro 7)</h1>
    <!-- 必要な箇所だけ React をハイドレーション -->
    <Counter client:visible />
  </body>
</html>`,
    categories: ['content'],
  },
  {
    id: 'expo',
    name: 'Expo SDK 58 (React Native)',
    tagline: 'React Native 0.88 + React 19 で iOS / Android アプリを構築する標準プラットフォーム',
    renderingModes: 'ネイティブ UI レンダリング（iOS / Android / Web）',
    bestFor: 'クロスプラットフォームのモバイルアプリ開発',
    learningCurve: '中',
    routingStyle: 'Expo Router（ファイルベース + データローダー）',
    starterCommand: 'npx create-expo-app@latest my-mobile-app',
    strengths: [
      'React Native 0.88 + React 19 を統合し、React / TypeScript の知識をそのままモバイルへ転用可能',
      'Expo Router のデータローダー・ネイティブタブ・公式ネイティブモジュール群が充実',
      'iOS 27 シーンベースライフサイクル対応や Android プリビルド高速化、EAS Build が強力',
    ],
    tradeoffs: [
      'HTMLタグ（div / span）ではなく View / Text などのネイティブプリミティブを使う',
      '高度なネイティブ独自処理では Swift / Kotlin の知識が求められる場合がある',
    ],
    sampleFilename: 'app/index.tsx',
    sampleCode: `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  return (
    <View style={{ padding: 24 }}>
      <Text>Tap Count: {count}</Text>
      <Pressable onPress={() => setCount((c) => c + 1)}>
        <Text>カウントアップ</Text>
      </Pressable>
    </View>
  );
}`,
    categories: ['mobile'],
  },
];

export const MOCK_API_ENDPOINTS: MockApiEndpoint[] = [
  {
    id: 'get-courses',
    method: 'GET',
    path: '/api/v1/courses?level=beginner',
    title: '学習コース一覧を取得',
    description:
      'クエリパラメータでフィルタリングしながら配列データを取得する最も基本的な GET リクエストです。',
    statusCode: 200,
    statusText: 'OK',
    latencyMs: 180,
    responseJson: JSON.stringify(
      {
        total: 3,
        items: [
          { id: 'c-101', title: 'React 基礎と JSX', minutes: 45, level: 'beginner' },
          { id: 'c-102', title: 'TypeScript 型入門', minutes: 55, level: 'beginner' },
          { id: 'c-103', title: 'fetch API 実践', minutes: 40, level: 'beginner' },
        ],
      },
      null,
      2
    ),
    tsInterface: `interface CourseItem {
  id: string;
  title: string;
  minutes: number;
  level: 'beginner' | 'intermediate';
}

interface CourseListResponse {
  total: number;
  items: CourseItem[];
}`,
    reactUsageCode: `const res = await fetch('/api/v1/courses?level=beginner');
if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
const data: CourseListResponse = await res.json();
setCourses(data.items);`,
  },
  {
    id: 'post-note',
    method: 'POST',
    path: '/api/v1/study-notes',
    title: '学習メモを新規作成',
    description:
      'JSON ボディと Content-Type ヘッダーを添えて新しいリソースを作成する POST リクエストです。成功時は 201 Created を返します。',
    statusCode: 201,
    statusText: 'Created',
    latencyMs: 240,
    requestBody: JSON.stringify(
      {
        sectionId: 'ts-react-props',
        content: 'React.ReactNode は children の型に最適',
      },
      null,
      2
    ),
    responseJson: JSON.stringify(
      {
        id: 'note_8492',
        sectionId: 'ts-react-props',
        content: 'React.ReactNode は children の型に最適',
        createdAt: '2027-01-01T10:30:00Z',
      },
      null,
      2
    ),
    tsInterface: `interface CreateNoteRequest {
  sectionId: string;
  content: string;
}

interface StudyNote extends CreateNoteRequest {
  id: string;
  createdAt: string;
}`,
    reactUsageCode: `const res = await fetch('/api/v1/study-notes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sectionId, content }),
});
if (!res.ok) throw new Error('保存に失敗しました');
const created: StudyNote = await res.json();`,
  },
  {
    id: 'patch-progress',
    method: 'PATCH',
    path: '/api/v1/progress/react-state-events',
    title: 'セクション完了状態を部分更新',
    description:
      '既存データの一部フィールドだけを更新する PATCH リクエストです。認証トークンを Authorization ヘッダーで渡す実務パターンを示します。',
    statusCode: 200,
    statusText: 'OK',
    latencyMs: 160,
    requestBody: JSON.stringify({ completed: true }, null, 2),
    responseJson: JSON.stringify(
      {
        sectionId: 'react-state-events',
        completed: true,
        updatedAt: '2027-01-01T10:32:10Z',
      },
      null,
      2
    ),
    tsInterface: `interface ProgressPatchBody {
  completed: boolean;
}

interface ProgressResponse {
  sectionId: string;
  completed: boolean;
  updatedAt: string;
}`,
    reactUsageCode: `const res = await fetch(\`/api/v1/progress/\${sectionId}\`, {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${token}\`,
  },
  body: JSON.stringify({ completed: true }),
});
const updated: ProgressResponse = await res.json();`,
  },
  {
    id: 'delete-note',
    method: 'DELETE',
    path: '/api/v1/study-notes/note_8492',
    title: '学習メモを削除',
    description:
      'URL パスパラメータで対象 ID を指定して削除する DELETE リクエストです。削除後はフロントエンド側の State 配列からも filter() で取り除きます。',
    statusCode: 204,
    statusText: 'No Content',
    latencyMs: 140,
    responseJson: '// 204 No Content（レスポンスボディなし）',
    tsInterface: `// 204 の場合は res.json() を呼ばず res.ok のみ確認する
type DeleteNoteResult = void;`,
    reactUsageCode: `const res = await fetch(\`/api/v1/study-notes/\${noteId}\`, {
  method: 'DELETE',
});
if (!res.ok) throw new Error('削除に失敗しました');
// ローカル State からも即座に除外
setNotes((prev) => prev.filter((n) => n.id !== noteId));`,
  },
];
