[hwld](hwld00.web.app/)  

## 開発環境実行の手順

1. `pnpm install`
2. `pnpm dev`（検索インデックスがなければ、起動前に自動生成する）

記事変更後に検索インデックスを更新する場合は、開発サーバーを停止して`pnpm build:pagefind:dev`を実行し、`pnpm dev`で起動し直す。

## projects 追加の手順

1. `/content/projects`にmarkdownを追加

## blog 追加の手順

1. `/content/blog`にmarkdownを追加
