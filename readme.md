# 目次
- [はじめに](#はじめに)
- [ショートカットキー](#ショートカットキー)
- [カウンターの仕様](#カウンターの仕様)
- [パスワード生成プログラム](#パスワード生成プログラム)
- [Git](#Git)
- [画面の説明](#画面の説明)

# はじめに

プログラミングの練習として、カウンターを作成します。

## 構成ファイル

* [index.html](./index.html)
* [script.js](./script.js)

---
## ショートカットキー
- マルチカーソル：cmd＋D

---
## カウンターの仕様

- カウンターは0から始まり、1ずつ増えていきます。
- カウンターはリセットボタンで0に戻ります。
- カウンターはクリックすると1ずつ増えます。

---
1. List 1
    1. List 1-1
    2. List 1-2
2. List 2
    1. List 2-1
    2. List 2-2

---
`Code`

```
コードの例
```
---

## パスワード生成プログラム

TypeScriptで作成した、英数字を混ぜた12文字のパスワードを生成するプログラムです。

### 構成ファイル

* [src/main.ts](./src/main.ts) - TypeScriptソースファイル
* [package.json](./package.json) - Node.js設定ファイル
* [tsconfig.json](./tsconfig.json) - TypeScript設定ファイル

### 機能

- **12文字の長さ**でパスワードを生成
- **英大文字、英小文字、数字**を混ぜて使用
- 各文字種が最低1文字含まれることを保証
- シャッフル機能でランダム性を向上

### 実行方法

#### 前提条件
```bash
# 依存関係をインストール
npm install
```

#### 方法1: TypeScriptを直接実行（開発時）
```bash
# npmスクリプト使用
npm run dev

# または直接実行
npx ts-node src/main.ts
```

#### 方法2: コンパイル後にJavaScriptとして実行（本番用）
```bash
# npmスクリプト使用
npm run compile-and-run

# または手動実行
npx tsc src/main.ts && node src/main.js
```

#### その他のコマンド
```bash
# JavaScriptファイルのみ実行（コンパイル済みの場合）
npm start

# TypeScriptをdistディレクトリにビルド
npm run build
```

### 実行例
```
=== パスワード生成プログラム ===
英数字を混ぜた12文字のパスワードを生成します

各パスワードは以下の条件を満たしています：
- 12文字の長さ
- 英大文字を含む
- 英小文字を含む
- 数字を含む
```

### 使用方法（プログラム内）
```typescript
import { generatePassword } from './src/main';

// 単一のパスワードを生成
const password = generatePassword();
console.log(password);
```

---

10<sup>2</sup> = 100

10<sub>2</sub> = 100

### テーブルの例
| ヘッダー1 | ヘッダー2 | ヘッダー3 |
| --------- | --------- | --------- |
| データ1   | データ2   | データ3   |
| データ4   | データ5   | データ6   |

## Git
```
git config pull.rebase false # merge
git config pull.rebase true # rebase
git config pull.ff only # fast-forward only
```

---
## 画面の説明
![画面の説明](./images/image1.png)

