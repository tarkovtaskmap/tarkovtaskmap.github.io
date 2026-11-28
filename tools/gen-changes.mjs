// パッチの日に「変わったタスク」を調べて tools/changes.json に書く（11/28）。
// gen-tasks.mjs がこれを読んで /tasks/changes/・/ja/tasks/changes/ のページを作り、一覧と各タスクのページから案内する。
// 比べる相手: Git に入っている同梱データ（data-snapshot.js ＝ 今公開しているもの）。
//   手元で gen-snapshot.mjs を実行したあとでも、公開（コミット）する前なら正しく比べられる。
// 使い方: node tools/gen-changes.mjs [--label 1.4.0] [--base-ref <Git の版。ふだんは HEAD>] [--dry（書かずに表示だけ）] [--out <書き出し先>]
//   変化が無いときは何も書かない（前回のページを残す）。ページを消すときは tools/changes.json を消して gen-tasks.mjs を実行する。
//   ふだんは tools/patch-day.mjs から呼ばれる。
import fs from "fs"; import path from "path"; import { execFileSync } from "child_process";
import { root, fetchMode } from "./fetch-lib.mjs";

const argv = process.argv.slice(2);
const arg = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const label = arg("--label") || "", ref = arg("--base-ref") || "HEAD", dry = argv.includes("--dry");
const out = arg("--out") || path.join(root, "tools", "changes.json");

const txt = execFileSync("git", ["show", `${ref}:data-snapshot.js`], { cwd: root, encoding: "utf8", maxBuffer: 512 << 20 });
const base = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
const old = base.data, cur = await fetchMode("pvp");

const nm = t => t.nameEn || t.name || t.id;
const mapOf = t => canon(t.map && t.map.normalizedName);
const ids = a => (a || []).map(x => typeof x === "object" ? x.id : x).filter(Boolean).sort();
// マップは同じマップの別版（イベントの infected-・夜・GZ 21+ など）をまとめる。4 マップ以上の「どこでも」系の目標は、
// イベントの開始・終了でマップの並びが変わるだけなので比べない（11/28: ハロウィン終了で 12 件が「変わった」と出たため）
// イベントだけのマップ（infected-factory・infected-lab）は比べない
const canon = n => String(n || "").replace(/^night-|-night$/, "").replace(/-(21|tutorial|dark)$/, "");
const mapSet = o => { const s = [...new Set((o.maps || []).map(m => m.normalizedName).filter(n => !/^infected-/.test(n)).map(canon))].sort(); return s.length >= 4 ? "many" : s; };
const objSig = o => JSON.stringify([o.type, o.description, o.count, !!o.foundInRaid, !!o.optional, ids(o.items), mapSet(o), o.questItem && (o.questItem.id || o.questItem)]);
const keySig = t => JSON.stringify((t.neededKeys || []).map(k => [(k.map && k.map.normalizedName) || "", ids(k.keys)]).sort());
const ot = new Map(old.tasks.map(t => [t.id, t])), ct = new Map(cur.tasks.map(t => [t.id, t]));
const nameById = id => nm(ct.get(id) || ot.get(id) || { id });

const added = cur.tasks.filter(t => !ot.has(t.id)).map(t => ({ id: t.id, nameEn: nm(t) }));
const removed = old.tasks.filter(t => !ct.has(t.id)).map(t => ({ id: t.id, nameEn: nm(t), trader: t.trader && t.trader.name, lvl: t.minPlayerLevel || 1 }));
const changed = [];
for(const t of cur.tasks){
  const o = ot.get(t.id); if(!o) continue;
  const items = [];
  if(nm(o) !== nm(t)) items.push({ k: "name", from: nm(o), to: nm(t) });
  if((o.trader && o.trader.name) !== (t.trader && t.trader.name)) items.push({ k: "trader", from: o.trader && o.trader.name, to: t.trader && t.trader.name });
  if((o.minPlayerLevel || 1) !== (t.minPlayerLevel || 1)) items.push({ k: "level", from: o.minPlayerLevel || 1, to: t.minPlayerLevel || 1 });
  if(!!o.kappaRequired !== !!t.kappaRequired) items.push({ k: "kappa", to: !!t.kappaRequired });
  if(!!o.lightkeeperRequired !== !!t.lightkeeperRequired) items.push({ k: "lk", to: !!t.lightkeeperRequired });
  if(mapOf(o) !== mapOf(t)) items.push({ k: "map", from: mapOf(o), to: mapOf(t) });
  const or = new Set((o.taskRequirements || []).map(r => r.id)), cr = new Set((t.taskRequirements || []).map(r => r.id));
  const ra = [...cr].filter(x => !or.has(x)).map(nameById), rr = [...or].filter(x => !cr.has(x)).map(nameById);
  if(ra.length || rr.length) items.push({ k: "prereq", added: ra, removed: rr });
  const oo = new Map((o.objectives || []).map(x => [x.id, x])), co = new Map((t.objectives || []).map(x => [x.id, x]));
  for(const x of t.objectives || []){
    const p = oo.get(x.id);
    if(!p) items.push({ k: "objAdded", en: x.description || "", ja: x.descriptionJa || "" });
    else if(objSig(p) !== objSig(x)){
      // 何が変わったか（文・数・アイテム・場所・FIR・任意）
      const what = [];
      if(p.description !== x.description) what.push("text");
      if((p.count || 0) !== (x.count || 0)) what.push("count");
      if(JSON.stringify(ids(p.items)) !== JSON.stringify(ids(x.items)) || JSON.stringify(p.questItem) !== JSON.stringify(x.questItem)) what.push("items");
      if(JSON.stringify(mapSet(p)) !== JSON.stringify(mapSet(x))) what.push("maps");
      if(!!p.foundInRaid !== !!x.foundInRaid) what.push("fir");
      if(!!p.optional !== !!x.optional) what.push("optional");
      if(p.type !== x.type) what.push("type");
      items.push({ k: "objChanged", en: x.description || "", ja: x.descriptionJa || "", countFrom: p.count || 0, countTo: x.count || 0, what });
    }
  }
  for(const x of o.objectives || []) if(!co.has(x.id)) items.push({ k: "objRemoved", en: x.description || "", ja: x.descriptionJa || "" });
  if(keySig(o) !== keySig(t)) items.push({ k: "keys" });
  if(items.length) changed.push({ id: t.id, nameEn: nm(t), items });
}

const res = { generated: new Date().toISOString(), label, baseDate: base.generated, curDate: new Date().toISOString(), added, changed, removed };
const fmt = a => a.slice(0, 8).map(x => x.nameEn).join(", ") + (a.length > 8 ? ` ほか ${a.length - 8} 件` : "");
console.log(`比べた相手: ${ref} の同梱データ（${String(base.generated).slice(0, 10)}）  今の tarkov.dev（PvP）`);
console.log(`新しいタスク ${added.length}${added.length ? ": " + fmt(added) : ""}`);
console.log(`変わったタスク ${changed.length}${changed.length ? ": " + fmt(changed) : ""}`);
console.log(`なくなったタスク ${removed.length}${removed.length ? ": " + fmt(removed) : ""}`);
if(!added.length && !changed.length && !removed.length){ console.log("変化なし → 何も書きません（前回の「変わったタスク」のページはそのまま）"); process.exit(0); }
if(dry){ console.log("（--dry なので書きません）"); process.exit(0); }
fs.writeFileSync(out, JSON.stringify(res, null, 1) + "\n");
console.log("書きました:", path.relative(root, out), "→ 次に node tools/gen-tasks.mjs でページを作る");
