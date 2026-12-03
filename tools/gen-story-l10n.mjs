// ストーリーの目標の説明（英語）の訳を、言語ごとのファイル story-l10n/<言語>.js に書き出す（12/3〜）
// 使い方（ツールのフォルダで）: node tools/gen-story-l10n.mjs        … 書き出す
//                              node tools/gen-story-l10n.mjs --dry  … 訳の足りない文を見るだけ
// - 訳の元: tools/story-l10n/<言語>.json … { "英語の文": "訳", … }。英語の文そのものを鍵にする
//   （パッチで英語の文が変わった目標は、古い訳を出さずに英語のまま出る。下の「訳の無い文」に出るので、訳を足してもう一度流す）
// - ストーリーの目標の一覧: 同梱データ data-snapshot.js・data-snapshot-pve.js のストーリー章
// - 吹き出しの説明（tools/story-fix.json の hint）も訳す。日本語は hint の 2 つ目をそのまま使う
// - ゲームの公式の訳は公開されていない（tarkov.dev にも無い）ので、このツールで訳したもの。
//   名前（トレーダー・マップ・アイテム・スキル）は tarkov.dev にある各言語のゲームの表記にそろえた
// - 出力は画面の言語のものだけをページが後から読む（index.html の loadStoryL10n）。英語の画面は読まない
import fs from "fs"; import path from "path";
import { root, loadSnapshot } from "./fetch-lib.mjs";

const DRY = process.argv.includes("--dry");
const LANGS = ["ja", "de", "es", "pt", "pl", "ru", "tr", "ko", "zh"];
const SRC = path.join(root, "tools", "story-l10n"), OUT = path.join(root, "story-l10n");

const need = new Set();   // 訳の要る英語の文
for (const f of ["data-snapshot.js", "data-snapshot-pve.js"]){
  const p = path.join(root, f); if (!fs.existsSync(p)) continue;
  const s = loadSnapshot(p), st = (s.data || s).story;
  if (!st) continue;
  for (const c of st.chapters) for (const o of c.objectives) if (o.text) need.add(o.text);
  for (const k in (st.taskReqs || {})) for (const r of st.taskReqs[k]) if (r.text) need.add(r.text);
}
if (need.size < 300) throw new Error("ストーリーの目標が " + need.size + " 文しかありません（同梱データがおかしい）。書き出しません");
const fix = JSON.parse(fs.readFileSync(path.join(root, "tools", "story-fix.json"), "utf8"));
const hints = Object.values(fix.hint || {});
for (const h of hints) need.add(h[0]);

let bad = 0;
if (!DRY) fs.mkdirSync(OUT, { recursive: true });
for (const lang of LANGS){
  const p = path.join(SRC, lang + ".json");
  const src = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
  if (lang === "ja") for (const h of hints) if (!src[h[0]] && h[1]) src[h[0]] = h[1];
  const out = {}, miss = [];
  for (const s of need){ if (src[s]) out[s] = src[s]; else miss.push(s); }
  const unused = Object.keys(src).filter(s => !need.has(s)).length;
  console.log(`${lang}: 訳あり ${Object.keys(out).length} / ${need.size}` + (unused ? `（今は使わない訳 ${unused}）` : ""));
  if (miss.length){ bad += miss.length; console.log("  ★ 訳の無い文（英語のまま出ます。tools/story-l10n/" + lang + ".json に足す）:\n    " + miss.slice(0, 30).join("\n    ") + (miss.length > 30 ? `\n    … ほか ${miss.length - 30} 文` : "")); }
  if (DRY) continue;
  const js = `/* ストーリーの目標の説明の訳（${lang}）。tools/gen-story-l10n.mjs が tools/story-l10n/${lang}.json から作る。手で直さない */\n` +
             `window.__STORY_L10N__ = ${JSON.stringify(out)};\n`;
  const op = path.join(OUT, lang + ".js");
  if (!fs.existsSync(op) || fs.readFileSync(op, "utf8") !== js){ fs.writeFileSync(op, js, "utf8"); console.log(`  → story-l10n/${lang}.js を書きました（${(Buffer.byteLength(js) / 1024).toFixed(1)}KB）`); }
}
if (bad) console.log(`\n訳の無い文が合わせて ${bad} あります（その文は英語のまま出ます）`);
else console.log("\nすべての言語で、すべての文に訳があります");
