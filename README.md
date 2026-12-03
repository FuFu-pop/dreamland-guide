# 夢樂園資料站

提供夢樂園遊戲活動、角色資料與常用工具查詢。
※人工蒐集，資料可能存在誤差

## 功能

- 首頁
- 活動中心
- 工具中心：抽卡資源計算、混池範圍查詢、挑戰券換算、功能查找
- 角色資料：物理角色與魔法角色
- 日間／夜間模式

## 本機開發

需要 Node.js 與 npm。

```bash
npm install
npm run dev
```

## 建置

```bash
npm run build
```

建置結果會輸出到 `dist` 資料夾。

## GitHub Pages

此專案使用 Vite，`vite.config.ts` 的 `base` 設定為 `/dreamland-guide/`，對應此儲存庫的 GitHub Pages 專案網址。
