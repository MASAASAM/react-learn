import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  RotateCcw,
} from 'lucide-react';
import type {
  AppView,
  CurriculumModule,
  CurriculumSection,
  LearningProgressState,
} from '../types/learning';

interface DashboardViewProps {
  modules: CurriculumModule[];
  progress: LearningProgressState;
  stats: {
    totalSections: number;
    completedCount: number;
    completionPercent: number;
    totalMinutes: number;
    completedMinutes: number;
    quizTotal: number;
    quizAnswered: number;
    quizCorrect: number;
    moduleProgress: {
      moduleId: string;
      title: string;
      shortTitle: string;
      orderNumber: string;
      completed: number;
      total: number;
      percent: number;
    }[];
    nextRecommendedSection: CurriculumSection;
  };
  storageStatus: 'saved' | 'error';
  onToggleSection: (sectionId: string) => void;
  onOpenSection: (sectionId: string) => void;
  onNavigate: (view: AppView) => void;
  onResetProgress: () => void;
}

const BANNER_IMAGE_URL =
  '/src/assets/images/react_studio_banner_1798493636060.jpg';

export function DashboardView({
  modules,
  progress,
  stats,
  storageStatus,
  onToggleSection,
  onOpenSection,
  onNavigate,
  onResetProgress,
}: DashboardViewProps) {
  const [imageError, setImageError] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'incomplete' | 'completed'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const formattedUpdated = (() => {
    try {
      return new Date(progress.updatedAt).toLocaleString('ja-JP', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  })();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Hero 2-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span>React 19.3 · TypeScript 7 · Node.js 26 LTS 準拠</span>
              <span aria-hidden="true">·</span>
              <span>全{stats.totalSections}セクション</span>
              <span aria-hidden="true">·</span>
              <span>ブラウザ自動保存対応</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
              React と TypeScript を、書いて動かしながら体系的に習得する
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              環境構築からコンポーネント設計、TypeScript の型付け、API 連携、主要フレームワーク選定までを一貫して学習できます。各セクションの完了状態と学習メモはお使いのブラウザ（localStorage）に自動保存されます。
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenSection(stats.nextRecommendedSection.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>
                {stats.completedCount === 0
                  ? '最初のレッスンを始める'
                  : stats.completedCount === stats.totalSections
                    ? 'カリキュラムを復習する'
                    : `次へ進む: ${stats.nextRecommendedSection.orderLabel}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Code2 className="w-4 h-4 text-sky-700" />
              <span>リアルタイムエディタを開く</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[240px]">
          {!imageError ? (
            <img
              src={BANNER_IMAGE_URL}
              alt="モジュラーなUIコンポーネントとデータフローを表す技術イラスト"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-sky-50">
              <Code2 className="w-10 h-10 text-sky-700 mb-3" />
              <p className="text-sm font-semibold text-slate-900">React &amp; TypeScript Learning Studio</p>
              <p className="text-xs text-slate-500 mt-1">コンポーネント設計・型安全・リアルタイム実行</p>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column Progress Summary Strip */}
      <section aria-label="学習進捗サマリー" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="text-xs font-medium text-slate-500">総合達成率</div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold font-mono tabular-nums text-slate-950">
              {stats.completionPercent}%
            </span>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {stats.completedCount} / {stats.totalSections} セクション
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={stats.completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="全体の学習進捗率"
            className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-sky-700 rounded-full transition-all duration-300"
              style={{ width: `${stats.completionPercent}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-medium text-slate-500">学習完了目安時間</div>
          <div className="text-3xl font-bold font-mono tabular-nums text-slate-950">
            {stats.completedMinutes}
            <span className="text-sm font-normal text-slate-500 ml-1">
              / {stats.totalMinutes} 分
            </span>
          </div>
          <p className="text-xs text-slate-500">
            残り目安: 約 {Math.max(0, stats.totalMinutes - stats.completedMinutes)} 分
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-medium text-slate-500">理解度チェック正答</div>
          <div className="text-3xl font-bold font-mono tabular-nums text-slate-950">
            {stats.quizCorrect}
            <span className="text-sm font-normal text-slate-500 ml-1">
              / {stats.quizTotal} 問
            </span>
          </div>
          <p className="text-xs text-slate-500">
            回答済み: {stats.quizAnswered} 問
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-medium text-slate-500">進捗の保存状態</div>
          <div className="text-base font-bold text-slate-950 pt-1">
            {storageStatus === 'saved'
              ? 'ローカルストレージ保存済み'
              : 'ブラウザ保存に制限あり'}
          </div>
          <p className="text-xs text-slate-500 font-mono tabular-nums">
            最終更新: {formattedUpdated || 'たった今'}
          </p>
        </div>
      </section>

      {/* Module Progress Overview Bar Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-950">モジュール別 進捗管理</h2>
            <p className="text-sm text-slate-600 mt-1">
              チェックボックスで各セクションの完了状態を直接切り替えられます。変更は即座に localStorage へ保存されます。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional Filter Control */}
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
              {(
                [
                  ['all', 'すべて'],
                  ['incomplete', '未完了のみ'],
                  ['completed', '完了済み'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterMode(mode)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filterMode === mode
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-rose-700 border border-slate-200 rounded-lg bg-white hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>進捗リセット</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-lg text-xs">
                <span className="text-rose-900 font-medium">すべて初期化しますか？</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2 py-0.5 font-semibold text-white bg-rose-700 rounded hover:bg-rose-800 whitespace-nowrap"
                >
                  実行
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-0.5 font-medium text-slate-700 hover:text-slate-950 whitespace-nowrap"
                >
                  キャンセル
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {modules.map((mod) => {
            const modStat = stats.moduleProgress.find((m) => m.moduleId === mod.id);
            const visibleSections = mod.sections.filter((sec) => {
              const isDone = Boolean(progress.completedSections[sec.id]);
              if (filterMode === 'completed') return isDone;
              if (filterMode === 'incomplete') return !isDone;
              return true;
            });

            if (visibleSections.length === 0) return null;

            return (
              <div
                key={mod.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
              >
                <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-950">
                      {mod.orderNumber}. {mod.title}
                    </h3>
                    <p className="text-sm text-slate-600">{mod.description}</p>
                  </div>

                  <div className="sm:w-44 shrink-0 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="text-slate-500">達成率</span>
                      <span className="font-semibold text-slate-900">
                        {modStat?.completed ?? 0} / {modStat?.total ?? mod.sections.length} ({modStat?.percent ?? 0}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          modStat?.percent === 100 ? 'bg-emerald-600' : 'bg-sky-700'
                        }`}
                        style={{ width: `${modStat?.percent ?? 0}%` }}
                      />
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-slate-100">
                  {visibleSections.map((section) => {
                    const isCompleted = Boolean(progress.completedSections[section.id]);
                    const quizRecord = progress.quizResults[section.quiz.id];

                    return (
                      <li
                        key={section.id}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => onToggleSection(section.id)}
                            aria-label={`${section.title} を${isCompleted ? '未完了に戻す' : '完了にする'}`}
                            aria-pressed={isCompleted}
                            className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                              isCompleted
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300 hover:border-sky-600'
                            }`}
                          >
                            {isCompleted && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </button>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                              <span className="font-mono font-medium text-slate-700">
                                {section.orderLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{section.level}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">約{section.estimatedMinutes}分</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  isCompleted
                                    ? 'text-emerald-700 font-medium'
                                    : 'text-slate-500'
                                }
                              >
                                {isCompleted ? '完了済み' : '未完了'}
                              </span>
                              {quizRecord && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      quizRecord.correct
                                        ? 'text-emerald-700 font-medium'
                                        : 'text-amber-700 font-medium'
                                    }
                                  >
                                    {quizRecord.correct ? 'クイズ正解' : 'クイズ再挑戦可'}
                                  </span>
                                </>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onOpenSection(section.id)}
                              className="mt-1 text-left text-sm sm:text-base font-semibold text-slate-900 hover:text-sky-700 transition-colors"
                            >
                              {section.title}
                            </button>
                            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 line-clamp-1">
                              {section.summary}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenSection(section.id)}
                          className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg bg-white hover:border-sky-600 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{isCompleted ? '復習する' : '学習する'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          {modules.every((mod) =>
            mod.sections.every((sec) => {
              const isDone = Boolean(progress.completedSections[sec.id]);
              if (filterMode === 'completed') return !isDone;
              if (filterMode === 'incomplete') return isDone;
              return false;
            })
          ) && (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-900">
                {filterMode === 'completed'
                  ? 'まだ完了済みのセクションはありません。'
                  : 'すべてのセクションを完了しました。お疲れさまでした！'}
              </p>
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className="text-xs font-semibold text-sky-700 hover:underline"
              >
                すべてのセクションを表示する
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Direct Practice Shortcuts */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500">実践サンドボックス</div>
            <h3 className="text-base font-bold text-slate-950">
              React + TypeScript リアルタイムエディタ
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              ブラウザ上で TSX コードを直接編集し、即座にプレビューとコンソール出力を確認できます。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            className="self-start text-sm font-semibold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            <span>エディタを開く</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500">REST API トレーニング</div>
            <h3 className="text-base font-bold text-slate-950">
              API リクエスト実習ラボ
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              GET / POST / PATCH / DELETE の通信フローと TypeScript レスポンス型定義を対話的に試せます。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('api-lab')}
            className="self-start text-sm font-semibold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            <span>API 実習へ進む</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500">技術選定ガイド</div>
            <h3 className="text-base font-bold text-slate-950">
              主要フレームワーク比較マトリクス
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Next.js 16・Vite 8・React Router v8・Astro 7・Expo SDK 58 の特徴とプロジェクト別のおすすめを比較します。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('frameworks')}
            className="self-start text-sm font-semibold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
          >
            <span>フレームワークを比較</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
