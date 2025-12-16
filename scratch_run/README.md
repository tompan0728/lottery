# scratch_run

刮刮樂路跑小遊戲 — 專案骨架

用途
- 這是一個用於新年聚會的簡易前端遊戲：玩家逐站輸入結果，最後用刮刮樂或幸運轉盤決定獎勵。

技術
- 後端：Python Flask（僅做頁面路由與模板渲染）
- 前端：HTML / CSS / JavaScript
- 資料暫存：瀏覽器 LocalStorage（不使用資料庫）

如何啟動（開發）
1. 建議建立虛擬環境並安裝 Flask：

```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install flask
```

2. 啟動開發伺服器：

```powershell
python app.py
```

3. 開啟瀏覽器並前往 http://127.0.0.1:5000/

注意事項
- 本專案目前只包含骨架：路由、模板與基本靜態檔案。實際的遊戲邏輯、驗證、UI 與持久化需後續實作。
- 請勿在生產環境使用 Flask 的內建開發伺服器。

程式碼風格
- 保持簡潔、可維護、易讀。分離前端與後端責任，前端使用 LocalStorage 儲存臨時資料。

