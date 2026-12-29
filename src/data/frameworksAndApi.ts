import type { FrameworkInfo, MockApiEndpoint } from '../types/learning';

export const FRAMEWORK_LIST: FrameworkInfo[] = [
  {
    id: 'nextjs',
    name: 'Next.js (App Router)',
    tagline: 'React 公式推奨のフルスタック Web フレームワーク',
    renderingModes: 'RSC / SSR / SSG / ISR / CSR',
    bestFor: 'SaaS・ECサイト・SEO重視の公開Webサービス・大規模チーム開発',
    learningCurve: '中',
    routingStyle: 'ファイルベース（app/ ディレクトリ）',
    starterCommand: 'npx create-next-app@latest my-next-app --ts --tailwind',
    strengths: [
      'React Server Components と Server Actions を標準サポート',
      '画像・フォント最適化やメタデータ設定が組み込み済み',
      '日本語ドキュメント・実務事例・求人数が圧倒的に豊富',
    ],
    tradeoffs: [
      'Server / Client Component の境界設計を理解する学習コストがある',
      'キャッシュ挙動の理解が不十分だと意図しない古いデータが表示されやすい',
    ],
    sampleFilename: 'app/products/page.tsx',
    sampleCode: `export default async function ProductsPage() {
  const res = await fetch('https://api.example.com/products', {
    next: { revalidate: 300 },
  });
  const items: { id: string; name: string }[] = await res.json();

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
    name: 'Vite + React',
    tagline: '超高速ビルドと最小構成で始める SPA 開発の王道',
    renderingModes: 'CSR (Single Page Application)',
    bestFor: '管理画面・ダッシュボード・ブラウザツール・React学習の最初の1歩',
    learningCurve: '低',
    routingStyle: '自由選択（React Router / TanStack Router）',
    starterCommand: 'npm create vite@latest my-react-app -- --template react-ts',
    strengths: [
      '開発サーバー起動・HMR が瞬時でストレスゼロ',
      'React 本体の仕組みに集中でき、フレームワーク固有の制約が少ない',
      '静的ファイル（dist）として任意のホスティング先へ簡単デプロイ可能',
    ],
    tradeoffs: [
      'SSR や高度な SEO 対策が必要な公開メディアサイトには不向き',
      'ルーティングやデータ取得ライブラリを自分で選定・組み合わせる必要がある',
    ],
    sampleFilename: 'src/App.tsx',
    sampleCode: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Vite + React + TypeScript</h1>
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
    name: 'React Router v7 (Remix)',
    tagline: 'Web 標準 API とデータローダーを軸にした堅牢なフルスタック設計',
    renderingModes: 'SSR / SPA / プリレンダリング',
    bestFor: 'フォーム操作や業務ワークフローが複雑なWebアプリケーション',
    learningCurve: '中',
    routingStyle: 'ルート定義（routes.ts）＋ loader / action',
    starterCommand: 'npx create-react-router@latest my-router-app',
    strengths: [
      'loader（取得）と action（更新）が明確に分離されデータフローが追いやすい',
      'Web標準の Request / Response / FormData を活かすため知識が陳腐化しにくい',
      'ネストルーティングと並列データ取得による高速なページ遷移',
    ],
    tradeoffs: [
      'Next.js と比べると日本語の最新事例記事はやや少なめ',
      'RSC の採用時期は Next.js より慎重な段階的アプローチ',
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
    name: 'Astro (+ React Islands)',
    tagline: 'ゼロJS出力を基本とするコンテンツ最速フレームワーク',
    renderingModes: 'SSG / SSR + Islands Architecture',
    bestFor: '技術ブログ・企業LP・ドキュメントサイト・ポートフォリオ',
    learningCurve: '低',
    routingStyle: 'ファイルベース（src/pages/）',
    starterCommand: 'npm create astro@latest my-astro-site',
    strengths: [
      '静的ページには JavaScript を一切配信せず Core Web Vitals が極めて優秀',
      'インタラクティブな部品だけ client:visible などで React を部分適用可能',
      'Markdown / MDX 記事管理のための Content Collections が型安全で強力',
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
    <h1>高速な静的ページ</h1>
    <!-- 必要な箇所だけ React をハイドレーション -->
    <Counter client:visible />
  </body>
</html>`,
    categories: ['content'],
  },
  {
    id: 'expo',
    name: 'Expo (React Native)',
    tagline: 'React + TypeScript で iOS / Android アプリを構築する標準プラットフォーム',
    renderingModes: 'ネイティブ UI レンダリング（iOS / Android / Web）',
    bestFor: 'クロスプラットフォームのモバイルアプリ開発',
    learningCurve: '中',
    routingStyle: 'Expo Router（ファイルベース）',
    starterCommand: 'npx create-expo-app@latest my-mobile-app',
    strengths: [
      'React のコンポーネント・Hooks・TypeScript の知識をそのままモバイル開発へ転用可能',
      'カメラ・通知・位置情報などのネイティブAPIが公式パッケージで揃っている',
      'EAS Build によるクラウドビルドと OTA アップデートが強力',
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
        createdAt: '2026-12-28T13:30:00Z',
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
        updatedAt: '2026-12-28T13:32:10Z',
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
