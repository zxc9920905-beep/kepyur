# Kepyur（繁體中文分支版）

中文 · **[English →](README.en.md)**

**用一張 USB Wi‑Fi 網卡，在手機、電腦或 Meta Quest 上看 5.8G 類比圖傳。**

> 這是 [gilankpam/kepyur](https://github.com/gilankpam/kepyur) 的分支版本。內容跟原版相同，另外加了：
> - 介面中文化（手機語言是中文就自動切換；網頁版可在「設定 → 關於 → 語言」切換）
> - USB 3 切換、Windows 驅動被換掉時，會顯示看得懂的錯誤說明和解決步驟
> - 卡在 USB 2 時可以「再切換一次 USB 3」，或用「USB 2 診斷」掃頻檢查
> - 訊號太弱時提醒你檢查 VTX
>
> 這個版本的問題請到 **[這裡回報](https://github.com/zxc9920905-beep/kepyur/issues)**，不要去打擾原作者。
> 想看原作者的正式版：<https://gilankpam.github.io/kepyur/>

---

## 它能做什麼

- **接收 5.8G 類比圖傳**：按「掃描」就會找出空中所有類比圖傳，點一下就能看。支援 NTSC、PAL 和彩色。
- **不用眼鏡、不用接收模組**：一張網卡加手機或電腦，就能看比賽、看朋友飛，或盯著自己的飛機。
- **雙天線**：網卡的兩支天線可以合併接收，訊號衰落時畫面比較穩（設定 → 影像 → 雙天線 → 合併）。
- **低延遲**：延遲會即時顯示在畫面上。
- **炸機找機**：訊號斷掉後會停在最後一格畫面，方便找飛機掉在哪。

這張網卡的晶片只能收 **2.4G 和 5.8G**。1.2G、3.3G、900MHz 收不到，DJI、Walksnail 這類數位圖傳也不行。

---

## 需要準備什麼

### 1. 網卡（一定要 RTL8812BU 晶片）

| 網卡 | USB ID | 狀態 |
|---|---|---|
| TP-Link Archer T4U v3 | `2357:0115` | 已測試 |
| TP-Link Archer T3U | `2357:012d` | 已測試 |
| TP-Link Archer T3U Plus | `2357:0138` | 已測試（台灣順發、燦坤常見） |
| 其他使用 Realtek 原廠 ID 的 RTL8812BU 網卡 | `0bda:b812` | 應該可以，未測試 |

**不能用**：RTL8812AU（例如 ALFA AWUS036ACH）、聯發科晶片（例如 AWUS036ACM、AWUS036AXML），以及 TP-Link 的 Wi‑Fi 7 網卡（TBE400 系列）。買之前請確認晶片型號。

### 2. 看畫面的裝置（擇一）

- **電腦**：Windows、Mac、Linux 都可以，用 Chrome 或 Edge 開網頁版。**最穩定。**
- **Android 手機**：Android 10 以上、64 位元，另外需要 **Type‑C OTG 轉接頭**。
- **Meta Quest 3 / 3S**

### 3. 手機用的話，強烈建議再買一個「有外接供電的 USB 3.0 Hub」

手機 OTG 給的電可能不夠網卡全速運作，常見症狀是連到一半斷線，或卡在 USB 2。

接法：

```
手機 ── OTG 轉接頭 ── USB 3.0 Hub ── 網卡
                         │
                    5V 充電頭 / 行動電源
```

選購重點：標籤寫「**USB 3.0 / 3.2（5Gbps）**」，而且「**電源：外接**」或有 **DC 供電孔**。寫「主機提供」或「免外接電源」的不行。
（實測可用：INTOPIC HB‑610，附供電線、每個孔都有開關，網卡卡住時按開關就能重開。）

---

## 開始使用

### 方法一：網頁版（推薦，不用安裝）

**<https://zxc9920905-beep.github.io/kepyur/>**

1. 用 **Chrome 或 Edge** 打開上面的網址（Firefox、Safari、三星瀏覽器不支援）。
2. 插上網卡，按「**連接**」，在清單中選你的網卡。
3. 網卡切換到 USB 3 後會重新出現，如果網頁要求就**再選一次**。
4. 按「掃描」，或直接選頻道。

**手機也能用網頁版**：手機用 Chrome 打開同一個網址就行。有些手機（例如三星 S26 Ultra）用 App 會卡住，用網頁版反而正常。用網頁版前，請先把 kepyur App 關掉，免得網卡被 App 搶走。

**到飛場沒網路**：先在家打開一次，之後沒網路也能開。Chrome 選單裡的「**加到主畫面 / 安裝應用程式**」可以把它變成一個圖示。

**電腦快捷鍵**：`C` 頻道列表、`S` 數據、`F` 全螢幕、`Esc` 關閉。

#### Windows 第一次使用：要換驅動（只需一次）

Windows 會自動幫網卡裝 TP-Link 的驅動，網頁讀不到，要先換成 WinUSB：

1. 下載 [Zadig](https://zadig.akeo.ie/) 並執行。
2. 選單 **Options → List All Devices** 打勾。
3. 下拉選單選你的網卡，名稱可能是「802.11ac NIC」或「TP-Link Wireless MU-MIMO USB Adapter」，USB ID 是 `2357 0138` 之類。
4. 右邊選 **WinUSB**，按 **Replace Driver**，等它顯示成功。
5. 重新整理網頁，按「連接」。

**突然又讀不到了？** 多半是 Windows Update 把驅動裝回去了：
1. 裝置管理員 → 找到 TP-Link 網卡 → 右鍵「解除安裝裝置」，並勾選「**刪除此裝置的驅動程式**」。
2. 開始選單搜尋「**變更裝置安裝設定**」，選「**否**」，關掉自動安裝驅動。
3. 拔掉網卡再插回去，重新跑一次 Zadig。

Mac 不用設定；Linux 要讓 `rtw88_8822bu` 驅動不要佔用網卡，並用 udev 規則給你的帳號權限。

### 方法二：Android App

1. 下載 APK：**[kepyur-main.apk](https://github.com/zxc9920905-beep/kepyur/releases/download/main-latest/kepyur-main.apk)**
   （Meta Quest 用 [kepyur-main-quest.apk](https://github.com/zxc9920905-beep/kepyur/releases/download/main-latest/kepyur-main-quest.apk)）
2. 安裝。手機會問是否允許安裝未知來源的 App，請允許。如果裝過原作者的版本，因為簽名不同，要先移除舊的再裝。
3. 插上網卡，**授權視窗會跳兩次**：第一次是 USB 2，切到 USB 3 後網卡會重新出現，要再按一次允許。兩次都按允許。

---

## 常見問題

**一直顯示「USB 2」，看不到畫面**
USB 2 頻寬不夠看圖傳，一定要 USB 3。請試試：
- 轉接頭插到底，Type‑C 翻面再插一次。
- 換一個 OTG 轉接頭或 USB 3 的孔。電腦請插藍色的 USB 孔。
- 按「**再切換一次 USB 3**」。
- 加一個有外接供電的 USB 3 Hub。

**手機 App 一開始就卡住，紀錄裡一直出現「RX-DMA stall」**
這是網卡晶片在部分手機 USB 3 上的已知問題，跟供電、設定無關。**改用手機的 Chrome 開網頁版**，通常就能解決。

**畫面很雜、一直搜尋不到**
訊號太弱。請檢查 VTX 有沒有通電、是不是在 **PIT 模式**（低功率）、頻道是不是同一個。

**畫面有撕裂或雜訊，但訊號很強**
網卡離 VTX 太近會過載。把網卡或飛機移開一點再看。

**手機連線時好時壞**
大多是供電不足或轉接頭接觸不良。加上有外接供電的 Hub 通常就會改善。

---

## 回報問題

1. 打開 **設定 → 關於 → 回報問題 → 複製紀錄**。如果畫面上有錯誤卡片，按卡片上的「**複製詳細資訊**」也可以。
2. 到 **[這個版本的 Issues](https://github.com/zxc9920905-beep/kepyur/issues)** 開一則新問題，貼上紀錄。
3. 寫清楚：你做了什麼、預期看到什麼、用的是哪支手機或哪台電腦、哪張網卡、有沒有接 Hub。

紀錄是純文字，內容只有裝置型號、網卡、頻率、訊號強度和錯誤訊息，不含個人資料。

---

## 感謝與授權

- 原作者：[gilankpam/kepyur](https://github.com/gilankpam/kepyur)
- 把 Wi‑Fi 晶片變成 SDR 的核心：[wifi-sdr](https://github.com/snokvist/wifi-sdr)、[devourer](https://github.com/OpenIPC/devourer)
- 類比解碼、弱訊號處理與天線選擇：[fpvDROID](https://github.com/Auburn/fpvDROID)；畫面處理來自 [Play RX](https://github.com/scerstt/PlayRX)

授權：**GPL‑2.0**，詳見 [LICENSE](LICENSE)。程式碼可以自由使用、修改和分享，但修改後的版本也必須公開原始碼並沿用 GPL‑2.0。

Kepyur 是獨立專案，跟 TP-Link、Meta 沒有任何關係。
