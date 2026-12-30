# Knowledge (`it-atm-milano`)

## 🎯 願景、憲法與真人原話
- `(A)` 類義大利米蘭 ATM 通勤票卡與 Modello 730 19% 抵稅試算器（`data-region="IT"`, `IT-25`, `Europe/Rome`, `EUR`, UI `[it, en]`）。
- 嚴格遵守 R266 防護：精確 `BigInt` 歐元分（`moneyDigits: 2`）、`lookup.exact`、無效草稿原子收回所有衍生輸出（含 `traceRuleVal` 與動態 bar 標籤）、單步年度趟數四捨五入、平手感知文案、預設拒分享（`privacy.share: "none"` + `#shareIncludeScenarioBtn`）。

## 💡 給人看的技術真相與決策依據
- **ATM 票價與適用範圍（P1-01）**：2023-01-09 調整後單程 €2.20、Carnet 10 €19.50 涵蓋 **STIBM Mi1–Mi3**；Urbano 月票（€39/€22/€32.50）與年票（€330/€200/€300）僅限 **Comune di Milano** 市界內，完整 STIBM Mi1–Mi3 一般月／年票為 €50/€460。
- **Modello 730 19% 抵稅與淨損益平衡（P1-02）**：僅限 Abbonamenti（月票／年票）且須可追蹤付款，月票與年票之單程損益平衡趟數皆採 **扣除 730 抵稅後淨額** 計算（`ceil(monthlyNetCents / (activeMonths * singleFareCents))`）。總所得 > €75,000 受 `Art. 16-ter TUIR` 全局上限限制，且 > €120,000 起遞減至 €240,000 歸零（`Art. 15, c. 3-bis TUIR`）。
- **純策略比較與 30 天估算基礎**：4 方案為純策略比較（混搭 Carnet 10＋單程票在非 10 倍數趟數可能更低）；30 天/月為估算基礎，年票涵蓋連續 12 個日曆月（365/366 天）。

## ⭐ 核心決策與踩坑解法
- Oracle 測試案例全數採 `"independent-hand-calculation"`（16 案）與 8 個 R230 探針，金額欄位皆以字串歐元分表示。

## 📥 近期收件區
- `v001 · Beta` 首發完成硬防線驗證與 4 張 CDP 截圖檢視。
