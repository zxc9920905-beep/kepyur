// The app's state and actions: MainActivity.kt's connect / render / pick / scan / settings, mapped to WebUSB.
import { parseStatus } from './status.js';
import { parseChannels } from './channels.js';
import { SignalTracker, AppState, Sheet, sheetFor } from './signal.js';
import { DIV_BEST, DIV_COMBINE } from './kinds.js';
import { cutLog, reportText } from './report.js';
import { t } from './i18n.js';

// T4U v3, T3U, T3U Plus; Realtek's own 8812BU id
export const ADAPTERS = [0x0115, 0x012d, 0x0138].map((productId) => ({ vendorId: 0x2357, productId }))
  .concat({ vendorId: 0x0bda, productId: 0xb812 });
export const ours = (d) => ADAPTERS.some((a) => a.vendorId === d.vendorId && a.productId === d.productId);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const LOG_LINES = 2000; // 10 minutes of a watch is ~150 lines; Report a problem cuts by time and size (report.js)

export function createApp({ radio, usb, prefs, now = () => performance.now() }) {
  const tracker = new SignalTracker();
  const log = []; // the last LOG_LINES lines, always (Copy details, Report a problem, ?debug)
  const logT = []; // Date.now() of each line in log
  let switching = false; // the USB 3 switch: the adapter disconnects on purpose
  let lastWatchKey = '';
  let watchingHz = 0;
  let testPlan = [], testRunning = false, testResults = [];
  let connectGen = 0; // each connect's number: an unplug or a newer connect supersedes the one in flight
  let lastStatusAt = 0; // the radio's status comes every 250 ms; silence means the receiver stopped
  let lastRunning = null; // the last status while running: replayed while unplugged mid-flight (the radio is closed)
  let diagWanted = false; // the USB 2 card's "Check at USB 2": open at USB 2 anyway, for a scan
  const isWindows = () => /Windows/i.test(globalThis.navigator?.userAgent ?? '');

  const app = $state({
    state: AppState.NO_ADAPTER,
    errorTitle: '', errorBody: '', errorDetail: '', driverHint: false,
    usb2Diag: false, // open at USB 2 for a scan only (no video): the USB 2 card's "Check at USB 2"
    status: null, // parsed (status.js), the last one
    raw: null, // the last status as the radio sent it (?debug)
    video: null, // SignalTracker's VideoState
    sheet: Sheet.STATUS_CARD,
    flying: false, panelShown: false, panelHeld: false,
    watched: null, // {hz} watched now, from the last status
    channels: [],
    testLine: null, statsOn: false, logTick: 0,
    needsPick: false, // replugged, but the browser no longer lists it: Connect (a click) picks it again
    settings: { comb: prefs.comb, rate40: prefs.rate40, diversity: prefs.diversity, readout: prefs.readout, readoutPos: prefs.readoutPos },
    recent: prefs.recent, last: prefs.last,
    letterbox: 0, placement: null, // set by the video stage
    aspect: 4 / 3, // the picture's shape
    painted: null, // {n, ms}: frames the worker drew in the last second, and their mean age when drawn (?debug)
    // the video's canvas, handed to the worker once: frames are drawn there, never copied to the page
    attachCanvas: (c) => { const off = c.transferControlToOffscreen(); radio.post({ t: 'canvas', canvas: off }, [off]); },

    connect, retry, forceUsb3, checkUsb2, pick, scanFor, command: (t) => cmd(t), stopScan, setPref, startUsbTest, details, report, logLines: () => log,
    get unplugged() { return app.flying && app.state === AppState.NO_ADAPTER; },
  });

  function addLog(line) {
    log.push(`${new Date().toLocaleTimeString()} ${line}`);
    logT.push(Date.now());
    if (log.length > LOG_LINES) { log.shift(); logT.shift(); }
    app.logTick++;
  }
  radio.on('log', addLog);
  radio.on('fatal', (msg) => fail(t('The receiver could not start'), t('This browser could not run the receiver. Use a current Chrome or Edge.'), msg));
  radio.on('status', (e) => (lastStatusAt = now()));
  radio.on('status', (e) => render({ ...e.st, sent: e.sent, skipped: e.skipped })); // + the bridge's frame counts (?debug)
  radio.on('painted', (m) => (app.painted = m));

  const cmd = (text) => radio.cmd(text);

  function setState(s) {
    app.state = s;
    if (s !== AppState.RUNNING) app.panelShown = false; // no stale panel after a replug
    app.sheet = sheetFor(s, app.status?.mode ?? 'idle', app.flying);
  }

  function fail(title, body, detail, driverHint = false) {
    addLog(`error: ${title}: ${detail}`);
    Object.assign(app, { errorTitle: title, errorBody: body, errorDetail: detail, driverHint });
    setState(AppState.ERROR);
  }

  async function paired() {
    return (await usb.getDevices()).filter(ours);
  }

  function waitForAdapter(ms) {
    return new Promise((resolve) => {
      const t = setTimeout(() => done(false), ms);
      const on = (e) => ours(e.device) && done(true);
      function done(v) {
        clearTimeout(t);
        usb.removeEventListener('connect', on);
        resolve(v);
      }
      usb.addEventListener('connect', on);
    });
  }

  // A frozen picture that still looks healthy is the worst failure: no status for 1.5 s while running stops the view.
  setInterval(() => {
    if (app.state === AppState.RUNNING && now() - lastStatusAt > 1500)
      fail(t('The receiver stopped'), t('The receiver in this page stopped responding. Try again, or reload the page.'),
        `no status for ${((now() - lastStatusAt) / 1000).toFixed(1)} s`);
  }, 500);

  // the page sees the adapter but the bus scan does not: on Windows, its own Wi-Fi driver is back on it
  async function driverTaken(detail) {
    if (!isWindows() || !(await paired()).length) return false;
    addLog(`error: Windows driver: ${detail}`);
    Object.assign(app, { errorTitle: t('Windows has taken the adapter back'), errorBody: t('The browser can see the adapter but cannot open it: Windows has put its own Wi-Fi driver back on it (often after the switch to USB 3, or from Windows Update). Remove that driver, stop Windows from installing it again, then set WinUSB with Zadig once more.'),
      errorDetail: detail, driverHint: true });
    setState(AppState.DRIVER);
    return true;
  }

  async function connect(fromClick, force = false) {
    if ([AppState.OPENING, AppState.RUNNING, AppState.SWITCHING].includes(app.state)) return;
    const gen = ++connectGen;
    const stale = () => gen !== connectGen; // unplugged, or another connect took over: stop quietly
    try {
      if (!(await paired()).length) {
        if (stale()) return;
        if (!fromClick) return setState(AppState.NO_ADAPTER);
        try {
          await usb.requestDevice({ filters: ADAPTERS });
        } catch (e) {
          if (e.name === 'NotFoundError') return setState(AppState.NO_ADAPTER); // the chooser was closed
          throw e;
        }
      }
      if (stale()) return;
      setState(AppState.OPENING);
      await radio.ready();
      if (stale()) return;
      switching = true;
      const sw = await cmd(force ? 'usb3 force' : 'usb3');
      if (stale()) return (switching = false);
      if (sw.text === 'NotFound' && (await driverTaken('usb3: NotFound'))) return (switching = false);
      // (usbmode.cpp names it in lower case: "requested"; the page's own NotFound / NotNeeded in camel case)
      if (/^requested/i.test(sw.text)) {
        setState(AppState.SWITCHING);
        const back = await waitForAdapter(8000);
        if (stale()) return (switching = false);
        if (!back || !(await paired()).length) {
          // gone for good (no USB 3 lines), or back as a new device the page may not open until it is picked again
          switching = false;
          addLog(`usb3: the adapter ${back ? 'came back but is not paired' : 'did not come back within 8 s'}`);
          app.needsPick = true;
          return setState(AppState.SWITCH_PICK);
        }
        await sleep(300);
        if (stale()) return (switching = false);
        setState(AppState.OPENING);
      }
      switching = false;
      const op = await cmd('open');
      if (stale()) return;
      if (!op.ok) {
        if (/adapter not found/i.test(op.text) && (await driverTaken(`open: ${op.text}`))) return;
        const access = /access|claim|busy|LIBUSB_ERROR|permission|denied/i.test(op.text);
        return access
          ? fail(t('Could not open the adapter'), t('Close other programs or tabs using it. On Windows, set up the driver first.'), op.text, true)
          : fail(t('The radio did not start'), t('Unplug the adapter, plug it back in and try again.'), op.text);
      }
      const usb2 = op.text === 'USB 2';
      if (usb2 && !diagWanted) {
        await cmd('close');
        return setState(AppState.USB2);
      }
      app.usb2Diag = usb2;
      diagWanted = false;
      await cmd(`diversity ${prefs.diversity === 'best' ? DIV_BEST : DIV_COMBINE}`);
      await cmd(`comb ${prefs.comb ? 1 : 0}`);
      await cmd(`watchrate ${prefs.rate40 ? 1 : 2}`);
      if (stale()) return;
      const ch = await cmd('channels');
      if (stale()) return;
      app.channels = parseChannels(ch.text);
      app.needsPick = false;
      lastStatusAt = now();
      setState(AppState.RUNNING);
      if (usb2) { addLog('usb2 check: scan only'); cmd('scan 0'); app.panelShown = true; return; }
      // a replug mid-flight: back to the channel, not the start panel
      if (app.flying && prefs.last) pick(prefs.last);
    } catch (e) {
      switching = false;
      if (stale()) return;
      fail(t('Could not connect'), t('Unplug the adapter, plug it back in and try again.'), e?.message ?? String(e));
    }
  }

  // the USB 2 card's "Switch to USB 3 again": the switch even where the chip reads as tried (a reseated plug)
  function forceUsb3() {
    radio.cmd('close').catch(() => {});
    app.state = AppState.NO_ADAPTER;
    return connect(true, true);
  }

  // the USB 2 card's "Check at USB 2": the radio at USB 2, a scan, no video (is the VTX on, and where?)
  function checkUsb2() {
    radio.cmd('close').catch(() => {});
    app.state = AppState.NO_ADAPTER;
    diagWanted = true;
    return connect(true);
  }

  // the card's Try again: the radio closed, then a fresh connect (a click, so the chooser may open)
  function retry() {
    diagWanted = false;
    radio.cmd('close').catch(() => {});
    app.state = AppState.NO_ADAPTER;
    return connect(true);
  }

  // the adapter went away: the radio closed; mid-flight the video view stays (last frame, red edges, the pill)
  function unplugged() {
    if (switching || ![AppState.RUNNING, AppState.OPENING, AppState.USB2].includes(app.state)) return;
    addLog(`adapter unplugged${app.flying ? ' while watching' : ''}`);
    app.usb2Diag = false;
    connectGen++; // a connect still in flight stops where it is
    cmd('close').catch(() => {});
    app.needsPick = false;
    setState(AppState.NO_ADAPTER);
    if (app.flying && lastRunning) render(lastRunning);
  }

  // it came back: open it again (a replug mid-flight returns to the channel); not listed, Connect asks for it
  async function replugged() {
    if (![AppState.NO_ADAPTER, AppState.SWITCH_PICK, AppState.DRIVER].includes(app.state)) return;
    if (app.state !== AppState.NO_ADAPTER) app.state = AppState.NO_ADAPTER;
    if ((await paired()).length) connect(false);
    else app.needsPick = true;
  }

  usb?.addEventListener('disconnect', (e) => ours(e.device) && unplugged());
  usb?.addEventListener('connect', (e) => ours(e.device) && !switching && replugged());

  function render(st) {
    app.raw = st;
    if (app.unplugged) st = lastRunning; // the video view keeps the last picture's figures, marked lost
    else if (app.state !== AppState.RUNNING) return;
    else lastRunning = st;
    if (st.rx_state === 'lost' && !app.unplugged) return unplugged();
    const rs = parseStatus(st);
    app.status = rs;
    const m = rs.mode;
    const tr = st.test;
    app.testLine = m === 'test'
      ? (tr ? `${(tr.rate_msps ?? 0).toFixed(0)} MS/s  ${(tr.seconds ?? 0).toFixed(0)} s  banks ${tr.banks} / ${tr.expected}  gaps ${tr.seq_gaps}  restarts ${tr.restarts}  dropped ${tr.queue_dropped}` : t('Starting…'))
      : testRunning ? t('Starting…') : null;
    const watching = m === 'watch' && rs.watch ? { hz: st.watch_hz || rs.watch.mhz * 1e6 } : null;
    if (watching) watchingHz = watching.hz;
    app.watched = watching;
    // a changed channel (scan end, Stop, a pick) is a new tune; a scan's (or Stop's) pick is remembered like the user's own
    const key = watching ? `${watching.hz}` : '';
    if (key !== lastWatchKey && watching) { tracker.tuned(now()); remember(watching); }
    lastWatchKey = key;
    app.video = tracker.update(rs, now(), app.unplugged);
    const sheet = testRunning ? Sheet.NONE : sheetFor(app.state, m, app.flying);
    app.sheet = sheet;
    if (m === 'watch') app.flying = true;
    else if (sheet === Sheet.PANEL) app.flying = false;
    app.panelHeld = sheet === Sheet.PANEL;
    if (app.panelHeld && !app.panelShown) app.panelShown = true;
    if (testRunning && m === 'idle' && tr?.done) { testResults.push(JSON.stringify(tr)); nextTest(); }
    if (st.rx_state === 'error' && !app.unplugged) fail(t('The adapter stopped'), t('Unplug the adapter, plug it back in and try again.'), st.rx_error || 'rx error');
  }

  function remember(t) {
    prefs.remember(t);
    app.recent = prefs.recent;
    app.last = prefs.last;
  }

  function watch(hz) {
    endTest();
    tracker.tuned(now());
    return cmd(`watch ${Math.round(hz)}`);
  }

  // a row, Last used, the tune grid: the user's own choice
  function pick(ch) {
    if (app.state !== AppState.RUNNING || app.usb2Diag) return; // (USB 2: too slow to watch)
    watch(ch.hz);
    watchingHz = ch.hz;
    remember(ch);
    app.panelShown = false;
  }

  // no preference: from the start panel nothing is watched; on Rescan the radio keeps what is watched
  function scanFor() {
    if (app.state !== AppState.RUNNING) return;
    endTest();
    cmd('scan 0');
    app.panelShown = true;
  }

  function stopScan() {
    if (app.state === AppState.RUNNING) cmd('stop');
  }

  async function setPref(key, v) {
    prefs[key] = v;
    app.settings[key] = prefs[key];
    if (key === 'comb') await cmd(`comb ${v ? 1 : 0}`);
    else if (key === 'diversity') await cmd(`diversity ${v === 'best' ? DIV_BEST : DIV_COMBINE}`);
    else if (key === 'rate40') await cmd(`watchrate ${v ? 1 : 2}`);
    else return;
    // the decoder is rebuilt by a new watch (only a watch in the last status)
    if (app.status?.watch && app.state === AppState.RUNNING) await watch(watchingHz);
  }

  // a USB test cut short (a scan or watch): not rerun, the start panel back
  function endTest() {
    if (!testRunning) return;
    addLog('usbtest: interrupted');
    testRunning = false;
    testPlan = [];
  }

  function startUsbTest() {
    if (app.state !== AppState.RUNNING || testRunning) return;
    testPlan = [[1, 60], [2, 60]]; // 40 MS/s for 60 s, then 20 MS/s for 60 s
    testResults = [];
    nextTest();
  }

  function nextTest() {
    const t = testPlan.shift();
    if (!t) {
      testRunning = false;
      addLog(`usbtest: all done: ${testResults.join(' | ')}`);
      if (prefs.last) pick(prefs.last); // back to the last channel, else idle
      return;
    }
    testRunning = true;
    addLog(`usbtest: rate_sel ${t[0]} for ${t[1]} s`);
    cmd(`test ${t[0]} ${t[1]}`);
  }

  /** "Copy details": the error, then Report a problem's text. */
  function details() {
    return [app.errorTitle, app.errorDetail, '', report()].join('\n');
  }

  /** Report a problem: a header (build, browser, OS, adapter) and the recent log, as one code block. */
  function report() {
    const nav = globalThis.navigator;
    const header = [`Kepyur ${typeof __BUILD__ === 'string' ? __BUILD__ : 'dev'}`, nav?.userAgent?.match(/(Edg|Chrome)\/[\d.]+/)?.[0],
      nav?.userAgentData?.platform ?? nav?.platform, app.status && `${app.status.chip || 'Adapter'} · USB ${app.status.usb3 ? 3 : 2}`]
      .filter(Boolean).join(' · ');
    return reportText(header, cutLog(log, logT));
  }

  return app;
}
