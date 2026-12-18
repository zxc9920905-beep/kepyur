<script>
  // The adapter's one-time driver setup (Windows: WinUSB with Zadig; Linux: a udev rule; macOS: nothing), and what to
  // do when Windows puts its own Wi-Fi driver back (the card's "Windows has taken the adapter back")
  import Sheet from './widgets/Sheet.svelte';
  import { zh } from './lib/i18n.js';
  let { onback } = $props();
</script>

{#if zh}
<Sheet title="設定網卡（只需一次）" {onback}>
  <div class="guide">
    <p>瀏覽器只能使用驅動是微軟通用 <b>WinUSB</b> 的 USB 裝置。Windows 會幫網卡裝 Wi‑Fi 驅動，所以要用 <b>Zadig</b> 換掉一次：</p>
    <ol>
    <li>插上網卡，下載 <a href="https://zadig.akeo.ie/" target="_blank" rel="noopener">Zadig</a>。</li>
    <li>執行它，開啟 <b>Options → List All Devices</b>。</li>
    <li>從清單選網卡（通常顯示為 <b>802.11ac NIC</b>），確認 USB ID 是
    <b>2357 0115</b>（T4U v3）、<b>2357 012D</b>（T3U）或 <b>2357 0138</b>（T3U Plus）。</li>
    <li>目標驅動選 <b>WinUSB</b>，按 <b>Replace Driver</b>（或 Install Driver）。</li>
    <li>回到這裡按 <b>連線</b>。請先關閉其他會用到網卡的程式。</li>
    </ol>
    <h3>Windows 又把驅動換回去了</h3>
    <p>網卡切換成 USB 3 時會重新連線，Windows 這時可能套用它自己的 TP-Link／Realtek Wi‑Fi 驅動（常來自 Windows Update），網頁就打不開網卡了。這樣修正：</p>
    <ol>
    <li>開啟 <b>裝置管理員</b> →「網路介面卡」，找到 <b>TP-Link Wireless MU-MIMO USB Adapter</b>（或 Realtek 802.11ac）。</li>
    <li>按右鍵 →「<b>解除安裝裝置</b>」，<b>勾選「嘗試移除此裝置的驅動程式」</b>，再按解除安裝。</li>
    <li>按 Win 鍵搜尋「<b>變更裝置安裝設定</b>」，選「<b>否</b>」並儲存，阻止 Windows 再自動安裝驅動。</li>
    <li>拔掉網卡、等 10 秒再插回，用 Zadig 重新裝 <b>WinUSB</b>（同上）。</li>
    <li>網頁按 F5 重新整理，再按 <b>連線</b>。切換 USB 3 後如果要求再選一次網卡，就再選一次。</li>
    </ol>
    <p class="small dim">之後這張網卡在這台電腦上就不能當一般 Wi‑Fi 網卡用。要恢復的話，把「變更裝置安裝設定」改回「是」，
    在裝置管理員解除安裝網卡（連同驅動）再重插。OpenIPC 的
    <a href="https://docs.openipc.org/use-cases/fpv/net-cards/rtl8812au/" target="_blank" rel="noopener">網卡說明</a>
    也有同樣的 Zadig 步驟。</p>
    <h3>Linux</h3>
    <p class="small">不要讓核心驅動接管網卡，並允許你的使用者開啟它：
    <code>sudo modprobe -r rtw88_8822bu</code>（或把 <code>rtw88_8822bu</code> 加入黑名單），再加一條 udev 規則，例如
    <code>{'SUBSYSTEM=="usb", ATTR{idVendor}=="2357", ATTR{idProduct}=="0115|012d|0138", MODE="0666"'}</code>。</p>
    <h3>macOS</h3>
    <p class="small">不需要設定。</p>
  </div>
</Sheet>
{:else}
<Sheet title="Set up the adapter (once)" {onback}>
  <div class="guide">
    <p>A browser can only use a USB device that has Microsoft's generic <b>WinUSB</b> driver. Windows gives the
    adapter its Wi-Fi driver, so swap it once with <b>Zadig</b>:</p>
    <ol>
    <li>Plug in the adapter and download <a href="https://zadig.akeo.ie/" target="_blank" rel="noopener">Zadig</a>.</li>
    <li>Run it and turn on <b>Options → List All Devices</b>.</li>
    <li>Pick the adapter from the list (the T4U v3 shows as <b>802.11ac NIC</b>). Check that the USB ID reads
    <b>2357 0115</b> (T4U v3), <b>2357 012D</b> (T3U) or <b>2357 0138</b> (T3U Plus).</li>
    <li>Choose <b>WinUSB</b> as the target driver and click <b>Replace Driver</b> (or Install Driver).</li>
    <li>Come back here and click <b>Connect</b>. Close other programs that use the adapter first.</li>
    </ol>
    <h3>Windows put its driver back</h3>
    <p>When the adapter reconnects after the switch to USB 3, Windows may give it its own TP-Link / Realtek Wi-Fi
    driver (often from Windows Update), and the page can no longer open it. To fix it:</p>
    <ol>
    <li>Open <b>Device Manager</b> → Network adapters and find <b>TP-Link Wireless MU-MIMO USB Adapter</b> (or Realtek 802.11ac).</li>
    <li>Right-click → <b>Uninstall device</b>, tick <b>Attempt to remove the driver for this device</b>, then Uninstall.</li>
    <li>Search the Start menu for <b>Change device installation settings</b>, choose <b>No</b> and save, so Windows
    stops installing drivers by itself.</li>
    <li>Unplug the adapter, wait 10 s, plug it back in and set <b>WinUSB</b> with Zadig again (as above).</li>
    <li>Reload this page and click <b>Connect</b>. If it asks you to pick the adapter again after the USB 3 switch, pick it.</li>
    </ol>
    <p class="small dim">After this the adapter no longer works as a normal Wi-Fi adapter on this PC. To undo it, set
    device installation back to Yes, open Device Manager, uninstall the device (with its driver) and replug it. OpenIPC's
    <a href="https://docs.openipc.org/use-cases/fpv/net-cards/rtl8812au/" target="_blank" rel="noopener">adapter notes</a>
    show the same Zadig steps for other Realtek adapters.</p>
    <h3>Linux</h3>
    <p class="small">Keep the kernel driver off the card and let your user open it:
    <code>sudo modprobe -r rtw88_8822bu</code> (or blacklist <code>rtw88_8822bu</code>), and a udev rule such as
    <code>{'SUBSYSTEM=="usb", ATTR{idVendor}=="2357", ATTR{idProduct}=="0115|012d|0138", MODE="0666"'}</code>.</p>
    <h3>macOS</h3>
    <p class="small">Nothing to set up.</p>
  </div>
</Sheet>
{/if}

<style>
  .guide { overflow-y: auto; padding: 12px 24px 24px; max-width: 760px; font: 400 15px/1.45 var(--sans); color: var(--text2); }
  .guide :global(b) { color: var(--text); font-weight: 600; }
  .guide :global(a) { color: var(--accent); }
  .guide :global(h3) { font: 600 16px var(--sans); color: var(--text); margin: 24px 0 6px; }
  .guide :global(code) { font: 400 13px var(--mono); color: var(--text); background: var(--raised); padding: 1px 5px; border-radius: 4px; overflow-wrap: anywhere; }
  .guide :global(.small) { font-size: 13px; }
  .guide :global(.dim) { color: var(--text3); }
  .guide :global(li) { margin: 4px 0; }
</style>
