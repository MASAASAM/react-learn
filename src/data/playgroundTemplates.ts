import type { PlaygroundTemplate } from '../types/learning';

export const PLAYGROUND_TEMPLATES: PlaygroundTemplate[] = [
  {
    id: 'ts-counter',
    title: 'TypeScript カウンター & 履歴',
    category: 'React + TS 基礎',
    description: 'useState<number>、型付きイベントハンドラ、配列履歴のイミュータブル更新を体験できます。',
    code: `import React, { useState } from 'react';

interface LogEntry {
  step: number;
  value: number;
  action: string;
}

export default function App() {
  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);
  const [history, setHistory] = useState<LogEntry[]>([]);

  const applyDelta = (delta: number, label: string) => {
    const next = count + delta;
    setCount(next);
    setHistory((prev) => [
      { step: prev.length + 1, value: next, action: label },
      ...prev.slice(0, 4),
    ]);
    console.log(\`[\${label}] カウントが \${next} になりました\`);
  };

  return (
    <div className="p-6 max-w-md mx-auto space-y-5">
      <div className="p-5 border border-slate-200 rounded-xl bg-white space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-bold text-slate-900">型安全カウンター</h2>
          <span className="text-xs font-mono text-slate-500">step: {step}</span>
        </div>

        <div className="text-4xl font-bold font-mono text-center text-slate-900 py-2">
          {count}
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => applyDelta(-step, \`-\${step}\`)}
            className="px-4 py-2 text-sm font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
          >
            -{step}
          </button>
          <button
            onClick={() => {
              setCount(0);
              setHistory([]);
              console.log('カウントをリセットしました');
            }}
            className="px-3 py-2 text-xs text-slate-600 hover:text-slate-900"
          >
            リセット
          </button>
          <button
            onClick={() => applyDelta(step, \`+\${step}\`)}
            className="px-4 py-2 text-sm font-medium bg-sky-700 text-white rounded-lg hover:bg-sky-800"
          >
            +{step}
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>増減幅を変更:</span>
          <div className="flex gap-1">
            {[1, 5, 10].map((n) => (
              <button
                key={n}
                onClick={() => setStep(n)}
                className={\`px-2.5 py-1 rounded font-mono \${
                  step === n
                    ? 'bg-sky-100 text-sky-900 font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }\`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {history.length > 0 && (
        <div className="border border-slate-200 rounded-xl bg-white p-4">
          <div className="text-xs font-semibold text-slate-500 mb-2">最近の操作ログ（最大5件）</div>
          <ul className="space-y-1 text-xs font-mono text-slate-700">
            {history.map((item) => (
              <li key={item.step} className="flex justify-between">
                <span>#{item.step} ({item.action})</span>
                <span className="font-semibold text-slate-900">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}`,
  },
  {
    id: 'ts-todo',
    title: '型安全なタスク管理アプリ',
    category: 'TypeScript 実践',
    description: 'interface、ユニオン型フィルタ、フォーム送信と派生状態（完了率）を組み合わせた実践コードです。',
    code: `import React, { useState } from 'react';

type Priority = 'high' | 'normal';
type FilterMode = 'all' | 'active' | 'done';

interface TodoItem {
  id: number;
  title: string;
  priority: Priority;
  done: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, title: 'Vite で環境構築を完了する', priority: 'high', done: true },
    { id: 2, title: 'TypeScript の Props 型を理解する', priority: 'high', done: false },
    { id: 3, title: 'fetch API で非同期通信を試す', priority: 'normal', done: false },
  ]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('normal');
  const [filter, setFilter] = useState<FilterMode>('all');

  const addTodo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), title: text.trim(), priority, done: false },
    ]);
    setText('');
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-bold text-slate-900">学習タスク管理</h2>
        <span className="text-xs font-mono text-slate-600">
          {doneCount} / {todos.length} 完了
        </span>
      </div>

      <form onSubmit={addTodo} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="px-2.5 py-2 text-xs border border-slate-200 rounded-lg bg-white"
        >
          <option value="normal">通常</option>
          <option value="high">優先</option>
        </select>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium bg-sky-700 text-white rounded-lg hover:bg-sky-800 whitespace-nowrap"
        >
          追加
        </button>
      </form>

      <div className="flex gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {(['all', 'active', 'done'] as FilterMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => setFilter(mode)}
            className={\`px-3 py-1 text-xs font-medium rounded-md \${
              filter === mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }\`}
          >
            {mode === 'all' ? 'すべて' : mode === 'active' ? '未完了' : '完了済み'}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
        {filtered.map((todo) => (
          <li key={todo.id} className="p-3 flex items-center justify-between gap-3">
            <label className="flex items-center gap-3 cursor-pointer flex-1">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="w-4 h-4 accent-sky-600"
              />
              <span className={todo.done ? 'line-through text-slate-400 text-sm' : 'text-slate-800 text-sm'}>
                {todo.title}
              </span>
            </label>
            <div className="flex items-center gap-3 shrink-0">
              {todo.priority === 'high' && (
                <span className="text-xs font-medium text-amber-700">優先</span>
              )}
              <button
                onClick={() => removeTodo(todo.id)}
                className="text-xs text-slate-400 hover:text-rose-600"
              >
                削除
              </button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="p-5 text-center text-xs text-slate-500">表示するタスクはありません</li>
        )}
      </ul>
    </div>
  );
}`,
  },
  {
    id: 'api-async-fetch',
    title: '非同期 API 取得 & 再試行パターン',
    category: 'API 連携',
    description: 'async/await を使ったローディング・成功・エラー状態の切り替えとレスポンス型定義を確認できます。',
    code: `import React, { useEffect, useState } from 'react';

interface Repo {
  id: number;
  name: string;
  language: string;
  stars: number;
}

function fakeFetchRepos(simulateError: boolean): Promise<Repo[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateError) {
        reject(new Error('HTTP 500: APIサーバーから応答がありません'));
        return;
      }
      resolve([
        { id: 1, name: 'facebook/react', language: 'JavaScript', stars: 231000 },
        { id: 2, name: 'microsoft/TypeScript', language: 'TypeScript', stars: 102000 },
        { id: 3, name: 'vitejs/vite', language: 'TypeScript', stars: 71000 },
        { id: 4, name: 'vercel/next.js', language: 'TypeScript', stars: 129000 },
      ]);
    }, 550);
  });
}

export default function App() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');

  const loadData = async (fail = false) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const data = await fakeFetchRepos(fail);
      setRepos(data);
      setStatus('success');
      console.log(\`\${data.length}件のリポジトリを取得しました\`);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : '取得に失敗しました');
      setStatus('error');
    }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">人気リポジトリ一覧</h2>
        <div className="flex gap-2">
          <button
            onClick={() => loadData(false)}
            className="px-3 py-1.5 text-xs font-medium bg-sky-700 text-white rounded-md hover:bg-sky-800"
          >
            再取得
          </button>
          <button
            onClick={() => loadData(true)}
            className="px-3 py-1.5 text-xs font-medium border border-rose-200 text-rose-700 rounded-md hover:bg-rose-50"
          >
            エラー検証
          </button>
        </div>
      </div>

      {status === 'loading' && (
        <div className="p-6 border border-slate-200 rounded-xl bg-white text-center text-sm text-sky-700">
          データを読み込んでいます...
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 border border-rose-200 rounded-xl bg-rose-50 space-y-2">
          <p className="text-sm font-medium text-rose-800">{errorMsg}</p>
          <button onClick={() => loadData(false)} className="text-xs font-semibold text-rose-900 underline">
            もう一度試す
          </button>
        </div>
      )}

      {status === 'success' && (
        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
          {repos.map((repo) => (
            <li key={repo.id} className="p-3.5 flex items-center justify-between">
              <div>
                <div className="font-mono text-sm font-semibold text-slate-900">{repo.name}</div>
                <div className="text-xs text-slate-500">{repo.language}</div>
              </div>
              <div className="text-xs font-mono text-slate-700">
                ★ {repo.stars.toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
  },
  {
    id: 'custom-hook-search',
    title: 'カスタムフック useDebounce 検索',
    category: 'Hooks 応用',
    description: 'ジェネリックなカスタムフック useDebounce<T> を使って検索入力の発火を最適化するサンプルです。',
    code: `import React, { useEffect, useState } from 'react';

function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}

const HOOKS = [
  { name: 'useState', desc: 'コンポーネント内で状態（State）を保持・更新する' },
  { name: 'useEffect', desc: '外部システム（通信・タイマー・DOM）と同期する' },
  { name: 'useRef', desc: '再描画を起こさずに値やDOM要素を参照する' },
  { name: 'useMemo', desc: '重い計算結果を依存値が変わるまでキャッシュする' },
  { name: 'useCallback', desc: '関数の参照をメモ化して不要な再描画を防ぐ' },
  { name: 'useContext', desc: 'ツリー全体へ共通データ（テーマ・認証）を共有する' },
];

export default function App() {
  const [input, setInput] = useState('');
  const debouncedQuery = useDebounce(input, 300);

  const matched = HOOKS.filter(
    (h) =>
      h.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      h.desc.includes(debouncedQuery)
  );

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <h2 className="text-lg font-bold text-slate-900">React Hooks 辞典（300ms デバウンス）</h2>
      <input
        type="search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="例: Memo, 状態, DOM..."
        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg bg-white"
      />
      <div className="text-xs text-slate-500 font-mono">
        入力中: "{input}" / 確定クエリ: "{debouncedQuery}"
      </div>
      <div className="space-y-2">
        {matched.map((hook) => (
          <div key={hook.name} className="p-3 border border-slate-200 rounded-lg bg-white">
            <div className="font-mono text-sm font-semibold text-sky-800">{hook.name}</div>
            <p className="text-xs text-slate-600 mt-1">{hook.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: 'perf-antipattern-demo',
    title: '重い悪い例 vs 良い例の検証',
    category: 'パフォーマンス実践',
    description: '親コンポーネント内での子定義による毎回再マウントと、トップレベル定義の違いをリアルタイムに検証できます。',
    code: `import React, { useEffect, useState } from 'react';

// ✅ 良い例: 親の外（トップレベル）で定義する
function StableChild({ onMount }: { onMount: () => void }) {
  const [note, setNote] = useState('');
  useEffect(() => {
    onMount();
  }, []);

  return (
    <input
      value={note}
      onChange={(e) => setNote(e.target.value)}
      placeholder="ここに入力しても親更新で消えません"
      className="w-full px-3 py-2 text-sm border border-emerald-300 rounded-lg bg-white"
    />
  );
}

export default function App() {
  const [ticks, setTicks] = useState(0);
  const [badMountCount, setBadMountCount] = useState(0);
  const [goodMountCount, setGoodMountCount] = useState(0);

  // ❌ 悪い例: 親のレンダリング関数内で子コンポーネントを定義
  function UnstableChild() {
    const [note, setNote] = useState('');
    useEffect(() => {
      setBadMountCount((n) => n + 1);
      console.warn('悪い例の子コンポーネントが再マウントされました');
    }, []);

    return (
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="入力して親更新ボタンを押すと消えます"
        className="w-full px-3 py-2 text-sm border border-rose-300 rounded-lg bg-white"
      />
    );
  }

  return (
    <div className="p-5 max-w-lg mx-auto space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">アンチパターン検証デモ</h2>
        <button
          onClick={() => setTicks((t) => t + 1)}
          className="px-4 py-2 text-xs font-semibold bg-sky-700 text-white rounded-lg hover:bg-sky-800"
        >
          親 State を更新 ({ticks})
        </button>
      </div>

      <div className="p-4 border border-rose-200 rounded-xl bg-rose-50/60 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-bold text-rose-800">悪い例（親の中で定義）</span>
          <span className="font-mono text-rose-700">マウント回数: {badMountCount}</span>
        </div>
        <UnstableChild />
      </div>

      <div className="p-4 border border-emerald-200 rounded-xl bg-emerald-50/60 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-bold text-emerald-800">良い例（親の外で定義）</span>
          <span className="font-mono text-emerald-700">マウント回数: {goodMountCount}</span>
        </div>
        <StableChild onMount={() => setGoodMountCount((n) => n + 1)} />
      </div>
    </div>
  );
}`,
  },
];
