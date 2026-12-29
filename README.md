# React & TS Lab — React・TypeScript 実践学習スタジオ

React と TypeScript の基礎から環境構築、REST API 連携、主要フレームワークの選定までを、ブラウザ上のリアルタイムコードエディタと進捗管理ダッシュボードで体系的に学べる Web アプリケーションです。

---

## 主な機能

### 1. 学習進捗ダッシュボード（`localStorage` 永続化）
- 全 5 モジュール・15 セクションの総合達成率、学習完了目安時間、理解度クイズ正答数をリアルタイムに集計・表示します。
- 各セクションのチェックボックスから完了状態をワンクリックで切り替えでき、状態フィルタ（すべて / 未完了のみ / 完了済み）や次のおすすめセクションへのクイックジャンプに対応しています。
- 完了状態・クイズ回答履歴・学習メモ・エディタで編集したコードはすべてブラウザの `localStorage` に自動保存され、リロード後も状態を保持します。誤操作防止の確認 UI 付きで進捗リセットも可能です。

### 2. 体系的な学習コース（5 モジュール / 15 セクション）
- 各セクションに要点解説、TypeScript 型付きの実践コード例（ワンクリックコピー対応）、実務ベストプラクティス、理解度チェッククイズ、セクション別の個人学習メモ欄を備えています。
- 環境構築モジュールでは、OS（macOS / Windows）・パッケージマネージャ（npm / pnpm / yarn）・テンプレート（Vite SPA / Next.js）を切り替えて実行コマンドを生成できるビルダーを利用できます。
- すべてのセクションに「ライブエディタで動かす」ボタンを用意しており、学習中のサンプルコードを即座にエディタへ読み込んで実験できます。

### 3. リアルタイム React + TypeScript（TSX）コードエディタ
- ブラウザ内で `sucrase` を用いて TypeScript + JSX を高速にトランスパイルし、コード編集内容をリアルタイムにプレビュー描画します。
- `ErrorBoundary` による安全なランタイムエラー捕捉、構文エラー表示、行番号の同期スクロール、`Tab` キーによる 2 スペースインデント、`Ctrl+Enter` / `Cmd+Enter` による即時実行に対応しています。
- `console.log` / `console.warn` / `console.error` の出力をプレビュー下部のコンソールパネルでリアルタイムに確認できます。
- カウンター、型安全 Todo アプリ、非同期 API フェッチ、カスタムフック `useDebounce` のスターターテンプレートを収録しています。

### 4. API 連携・リクエスト実習ラボ
- `GET` / `POST` / `PATCH` / `DELETE` の各エンドポイントに対して非同期リクエストをシミュレート送信し、HTTP ステータス・応答時間・JSON レスポンスを確認できます。
- `503 Service Unavailable` のエラー再現トグルにより、障害時の挙動とハンドリングを体験できます。
- 各エンドポイントに対応する TypeScript `interface` 定義、React からの `fetch` 呼び出しコード、主要 HTTP ステータスコード一覧表を参照できます。

### 5. 有名フレームワーク比較ガイド
- **Next.js (App Router)**・**Vite + React**・**React Router v7 (Remix)**・**Astro (+ React Islands)**・**Expo (React Native)** を用途別（フルスタック / SPA・管理画面 / コンテンツ・LP / モバイル）に絞り込み比較できます。
- 各フレームワークのレンダリング方式、ルーティング設計、強み、トレードオフ、プロジェクト作成コマンド、代表的なコード例を確認できます。

---

## カリキュラム構成

| モジュール | セクション | 学習内容 |
| :--- | :--- | :--- |
| **01. 環境構築とインストール** | 1.1 | Node.js・バージョン管理（fnm / nvm）と npm / pnpm / yarn 比較 |
| | 1.2 | Vite による React + TypeScript プロジェクト作成とファイル構成 |
| | 1.3 | VS Code 推奨拡張機能・ESLint・Prettier・`tsconfig.json` 設定 |
| **02. React 基礎と Hooks** | 2.1 | JSX の基本ルール、関数コンポーネント設計、Props・リスト描画 |
| | 2.2 | `useState` と配列・オブジェクトのイミュータブル更新 |
| | 2.3 | `useEffect` クリーンアップ、`useRef`、カスタムフック設計 |
| **03. TypeScript 実践入門** | 3.1 | 基本型・ユニオン型・判別可能なユニオン型・`interface` と `type` |
| | 3.2 | React Props 型・`React.ReactNode`・イベント型（`ChangeEvent` / `FormEvent`） |
| | 3.3 | ジェネリクス (`<T>`) とユーティリティ型（`Partial` / `Pick` / `Omit` / `Record`） |
| **04. API 連携と非同期データ取得** | 4.1 | `fetch` API・`async / await`・HTTP メソッドと `response.ok` チェック |
| | 4.2 | Loading / Error / Empty の 3 状態設計と `AbortController` |
| | 4.3 | TanStack Query (React Query) によるキャッシュ管理と再取得 |
| **05. 有名なフレームワークとエコシステム** | 5.1 | Next.js (App Router) — Server / Client Components・SSR・SSG |
| | 5.2 | React Router v7 (Remix)・Astro・Vite SPA・Expo の比較と選定基準 |
| | 5.3 | 状態管理（Zustand / Redux Toolkit）・フォーム（React Hook Form + Zod）・CSS 選定 |

---

## ローカルストレージの保存仕様

学習データはブラウザの `localStorage` に以下のキーで JSON 形式として自動保存されます。

- **ストレージキー**: `react-ts-lab-progress-v1`
- **保存されるデータ**:
  - `completedSections`: セクション ID ごとの完了日時（ISO 8601 形式）
  - `quizResults`: クイズ ID ごとの選択インデックス・正誤判定・回答日時
  - `studyNotes`: セクション ID ごとの個人学習メモ
  - `lastVisitedSectionId`: 最後に開いたセクション ID
  - `savedEditorCode`: リアルタイムエディタで最後に編集した TSX コード
  - `updatedAt`: 最終更新日時

> 進捗を初期化したい場合は、ダッシュボードの「進捗リセット」ボタンから確認のうえリセットできます。

---

## リアルタイム TSX エディタの使い方

- コンポーネントは `export default function App() { ... }` 形式でエクスポートしてください。
- `import React, { useState, useEffect, useMemo, useRef } from 'react';` などの標準 React API と Tailwind CSS クラスをそのまま記述して動作を確認できます。
- 既定では入力停止後（約 260ms）に自動でトランスパイル＆プレビュー更新されます。「自動プレビュー」チェックボックスを外すと手動実行モードに切り替わります。
- エディタ内のショートカット:
  - `Tab`: 2 スペースを挿入
  - `Ctrl + Enter`（macOS は `Cmd + Enter`）: コードを即時実行

---

## 技術スタック

- **フロントエンド**: React 19, TypeScript, Vite 8
- **スタイリング**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **ブラウザ内 TSX トランスパイラ**: Sucrase (`typescript`, `jsx`, `imports`)
- **フォント**: Plus Jakarta Sans / Noto Sans JP / JetBrains Mono

---

## ディレクトリ構成

```text
.
├── index.html                           # HTML エントリーポイント・フォント読み込み
├── metadata.json                        # アプリメタデータ
├── package.json                         # 依存関係・npm スクリプト
├── tsconfig.json                        # TypeScript コンパイラ設定
├── vite.config.ts                       # Vite ビルド設定
└── src/
    ├── main.tsx                         # React ルートマウント
    ├── App.tsx                          # 全体レイアウトと画面遷移管理
    ├── index.css                        # Tailwind CSS v4 読み込み・テーマ定義
    ├── types/
    │   └── learning.ts                  # カリキュラム・進捗・API・フレームワーク型定義
    ├── hooks/
    │   └── useLearningProgress.ts       # localStorage 進捗永続化カスタムフック
    ├── data/
    │   ├── curriculum.ts                # 全 5 モジュール・15 セクションの教材データ
    │   ├── playgroundTemplates.ts       # ライブエディタ用スターターテンプレート
    │   └── frameworksAndApi.ts          # フレームワーク比較・モック API 定義
    ├── components/
    │   ├── Header.tsx                   # トップナビゲーションバー
    │   ├── DashboardView.tsx            # 進捗管理ダッシュボード
    │   ├── CurriculumView.tsx           # 学習コース画面・環境構築コマンド生成器
    │   ├── PlaygroundView.tsx           # リアルタイム TSX エディタ & プレビュー
    │   ├── ApiLabView.tsx               # REST API リクエスト実習ラボ
    │   ├── FrameworksView.tsx           # 主要フレームワーク比較画面
    │   └── CodeBlock.tsx                # コピー機能付きコード表示コンポーネント
    └── assets/
        └── images/                      # ダッシュボード・アーキテクチャ用ビジュアル資産
```

---

## セットアップと開発コマンド

### 前提条件
- Node.js 20 以上（LTS 推奨）

### インストールと起動

```bash
# 依存パッケージをインストール
npm install

# 開発サーバーを起動（http://localhost:3000）
npm run dev
```

### その他の npm スクリプト

| コマンド | 用途 |
| :--- | :--- |
| `npm run dev` | 開発サーバーを起動（ポート 3000） |
| `npm run build` | 本番用に最適化ビルドして `dist/` へ出力 |
| `npm run preview` | 本番ビルド結果をローカルでプレビュー確認 |
| `npm run lint` | TypeScript の型チェック（`tsc --noEmit`）を実行 |
| `npm run clean` | ビルド成果物（`dist`）を削除 |
