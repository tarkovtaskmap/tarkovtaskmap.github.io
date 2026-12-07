// 「できること」のページ（/features/・/ja/features/）に載せる画面の写真を撮る（12/6〜）
// 使い方: node tools/shoot-features.mjs   … img/features/<言語>-<名前>.webp を作り直す（手元のファイルを開いて撮る。集計は送らない）
// 写真の中身（タスク・鍵・マップ）は下の SHOTS で決める。画面の作りが変わったら撮り直す
import fs from "fs";
import path from "path";
import { serve, launch, openPage, sleep, ROOT } from "../checks/lib.mjs";

const OUT = path.join(ROOT, "img", "features");
fs.mkdirSync(OUT, { recursive: true });
const PORT = 8810, CDP = 9590;
const env = { LIVE: false, OUT, BASE: `http://127.0.0.1:${PORT}/` };
const TASKS_CUSTOMS = ["Background Check", "Bad Rep Evidence", "Golden Swag", "Provide Viewership", "Secrets of Polikhim"];
const W = 1400, H = 900;

const srv = await serve(PORT);
const browser = await launch(CDP); env.br = browser.br;
try {
  // タスクと鍵の id（名前から探す）
  const ids = await (async () => {
    const { pg, close } = await openPage(env, "", { saved: "ja", nl: "ja-JP" });
    const r = await pg.evaluate((names) => {
      const t = names.map(n => (TASKS.find(t => t.nameEn === n) || {}).id).filter(Boolean);
      let key = null; for (const [id, k] of KEYIDX) { if (/Dorm room 314/i.test(k.en || k.name || "") && k.locks.some(x => x.mn === "customs")) { key = id; break; } }
      return { t, key };
    }, TASKS_CUSTOMS);
    await close(); return r;
  })();
  if (ids.t.length !== TASKS_CUSTOMS.length) throw new Error("タスクが足りない: " + ids.t.length);
  for (const lang of ["ja", "en"]) {
    const base = { saved: lang, nl: lang === "ja" ? "ja-JP" : "en-US", w: W, h: H };
    const url = lang === "ja" ? "" : "en/";
    const pre = (opts, extra) => Object.assign({ eft_qm_lastmap_v1: "customs", eft_qm_selected_v1: JSON.stringify(ids.t), eft_qm_pkcol_v1: "1",
      eft_qm_opts_v1: JSON.stringify(Object.assign({ transitOn1: 1 }, opts || {})) }, extra || {});
    const snap = async (pg, name, clip) => { await sleep(700); await pg.screenshot({ path: path.join(OUT, `${lang}-${name}.webp`), type: "webp", quality: 78, ...(clip ? { clip } : {}) }); console.log("撮った:", `${lang}-${name}.webp`); };
    const ground = pg => pg.evaluate(() => { const md = MAPBY[curMap]; const i = md.floors ? md.floors.findIndex(f => f.jp === "1F") : -1; if (i >= 0) showFloor(md, i); });
    const mapClip = pg => pg.evaluate(() => { const r = document.getElementById("map").getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; });
    // 1) 地図全体（選んだタスクの印・脱出地点・トランジット）
    { const { pg, close } = await openPage(env, url, Object.assign({}, base, { preset: pre() }));
      await ground(pg); await snap(pg, "map"); await close(); }
    // 2) レイド前チェック（左の列）
    { const { pg, close } = await openPage(env, url, Object.assign({}, base, { h: 1700, preset: pre() }));   // 縦に長い画面で、欄を全部写す
      await ground(pg);
      const clip = await pg.evaluate(async () => { const d = document.getElementById("prep"); d.style.maxHeight = "none"; await new Promise(r => setTimeout(r, 300)); const s = document.getElementById("sidebar").getBoundingClientRect(); d.scrollIntoView({ block: "start" }); const r = d.getBoundingClientRect(); const y = Math.max(0, r.y - 4); return { x: s.x, y, width: s.width, height: Math.min(Math.max(200, r.height + 8), innerHeight - y) }; });
      await snap(pg, "prep", clip); await close(); }
    // 3) 巡回ルート（番号と線）
    { const { pg, close } = await openPage(env, url, Object.assign({}, base, { preset: pre({ route: true }) }));
      await ground(pg); await snap(pg, "route", await mapClip(pg)); await close(); }
    // 4) 鍵の場所（寮 314 の鍵）
    if (ids.key) { const { pg, close } = await openPage(env, url, Object.assign({}, base, { preset: pre({}, { eft_qm_selected_v1: "[]", eft_qm_keys_v1: JSON.stringify([ids.key]) }) }));
      await pg.evaluate(async (kid) => {   // 扉のある階に切り替えて、扉のまわりに寄る
        const md = MAPBY[curMap], k = KEYIDX.get(kid), x = k && k.locks.find(v => v.mn === curMap); if (!x) return;
        const p = x.l.position; if (md.floors) showFloor(md, floorIndexOf(p.y, md.floors, p)); await new Promise(r => setTimeout(r, 400));
        map.setView(gpos(p), map.getZoom() + 2, { animate: false });
      }, ids.key);
      await snap(pg, "keys", await mapClip(pg)); await close(); }
    // 5) お宝の場所
    { const { pg, close } = await openPage(env, url, Object.assign({}, base, { preset: pre({ loot: true }, { eft_qm_selected_v1: "[]" }) }));
      await ground(pg); await snap(pg, "loot", await mapClip(pg)); await close(); }
  }
} finally {
  await browser.close(); srv.close();
}
console.log("できたフォルダ:", OUT);
