# 童趣屋片單編輯器（網頁版）

手機、平板、電腦開 Chrome 就能用的播放清單編輯器，片單存在 GitHub（austin7195/kidsplayer-data），跟 Windows 桌面版共用同一份 `catalog.json`。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 編輯器本體（全部功能都在裡面） |
| `manifest.json` | 安裝到主畫面（PWA）設定 |
| `sw.js` | Service Worker（讓 App 可以安裝、離線開外殼） |
| `icon-192.png` / `icon-512.png` | App 圖示 |
| `apple-touch-icon.png` | iPhone / iPad 加到主畫面的圖示 |
| `README.md` | 這個說明 |

## 上傳到 GitHub Pages

1. 在 GitHub 開一個新倉庫，例如 `kidsplayer-editor`（公開或私人都可以，建議公開，跟資產系統一樣）。
2. 把這個資料夾「裡面」的檔案全部上傳到倉庫根目錄（不是把資料夾本身傳上去）：`index.html`、`manifest.json`、`sw.js`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`、`README.md`。
3. 倉庫 Settings → Pages → Source 選 Deploy from a branch，Branch 選 `main`，資料夾選 `/ (root)`，存檔。
4. 等一兩分鐘，網址就是 `https://<你的帳號>.github.io/kidsplayer-editor/`（例如 `https://austin7195.github.io/kidsplayer-editor/`）。
5. 平板、手機開 Chrome 連到那個網址就能用。

## 加到主畫面

- **Android 平板／手機（Chrome）**：開網址 → 右上選單 →「安裝應用程式」或「加到主畫面」。裝好之後主畫面會有童趣屋圖示，點了直接全螢幕開啟，像 App 一樣。
- **iPhone／iPad（Safari）**：開網址 → 分享 →「加入主畫面」。

## 使用方式

- 第一次開會自動從 GitHub 載入最新片單（16 個主題、83 個項目）。
- 點主題 → 點項目 → 在編輯頁改標題、類型、ID、封面。
- 貼 YouTube 網址或整段 `<iframe>` 嵌入碼，按「解析網址」會自動填 ID 和類型；播放清單的嵌入碼裡一定要有 `list=PL...` 才抓得到。
- 改完按「同步到 GitHub」寫回去，App 下次開啟就會讀到新片單。
- 同步需要權杖：按「GitHub 設定」，填 Fine-grained Personal Access Token（只給 `kidsplayer-data` 倉庫 Contents 讀寫）。權杖只存在這台裝置的瀏覽器裡，不會傳給別人，也不會寫進網頁。
- 更新紀錄只會寫新增了什麼項目、移除了什麼項目，改標題、改名、移動順序不會寫。
- 沒有網路時會顯示這台裝置上次存的片單或內建片單，按「從 GitHub 下載」再試一次。

## 注意

- 網址列一定要是 `https://` 開頭，安裝到主畫面才會正常（GitHub Pages 本來就是 https）。
- 桌面版 Windows `.exe` 還能繼續用，兩個版本共用同一份 GitHub 片單；兩邊同時改會互相覆蓋，改之前先按「從 GitHub 下載」抓最新版。
