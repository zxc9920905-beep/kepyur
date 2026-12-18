// The page's words in Traditional Chinese where the browser asks for Chinese (or ?lang=zh); English otherwise.
// t('English text') returns the translation, or the English when there is none (a missing entry stays readable).
// The same table, in the same order, is android/.../I18n.kt.

export const ZH = {
  // the start-up card
  'Use Chrome or Edge': '請使用 Chrome 或 Edge',
  'kepyur needs Chrome or Edge on a computer: this browser cannot reach USB devices (WebUSB).':
    'kepyur 需要電腦上的 Chrome 或 Edge：這個瀏覽器無法使用 USB 裝置（WebUSB）。',
  'kepyur could not set itself up': 'kepyur 無法完成設定',
  'This browser would not let kepyur install its offline copy, which the receiver needs. Use a normal (not private) Chrome or Edge window with site data allowed, then reload.':
    '這個瀏覽器不讓 kepyur 安裝離線副本，而接收器需要它。請用一般（非無痕）的 Chrome 或 Edge 視窗，並允許網站資料，再重新載入。',
  'Reload': '重新載入',
  'Getting kepyur ready…': '正在準備 kepyur…',
  'The first visit saves kepyur on this computer, so it also works offline. This takes a few seconds.':
    '第一次開啟會把 kepyur 存到這台電腦，之後離線也能用。只要幾秒鐘。',
  'Switching the adapter to USB 3…': '正在把網卡切換成 USB 3…',
  'The adapter disconnects and reconnects once. Leave it plugged in.': '網卡會斷開再重新連線一次，請不要拔掉。',
  'Starting the radio…': '正在啟動接收器…',
  'Setting the adapter up as a 5.8 GHz video receiver.': '正在把網卡設定成 5.8 GHz 圖傳接收器。',
  'The adapter is running at USB 2': '網卡目前是 USB 2',
  'Video needs USB 3. Plug the adapter into a USB 3 port (usually blue), not a hub or a USB 2 port, and replug it.':
    '看畫面需要 USB 3。請把網卡插到 USB 3 孔（通常是藍色，桌機優先用主機板後面的孔），不要接 Hub 或 USB 2 孔，然後重插。',
  'Video needs USB 3. Plug it into a USB-C port that supports USB 3, with a USB 3 OTG cable (look for the SS mark). Most charging cables and hubs are USB 2 only.':
    '看畫面需要 USB 3。請插在支援 USB 3 的 USB-C 孔，並使用 USB 3 的 OTG 轉接頭或線（找 SS 標誌）。大部分充電線和 Hub 只有 USB 2。',
  'Try again': '再試一次',
  'Copy details': '複製詳細資料',
  'Copied': '已複製',
  'Set up the driver (Windows)': '設定驅動（Windows）',
  'Plug in the adapter': '請插上網卡',
  'Plug your TP-Link Archer T4U v3, T3U or T3U Plus into a USB 3 port, then click Connect.':
    '把 TP-Link Archer T4U v3、T3U 或 T3U Plus 插到 USB 3 孔，再按「連線」。',
  'Connect': '連線',
  'First time on Windows?': '第一次在 Windows 上使用？',
  'Pick the adapter again': '請再選一次網卡',
  'The adapter switched to USB 3 and came back as a new device: the browser needs you to pick it once more.':
    '網卡已切換成 USB 3，並以新裝置的身分重新連線，瀏覽器需要你再選一次。',
  'Pick the adapter': '選擇網卡',
  'If the chooser does not list it, it did not come back at USB 3: unplug it, wait a few seconds and plug it into another USB 3 port (on a desktop, one on the back of the computer).':
    '如果選擇視窗裡沒有網卡，代表它沒能以 USB 3 重新連線：請拔掉網卡，等幾秒後插到另一個 USB 3 孔（桌機請用主機板後面的孔）。',
  'The adapter did not come back at USB 3': '網卡切換 USB 3 後沒有回來',
  'The USB 3 lines of this port, cable or plug did not connect, so the adapter could not reconnect at USB 3. Unplug it, wait a few seconds and plug it into another USB 3 port (on a desktop, one on the back of the computer). On a phone, turn the USB-C plug over and push it in fully (take off the case).':
    '這個孔、線或接頭的 USB 3 腳位沒有接通，所以網卡無法以 USB 3 重新連線。請拔掉網卡，等幾秒後插到另一個 USB 3 孔（桌機請用主機板後面的孔）。手機請把 USB-C 接頭轉 180 度、插到底（先拿掉手機殼）。',
  'Windows has taken the adapter back': 'Windows 把網卡的驅動換掉了',
  'The browser can see the adapter but cannot open it: Windows has put its own Wi-Fi driver back on it (often after the switch to USB 3, or from Windows Update). Remove that driver, stop Windows from installing it again, then set WinUSB with Zadig once more.':
    '瀏覽器看得到網卡，但打不開它：Windows 把原廠 Wi‑Fi 驅動裝回去了（常發生在切換 USB 3 之後，或來自 Windows Update）。請移除那個驅動、阻止 Windows 再自動安裝，然後用 Zadig 重新裝一次 WinUSB。',
  'How to fix it': '修正步驟',
  'Switch to USB 3 again': '再切換一次 USB 3',
  'Check at USB 2': 'USB 2 診斷',
  'USB 2 check: scan only, no video': 'USB 2 診斷模式：只能掃頻，看不到畫面',
  'The adapter works, but this link is USB 2, too slow for video. A scan still shows which channels carry a video transmitter and how strong it is.':
    '網卡正常，但這條連線是 USB 2，速度不夠看畫面。掃頻仍然可以顯示哪些頻道有圖傳訊號、強度多少。',
  'Could not open the adapter': '無法開啟網卡',
  'Close other programs or tabs using it. On Windows, set up the driver first.': '請關閉其他正在使用網卡的程式或分頁。Windows 請先設定驅動。',
  'The radio did not start': '接收器沒有啟動',
  'Unplug the adapter, plug it back in and try again.': '請拔掉網卡，重新插上再試一次。',
  'Could not connect': '無法連線',
  'The receiver could not start': '接收器無法啟動',
  'This browser could not run the receiver. Use a current Chrome or Edge.': '這個瀏覽器無法執行接收器，請使用新版 Chrome 或 Edge。',
  'The receiver stopped': '接收器停止了',
  'The receiver in this page stopped responding. Try again, or reload the page.': '這個頁面的接收器沒有回應，請再試一次或重新載入頁面。',
  'The adapter stopped': '網卡停止了',
  'Permission was denied': 'USB 權限被拒絕',
  'Kepyur needs the adapter to receive video. Try again and tap Allow when Android asks.': 'kepyur 需要使用網卡才能接收畫面。請再試一次，Android 詢問時按「允許」。',
  // the video view
  'Adapter unplugged': '網卡已拔除',
  'plug it back in': '請重新插上',
  'Scanning…': '掃頻中…',
  'USB link unstable': 'USB 連線不穩',
  'Tuning': '調頻中',
  'Searching': '搜尋中',
  'Signal lost': '訊號中斷',
  'picture returns by itself': '畫面會自動恢復',
  'No signal': '沒有訊號',
  'Weak signal': '訊號很弱',
  'check the VTX: powered, not in pit mode, same channel': '請檢查 VTX：有通電、不是 PIT 模式、頻道相同',
  'Fair signal': '訊號普通',
  'Good signal': '訊號良好',
  'Strong signal': '訊號很強',
  'Tune': '調頻',
  'Stats': '統計數據',
  'Settings': '設定',
  'Full screen (F)': '全螢幕 (F)',
  'Exit full screen (F)': '離開全螢幕 (F)',
  // the channel panel and Tune
  'Channels': '頻道',
  'Close channel list': '關閉頻道列表',
  'Scanning': '掃頻中',
  'Stop': '停止',
  'Scan': '掃頻',
  'Rescan': '重新掃頻',
  'Last used': '上次使用',
  'Nothing found': '沒有找到訊號',
  'Scan to find your video': '掃頻來尋找你的圖傳',
  'Is the drone powered, and its video transmitter on?': '無人機有通電嗎？圖傳（VTX）有開嗎？',
  'Scan looks across the 5.8 GHz bands.': '掃頻會搜尋整個 5.8 GHz 頻段。',
  'Tune manually': '手動調頻',
  'Recent': '最近使用',
  'Watching': '觀看中',
  'Live': '有訊號',
  'Back': '返回',
  // Settings
  'Video': '影像',
  'Link status': '連線狀態',
  'About': '關於',
  'Settings that cost CPU or add latency say so.': '會增加 CPU 負擔或延遲的設定會特別標示。',
  'More CPU': '較耗 CPU',
  'Colour filter': '色彩濾波',
  'Fewer rainbow fringes on fine detail and OSD text. Uses more CPU.': '減少細節和 OSD 文字旁的彩虹色邊。較耗 CPU。',
  'Diversity': '雙天線',
  'Combine adds both antennas (A and B) together: the steadiest picture through fades, more CPU. Best receives on the better one alone: less CPU.':
    '合併：把 A、B 兩根天線的訊號加在一起，訊號衰落時畫面最穩，較耗 CPU。最佳：只用訊號較好的那一根，較省 CPU。',
  'Combine': '合併',
  'Best': '最佳',
  'Analog at 40 MS/s': '類比 40 MS/s',
  'Analog only. The adapter receives twice as wide and tunes beside the channel, which keeps its blind spot out of the picture: cleaner at the edge of range. Needs a steady USB 3 link and more CPU; goes back to 20 MS/s by itself if the link cannot keep up.':
    '僅限類比。網卡用兩倍寬度接收，並調在頻道旁邊，讓晶片的盲點不落在畫面上，遠距離時畫面較乾淨。需要穩定的 USB 3 連線、較耗 CPU；連線跟不上時會自動退回 20 MS/s。',
  'If the readout shows dropped frames, turn these off first.': '如果數據顯示掉幀，請先關閉這些選項。',
  'Channel · frequency, signal A and B, FPS and latency.': '頻道與頻率、A/B 天線訊號、FPS 和延遲。',
  'Show on video': '顯示在畫面上',
  'Shown on the video view at all times.': '一直顯示在影像畫面上。',
  'Show link status on video': '在畫面上顯示連線狀態',
  'Position': '位置',
  'Left and right sit in the black bars beside a 4:3 picture, stacked. Top and bottom run along the screen edge in one line.':
    '左、右會疊放在 4:3 畫面旁的黑邊裡；上、下會沿著螢幕邊緣排成一行。',
  'Left': '左', 'Right': '右', 'Top': '上', 'Bottom': '下',
  'Version': '版本',
  'Adapter': '網卡',
  'Ready': '就緒',
  'Report a problem': '回報問題',
  "Copies the app's log. Paste it into your report.": '複製 App 的紀錄，貼到你的回報裡。',
  'Copy log': '複製紀錄',
  'Developer tools': '開發者工具',
  'USB test': 'USB 測試',
  'Stops video': '會停止畫面',
  'Measures adapter throughput for bug reports. For developers.': '測量網卡傳輸量，用於回報問題。給開發者使用。',
  'Run test': '開始測試',
  'Starting…': '啟動中…',
  'Language': '語言',
};

const KEY = 'kepyur.lang';
const stored = () => { try { return globalThis.localStorage?.getItem(KEY); } catch { return null; } };

// ?lang=zh|en, else the choice made in Settings, else the browser's first language
const pick = () => {
  const q = globalThis.location ? new URLSearchParams(globalThis.location.search).get('lang') : null;
  if (q === 'zh' || q === 'en') return q;
  const s = stored();
  if (s === 'zh' || s === 'en') return s;
  const langs = globalThis.navigator?.languages ?? [globalThis.navigator?.language ?? 'en'];
  return /^zh/i.test(langs[0] ?? '') ? 'zh' : 'en';
};

export const lang = pick();

/** Settings → About → Language: saved, then the page reloads in it (the radio reconnects by itself). */
export function setLang(l) {
  if (l === lang) return;
  try { globalThis.localStorage?.setItem(KEY, l); } catch {}
  globalThis.location?.reload();
}
export const zh = lang === 'zh';

/** The text in the page's language: Chinese where the table has it, else the English given. */
export function t(en) {
  return (zh && ZH[en]) || en;
}

/** Words built around numbers, one function per phrase. */
export const tf = {
  step: (a, b) => (zh ? `第 ${a} / ${b} 步` : `step ${a} of ${b}`),
  found: (scanning, n) => (zh ? (scanning ? `目前找到 ${n} 個` : `找到 ${n} 個`) : scanning ? `${n} found so far` : `${n} found`),
  seen: (s) => (zh ? `${s} 秒前有訊號` : `seen ${s}s ago`),
  listening: (ch) => (zh ? `正在接收 ${ch}` : `listening on ${ch}`),
  bars: (word, l) => (zh ? `${word}，${l} / 4 格` : `${word}, ${l} of 4 bars`),
};
