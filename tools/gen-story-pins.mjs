// ストーリー章の目標の場所の表を作り、index.html の「const STORY_PINS = …;」「const STORY_HINT = …;」の行に書き込む（12/1〜）
// 使い方（ツールのフォルダで）: node tools/gen-story-pins.mjs        … 書き込む
//                              node tools/gen-story-pins.mjs --dry  … 変わるところを見るだけ
// - 座標: tools/story-marks.json（szepiz/tarkov-quest-data の CC0 のデータ。手で置いてゲーム内で確かめたもの）
// - 直し: tools/story-fix.json（出さない場所・目標の付け替え・高さ・説明）
// - 目標の一覧: 同梱データ data-snapshot.js のストーリー章
// - ツールに無いマップ（Icebreaker・Terminal）の場所は入れない。MAPS に足したら、もう一度流せば入る（階のあるマップは story-fix.json の y を足す）
// - 表の形: { 目標id: [[マップ, [x, z] または [[x, z], …]（範囲の角）, 高さ（地上なら無し）], …] }
import fs from "fs"; import path from "path";
import { root, loadSnapshot } from "./fetch-lib.mjs";

const DRY = process.argv.includes("--dry");
const HTML = path.join(root, "index.html");
const PIN_RE = /^const STORY_PINS = .*;$/m, HINT_RE = /^const STORY_HINT = .*;$/m;
const html = fs.readFileSync(HTML, "utf8");
const m0 = html.match(PIN_RE), h0 = html.match(HINT_RE);
if(!m0 || !h0) throw new Error("index.html に「const STORY_PINS = …;」か「const STORY_HINT = …;」の行がありません");

const marks = JSON.parse(fs.readFileSync(path.join(root, "tools/story-marks.json"), "utf8"));
const fix = JSON.parse(fs.readFileSync(path.join(root, "tools/story-fix.json"), "utf8"));
const snap = loadSnapshot(path.join(root, "data-snapshot.js"));
const story = (snap.data || snap).story;
const OBJ = new Map(); for(const c of story.chapters) for(const o of c.objectives) OBJ.set(o.id, Object.assign({ ch: c.name }, o));

// ツールのマップ（値 = 階のあるマップか）
const ms = html.indexOf("const MAPS = ["), mapsSrc = html.slice(ms, html.indexOf("\n];", ms));
const TOOL = new Map(mapsSrc.split(/\n(?=  \{n:")/).map(b => [(b.match(/^ {2}\{n:"([^"]+)"/) || [])[1], /floors:\[/.test(b)]).filter(x => x[0]));
if(TOOL.size < 10) throw new Error("index.html の MAPS を読めません（" + TOOL.size + " マップ）");
const nn = s => s.toLowerCase().replace(/ /g, "-");
const r1 = v => Math.round(v * 10) / 10;

const isDropped = (id, i) => fix.drop.some(d => d[0] === id && (d[1] === "*" || d[1] === i));
const groups = new Map();   // 目標id -> [{map, pts, floor}]
const add = (id, g) => { if(!groups.has(id)) groups.set(id, []); groups.get(id).push(g); };
for(const m of marks.marks) m.points.forEach((g, i) => {
  if(isDropped(m.id, i)) return;
  const mv = fix.move.find(x => x[0] === m.id && (x[1] === "*" || x[1] === i));
  add(mv ? mv[2] : (fix.alias[m.id] || m.id), { map: g.map, pts: g.pts, floor: g.floor });
});
for(const c of fix.copy){ const s = marks.marks.find(m => m.id === c[0]).points[c[1]]; add(c[2], { map: s.map, pts: s.pts, floor: s.floor }); }

const out = {}, problems = [], skipped = {};
let nG = 0;
for(const [id, gs] of groups){
  if(!OBJ.has(id)){ problems.push(`目標の一覧に無い id: ${id}（story-fix.json の drop か alias に足す）`); continue; }
  const ys = fix.y[id];
  gs.forEach((g, i) => {
    const mn = nn(g.map);
    if(!TOOL.has(mn)){ skipped[g.map] = (skipped[g.map] || 0) + 1; return; }
    const cx = g.pts.reduce((a, p) => a + p[0], 0) / g.pts.length, cz = g.pts.reduce((a, p) => a + p[1], 0) / g.pts.length;
    const place = fix.yByPlace.find(p => p.map === g.map && cx >= p.x[0] && cx <= p.x[1] && cz >= p.z[0] && cz <= p.z[1]);
    let y = ys ? ys[i] : (place ? place.y : undefined);
    if(y === undefined){
      if(TOOL.get(mn) && g.floor >= 0) problems.push(`高さが決まっていない: ${OBJ.get(id).ch}「${OBJ.get(id).text}」 ${g.map} 階 ${g.floor}（story-fix.json の y に足す）`);
      y = null;
    }
    const pts = g.pts.map(p => [r1(p[0]), r1(p[1])]);
    const row = [mn, pts.length === 1 ? pts[0] : pts];
    if(y != null && TOOL.get(mn)) row.push(y);
    (out[id] = out[id] || []).push(row); nG++;
  });
}
for(const id in fix.hint) if(!out[id]) problems.push(`説明（hint）の目標に場所が無い: ${id}`);
for(const id in fix.y) if(!out[id]) problems.push(`高さ（y）の目標に場所が無い: ${id}`);
if(problems.length){ console.error("★ 直す必要あり\n  " + problems.join("\n  ")); process.exit(1); }
if(Object.keys(out).length < 60) throw new Error("場所のある目標が " + Object.keys(out).length + " 個しかありません（データがおかしい）。書き込みません");

const order = [...OBJ.keys()];
const sorted = Object.fromEntries(Object.entries(out).sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])));
const line = "const STORY_PINS = " + JSON.stringify(sorted) + ";";
const hline = "const STORY_HINT = " + JSON.stringify(fix.hint) + ";";
for(const c of story.chapters){ const n = c.objectives.filter(o => out[o.id]).length; console.log(`${c.name}: ${n} / ${c.objectives.length}`); }
console.log(`場所のある目標 ${Object.keys(out).length} 個・場所 ${nG} か所  表の大きさ ${(Buffer.byteLength(line) / 1024).toFixed(1)}KB`);
if(Object.keys(skipped).length) console.log("ツールに無いマップなので入れていない: " + Object.entries(skipped).map(([k, v]) => `${k} ${v} か所`).join("・"));
let old = {}; try{ old = JSON.parse(m0[0].slice("const STORY_PINS = ".length, -1)); }catch(e){}
const diff = [...new Set([...Object.keys(old), ...Object.keys(sorted)])].filter(id => JSON.stringify(old[id]) !== JSON.stringify(sorted[id]));
console.log(`前の表と違う目標 ${diff.length} 個`);
if(DRY){ console.log("（--dry なので書き込んでいません）"); process.exit(0); }
if(line === m0[0] && hline === h0[0]){ console.log("変化なし（書き込みません）"); process.exit(0); }
fs.writeFileSync(HTML, html.replace(PIN_RE, () => line).replace(HINT_RE, () => hline), "utf8");
console.log("index.html の STORY_PINS・STORY_HINT を書き換えました。gen-en と確認テストを流してください");
