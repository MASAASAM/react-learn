import { useState } from 'react';
import { Layers } from 'lucide-react';
import { FRAMEWORK_LIST } from '../data/frameworksAndApi';
import type { FrameworkInfo } from '../types/learning';
import { CodeBlock } from './CodeBlock';

const ARCH_IMAGE_URL =
  '/src/assets/images/framework_architecture_diagram_1798493634654.jpg';

type CategoryFilter = 'all' | 'fullstack' | 'spa' | 'content' | 'mobile';

export function FrameworksView() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedFramework, setSelectedFramework] = useState<FrameworkInfo>(
    FRAMEWORK_LIST[0]
  );
  const [imageError, setImageError] = useState(false);

  const filtered = FRAMEWORK_LIST.filter((fw) =>
    category === 'all' ? true : fw.categories.includes(category)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Split Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="text-xs font-medium text-slate-500">
              React エコシステム · 技術選定ガイド
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              有名な React フレームワーク比較とアーキテクチャ選定
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              React 本体は UI 構築ライブラリです。実際のプロダクトでは、SEO 要件・画面遷移・配信速度・ターゲット端末に応じて Next.js 16 や Vite 8、React Router v8、Astro 7、Expo SDK 58 を選び分けます。
            </p>
          </div>

          <div className="pt-2">
            <div className="text-xs font-medium text-slate-500 mb-2">用途で絞り込む</div>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  ['all', 'すべて'],
                  ['fullstack', 'フルスタック'],
                  ['spa', 'SPA・管理画面'],
                  ['content', 'コンテンツ・LP'],
                  ['mobile', 'モバイル'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    category === key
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

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[220px]">
          {!imageError ? (
            <img
              src={ARCH_IMAGE_URL}
              alt="サーバーノード・エッジ配信・ブラウザUIを表す多層アーキテクチャ図"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-sky-50">
              <Layers className="w-10 h-10 text-sky-700 mb-2" />
              <p className="text-sm font-semibold text-slate-900">React Framework Architecture</p>
            </div>
          )}
        </div>
      </section>

      {/* Comparison Matrix Table */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-950">主要フレームワーク一覧比較</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            行をクリックすると、下部に強み・注意点・サンプルコードの詳細を表示します。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <th className="py-3 px-6 font-semibold whitespace-nowrap">フレームワーク</th>
                <th className="py-3 px-6 font-semibold whitespace-nowrap">レンダリング方式</th>
                <th className="py-3 px-6 font-semibold">得意な用途</th>
                <th className="py-3 px-6 font-semibold whitespace-nowrap">学習難易度</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((fw) => {
                const isSelected = fw.id === selectedFramework.id;
                return (
                  <tr
                    key={fw.id}
                    onClick={() => setSelectedFramework(fw)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-sky-50/80' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-4 px-6 font-bold text-slate-950 whitespace-nowrap">
                      {fw.name}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {fw.renderingModes}
                    </td>
                    <td className="py-4 px-6 text-slate-700">{fw.bestFor}</td>
                    <td className="py-4 px-6 text-slate-700 whitespace-nowrap">
                      {fw.learningCurve}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Selected Framework Deep Dive */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-sky-800">
              {selectedFramework.renderingModes} · ルーティング: {selectedFramework.routingStyle}
            </div>
            <h2 className="text-2xl font-extrabold text-slate-950">
              {selectedFramework.name}
            </h2>
            <p className="text-sm text-slate-600">{selectedFramework.tagline}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-950">主な強み</h3>
              <ul className="space-y-2">
                {selectedFramework.strengths.map((s) => (
                  <li
                    key={s}
                    className="text-sm text-slate-700 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-600"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-950">採用時の注意点・トレードオフ</h3>
              <ul className="space-y-2">
                {selectedFramework.tradeoffs.map((t) => (
                  <li
                    key={t}
                    className="text-sm text-slate-700 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-amber-600"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <CodeBlock
              filename="プロジェクト作成コマンド"
              language="bash"
              code={selectedFramework.starterCommand}
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-950">代表的なコード記述例</h3>
            <CodeBlock
              filename={selectedFramework.sampleFilename}
              language="tsx"
              code={selectedFramework.sampleCode}
              caption={`${selectedFramework.name} の基本コンポーネント例`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
