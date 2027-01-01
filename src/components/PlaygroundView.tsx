import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { transform } from 'sucrase';
import {
  Check,
  Copy,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { PLAYGROUND_TEMPLATES } from '../data/playgroundTemplates';

interface ConsoleEntry {
  id: number;
  level: 'log' | 'warn' | 'error';
  message: string;
  time: string;
}

interface ErrorBoundaryProps {
  resetKey: number;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

class PreviewErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="p-5 m-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 space-y-2">
          <div className="text-xs font-bold">ランタイムエラーが発生しました</div>
          <pre className="text-xs font-mono whitespace-pre-wrap break-words text-rose-800">
            {this.state.error.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

interface PlaygroundViewProps {
  initialCode?: string | null;
  initialTitle?: string | null;
  onSaveCode: (code: string) => void;
}

function formatLogArg(arg: unknown): string {
  if (typeof arg === 'string') return arg;
  if (arg instanceof Error) return arg.message;
  try {
    return JSON.stringify(arg, null, 2);
  } catch {
    return String(arg);
  }
}

export function PlaygroundView({
  initialCode,
  initialTitle,
  onSaveCode,
}: PlaygroundViewProps) {
  const defaultTemplate = PLAYGROUND_TEMPLATES[0];

  const [activeTemplateId, setActiveTemplateId] = useState<string>(
    initialCode ? 'custom' : defaultTemplate.id
  );
  const [bannerTitle, setBannerTitle] = useState<string>(
    initialTitle || defaultTemplate.title
  );
  const [code, setCode] = useState<string>(initialCode || defaultTemplate.code);
  const [autoRun, setAutoRun] = useState<boolean>(true);
  const [compileError, setCompileError] = useState<string | null>(null);
  const [RenderedComp, setRenderedComp] = useState<React.ComponentType | null>(null);
  const [renderVersion, setRenderVersion] = useState<number>(0);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const logCounterRef = useRef<number>(1);

  // Sync when user opens a lesson's code from Curriculum or API Lab
  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      setActiveTemplateId('custom');
      setBannerTitle(initialTitle || 'レッスンの実践コード');
    }
  }, [initialCode, initialTitle]);

  const appendConsole = useCallback(
    (level: 'log' | 'warn' | 'error', args: unknown[]) => {
      const msg = args.map(formatLogArg).join(' ');
      const time = new Date().toLocaleTimeString('ja-JP', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setConsoleLogs((prev) => [
        ...prev.slice(-24),
        { id: logCounterRef.current++, level, message: msg, time },
      ]);
    },
    []
  );

  const compileAndRun = useCallback(
    (source: string) => {
      try {
        const transformed = transform(source, {
          transforms: ['typescript', 'jsx', 'imports'],
          jsxRuntime: 'classic',
          production: false,
        });

        const exportsObj: Record<string, unknown> = {};
        const moduleObj = { exports: exportsObj };

        const customRequire = (moduleName: string) => {
          if (moduleName === 'react') return React;
          throw new Error(
            `このブラウザエディタでは "${moduleName}" の外部インポートには未対応です（react 標準モジュールと Tailwind CSS が利用できます）。`
          );
        };

        const customConsole = {
          log: (...args: unknown[]) => appendConsole('log', args),
          info: (...args: unknown[]) => appendConsole('log', args),
          warn: (...args: unknown[]) => appendConsole('warn', args),
          error: (...args: unknown[]) => appendConsole('error', args),
        };

        const evaluator = new Function(
          'require',
          'exports',
          'module',
          'React',
          'console',
          transformed.code
        );

        evaluator(customRequire, exportsObj, moduleObj, React, customConsole);

        const exported =
          (moduleObj.exports as { default?: unknown }).default ??
          exportsObj.default ??
          moduleObj.exports;

        if (typeof exported !== 'function') {
          setCompileError(
            'プレビュー対象のコンポーネントが見つかりません。`export default function App() { ... }` の形式でエクスポートしてください。'
          );
          return;
        }

        setCompileError(null);
        setRenderedComp(() => exported as React.ComponentType);
        setRenderVersion((v) => v + 1);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'コードのコンパイルに失敗しました。';
        setCompileError(message);
      }
    },
    [appendConsole]
  );

  // Debounced auto-run + localStorage save
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onSaveCode(code);
      if (autoRun) {
        compileAndRun(code);
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [code, autoRun, compileAndRun, onSaveCode]);

  // Initial mount execution
  useEffect(() => {
    compileAndRun(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lineNumbers = useMemo(() => {
    const count = code.split('\n').length;
    return Array.from({ length: count }, (_, i) => i + 1);
  }, [code]);

  const handleSelectTemplate = (templateId: string) => {
    const found = PLAYGROUND_TEMPLATES.find((t) => t.id === templateId);
    if (!found) return;
    setActiveTemplateId(found.id);
    setBannerTitle(found.title);
    setCode(found.code);
    setConsoleLogs([]);
    compileAndRun(found.code);
  };

  const handleReset = () => {
    const found =
      PLAYGROUND_TEMPLATES.find((t) => t.id === activeTemplateId) ??
      defaultTemplate;
    const targetCode =
      activeTemplateId === 'custom' && initialCode ? initialCode : found.code;
    setCode(targetCode);
    setConsoleLogs([]);
    compileAndRun(targetCode);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '  ' + code.slice(end);
      setCode(next);
      window.requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      compileAndRun(code);
    }
  };

  const handleScrollSync = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
      {/* Header & Template Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            React 19.3 · TypeScript 7 (TSX) · Tailwind CSS v4 対応
          </div>
          <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
            リアルタイム TSX コードエディタ
          </h1>
          <p className="text-sm text-slate-600">
            左のエディタで React + TypeScript コードを書き換えると、右側のプレビューに即座に反映されます（自動保存対応）。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="w-3.5 h-3.5 accent-sky-700"
            />
            <span>自動プレビュー</span>
          </label>

          <button
            type="button"
            onClick={() => compileAndRun(code)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>実行 (Ctrl+Enter)</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>リセット</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>コピー完了</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>コピー</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Starter Template Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 mr-1">
          テンプレート:
        </span>
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {PLAYGROUND_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleSelectTemplate(tpl.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTemplateId === tpl.id
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tpl.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Code Editor Pane */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 overflow-hidden bg-slate-950 min-h-[540px] lg:h-[640px]">
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="text-xs font-mono text-slate-200 truncate">
              App.tsx · <span className="text-slate-400">{bannerTitle}</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
              {lineNumbers.length} 行 · TypeScript JSX
            </div>
          </div>

          <div className="flex-1 flex min-h-0 relative">
            {/* Synchronized Line Numbers */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="w-12 py-4 pr-3 pl-2 bg-slate-900/60 border-r border-slate-800/80 text-right font-mono text-[13px] leading-6 text-slate-500 select-none overflow-hidden tabular-nums shrink-0"
            >
              {lineNumbers.map((num) => (
                <div key={num}>{num}</div>
              ))}
            </div>

            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              onScroll={handleScrollSync}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label="React TypeScript コードエディタ"
              className="flex-1 w-full h-full p-4 bg-slate-950 text-slate-100 font-mono text-[13px] leading-6 resize-none focus:outline-none code-scroll whitespace-pre overflow-auto"
            />
          </div>

          {compileError && (
            <div className="px-4 py-3 bg-rose-950/90 border-t border-rose-800 text-rose-200 text-xs font-mono whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
              構文 / トランスパイルエラー: {compileError}
            </div>
          )}
        </div>

        {/* Right: Live Preview + Console Pane */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:h-[640px]">
          {/* Preview Canvas */}
          <div className="flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden min-h-[340px]">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">リアルタイムプレビュー</span>
              <span className="text-[11px] font-mono text-slate-500">
                {compileError ? 'コンパイルエラーあり' : '正常に描画中'}
              </span>
            </div>

            <div className="flex-1 overflow-auto code-scroll bg-slate-50/40">
              {compileError ? (
                <div className="p-6 text-sm text-rose-800 space-y-2">
                  <p className="font-semibold">コードにエラーがあるためプレビューを一時停止しています。</p>
                  <p className="text-xs font-mono bg-rose-50 border border-rose-200 rounded-lg p-3 whitespace-pre-wrap">
                    {compileError}
                  </p>
                </div>
              ) : RenderedComp ? (
                <PreviewErrorBoundary resetKey={renderVersion}>
                  <RenderedComp key={renderVersion} />
                </PreviewErrorBoundary>
              ) : (
                <div className="p-6 text-xs text-slate-500">プレビューを準備中...</div>
              )}
            </div>
          </div>

          {/* Captured Console Output */}
          <div className="h-44 flex flex-col bg-slate-950 border border-slate-200 rounded-2xl overflow-hidden shrink-0">
            <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-sky-400" />
                <span>コンソール出力 ({consoleLogs.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setConsoleLogs([])}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>クリア</span>
              </button>
            </div>
            <div className="flex-1 p-3 overflow-y-auto code-scroll font-mono text-xs space-y-1.5">
              {consoleLogs.length === 0 ? (
                <p className="text-slate-500">
                  コード内で console.log(...) を実行するとここに表示されます。
                </p>
              ) : (
                consoleLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex gap-2.5 leading-relaxed ${
                      entry.level === 'error'
                        ? 'text-rose-300'
                        : entry.level === 'warn'
                          ? 'text-amber-300'
                          : 'text-slate-200'
                    }`}
                  >
                    <span className="text-slate-500 tabular-nums shrink-0">
                      {entry.time}
                    </span>
                    <span className="whitespace-pre-wrap break-all">
                      {entry.message}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
