// パッチ（ワイプ）の日の作業を 1 回の命令で流す（11/28）。公開（git push）はしない。最後に、公開の前にすることを表示する。
// 使い方（プロジェクトのフォルダで）: node tools/patch-day.mjs [--label 1.4.0] [--force（点検で「直す必要あり」が出ても続ける）] [--no-tests]
//   1. patch-check.mjs   … tarkov.dev の最新データと、手で持っている表・同梱データを比べる（直す必要があれば、ここで止まる）
//   2. gen-changes.mjs   … 公開中の同梱データと比べて「変わったタスク」を tools/changes.json に書く（変化が無ければ書かない）
//   3. gen-snapshot.mjs  … 同梱データ（データが取れないときの予備）を新しくする
//   4. gen-keys.mjs      … 鍵の名前（英語・日本語）と読み仮名の表（index.html の KEY_TABLE）と、アイテムの日本語名の表（ITEM_JA）を作り直す。増えた鍵の読みを一覧で出す（11/29〜 鍵の場所）
//  4b. gen-story-pins.mjs … ストーリーの目標の場所の表（STORY_PINS）を作り直す。マップが増えたとき（Icebreaker など）もここで入る（12/1〜）
//  4c. gen-story-l10n.mjs … ストーリーの目標の説明の訳のファイル（story-l10n/）を作り直す。訳の無い文を一覧で出す（12/3〜）
//   5. gen-tasks.mjs     … タスクのページ・マップ別・納品アイテム・変わったタスク・サイトマップを作り直す
//   6. gen-en.mjs        … 言語別の入口ページを作り直す
//   7. checks/run-all.mjs … 全部の確認テスト（手元だけにある。数分かかる）
import { spawnSync } from "child_process"; import fs from "fs"; import path from "path";
import { root } from "./fetch-lib.mjs";

const argv = process.argv.slice(2);
const arg = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const label = arg("--label") || "", force = argv.includes("--force"), noTests = argv.includes("--no-tests");
const t0 = Date.now();
function step(n, title, file, args = [], { capture = false, allowFail = false } = {}){
  console.log(`\n==================== ${n}. ${title}`);
  const r = spawnSync(process.execPath, [path.join(root, file), ...args], { cwd: root, encoding: "utf8", stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit", maxBuffer: 64 << 20 });
  if(capture) process.stdout.write(r.stdout || "");
  if(r.status !== 0 && !allowFail){ console.log(`\n★ ${n}. で止まりました（${file} が失敗）。上のメッセージを見てください。`); process.exit(1); }
  return r.stdout || "";
}

const pc = step(1, "パッチの点検", "tools/patch-check.mjs", [], { capture: true, allowFail: true });   // 直す必要があると 1 で終わるので、下で件数を見て決める
if(!/## 直す必要あり（\d+ 件）/.test(pc)){ console.log("\n★ 1. の点検が最後まで動きませんでした。上のメッセージを見てください。"); process.exit(1); }
const must = +((pc.match(/## 直す必要あり（(\d+) 件）/) || [])[1] || 0);
if(must && !force){
  console.log(`\n★ 直す必要あり ${must} 件。手で持っている表（EXIT_COND など）を先に直してから、もう一度実行してください。`);
  console.log("  （直さずに先へ進めるときは --force を付ける。データの更新だけ先に出したいときなど）");
  process.exit(1);
}
step(2, "変わったタスクを調べる", "tools/gen-changes.mjs", label ? ["--label", label] : []);
step(3, "同梱データを新しくする", "tools/gen-snapshot.mjs");
// 鍵の表: 読み仮名の道具（checks の kuromoji）が無くても先へ進む（表は前のまま。新しい鍵も英語名では探せる）
const gk = spawnSync(process.execPath, [path.join(root, "tools/gen-keys.mjs")], { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 });
console.log("\n==================== 4. 鍵の表（名前・読み仮名）とアイテムの日本語名の表を作り直す");
process.stdout.write(gk.stdout || ""); if(gk.status !== 0) console.log("★ 鍵の表を作り直せませんでした（前の表のまま進めます）。\n" + (gk.stderr || "").slice(0, 400));
const keyNews = /## (増えた|変わった)鍵/.test(gk.stdout || "");
// ストーリーの場所の表: 同梱データの章・目標と合っているかも確かめる（合わなければ表は前のまま。12/1〜）
const gs = spawnSync(process.execPath, [path.join(root, "tools/gen-story-pins.mjs")], { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 });
console.log("\n==================== 4b. ストーリーの目標の場所の表を作り直す");
process.stdout.write(gs.stdout || ""); if(gs.status !== 0) console.log("★ ストーリーの場所の表を作り直せませんでした（前の表のまま進めます。tools/story-fix.json を直す）。\n" +(gs.stderr || "").slice(0, 800));
// ストーリーの説明の訳: 新しい目標や英語が変わった目標は「訳の無い文」に出る（その文は英語のまま出る。tools/story-l10n/<言語>.json に訳を足してもう一度。12/3〜）
const gl = spawnSync(process.execPath, [path.join(root, "tools/gen-story-l10n.mjs")], { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 });
console.log("\n==================== 4c. ストーリーの説明の訳のファイルを作り直す");
process.stdout.write(gl.stdout || ""); if(gl.status !== 0) console.log("★ ストーリーの説明の訳のファイルを作り直せませんでした（前のまま進めます）。\n" + (gl.stderr || "").slice(0, 400));
const storyTlMiss = /訳の無い文が合わせて/.test(gl.stdout || "");
step(5, "タスクのページを作り直す", "tools/gen-tasks.mjs");
step(6, "言語別の入口ページを作り直す", "tools/gen-en.mjs");
const runAll = path.join(root, "checks", "run-all.mjs");
if(noTests) console.log("\n（--no-tests なので確認テストは飛ばしました）");
else if(fs.existsSync(runAll)) step(7, "全部の確認テスト（数分かかります）", "checks/run-all.mjs");
else console.log("\n（checks/ が無いので確認テストは飛ばしました）");

const chg = fs.existsSync(path.join(root, "tools", "changes.json")) ? JSON.parse(fs.readFileSync(path.join(root, "tools", "changes.json"), "utf8")) : null;
console.log(`\n==================== できました（${Math.round((Date.now() - t0) / 1000)} 秒）。まだ公開していません`);
if(chg) console.log(`変わったタスク: 新 ${chg.added.length}・変更 ${chg.changed.length}・削除 ${chg.removed.length}（${chg.label || "ラベルなし"}）→ /ja/tasks/changes/ と /tasks/changes/`);
if(storyTlMiss) console.log("ストーリーの説明: 訳の無い文がある（上の 4c. の一覧。tools/story-l10n/<言語>.json に足して gen-story-l10n.mjs をもう一度。足すまでは英語のまま出る）");
if(keyNews) console.log("鍵の表: 増えた・変わった鍵の読み仮名を、上の 4. の一覧で確かめる（外れていたら tools/key-yomi.json の fix に足して gen-keys.mjs をもう一度）");
console.log(`公開の前にすること:
  - 必要ならツールの「お知らせ」（NEWS）を 10 言語で足す（日付は公開の日。足したら gen-en.mjs をもう一度）
  - 「公開」と言われたら: git add -A index.html lang-*.js en de es pt pl ru tr ko zh sitemap.xml tasks ja data-snapshot.js data-snapshot-pve.js tools story-l10n
    → 本名などが入っていないか確かめて commit・push → node checks/run-all.mjs --live → node tools/indexnow.mjs`);
