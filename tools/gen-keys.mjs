// 鍵の名前（英語・日本語）と読み仮名の表を作り、index.html の「const KEY_TABLE = …;」の行に書き込む（11/29〜）
// あわせて、アイテムの日本語名の表（「const ITEM_JA = …;」の行）も作る（11/30〜。日本語の画面のレイド前チェック・脱出の条件用）
// 使い方（ツールのフォルダで）: node tools/gen-keys.mjs        … 書き込む
//                              node tools/gen-keys.mjs --dry  … 変わるところを見るだけ
// - データ: json.tarkov.dev の items（鍵の一覧）・items_en・items_ja（PvP。鍵の名前は PvE と同じ）
//           アイテム名の表: tasks（PvP・PvE）・tasks_en・tasks_ja（タスク専用アイテムの名前）・maps（脱出で引き渡すアイテム）
// - 読み仮名: kuromoji（checks/node_modules。この PC の中だけで使い、公開しない）。読みの直しは tools/key-yomi.json
// - 新しく増えた鍵・読みが変わった鍵を一覧で出す（パッチの日に、その読みが正しいかだけ確かめる）
// - 表の形: { 鍵のid: [英語名, 日本語名(英語と同じなら空), 読み(｜区切り), 英語の略称(名前に含まれるなら省く)] }
import fs from "fs"; import path from "path"; import { createRequire } from "module";
import { root } from "./fetch-lib.mjs";

const DRY = process.argv.includes("--dry");
const HTML = path.join(root, "index.html");
const LINE_RE = /^const KEY_TABLE = .*;$/m;
const ITEM_RE = /^const ITEM_JA = .*;$/m;

const get = async (p, mode = "regular") => {
  for(let i = 0; i < 3; i++){
    try{ const r = await fetch("https://json.tarkov.dev/" + mode + "/" + p, { headers: { Accept: "application/json" } }); if(r.ok) return (await r.json()).data; }catch(e){}
    await new Promise(r => setTimeout(r, 3000));
  }
  throw new Error("json.tarkov.dev/" + mode + "/" + p + " が取れません");
};

// ツールの検索と同じ形にそろえる（index.html の keyNorm と同じ）
const norm = s => String(s || "").normalize("NFKC").toLowerCase()
  .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
  .replace(/[―‐‑–—−]/g, "ー").replace(/\s+/g, "");

let tk;
try{
  const req = createRequire(path.join(root, "checks/package.json"));
  const kuromoji = req("kuromoji");
  const dic = path.join(path.dirname(req.resolve("kuromoji")), "../dict");
  tk = await new Promise((ok, ng) => kuromoji.builder({ dicPath: dic }).build((e, t) => e ? ng(e) : ok(t)));
}catch(e){
  console.error("読み仮名の道具（kuromoji）が見つかりません。checks フォルダで「npm install kuromoji@0.1.2」をしてください。", e.message);
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(path.join(root, "tools/key-yomi.json"), "utf8"));
const FIX = Object.keys(cfg.fix).sort((a, b) => b.length - a.length);
const WORDS = Object.entries(cfg.words).map(([w, r]) => [norm(w), r]).sort((a, b) => b[0].length - a[0].length);
const unread = new Set();

// 名前の読み。直しの表の言葉はその読みを使い、ほかは kuromoji で読む
function yomiOf(s){
  let out = "", rest = s;
  while(rest){
    let hit = -1, w = null;
    for(const f of FIX){ const i = rest.indexOf(f); if(i >= 0 && (hit < 0 || i < hit)){ hit = i; w = f; } }
    const seg = hit < 0 ? rest : rest.slice(0, hit);
    for(const t of (seg ? tk.tokenize(seg) : [])){
      const ok = t.reading && t.reading !== "*";
      if(!ok && /[一-鿿々]/.test(t.surface_form)) unread.add(t.surface_form + "（" + s + "）");
      out += ok ? t.reading : t.surface_form;
    }
    if(hit < 0) break;
    out += cfg.fix[w]; rest = rest.slice(hit + w.length);
  }
  return norm(out);
}
function readings(ja){
  const base = yomiOf(ja);
  const set = new Set([base]);
  for(const [a, b] of cfg.alt) for(const v of [...set]) if(v.includes(a)) set.add(v.split(a).join(b));
  for(const v of [...set]){ let kv = v; for(const [w, r] of WORDS) if(kv.includes(w)) kv = kv.split(w).join(r); if(kv !== v) set.add(kv); }
  set.delete(norm(ja));   // 名前そのものと同じ読みは要らない
  return [...set].slice(0, 6);
}

const [items, ien, ija, tasksR, tasksP, ten, tja, mapsR] = await Promise.all([get("items"), get("items_en"), get("items_ja"),
  get("tasks"), get("tasks", "pve"), get("tasks_en"), get("tasks_ja"), get("maps")]);
const list = Array.isArray(items.items) ? items.items : Object.values(items.items || {});
const keys = list.filter(x => (x.types || []).includes("keys"));
if(keys.length < 100) throw new Error("鍵が " + keys.length + " 本しかありません（データがおかしい）。書き込みません");

const has = (o, k) => o[k] != null && o[k] !== "";
const table = {};
for(const k of keys.sort((a, b) => a.id < b.id ? -1 : 1)){
  const en = has(ien, k.id + " Name") ? ien[k.id + " Name"] : (/ Name$/.test(k.name) ? k.id : k.name);
  const ja = has(ija, k.id + " Name") ? ija[k.id + " Name"] : "";
  const jaOut = ja && ja !== en ? ja : "";
  const y = jaOut ? readings(jaOut).join("|") : readings(en).filter(v => /[ぁ-ゖ]/.test(v)).join("|");
  const sh = has(ien, k.id + " ShortName") ? ien[k.id + " ShortName"] : "";
  const shOut = sh && !norm(en).includes(norm(sh)) ? sh : "";
  const row = [en, jaOut, y, shOut];
  while(row.length > 1 && row[row.length - 1] === "") row.pop();
  table[k.id] = row;
}

const html = fs.readFileSync(HTML, "utf8");
const m = html.match(LINE_RE);
if(!m) throw new Error("index.html に「const KEY_TABLE = …;」の行がありません");
const mi = html.match(ITEM_RE);
if(!mi) throw new Error("index.html に「const ITEM_JA = …;」の行がありません");
let old = {}, oldIt = {};
try{ old = JSON.parse(m[0].slice("const KEY_TABLE = ".length, -1)); }catch(e){}
try{ oldIt = JSON.parse(mi[0].slice("const ITEM_JA = ".length, -1)); }catch(e){}

// ---- アイテムの日本語名: レイド前チェックに出るもの（マップのある 回収・設置 の目標）と、脱出・トランジットの条件のアイテム ----
const OBJ_TYPES = new Set(["findItem", "findQuestItem", "giveItem", "giveQuestItem", "plantItem", "plantQuestItem", "mark"]);   // index.html の COLLECT_TYPES と BRING_TYPES
const vals = o => Array.isArray(o) ? o : Object.values(o || {});
const reg = new Set(), qis = new Set();
for(const td of [tasksR, tasksP]) for(const t of vals(td.tasks)) for(const o of (t.objectives || [])){
  if(!OBJ_TYPES.has(o.type) || !(o.maps || []).length) continue;
  if(o.questItem) qis.add(typeof o.questItem === "object" ? o.questItem.id : o.questItem);
  else for(const it of (o.items || [])) reg.add(typeof it === "object" ? it.id : it);
}
// 12/5〜: レイド前チェックに出るようになった欄も表に入れる（マーカー markerItem・信号弾 useAny・装備の条件の武器/部品/着る物・組み立ての元の武器 item と部品 containsAll）
const idOf = x => (x && typeof x === "object") ? x.id : x;
const addAll = a => { for(const x of (a || [])) (Array.isArray(x) ? x : [x]).forEach(y => { const id = idOf(y); if(id) reg.add(id); }); };
for(const td of [tasksR, tasksP]) for(const t of vals(td.tasks)) for(const o of (t.objectives || [])){
  if(o.markerItem) reg.add(idOf(o.markerItem));
  if(o.type === "useItem" && o.useAny && o.useAny.length) reg.add(idOf(o.useAny[0]));
  if(o.item) reg.add(idOf(o.item));
  addAll(o.containsAll); addAll(o.usingWeapon); addAll(o.usingWeaponMods); addAll(o.wearing);
}
for(const mp of vals(mapsR.maps)) for(const e of (mp.extracts || [])) if(e.transferItem && e.transferItem.item) reg.add(e.transferItem.item);
for(const x of html.matchAll(/id:"([0-9a-f]{24})"/g)) reg.add(x[1]);   // 脱出・トランジットの条件の手持ちの表（IT_PARACORD など）
const QI = Object.assign({}, tasksP.questItems || {}, tasksR.questItems || {});
const itemJa = {};
for(const id of [...reg].sort()){
  if(table[id]) continue;   // 鍵は KEY_TABLE
  const e = ien[id + " Name"], j = ija[id + " Name"];
  if(e && j && e !== j) itemJa[id] = j;
}
for(const id of [...qis].sort()){
  const nk = QI[id] && QI[id].name, e = nk && ten[nk], j = nk && tja[nk];
  if(e && j && e !== j) itemJa[id] = j;
}
const itemSorted = Object.fromEntries(Object.entries(itemJa).sort((a, b) => a[0] < b[0] ? -1 : 1));
if(Object.keys(itemSorted).length < 50) throw new Error("アイテムの日本語名が " + Object.keys(itemSorted).length + " 個しかありません（データがおかしい）。書き込みません");
const itemLine = "const ITEM_JA = " + JSON.stringify(itemSorted) + ";";

const added = Object.keys(table).filter(id => !old[id]);
const removed = Object.keys(old).filter(id => !table[id]);
const changed = Object.keys(table).filter(id => old[id] && JSON.stringify(old[id]) !== JSON.stringify(table[id]));
const line = "const KEY_TABLE = " + JSON.stringify(table) + ";";
console.log(`鍵 ${keys.length} 本（日本語名あり ${Object.values(table).filter(r => r[1]).length}・読みあり ${Object.values(table).filter(r => r[2]).length}）  表の大きさ ${(Buffer.byteLength(line) / 1024).toFixed(1)}KB`);
console.log(`増えた ${added.length}・変わった ${changed.length}・無くなった ${removed.length}`);
const show = id => { const r = table[id]; return `  ${r[1] || r[0]}${r[1] ? "（" + r[0] + "）" : ""}\n      読み: ${r[2] ? r[2].split("|").join(" / ") : "なし"}`; };
if(added.length && added.length <= 60){ console.log("\n## 増えた鍵（読みを確かめる）"); for(const id of added) console.log(show(id)); }
if(changed.length && changed.length <= 60){ console.log("\n## 変わった鍵（読みを確かめる）"); for(const id of changed) console.log(show(id)); }
if(removed.length){ console.log("\n## 無くなった鍵"); for(const id of removed) console.log("  " + (old[id][1] || old[id][0])); }
if(unread.size){ console.log("\n## 読めなかった漢字（tools/key-yomi.json の fix に足す）"); for(const u of unread) console.log("  " + u); }

const itAdded = Object.keys(itemSorted).filter(id => !(id in oldIt)), itRemoved = Object.keys(oldIt).filter(id => !(id in itemSorted));
const itChanged = Object.keys(itemSorted).filter(id => id in oldIt && oldIt[id] !== itemSorted[id]);
console.log(`\nアイテムの日本語名 ${Object.keys(itemSorted).length} 個  表の大きさ ${(Buffer.byteLength(itemLine) / 1024).toFixed(1)}KB  増えた ${itAdded.length}・変わった ${itChanged.length}・無くなった ${itRemoved.length}`);
if(itAdded.length && itAdded.length <= 40) console.log("  増えた: " + itAdded.map(id => itemSorted[id]).join(" / "));
if(itChanged.length && itChanged.length <= 40) console.log("  変わった: " + itChanged.map(id => oldIt[id] + " → " + itemSorted[id]).join(" / "));

if(DRY){ console.log("\n（--dry なので書き込んでいません）"); process.exit(0); }
if(line === m[0] && itemLine === mi[0]){ console.log("\n変化なし（書き込みません）"); process.exit(0); }
fs.writeFileSync(HTML, html.replace(LINE_RE, () => line).replace(ITEM_RE, () => itemLine), "utf8");
console.log("\nindex.html の KEY_TABLE・ITEM_JA を書き換えました。gen-en と確認テストを流してください");
