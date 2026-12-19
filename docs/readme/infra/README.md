# social_capital

BANANAプロジェクト\
xosial-capital開発によって人々のつながりを作る

## 前提
- Docker / Docker Compose: Docker version 29.10.1, build c48360f
- OS: Ubuntu 26.04.1 LTS

## 初回セットアップ
1. リポジトリを取得: `git clone git@github.com:Tatsu-lab324/social_capital.git` (事前に鍵登録しておく必要がある)
2. 環境変数ファイルを用意: `cp .env.example .env` 具体的な値については管理者に確認
3. 起動(開発環境): `docker compose up --build` \
   ステージング環境、本番環境の場合: `docker compose -f docker-compose.prod.yaml up --build`
4. 動作確認: http://localhost:3000 を開く

## よく使うコマンド
| 目的 | コマンド |
|---|---|
| 起動 | `docker compose up` |
| 停止 | `docker compose down` |
| 依存関係の更新 | `docker compose exec frontend npm install` |
| ボリュームも削除して作り直し | `docker compose down -v` |

## トラブルシューティング
| 症状 | 原因 | 対処 |
|---|---|---|
| <エラー内容> | <原因> | <対処> |

## 関連ドキュメント
- 構成図: docs/architecture.md
- 手順書: docs/runbook.md
- 設計判断: docs/adr/