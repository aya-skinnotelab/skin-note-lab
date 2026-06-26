# Skin Note Lab

## GitHubへのアップロード手順（ブラウザのみ）

---

### STEP 1: GitHubでリポジトリを作る

1. https://github.com にログイン
2. 右上の「＋」→「New repository」をクリック
3. 以下のように設定する
   - Repository name: `skin-note-lab`
   - Public / Private: どちらでもOK（Privateを推奨）
   - 「Add a README file」はチェックしない
4. 「Create repository」をクリック

---

### STEP 2: ファイルをアップロードする

1. 作成したリポジトリのページを開く
2. 「uploading an existing file」をクリック
3. ZIPを解凍した `skin-note-lab` フォルダの**中身を全部**ドラッグ&ドロップ
   - ⚠️ フォルダごとではなく、中身のファイル・フォルダを選択してドロップ
4. 画面下の「Commit changes」をクリック

---

### STEP 3: Vercelと連携する

1. https://vercel.com にログイン
2. 「Add New Project」をクリック
3. GitHubのリポジトリ一覧から `skin-note-lab` を選択
4. 「Deploy」をクリック（設定変更不要）
5. デプロイ完了後、URLが発行される

---

### STEP 4: 環境変数を設定する（重要）

Vercelのダッシュボードで：

1. プロジェクトを開く
2. 「Settings」→「Environment Variables」
3. 以下を追加する：

| Key | Value |
|-----|-------|
| `GOOGLE_APPS_SCRIPT_URL` | GASのWebアプリURL（後で設定） |

4. 「Save」→「Deployments」から「Redeploy」

---

### STEP 5: Google Apps Scriptを設定する

1. https://sheets.google.com で新しいスプレッドシートを作成
2. URLの `/d/` と `/edit` の間の文字列 = スプレッドシートID
3. スプレッドシートのメニュー「拡張機能」→「Apps Script」
4. `gas/Code.gs` の内容を全部貼り付ける
5. `SPREADSHEET_ID = 'ここに...'` の部分にIDを入力して保存
6. 上部メニューから `setupSpreadsheet` を選んで実行（初回のみ）
7. 「デプロイ」→「新しいデプロイ」→「ウェブアプリ」
   - 「アクセスできるユーザー」→「全員」
8. 発行されたURLをVercelの環境変数 `GOOGLE_APPS_SCRIPT_URL` に設定
9. Vercelで Redeploy

---

これで完成です🌿

フォームを送信すると自動でスプレッドシートに保存されます。
