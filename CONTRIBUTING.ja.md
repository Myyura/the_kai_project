# 開発・貢献ガイド

<p align="center">
  <a href="./CONTRIBUTING.md">English</a> | <a href="./CONTRIBUTING.zh.md">中文</a> | <a href="./CONTRIBUTING.ja.md">日本語</a>
</p>

[← 日本語 README に戻る](./README.ja.md)

この文書では、ローカル開発環境の構築、アカウントとデータベースの設定、開発者向け JSON API、およびコンテンツやコードへの貢献方法を説明します。

## 🛠️ ローカル開発
### 必要環境
- Node.js `>=22.12.0`
- Yarn `>=1.22.0`

### ローカル起動
依存関係をインストールして開発サーバーを起動します。

```bash
yarn install
yarn dev
```

その後、`http://localhost:3000` を開いてください。

本番ビルドをローカルで確認する場合：

```bash
yarn build
yarn serve
```

### 便利なスクリプト

```bash
yarn test
yarn generate:universities
yarn generate:site-stats
yarn generate:contributors
yarn tags:generate
yarn content:validate
yarn tags:audit
yarn documents:validate
yarn review:format
yarn api:validate
```

- `yarn test`：リポジトリ直下の `tests/` ディレクトリにある自動テストをローカルで実行します。
- `yarn generate:universities`：`docs/` の構成や `_category_.json` を変更したあと、`src/data/universities.js` を再生成します。
- `yarn generate:site-stats`：API データ生成と同じローカルコンテンツスキャンから `src/data/siteStats.json` と `src/data/documentTitles.json` を再生成します。開発サーバーと本番ビルドでは自動実行されます。
- `yarn generate:contributors`：GitHub から `src/data/githubContributors.json` を更新します。ネットワーク取得に失敗した場合は既存キャッシュを保持します。
- `yarn tags:generate`：`src/data/tagTaxonomy/` の科目別ファイルから `docs/tags.yml` を再生成します。
- `yarn content:validate`：文書 ID、生成タグ、Description セクションの正規化状態、および `src/data/` 配下の構造化データ（リンク、大学メタデータ、サイト統計、文書タイトル、タグ分類）を検証します。
- `yarn tags:audit`：サイト全体の大学、大科目、サブ科目、トピック、未分類、廃止タグの使用状況を確認します。
- `yarn documents:validate`：自動導出される文書 UUID と、パス変更時だけ保存される current override と過去の alias を検証します。
- `yarn review:format`：`docs/` 配下の解答ドキュメント形式をレビューします。
- `yarn api:validate`：公開 JSON API 用の構造化データを検証します。

リポジトリ直下の `tests/` ディレクトリにある自動テストファイルは Git でバージョン管理します。コントリビューターは、コミットまたは PR の提出前に必ずローカルで `yarn test` を実行し、すべての失敗を修正してください。デプロイワークフローでも、PR と `main` へのプッシュ時に同じテストを実行します。`audits/` 配下の監査レポートは引き続きローカルにのみ保持し、Git の追跡対象外として無視します。

コントリビューターが編集するコンテンツデータは `src/data/` の `links.json`、`universityMetadata.json`、`tagTaxonomy/` にあります。タグ定義は `tagTaxonomy/subjects/` に主科目別で保存し、全体設定と大学タグは同階層のファイルで管理します。通常の新規文書は `docId` から UUIDv5 を自動導出するため、ID マニフェストの更新は不要です。移動・改名時だけ `yarn documents:move -- <旧-doc-id> <新-doc-id>` を実行します。`siteStats.json` と `documentTitles.json` は開発・ビルド時に自動更新され、その他の生成ファイルは上記スクリプトで管理できます。

学科・サブ科目・トピック・大学は canonical な英語 ID を唯一の識別子とし、同じ taxonomy レコードに `labelZh`・`labelJa`・`labelEn` を必須で記入します。frontmatter・URL・選択状態には ID を使い、表示文字列だけを翻訳します。任意の `searchAliases` は `zh`・`ja`・`en` ごとの検索用同義語配列です（例：`{"en": ["FFT"], "ja": ["高速フーリエ変換"]}`）。新しいタグ ID は定義しません。UI では `src/utils/tags.js` の `getTagLabel`・`getTagDescription`・`matchesTagSearch`・`compareTagLabels` を使い、コンポーネント別の翻訳表を作ったり、生成済みの `docs/tags.yml` を直接編集したりしないでください。編集後は `yarn tags:generate`・`yarn content:validate`・`yarn test` を実行します。

## アカウントとデータベースの設定
Supabase の環境変数がなくても公開コンテンツは閲覧できます。進捗、ノート、本文注釈、非公開問題セット、ランキングはログインユーザー専用で、データベースへ直接保存されます。匿名の学習データには対応しません。

```bash
export SUPABASE_URL="https://your-project.supabase.co"
export SUPABASE_ANON_KEY="your-anon-key"
export HCAPTCHA_SITE_KEY="your-hcaptcha-site-key"
export PROBLEM_SETS_ENABLED="true"
```

- `SUPABASE_URL` と `SUPABASE_ANON_KEY` は認証とアカウントデータに使用されます。
- `HCAPTCHA_SITE_KEY` は任意ですが、ログイン / 新規登録ページの不正利用対策として推奨です。
- `PROBLEM_SETS_ENABLED` はリリースフラグです。値が厳密に `true` の場合だけ非公開問題セット UI を表示します。最新のデータベース構造をデプロイして検証するまでは設定しないでください。

アカウント機能を有効にする場合：
1. Supabase プロジェクトを作成します。空の新規データベースでは、最初に `src/services/schema.sql` を一度だけベースラインとして適用します。既存データベースには再適用しないでください。
2. 既存データベースには、フロントエンドの公開前に `supabase/migrations/` の未適用ファイルを適用します。問題集の共有には `202611070001_problem_set_sharing.sql` が必要です。新規作成用のベースラインにも同じ構造が含まれています。
3. Supabase Authentication で認証レート制限、パスワードポリシー、hCaptcha などのボット対策を設定します。
4. Supabase Authentication → URL Configuration に、`https://your-domain/auth/callback` と `https://your-domain/reset-password` を含むサイトのコールバック URL を追加します。
5. サイト内投稿を有効にする場合は、`supabase/functions/content-submissions` をデプロイし、`CONTENT_BOT_TOKEN`、`CLA_ATTESTATION_SECRET`、`CONTENT_SUBMISSION_CALLBACK_SECRET` を設定します。fork では `GITHUB_REPOSITORY` も自分の `owner/repo` に設定し、審査 Issue の作成先を指定してください。投稿者名はリクエスト値ではなく、確認済みの公開ニックネームから取得されます。
6. テストアカウントで公開ニックネームと非公開問題セットの RPC を確認し、`PROBLEM_SETS_ENABLED=true` で再ビルドします。

## 開発者向け JSON API
登録ユーザーはマイページで JSON API アクセスを申請できます。プロジェクトメンテナーの承認後、API キーを作成して過去問と解答データを取得できます。API キーの平文は作成時に一度だけ表示されます。データベースには SHA-256 ハッシュ値のみ保存されます。

### 登録ユーザー向けの使い方
1. Web サイトにログインし、「マイページ → 開発者 API」を開くか、`/me?tab=developer-api` に直接アクセスします。
2. API アクセスを申請します。利用目的は任意項目です。組織での利用、一括再利用、商用連携を含む場合は、申請内容にその旨を記載してください。
3. プロジェクトメンテナーの審査を待ちます。承認後、このページで API キーを作成できます。
4. API キーを作成し、`kai_live_...` の値をすぐに保存します。
5. `Authorization: Bearer kai_live_...` を付けて Content API を呼び出します。Content API は匿名リクエストやログイン JWT を受け付けません。

利用できるエンドポイント：

- `GET /v1/catalog`：大学、研究科、専攻、年度、ドキュメント数を返します。
- `GET /v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content`：条件に合う過去問を検索します。`include=content` を付けると Markdown 本文も返します。
- `GET /v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache`：派生した学習用の分類体系で検索します。
- `GET /v1/exams/{doc_id}`：ドキュメント ID で 1 件取得します。

過去問レスポンスにはパス変更の影響を受けない `documentUuid`、frontmatter の元の `tags`、派生フィールド `schoolTags`、`learningTags`、`subjectIds`、`subsubjectIds`、`topicIds` が含まれます。通常の新規文書 UUID は固定の namespace と `docId` から自動導出され、登録作業は不要です。パスを移動するときは `yarn documents:move -- <旧-doc-id> <新-doc-id>` を実行してください。このコマンドは `documentIdentityOverrides.json` に改名例外と旧パスの alias だけを保存し、進捗、ノート、難易度投票、問題セットを同じ内容に結び付けたままにします。トピック ID は `Subject.Subsubject.Topic` 形式です。`learningTags` は各学習タグが `subsubject`、具体的な `topic`、または未分類タグのどれかを示し、`topic` 項目には `short_id` も含まれます。

呼び出し例：

```bash
curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/catalog"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache"
```

成功レスポンスには `apiVersion`、`sourceUrl`、`license`、`contentNotice` が含まれます。エラーレスポンスは `code` と `message` を持つ `error` オブジェクトを返します。中核的な公開コンテンツはオープンにアクセスできますが、API アクセス、一括再利用、再配布、商用連携、通常の閲覧や個人学習の範囲を超える利用については、プロジェクトが別途公表するコンテンツ/API 条項に従い、必要に応じて関連する権利者から適切な許諾を得る必要があります。

### プロジェクトメンテナー向けのデプロイ
このプロジェクトは既存のログインシステムを開発者向けの認証基盤として再利用し、Supabase Edge Functions から過去問と解答 JSON を提供します。

1. 空の新規データベースで [src/services/schema.sql](src/services/schema.sql) を一度実行してください。解答・訂正・入試データ・体験記の投稿を含む2026-09-16時点の完全な構造を直接作成します。既存のデータベースには再適用しないでください。
2. [supabase/functions](supabase/functions) の Edge Functions をデプロイします。本番 GitHub Actions は `SUPABASE_ACCESS_TOKEN` と `SUPABASE_PROJECT_REF` で関数をデプロイし、新しいデータベースマイグレーションがある場合だけ `SUPABASE_DB_PASSWORD` も必要です。

```bash
npx supabase functions deploy developer-api-keys --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy kai-api --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy content-submissions --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-session --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-context --project-ref "$SUPABASE_PROJECT_REF"
```

`kai-api` と `agent-context` は `supabase/functions/_shared/published-content.ts` の静的本文ローダーを共有します。Supabase CLI と GitHub Actions が自動的にバンドルするため、ファイルの手動コピーや Dashboard での個別更新は不要です。

3. Markdown 本文は PostgreSQL に複製せず、ビルド時に安定 UUID ごとの静的 JSON として `/api-content/v1/documents/` に公開します。`main` への push ごとに、同じサイトビルドからカタログ SQL を生成し、既存の `SUPABASE_ACCESS_TOKEN`、`SUPABASE_PROJECT_REF`、`SUPABASE_DB_PASSWORD` で文書 ID、パス、タイトル、タグ、コンテンツハッシュを自動同期します。GitHub Actions に `SUPABASE_SERVICE_ROLE_KEY` を保存する必要はありません。同期と整合性検証は単一トランザクションで行い、失敗時は Pages の公開を停止します。自動同期では過去の alias とカタログを保持し、ユーザーの問題セット、ノート、進捗を変更しません。

公開を終了したカタログ行の削除も含めてローカルで手動同期する場合は、信頼できる端末で service-role キーを一時的に設定します。

```bash
printf 'Supabase service-role key: '
IFS= read -r -s SUPABASE_SERVICE_ROLE_KEY
printf '\n'
export SUPABASE_SERVICE_ROLE_KEY
SUPABASE_URL="https://your-project.supabase.co" yarn catalog:sync
unset SUPABASE_SERVICE_ROLE_KEY
```

この手動コマンドは UUID、パス、タイトル、リンク、タグ、分類、コンテンツハッシュだけを upsert し、不要になった `document_catalog` 行を削除します。Markdown、ノート、進捗、問題セットなどのユーザーデータは変更しません。JSON API と Agent は、Web サイトと一緒に公開された静的 JSON から本文を取得します。
この入力方法ではキーがシェル履歴に残りません。リポジトリや GitHub Actions には保存しないでください。

文書を移動する際は `yarn documents:move -- <old-doc-id> <new-doc-id>` で UUID を維持してください。次の `main` デプロイで現在のパスと alias が自動同期されます。学習記録は固定 UUID で文書に関連付けられるため、過去の正規化 SQL は不要です。SQL Editor から手動復旧する場合は、`yarn catalog:export` が同じトランザクションを `.local-work/outputs/problem-set-repair/document-catalog-sync.sql` に出力します。生成に認証情報は不要です。

4. [supabase/config.toml](supabase/config.toml) の設定どおり、5 つの Edge Function すべてで `verify_jwt = false` を維持します。各関数は API キー、ログイントークン、コールバックシークレット、または JWK を独自に検証します。`kai-api` には `API_LOG_SALT` を設定し、サイト内投稿と Agent ブリッジ には、有効化前にそれぞれ GitHub、CLA、コールバック、または Agent/JWK 用のシークレット を設定してください。
5. Supabase Dashboard で `api_access_requests` テーブルの申請を確認します。`status` を `approved` に変更すると API キーの作成を許可できます。拒否または停止する場合は `rejected` / `revoked` を使います。

現在のデフォルト設定では、1 分あたり最大 `60` リクエスト、有効なキーは最大 `3` 個まで利用でき、メンテナーは申請レコードに保存されたアクセス設定を調整できます。`api_access_requests` と `api_keys` には、提携アクセス、機関利用、段階的なクォータ管理のために `plan`、`commercial_allowed` などのフィールドを用意しています。

## 👏 貢献方法
このプロジェクトでは、次の方法でコミュニティからの貢献を受け付けています。
- サイト内投稿：ログイン後に新規解答や既存解答の訂正を投稿する方向け
- GitHub の Pull Request：Git に慣れている方向け
- メール投稿：メールでの送信を希望する方向け
- コミュニティ議論：Discord または QQ グループで解答や受験体験を共有したり、GitHub Issues で誤りを知らせたりできます

サイト内投稿では、ログイン後にマイページの「投稿」または `/me?tab=contribute` から新規解答を送信できます。既存の解答ページから訂正を開始することもできます。各投稿は公開 GitHub Issue として作成され、メンテナーが内容を確認して `submission:ready-for-pr` ラベルを付けると、署名付き payload の検証後に Draft Pull Request が作成されます。

新規解答の変換時には必要なディレクトリを作成し、大学・研究科・各階層の専攻・年度で不足している `_category_.json` を補い、解答とともにコミットします。既存の分類設定は保持します。年度名は投稿フォームの年（例：`2027年度`）を使い、その他の分類名は共有カタログの名称、未登録の場合はディレクトリ名を使います。`src/data/universities.js` も再生成されるため、メンテナーは草稿 PR で新しい分類名と年度を確認してください。

ファイル名が未指定の場合は投稿 ID の接尾辞を付け、日本語の科目名が除かれて同じ日付だけが残る場合の重複を防ぎます。署名検証後、生成された新規解答ファイル内で安全に修正できる `$$` の改行と前後の空行を整えます。Issue 原文と署名は変更しません。見出しや表の中の数式など、人の判断が必要な形式は引き続き検査で報告します。

公開過去問アーカイブおよび公開解答ライブラリにマージされた貢献は、The Kai Project の中核的な公開コンテンツの一部として、継続的にオープンアクセス可能な形で提供されることを意図しています。学習ツール、データ API、学習支援、パートナー連携などに関する持続可能な運営は、受け入れ済みの中核的な公開貢献のオープンアクセス性を変更するものではありません。

すべての参加者は [行動規範](CODE_OF_CONDUCT.md) を遵守してください。

### 📝 フォーマットガイドライン
`docs/` 配下の解答ドキュメントは、できるだけ統一フォーマットで投稿してください。

#### 解答ドキュメント
各解答 Markdown 文書は、原則として次の構成にしてください。

```markdown
---
sidebar_label: 'サイドバーに表示されるタイトル'
tags:
  - Tokyo-University
  - Physics.Thermodynamics.Grand-Canonical-Ideal-Gas
---

# 完全なページタイトル

## **Author**
[あなたの名前](https://example.com)

## **Description**
原文の言語で、条件・数式・小問・解答上の指示を含む問題文全体を転記してください。通常の内容はテキストと LaTeX で記述し、必要な原図を切り出して該当する設問の近くに配置します。要約、出典リンク、ページ全体の画像は転記の代わりにはなりません。翻訳を付ける場合も、原文の内容を省略しないでください。

## **Kai**
解答、導出、解説、補足ノート。
```

リポジトリのフォーマット確認スクリプトは、次の規則を検証します。
- `sidebar_label` は必須
- `tags` は必須
- frontmatter の直後、最初の非空行は H1 であること
- `## **Author**` は必須
- `## **Description**` と `## **Kai**` は個別には任意だが、少なくともどちらか一方は必要
- 両方ある場合の順序は `Author` → `Description` → `Kai`

タグのルール：
- [科目別のタグ定義ファイル](src/data/tagTaxonomy/subjects) の canonical サブ科目 ID と namespaced トピック ID を使ってください。大科目タグと廃止済みトピック ID は frontmatter では無効です。`searchAliases` は検索語の追加用であり、別のタグ ID は定義しません。
- 具体的なトピックを付けた場合は、親に当たるサブ科目タグを併記しないでください。フォーマッターはこの組み合わせを冗長と判定します。
- タグ分類で科目との関連を設定する際は、実際の問題内容に明確な関連がある場合に限り、広範な理論上の重なりだけを根拠にしないでください。
- 学校タグは大学のメタデータを表し、リンク先は対応する大学の問題一覧です。サイトは `docs/<大学>/<研究科・学部>/...` の先頭 2 階層からも大学・研究科情報を推定します。
- 新しいサブ科目やトピックは PR で提案できます。`yarn review:format` は未登録タグを確認用の警告として報告します。公開前に承認されたタグを分類定義に追加し、`yarn tags:generate` を実行してください。サイトのビルドは未登録タグを拒否します。
- 学校タグだけで学習タグがない文書は警告の対象になります。サブ科目タグだけの文書は、問題文から判断できる場合に具体的なトピックタグの追加が推奨されます。

PR を出す前に、次のコマンドを実行することをおすすめします。

```bash
yarn test
yarn review:format
yarn tags:audit
```

#### 受験体験記と大学別一覧

**サイト内フォーム**：体験記一覧または投稿ページから `/submit-experience` を開き、外部記事の紹介か本サイトへの投稿を選択します。両方とも共通の大学・研究科・専攻を使用し、複数回の受験歴を登録できます。受験年を入力する場合は夏季・冬季の選択が必須です。入学年度のみ分かる場合は、その年度だけ入力できます。外部記事はタイトル・原文 URL・初回公開年・分類のみを提出し、本文は転載しません。オリジナル記事は Markdown と確認済み公開ニックネームを使用します。専攻がない場合は分かる上位分類と補足を記載してください。

署名付き公開 Issue をメンテナーが確認し、`submission:ready-for-pr` を付けると、外部記事は掲載元・入学年度別の `src/data/experiences/external/<掲載元ホスト名>/<入学年度>.json`、オリジナル記事は `experience` frontmatter 付きブログに変換され、Draft PR が作成されます。重複リンクは全グループを通して確認し、既存記事を上書きせず競合として扱います。知乎の共有パラメータとアンカーは別記事とは見なしません。公開には PR のマージとデプロイが必要です。

新しく fork する場合は、空の DB で[現在のベースライン](src/services/schema.sql)を実行し、`content-submissions` のデプロイと投稿用 secrets の設定を行ってください。追加のアップグレード SQL は不要です。`experience_data`・`admission_data`・審査状態と制約を含み、体験記は解答・訂正のポイントに加算されません。現在のバージョンへ更新済みの DB には再適用不要です。外部記事の CLA 確認は提出するメタデータのみを対象とし、原文の転載許諾を意味しません。

`/blog` では、本サイトの記事と外部記事を大学・研究科・専攻ごとに探せます。

専攻で絞り込める体験記一覧を埋め込むのは研究科のページのみです。専攻のページには体験記を表示しません。`/blog` では各体験記の受験記録を最初に3件まで表示し、残りは展開して確認できます。掲載元は引き続き表示しますが、掲載元による絞り込みはできません。同じ記事は一覧で1件、年度別のグラフでは該当する各年度に1件ずつ数えます。

原文で確認できた受験結果のみ、各受験記録に任意の `outcome` を追加します。`passed`（合格）、`failed`（不合格）、`screened_out`（書類不合格）、`withdrawn`（選考途中で辞退）が使えます。不明な場合は省略し、ある専攻の合格を他の志望先や受験時期に当てはめないでください。サイトから投稿する場合は補足欄に根拠を記入できます。審査担当者が確認してから該当する記録に結果を追加します。サイト内の記事には、本文に沿った検索語を文字列の配列 `keywords` で指定できます。

`outcome` の元の値は保持します。画面では「合格」「不合格」「記載なし」のみを表示し、書類選考での不合格と途中辞退は「不合格」に含めます。

**受験者の経歴（任意）** は記事ごとに一度だけ入力します。一覧には「出身大学 · 専攻 · 日本語の成績 / 英語の成績」の順で表示されます。出身大学は大学名や区分（985、211、双非、日本の大学など）、学部の専攻は情報、機械、数学などの大まかな分野を自由に記入できます。本人が公開に同意した情報のみ記載し、不明な項目は空欄にしてください。

外部記事の登録データとサイト内記事の frontmatter では、最上位の `background` に各項目を 40 文字以内の 1 行の文字列で記載できます。数字の区分は引用符で囲んでください。

**本サイトへの投稿**：`blog/` に日付付きの Markdown ファイルを追加し、[blog/authors.yml](blog/authors.yml) の著者 ID と `experience` 分類を指定してください。

```yaml
---
title: CBMS 夏季入試の体験記
authors: yourAuthorId
background:
  school: "211"
  major: 情報
  japanese: JLPT N2
  english: TOEFL 92
experience:
  - scope: tokyo-university/frontier_sciences/cbms
    examYear: 2025
    season: summer
---
```

本文は frontmatter の後に書きます。`scope` は必須で、過去問と共通の `大学/研究科/専攻` ディレクトリパス（`docs/` を除く）を指定します。大学や研究科までしか確認できない場合は、その上位パスを使い、専攻を推測しないでください。`examYear` は試験の実施年、`season` は `summer` または `winter` です。両方が分かる場合、夏季入試は翌年度、冬季入試は当年度の入学として分類します（2024年夏季・2025年冬季は2025年度）。本文で入学時期が明確な場合は `admissionYear` を指定し、推定より優先します。AO・秋季入学も同様です。準備年や更新日を試験年として扱わず、不明な値は省略してください。入学年度を確定できない記事は公開年で分類し、「公開年」と表示します。複数専攻を扱う記事には分類を複数追加できます。大学タグは不要です。記事名・著者・URL はブログのメタデータから取得します。[投稿例](blog/2025-04-02-zephyr.md)も参照してください。

**外部記事**：[external/](src/data/experiences/external/) 内で掲載元・入学年度別に分け、各ファイルに JSON 配列を保存します。例えば2026年度入学の知乎記事は `zhuanlan.zhihu.com/2026.json`、note 記事は `note.com/2026.json` に置きます。掲載元は原文 URL の完全なホスト名（`www.` を含む）を使います。次のレコードは `example.com/2026.json` の配列に追加してください。

```json
{
  "title": "記事の原題",
  "url": "https://example.com/story",
  "placements": [{"scope": "tokyo-university/frontier_sciences/cbms", "examYear": 2025, "season": "summer"}]
}
```

同じ URL は一度だけ登録し、複数の専攻・試験時期は `placements` にまとめます。入学年度が不明な外部記事には、分かっている公開年をトップレベルの `publishedYear`（例：`2025`）に指定してください。一覧への登録年ではありません。大学・研究科・専攻の分類元は `docs/**/_category_.json` に統一されています。名称は `label`、略称・旧称は `customProps.aliases` に記入します。過去問・体験記・投稿フォームは自動生成された [universities.js](src/data/universities.js) を共有するため、生成ファイルの手動編集や体験記専用の分類表の追加は不要です。過去問がない専攻も同じ階層に `_category_.json` を追加し、`customProps.catalogType: "program"` を指定して `link` は省略します。空の過去問ページを作らずに体験記を分類できます。変更後は `yarn generate:universities` を実行してください。外部リンクを羅列するブログ記事は作成しないでください。

複数大学・年度を扱う記事は、全 `placements` から求めた最新の入学年度に一度だけ保存し、すべての大学・受験歴を検索対象に残します。保存先と画面表示は年度の計算を共有します。明示された `admissionYear` を優先し、夏季入試は試験の翌年、冬季入試は当年、不明な場合は `publishedYear` を使います。すべて不明な場合は掲載元の `unknown.json` に置いてください。年度やホスト名の訂正でグループが変わる場合はレコードも移動します。掲載元と入学年度の組み合わせごとにファイルを共有し、記事ごとのファイルは作りません。ビルド時に一つのフロントエンド用一覧に統合し、投稿変換にも同じ読み込み・振り分け処理を使います。

`yarn test` と `yarn docusaurus build` で確認してください。配置先の誤り、ファイルをまたぐ URL の重複、不明な専攻、分類のない公開記事はビルド時にエラーになります。

#### ファイル命名規則と配置
新しいファイルは、対象大学の既存ディレクトリ構造と近隣の `_category_.json` に従って配置してください。

1. ベースディレクトリ：`docs/`
2. 一般的な階層：`大学/研究科・学部/[専攻・プログラム/...]/入学年度/`。専攻・プログラム階層は省略される場合も、複数階層になる場合もあります。
3. ファイル名：試験年月または年度、科目・区分、問題番号などが分かる、安定した説明的な名前

年度ディレクトリは入学年度を表します。`sidebar_label` は実際の試験年月から始めます（例：`2018年8月実施 数学 I（線形代数）`）。本文の H1 には、その前に大学・研究科・専攻名を付けます。科目名は日本語とし、原問題の番号体系を維持してください。複数の専攻が同じディレクトリを使う場合、日付の後に専攻名を残します。入学年度のみ確認できる場合は `2019年度入試`、サンプルは `サンプル問題` と明記し、実施月を推測しません。同じ年月・科目の問題を区別するには短い内容説明を添え、収録番号を公式の問題番号として扱わないでください。

年度の訂正は原問題または当時の日程で確認し、ディレクトリ・ファイル名・見出し・参照先を同時に修正します。誤った年度のパスには別名や文書 ID の対応を残しません。日付が正しくファイル名のみを整理する移動では、通常どおり UUID を維持してください。

```text
docs/
├── <大学名>/
│   ├── <研究科・学部>/
│   │   ├── [<専攻・プログラム>/...]
│   │   │   ├── <入学年度>/
│   │   │   │   └── <解答ファイル>.md
blog/
├── <ブログ記事>.md
```

例：

`docs/tokyo-university/engineering/ap/2020/ap_201908_phys_3.md`

これは以下に対応します。
- 大学：東京大学 (`tokyo-university`)
- 研究科：工学系研究科 (`engineering`)
- 専攻：物理工学専攻 (`ap`)
- 入学年度：`2020`
- 試験年月：`201908`
- 科目：物理
- 問題番号：`3`

### 📧 メールでの提出
Git に不慣れな方のために、メールでの貢献も受け付けています。

手順：
1. 上記のガイドラインに従って内容を準備します。
2. [コントリビューターライセンス同意書 (CLA)](CLA.md) を読みます。
3. **376672994@qq.com** 宛に内容を送信します。
4. メール本文に *「私は The Kai Project CLA を読み、これに同意します。」* を必ず記載してください。
5. 承認された場合、メンテナーが内容をリポジトリに反映します。

### 📝 CLA の署名
貢献をマージする前に、[コントリビューターライセンス同意書 (CLA)](CLA.md) への同意が必要です。

**サイト内投稿：**
投稿フォームで CLA 同意欄を選択してください。この確認は署名済みの Issue payload に記録され、メンテナーの確認後、[submission-issue-to-pr ワークフロー](.github/workflows/submission-issue-to-pr.yml) が検証して Draft Pull Request を作成します。

**直接作成する Pull Request：**
PR 作成者本人が、PR の説明文に次の署名文を記載してください。

```text
I have read and agree to The Kai Project CLA.
```

メンテナーがマージ前に同意を確認します。

**メール投稿：**
上記のとおり、メール本文に *「私は The Kai Project CLA を読み、これに同意します。」* を含めてください。
