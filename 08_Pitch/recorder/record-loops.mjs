// Records the loops of the pitch deck from the prototype (Marco, 2026-12-18; instruction 72 of AGENTS.md).
// Serve the repository root on port 8791 (python3 -m http.server 8791), then, from the repository root:
//   node 08_Pitch/recorder/record-loops.mjs 08_Pitch/recorder/loops.json <a folder outside the repository>
// It writes loop-setup.mp4, loop-glance.mp4, loop-disruption.mp4 and loop-book.mp4 there (copy them into 08_Pitch/media/), and prints
// a MARK line with the second at which each step starts: set those as the data-at of the steps in index.html.
// Needs Node 22 or later (WebSocket), Google Chrome and ffmpeg.
// Minimal CDP driver: node record-loops.mjs steps.json outdir
// steps: {go,ms} {eval} {tap:selector,text?} {click} {scroll:selector|"page",to,ms} {swipe:selector,to} {type:selector,value} {wait}
//        {shot:name} {rec:true} {stop:name}
import { spawn, execFileSync } from "node:child_process";
import { writeFileSync, readFileSync, mkdirSync, rmSync } from "node:fs";
const [, , stepsFile, out, port = "9333"] = process.argv; // another port for each run, to record loops side by side
const steps = JSON.parse(readFileSync(stepsFile, "utf8"));
mkdirSync(out, { recursive: true });
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--remote-debugging-port=" + port, "--user-data-dir=" + out + "/.prof", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch("http://127.0.0.1:" + port + "/json")).json(); if (targets.find(t => t.type === "page")) break; } catch {} await sleep(200); }
const ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); let frames = null;
// A command Chrome does not answer in 15 s stops the recording, instead of leaving it waiting for ever.
const send = (method, params = {}) => new Promise((r) => { const i = ++id; const late = setTimeout(() => { console.log("NO ANSWER", method, JSON.stringify(params).slice(0, 200)); chrome.kill(); process.exit(1); }, 15000); pending.set(i, (d) => { clearTimeout(late); r(d); }); ws.send(JSON.stringify({ id: i, method, params })); });
ws.addEventListener("message", (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  if (d.method === "Page.screencastFrame") {
    if (frames) frames.push({ t: Date.now(), data: d.params.data });
    send("Page.screencastFrameAck", { sessionId: d.params.sessionId });
  }
});
await send("Page.enable"); await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
const ev = async (js) => { const r = await send("Runtime.evaluate", { expression: js, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) console.log("ERR", js.slice(0, 80), r.result.exceptionDetails.exception?.description?.slice(0, 200)); return r.result?.result?.value; };
const find = (s) => `[...document.querySelectorAll(${JSON.stringify(s.tap || s.click)})]${s.text ? `.filter(x=>x.textContent.includes(${JSON.stringify(s.text)}))` : ""}[0]`;
// A tap: the element brought into view, a grey ring where the finger lands, then the click.
const TAP = `(function(e){ if(!e) return "NOTAP"; const r=e.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight) { e.scrollIntoView({block:"center",behavior:"smooth"}); return "SCROLLED"; } return "OK"; })`;
const RING = `(function(e){ const r=e.getBoundingClientRect(); const d=document.createElement("div"); d.style.cssText="position:fixed;z-index:99999;pointer-events:none;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(0,0,0,.28);border:3px solid rgba(255,255,255,.9);transition:transform .35s ease,opacity .35s ease;left:"+(r.left+r.width/2)+"px;top:"+(r.top+r.height/2)+"px"; document.documentElement.appendChild(d); requestAnimationFrame(()=>{d.style.transform="scale(1.35)";}); setTimeout(()=>{d.style.opacity="0";},450); })`;
for (const s of steps) {
  if (s.mark && frames && frames.length) console.log("MARK", s.mark, ((Date.now() - frames[0].t) / 1000).toFixed(2));
  if (s.go) { await send("Page.navigate", { url: s.go }); await sleep(s.ms || 1500); }
  if (s.eval) { const v = await ev(s.eval); if (v !== undefined) console.log(JSON.stringify(v).slice(0, 3000)); await sleep(s.ms || 300); }
  if (s.tap) {
    let v = await ev(`${TAP}(${find(s)})`); if (v === "NOTAP") { console.log("NOTAP", s.tap, s.text || ""); continue; }
    if (v === "SCROLLED") await sleep(900);
    await ev(`${RING}(${find(s)})`); await sleep(450);
    await ev(`(function(e){ e.dispatchEvent(new MouseEvent("mousedown",{bubbles:true,cancelable:true})); e.click(); })(${find(s)})`); await sleep(s.ms || 1500); // the suggestions of a search answer to mousedown
  }
  if (s.type) { for (let i = 1; i <= s.value.length; i++) { await ev(`(function(e){ e.value=${JSON.stringify(s.value.slice(0, i))}; e.dispatchEvent(new Event("input",{bubbles:true})); })(document.querySelector(${JSON.stringify(s.type)}))`); await sleep(45); } await sleep(s.ms || 500); }
  if (s.click) { await ev(`${find(s)}.click()`); await sleep(s.ms || 1200); }
  if (s.scroll) { await ev(`(function(){const e=${s.scroll === "page" ? "document.scrollingElement" : `document.querySelector(${JSON.stringify(s.scroll)})`}; e.scrollTo({top:${s.to},behavior:"smooth"});})()`); await sleep(s.ms || 1400); }
  if (s.swipe) { await ev(`(function(){const e=document.querySelector(${JSON.stringify(s.swipe)}); e.scrollTo({left:${s.to},behavior:"smooth"});})()`); await sleep(s.ms || 1400); }
  if (s.wait) await sleep(s.wait);
  if (s.shot) { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(out + "/" + s.shot + ".png", Buffer.from(r.result.data, "base64")); console.log("shot", s.shot); }
  if (s.rec) { frames = []; await send("Page.startScreencast", { format: "jpeg", quality: 88, everyNthFrame: 1 }); await sleep(300); }
  if (s.stop) {
    await sleep(s.hold || 1500); const end = Date.now(); await send("Page.stopScreencast"); const fs = frames; frames = null;
    const dir = out + "/" + s.stop + "_frames"; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
    let list = "";
    fs.forEach((f, i) => { const n = `f${String(i).padStart(5, "0")}.jpg`; writeFileSync(dir + "/" + n, Buffer.from(f.data, "base64")); const dur = ((fs[i + 1]?.t ?? end) - f.t) / 1000; list += `file '${n}'\nduration ${Math.max(dur, 0.01)}\n`; });
    list += `file 'f${String(fs.length - 1).padStart(5, "0")}.jpg'\n`;
    writeFileSync(dir + "/list.txt", list);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", dir + "/list.txt", "-vf", "fps=30,scale=600:-2,format=yuv420p", "-c:v", "libx264", "-crf", "26", "-preset", "slow", "-movflags", "+faststart", "-an", out + "/" + s.stop + ".mp4"]);
    console.log("video", s.stop, fs.length, "frames");
  }
}
ws.close(); chrome.kill();
