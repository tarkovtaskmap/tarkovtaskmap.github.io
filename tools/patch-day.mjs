// パッチ（ワイプ）の日の作業を 1 回の命令で流す（11/28）。公開（git push）はしない。最後に、公開の前にすることを表示する。
// 使い方（プロジェクトのフォルダで）: node tools/patch-day.mjs [--label 1.4.0] [--force（点検で「直す必要あり」が出ても続ける）] [--no-tests]
//   1. patch-check.mjs   … tarkov.dev の最新データと、手で持っている表・同梱データを比べる（直す必要があれば、ここで止まる）
//   2. gen-changes.mjs   … 公開中の同梱データと比べて「変わったタスク」を tools/changes.json に書く（変化が無ければ書かない）
//   3. gen-snapshot.mjs  … 同梱データ（データが取れないときの予備）を新しくする
//   4. gen-tasks.mjs     … タスクのページ・マップ別・納品アイテム・変わったタスク・サイトマップを作り直す
//   5. gen-en.mjs        … 言語別の入口ページを作り直す
//   6. checks/run-all.mjs … 全部の確認テスト（手元だけにある。数分かかる）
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
step(4, "タスクのページを作り直す", "tools/gen-tasks.mjs");
step(5, "言語別の入口ページを作り直す", "tools/gen-en.mjs");
const runAll = path.join(root, "checks", "run-all.mjs");
if(noTests) console.log("\n（--no-tests なので確認テストは飛ばしました）");
else if(fs.existsSync(runAll)) step(6, "全部の確認テスト（数分かかります）", "checks/run-all.mjs");
else console.log("\n（checks/ が無いので確認テストは飛ばしました）");

const chg = fs.existsSync(path.join(root, "tools", "changes.json")) ? JSON.parse(fs.readFileSync(path.join(root, "tools", "changes.json"), "utf8")) : null;
console.log(`\n==================== できました（${Math.round((Date.now() - t0) / 1000)} 秒）。まだ公開していません`);
if(chg) console.log(`変わったタスク: 新 ${chg.added.length}・変更 ${chg.changed.length}・削除 ${chg.removed.length}（${chg.label || "ラベルなし"}）→ /ja/tasks/changes/ と /tasks/changes/`);
console.log(`公開の前にすること:
  - 必要ならツールの「お知らせ」（NEWS）を 10 言語で足す（日付は公開の日。足したら gen-en.mjs をもう一度）
  - 「公開」と言われたら: git add -A index.html lang-*.js en de es pt pl ru tr ko zh sitemap.xml tasks ja data-snapshot.js data-snapshot-pve.js tools
    → 本名などが入っていないか確かめて commit・push → node checks/run-all.mjs --live → node tools/indexnow.mjs`);
