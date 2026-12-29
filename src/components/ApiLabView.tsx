import { useState } from 'react';
import { Code2, Play } from 'lucide-react';
import { MOCK_API_ENDPOINTS } from '../data/frameworksAndApi';
import type { MockApiEndpoint } from '../types/learning';
import { CodeBlock } from './CodeBlock';

interface ApiLabViewProps {
  onOpenApiPlayground: () => void;
}

const HTTP_STATUS_GUIDE = [
  { code: '200 OK', meaning: '成功（GET / PATCH などでデータを返却）', action: 'res.json() を型付きで State に反映する' },
  { code: '201 Created', meaning: '新規作成成功（POST）', action: '作成したレコードを一覧 State へ追加・再取得する' },
  { code: '204 No Content', meaning: '成功・本文なし（DELETE）', action: 'res.json() は呼ばず、成功としてUIを更新する' },
  { code: '400 Bad Request', meaning: '入力パラメータやJSON形式の誤り', action: 'フォームのバリデーションエラーメッセージを表示する' },
  { code: '401 Unauthorized', meaning: '未認証・トークン期限切れ', action: 'ログイン画面への誘導またはトークン再取得を行う' },
  { code: '404 Not Found', meaning: '対象リソースが存在しない', action: '「見つかりませんでした」の空状態UIを表示する' },
  { code: '500 / 503', meaning: 'サーバー内部障害・一時過負荷', action: 'エラーメッセージと「再試行」ボタンを提示する' },
];

export function ApiLabView({ onOpenApiPlayground }: ApiLabViewProps) {
  const [selectedEndpoint, setSelectedEndpoint] = useState<MockApiEndpoint>(
    MOCK_API_ENDPOINTS[0]
  );
  const [simulateError, setSimulateError] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [responseOutput, setResponseOutput] = useState<string>('');
  const [meta, setMeta] = useState<{ statusCode: number; statusText: string; elapsed: number } | null>(
    null
  );

  const sendRequest = () => {
    setStatus('loading');
    const startedAt = performance.now();
    const delay = selectedEndpoint.latencyMs + Math.round(Math.random() * 120);

    window.setTimeout(() => {
      const elapsed = Math.round(performance.now() - startedAt);
      if (simulateError) {
        setStatus('error');
        setMeta({ statusCode: 503, statusText: 'Service Unavailable', elapsed });
        setResponseOutput(
          JSON.stringify(
            {
              error: 'SERVICE_UNAVAILABLE',
              message: 'サーバーが一時的に混雑しています。時間をおいて再試行してください。',
            },
            null,
            2
          )
        );
        return;
      }

      setStatus('done');
      setMeta({
        statusCode: selectedEndpoint.statusCode,
        statusText: selectedEndpoint.statusText,
        elapsed,
      });
      setResponseOutput(selectedEndpoint.responseJson);
    }, delay);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-medium text-slate-500">
            REST API · fetch API · TypeScript 型定義
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            API 連携・リクエスト実習ラボ
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            HTTP メソッド（GET / POST / PATCH / DELETE）ごとにリクエストを送信し、返却される JSON・TypeScript 型定義・React からの呼び出しコードを一画面で確認できます。
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenApiPlayground}
          className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Code2 className="w-4 h-4" />
          <span>API コードをエディタで編集</span>
        </button>
      </div>

      {/* Interactive Request Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Endpoint Selector */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-950">エンドポイントを選択</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {MOCK_API_ENDPOINTS.map((ep) => {
              const active = ep.id === selectedEndpoint.id;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => {
                    setSelectedEndpoint(ep);
                    setStatus('idle');
                    setMeta(null);
                    setResponseOutput('');
                  }}
                  className={`w-full text-left px-5 py-4 transition-colors space-y-1 ${
                    active ? 'bg-sky-50/90' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span
                      className={`font-bold ${
                        ep.method === 'GET'
                          ? 'text-sky-700'
                          : ep.method === 'POST'
                            ? 'text-emerald-700'
                            : ep.method === 'PATCH'
                              ? 'text-amber-700'
                              : 'text-rose-700'
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="text-slate-600 truncate">{ep.path}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">{ep.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Request Execution & Inspection */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 font-mono text-sm">
                  <span className="font-bold text-sky-800">{selectedEndpoint.method}</span>
                  <span className="text-slate-900 truncate">{selectedEndpoint.path}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  {selectedEndpoint.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={simulateError}
                    onChange={(e) => setSimulateError(e.target.checked)}
                    className="w-4 h-4 accent-rose-600"
                  />
                  <span>503 エラーを再現</span>
                </label>

                <button
                  type="button"
                  onClick={sendRequest}
                  disabled={status === 'loading'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{status === 'loading' ? '通信中...' : 'リクエスト送信'}</span>
                </button>
              </div>
            </div>

            {selectedEndpoint.requestBody && (
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-600">送信リクエストボディ (JSON)</div>
                <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto">
                  {selectedEndpoint.requestBody}
                </pre>
              </div>
            )}

            {/* Response Panel */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">レスポンス結果</span>
                {meta && (
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      meta.statusCode >= 400 ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    HTTP {meta.statusCode} {meta.statusText} · {meta.elapsed}ms
                  </span>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 min-h-[150px] font-mono text-xs overflow-x-auto code-scroll">
                {status === 'idle' && (
                  <p className="text-slate-400">
                    「リクエスト送信」を押すと、非同期通信のレスポンスを確認できます。
                  </p>
                )}
                {status === 'loading' && (
                  <p className="text-sky-400">
                    fetch(&quot;{selectedEndpoint.path}&quot;) を実行中...
                  </p>
                )}
                {(status === 'done' || status === 'error') && (
                  <pre className={status === 'error' ? 'text-rose-300' : 'text-emerald-200'}>
                    {responseOutput}
                  </pre>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <CodeBlock
              filename="types.ts"
              language="ts"
              caption="対応する TypeScript 型定義"
              code={selectedEndpoint.tsInterface}
            />
            <CodeBlock
              filename="fetchExample.ts"
              language="ts"
              caption="React コンポーネントからの呼び出し方"
              code={selectedEndpoint.reactUsageCode}
            />
          </div>
        </div>
      </div>

      {/* HTTP Status Reference Table */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-950">
            フロントエンド実装で押さえるべき主要 HTTP ステータスコード
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <th className="py-3 px-6 font-semibold whitespace-nowrap">ステータス</th>
                <th className="py-3 px-6 font-semibold">意味</th>
                <th className="py-3 px-6 font-semibold">React 側での推奨ハンドリング</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {HTTP_STATUS_GUIDE.map((row) => (
                <tr key={row.code} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-6 font-mono font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                    {row.code}
                  </td>
                  <td className="py-3.5 px-6 text-slate-700">{row.meaning}</td>
                  <td className="py-3.5 px-6 text-slate-600">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
