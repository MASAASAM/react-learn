import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Terminal,
} from 'lucide-react';
import type {
  ComparisonPanelMeta,
  CurriculumModule,
  LearningProgressState,
  PerformanceAntiPattern,
} from '../types/learning';
import { CodeBlock } from './CodeBlock';

interface CurriculumViewProps {
  modules: CurriculumModule[];
  activeSectionId: string;
  progress: LearningProgressState;
  onSelectSection: (sectionId: string) => void;
  onToggleComplete: (sectionId: string) => void;
  onRecordQuiz: (quizId: string, selectedIndex: number, correct: boolean) => void;
  onUpdateNote: (sectionId: string, note: string) => void;
  onOpenInEditor: (code: string, title: string) => void;
}

function SetupCommandBuilder() {
  const [os, setOs] = useState<'mac' | 'win'>('mac');
  const [pkg, setPkg] = useState<'npm' | 'pnpm' | 'yarn'>('npm');
  const [template, setTemplate] = useState<'vite' | 'next'>('vite');

  const nodeInstallCmd =
    os === 'mac'
      ? `# Homebrew で fnm を導入しシェルへ反映（zsh の例）\nbrew install fnm\neval "$(fnm env --use-on-cd)"\nfnm install --lts\nnode -v`
      : `# winget で fnm を導入しシェルへ反映（PowerShell）\nwinget install Schniz.fnm\nfnm env --use-on-cd | Out-String | Invoke-Expression\nfnm install --lts\nnode -v`;

  const scaffoldCmd = (() => {
    if (template === 'vite') {
      if (pkg === 'npm') {
        return `npm create vite@latest my-react-app -- --template react-ts\ncd my-react-app\nnpm install\nnpm run dev`;
      }
      if (pkg === 'pnpm') {
        return `pnpm create vite my-react-app --template react-ts\ncd my-react-app\npnpm install\npnpm dev`;
      }
      return `yarn create vite my-react-app --template react-ts\ncd my-react-app\nyarn\nyarn dev`;
    }
    if (pkg === 'npm') {
      return `npx create-next-app@latest my-next-app --ts --tailwind --eslint --app --react-compiler\ncd my-next-app\nnpm run dev`;
    }
    if (pkg === 'pnpm') {
      return `pnpm create next-app my-next-app --ts --tailwind --eslint --app --react-compiler\ncd my-next-app\npnpm dev`;
    }
    return `yarn create next-app my-next-app --ts --tailwind --eslint --app --react-compiler\ncd my-next-app\nyarn dev`;
  })();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-sky-700" />
            <span>インタラクティブ環境構築コマンド生成</span>
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            お使いの OS・パッケージマネージャ・構成を選ぶと、そのまま実行できるコマンドを生成します。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-600">OS</div>
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg gap-1">
            {(
              [
                ['mac', 'macOS'],
                ['win', 'Windows'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setOs(val)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  os === val
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-600">パッケージマネージャ</div>
          <div className="grid grid-cols-3 p-1 bg-slate-100 rounded-lg gap-1">
            {(['npm', 'pnpm', 'yarn'] as const).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setPkg(val)}
                className={`py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                  pkg === val
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-600">テンプレート</div>
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg gap-1">
            {(
              [
                ['vite', 'Vite SPA'],
                ['next', 'Next.js'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setTemplate(val)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  template === val
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeBlock
          filename={os === 'mac' ? 'Step 1 · Terminal (macOS)' : 'Step 1 · PowerShell (Windows)'}
          language="bash"
          code={nodeInstallCmd}
          caption="Node.js LTS が未導入の場合のインストール手順"
        />
        <CodeBlock
          filename={`Step 2 · ${template === 'vite' ? 'Vite + React + TS' : 'Next.js App Router'}`}
          language="bash"
          code={scaffoldCmd}
          caption="プロジェクト作成からローカル開発サーバー起動まで"
        />
      </div>
    </div>
  );
}

function PerformanceComparisonPanel({
  cases,
  meta,
}: {
  cases: PerformanceAntiPattern[];
  meta?: ComparisonPanelMeta;
}) {
  const mode = meta?.filterMode ?? 'performance';
  const [filter, setFilter] = useState<string>('all');

  const filterTabs =
    mode === 'general'
      ? [
          {
            id: 'all',
            label: `すべて (${cases.length})`,
          },
          {
            id: 'naming-scope',
            label: `命名・スコープ (${cases.filter((c) => c.status === 'naming-scope').length})`,
          },
          {
            id: 'structure-sideeffect',
            label: `構造・副作用・例外 (${cases.filter((c) => c.status === 'structure-sideeffect').length})`,
          },
        ]
      : [
          {
            id: 'all',
            label: `すべて (${cases.length})`,
          },
          {
            id: 'still-bad',
            label: `現在もNG (${cases.filter((c) => c.status === 'still-bad').length})`,
          },
          {
            id: 'compiler-optimized',
            label: `コンパイラ最適化 (${cases.filter((c) => c.status === 'compiler-optimized').length})`,
          },
        ];

  const stillBadCount = cases.filter((c) => c.status === 'still-bad').length;
  const optimizedCount = cases.filter((c) => c.status === 'compiler-optimized').length;

  const heading =
    meta?.heading ?? '処理が重くなる悪い実装例とコンパイラ最適化の対比';
  const subtitle =
    meta?.subtitle ??
    `今も必ず避けるべき設計アンチパターン（${stillBadCount}件）と、以前はNGだったが React Compiler で自動最適化されるようになった例（${optimizedCount}件）を整理しています。`;
  const noteTitle = meta?.noteTitle ?? 'コンパイラ最適化の現在と注意点';

  const visibleCases = cases.filter((c) =>
    filter === 'all' ? true : c.status === filter
  );

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{heading}</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">{subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-end">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                filter === tab.id
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {visibleCases.map((item, idx) => {
          const isCompilerOptimized = item.status === 'compiler-optimized';

          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
            >
              <div className="space-y-1.5 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span className="font-mono text-slate-400">
                    Case {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span
                    className={`font-semibold ${
                      isCompilerOptimized ? 'text-sky-800' : 'text-rose-700'
                    }`}
                  >
                    {item.statusLabel}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-700">
                  影響: {item.impactSummary}
                </p>
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-slate-700">
                <p>{item.whySlow}</p>

                {item.resolutionSteps && item.resolutionSteps.length > 0 && (
                  <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 space-y-2">
                    <div className="text-xs sm:text-sm font-bold text-emerald-950">
                      具体的な解消方法
                    </div>
                    <ul className="space-y-1.5">
                      {item.resolutionSteps.map((step) => (
                        <li
                          key={step}
                          className="text-xs sm:text-sm text-emerald-950/90 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-600"
                        >
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div
                  className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                    isCompilerOptimized
                      ? 'bg-sky-50/70 border-sky-200 text-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div
                    className={`font-bold mb-1 ${
                      isCompilerOptimized ? 'text-sky-900' : 'text-slate-900'
                    }`}
                  >
                    {noteTitle}
                  </div>
                  <p>{item.compilerNote}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <CodeBlock
                  filename={
                    isCompilerOptimized
                      ? '以前避けられていた記述例'
                      : '悪い実装例（Before）'
                  }
                  language="tsx"
                  code={item.badCode}
                />
                <CodeBlock
                  filename={
                    isCompilerOptimized
                      ? '現在の推奨記述（React Compiler 対応）'
                      : '解消した実装例（After）'
                  }
                  language="tsx"
                  code={item.goodCode}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CurriculumView({
  modules,
  activeSectionId,
  progress,
  onSelectSection,
  onToggleComplete,
  onRecordQuiz,
  onUpdateNote,
  onOpenInEditor,
}: CurriculumViewProps) {
  const flatSections = useMemo(
    () => modules.flatMap((m) => m.sections),
    [modules]
  );

  const currentIndex = Math.max(
    0,
    flatSections.findIndex((s) => s.id === activeSectionId)
  );
  const section = flatSections[currentIndex] ?? flatSections[0];
  const currentModule = modules.find((m) => m.id === section.moduleId) ?? modules[0];

  const prevSection = currentIndex > 0 ? flatSections[currentIndex - 1] : null;
  const nextSection =
    currentIndex < flatSections.length - 1 ? flatSections[currentIndex + 1] : null;

  const isCompleted = Boolean(progress.completedSections[section.id]);
  const quizRecord = progress.quizResults[section.quiz.id];
  const studyNote = progress.studyNotes[section.id] ?? '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Curriculum Tree */}
        <aside
          aria-label="カリキュラム目次"
          className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-950">学習カリキュラム</h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {Object.keys(progress.completedSections).length} / {flatSections.length} セクション完了
            </p>
          </div>

          <div className="max-h-[70vh] overflow-y-auto code-scroll divide-y divide-slate-100">
            {modules.map((mod) => {
              const modDone = mod.sections.filter((s) =>
                Boolean(progress.completedSections[s.id])
              ).length;

              return (
                <div key={mod.id} className="p-3">
                  <div className="px-2 py-1.5 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {mod.orderNumber}. {mod.shortTitle}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500">
                      {modDone}/{mod.sections.length}
                    </span>
                  </div>
                  <ul className="mt-1 space-y-0.5">
                    {mod.sections.map((sec) => {
                      const active = sec.id === section.id;
                      const done = Boolean(progress.completedSections[sec.id]);

                      return (
                        <li key={sec.id}>
                          <button
                            type="button"
                            onClick={() => onSelectSection(sec.id)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-start gap-2.5 transition-colors ${
                              active
                                ? 'bg-sky-50 text-sky-950 font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                                done
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : active
                                    ? 'border-sky-500 bg-white'
                                    : 'border-slate-300 bg-white'
                              }`}
                            >
                              {done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </span>
                            <span className="leading-snug">
                              <span className="font-mono text-slate-400 mr-1.5">
                                {sec.orderLabel}
                              </span>
                              {sec.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Main Lesson Content */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-8 min-w-0">
          {/* Lesson Header */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sky-800">
                    {currentModule.orderNumber}. {currentModule.title}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{section.orderLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{section.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">目安 {section.estimatedMinutes}分</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  {section.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {section.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(section.id)}
                aria-pressed={isCompleted}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    : 'bg-sky-700 border-sky-700 text-white hover:bg-sky-800'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{isCompleted ? '完了済み（解除）' : 'このセクションを完了にする'}</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                完了状態は自動的にローカルストレージへ保存され、ダッシュボードの進捗に反映されます。
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenInEditor(section.tryInEditorCode, section.tryInEditorTitle)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>ライブエディタで動かす: {section.tryInEditorTitle}</span>
              </button>
            </div>
          </div>

          {/* Interactive Setup Command Builder shown in Setup module */}
          {section.moduleId === 'setup' && <SetupCommandBuilder />}

          {/* Core Concepts */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-7">
            {section.concepts.map((concept) => (
              <section key={concept.heading} className="space-y-3">
                <h2 className="text-lg font-bold text-slate-950">{concept.heading}</h2>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-7">
                  {concept.body}
                </p>
                {concept.points && concept.points.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {concept.points.map((point) => (
                      <li
                        key={point}
                        className="text-sm text-slate-700 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-sky-700"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Performance & General Programming Anti-Patterns Matrix */}
          {section.performanceCases && section.performanceCases.length > 0 && (
            <PerformanceComparisonPanel
              key={section.id}
              cases={section.performanceCases}
              meta={section.comparisonMeta}
            />
          )}

          {/* Code Examples */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-950">実践コード例</h2>
              <button
                type="button"
                onClick={() =>
                  onOpenInEditor(section.tryInEditorCode, section.tryInEditorTitle)
                }
                className="text-xs font-semibold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>エディタで実行して試す</span>
              </button>
            </div>
            <div className="space-y-4">
              {section.codeExamples.map((example) => (
                <CodeBlock
                  key={`${example.filename}-${example.caption}`}
                  filename={example.filename}
                  language={example.language}
                  caption={example.caption}
                  code={example.code}
                />
              ))}
            </div>
          </section>

          {/* Best Practices */}
          <section className="bg-slate-100/80 border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-950">実務でのベストプラクティス</h2>
            <ul className="space-y-2.5">
              {section.bestPractices.map((tip) => (
                <li key={tip} className="text-sm text-slate-700 leading-relaxed">
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* Comprehension Quiz */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500">理解度チェック</div>
              <h2 className="text-lg font-bold text-slate-950">{section.quiz.question}</h2>
            </div>

            <div className="space-y-2.5">
              {section.quiz.options.map((option, idx) => {
                const selected = quizRecord?.selectedIndex === idx;
                const isCorrectOption = idx === section.quiz.correctIndex;
                let stateClass =
                  'border-slate-200 bg-white hover:border-sky-400 hover:bg-slate-50 text-slate-800';

                if (quizRecord) {
                  if (isCorrectOption) {
                    stateClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (selected && !isCorrectOption) {
                    stateClass = 'border-rose-400 bg-rose-50 text-rose-950';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      onRecordQuiz(
                        section.quiz.id,
                        idx,
                        idx === section.quiz.correctIndex
                      )
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${stateClass}`}
                  >
                    <span>
                      <span className="font-mono text-xs text-slate-500 mr-2.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {option}
                    </span>
                    {quizRecord && isCorrectOption && (
                      <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                        正解
                      </span>
                    )}
                    {quizRecord && selected && !isCorrectOption && (
                      <span className="text-xs font-semibold text-rose-700 whitespace-nowrap shrink-0">
                        選択中（不正解）
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {quizRecord && (
              <div
                className={`p-4 rounded-xl border text-sm leading-relaxed ${
                  quizRecord.correct
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="font-bold mb-1">
                  {quizRecord.correct ? '正解です！' : '惜しいです。解説を確認しましょう。'}
                </div>
                <p>{section.quiz.explanation}</p>
              </div>
            )}
          </section>

          {/* Personal Study Notes (persisted to localStorage) */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="section-study-note"
                className="text-sm font-bold text-slate-950"
              >
                このセクションの学習メモ
              </label>
              <span className="text-xs text-slate-500">ローカルストレージに自動保存</span>
            </div>
            <textarea
              id="section-study-note"
              rows={3}
              value={studyNote}
              onChange={(e) => onUpdateNote(section.id, e.target.value)}
              placeholder="気になった構文や自分のプロジェクトで試したいことをメモしておけます..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-2 focus:outline-sky-600 resize-y"
            />
          </section>

          {/* Previous / Next Footer Navigation */}
          <nav
            aria-label="前後のセクション"
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
          >
            {prevSection ? (
              <button
                type="button"
                onClick={() => onSelectSection(prevSection.id)}
                className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl hover:border-sky-600 text-left transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">前のセクション</div>
                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {prevSection.orderLabel} {prevSection.title}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextSection && (
              <button
                type="button"
                onClick={() => onSelectSection(nextSection.id)}
                className="flex items-center justify-end gap-3 px-4 py-3 bg-white border border-slate-200 rounded-xl hover:border-sky-600 text-right transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">次のセクション</div>
                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {nextSection.orderLabel} {nextSection.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
