// SNS・Discord・AI の答えなどに出る共有用の画像（1200×630）を作る（12/6〜 v3）
// 使い方: node tools/gen-og-image.mjs   … og-image-v3.png を作る（地図の写真は img/features/en-map.webp。先に tools/shoot-features.mjs）
// 文や写真を変えたら、名前を v4 にして index.html・tools/gen-tasks.mjs の og:image も替える（X などは同じ URL の古い画像を覚えているため）
import fs from "fs";
import path from "path";
import { launch, sleep, ROOT } from "../checks/lib.mjs";

const OUT = path.join(ROOT, "og-image-v3.png");
const shot = fs.readFileSync(path.join(ROOT, "img", "features", "en-map.webp")).toString("base64");
const chips = ["PvP / PvE / Seasonal", "持ち込む物の一覧 · Pre-raid list", "巡回ルート · Route", "鍵の場所 · Keys", "お宝の場所 · Loot", "10 languages"];
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:radial-gradient(circle at 20% 10%,#2a2419 0%,#16140f 60%);color:#e8e2d4;font-family:"Segoe UI","Yu Gothic UI","Meiryo",sans-serif;position:relative;overflow:hidden}
.l{position:absolute;left:58px;top:52px;width:520px}
.tag{font-size:19px;letter-spacing:3px;color:#a39b88}
.tag b{color:#e0584a;font-size:22px;margin-right:6px}
h1{font-size:76px;line-height:1.04;color:#d4b98a;font-weight:800;margin:18px 0 18px}
.sub{font-size:29px;line-height:1.45;font-weight:600}
.en{font-size:19px;color:#a39b88;margin-top:6px}
.chips{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}
.chips span{border:1.5px solid #8a7b5c;border-radius:22px;padding:5px 14px;font-size:18px;color:#efe7d6;background:#1d1a14}
.url{position:absolute;left:58px;bottom:44px;font-size:24px;font-weight:700;color:#d4b98a}
.r{position:absolute;right:40px;top:44px;width:560px;height:520px;border:2px solid #8a7b5c;border-radius:14px;overflow:hidden;background:#111}
.r img{position:absolute;left:-566px;top:-184px;width:1200px}
.cr{position:absolute;right:40px;bottom:16px;font-size:13px;color:#8d8574}
</style></head><body>
<div class="l">
  <div class="tag"><b>📍</b>FREE · UNOFFICIAL · NO INSTALL</div>
  <h1>Tarkov<br>Task Map</h1>
  <div class="sub">タスクの目標と脱出地点を、<br>地図にピン表示</div>
  <div class="en">Task objectives &amp; extracts on the map</div>
  <div class="chips">${chips.map(c => `<span>${c}</span>`).join("")}</div>
</div>
<div class="url">tarkovtaskmap.github.io</div>
<div class="r"><img src="data:image/webp;base64,${shot}"></div>
<div class="cr">Unofficial fan tool · Map art: tarkov.dev (CC BY-NC-SA)</div>
</body></html>`;

const b = await launch(9592);
try {
  const pg = await b.br.newPage();
  await pg.setViewport({ width: 1200, height: 630 });
  await pg.setContent(html, { waitUntil: "load" });
  await sleep(500);
  await pg.screenshot({ path: OUT });
  await pg.close();
} finally { await b.close(); }
console.log("作りました:", OUT, Math.round(fs.statSync(OUT).size / 1024) + "KB");
