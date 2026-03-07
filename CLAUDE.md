# CLAUDE.md

## プロジェクト概要

Claude Code と GitHub Copilot code review の instructions ファイルを共通フォーマットで共有できるかを検証するための実験リポジトリ。

## 技術スタック

- **ランタイム**: Node.js 24 (mise で管理)
- **言語**: TypeScript (ESM)
- **パッケージマネージャー**: npm

Node.js 24 は `.ts` ファイルを直接実行できるため、`tsc` および `tsconfig.json` は**絶対に不要**。

> **重要**: このプロジェクトでは `tsc` コマンドの使用、`tsconfig.json` の作成・編集は禁止。TypeScript のコンパイルは Node.js 24 のネイティブ実行に完全に依存する。`tsc` や `tsconfig.json` を提案・使用してはならない。

## コマンド

- **テスト実行**: `node --test tests/**/*.test.ts`

## ディレクトリ構成

- `src/` - ソースファイル (`.ts`)
- `tests/` - テストファイル (`.test.ts`)
- `mise.toml` - Node.js バージョン管理
- `package.json` - プロジェクト設定
