// IndexNow で Bing などの検索エンジンに、前回知らせたあとに中身が変わったページだけを知らせる（12/10〜）。
// 前は公開のたびに sitemap.xml の全ページ（約 1,000）を送っていた。Bing は「変わったページだけを送る」よう案内している。
// 使い方: 公開してサイトに反映されたあとで node tools/indexnow.mjs
//   --dry … 送らずに、送るページの一覧だけ出す　/　--all … 全ページを送る（ふだんは使わない）
//   ※ 鍵ファイル c8ca00885022cc45b9a11a147859ea66.txt をサイトの一番上に置いておくこと
// 前回送ったときのコミットは checks/indexnow-last.txt に覚える（checks/ は公開しないフォルダ）。無いときは直前のコミットからの変更を送る
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KEY = "c8ca00885022cc45b9a11a147859ea66";
const HOST = "tarkovtaskmap.github.io";
const LAST = path.join(root, "checks", "indexnow-last.txt");
const DRY = process.argv.includes("--dry"), ALL = process.argv.includes("--all");
const git = (...a) => execFileSync("git", ["-c", "core.quotepath=off", ...a], { cwd: root, encoding: "utf8" }).trim();

const inSitemap = new Set([...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
const head = git("rev-parse", "HEAD");
// 公開（push）済みか: 手元の最新コミットが origin/main と同じでなければ、まだサイトに無いので送らない
if (!DRY && head !== git("rev-parse", "origin/main")) { console.error("まだ公開（push）していないコミットがあります。公開してから実行してください"); process.exit(1); }

let urls = [], base = "";
if (ALL) urls = [...inSitemap];
else {
  base = fs.existsSync(LAST) ? fs.readFileSync(LAST, "utf8").trim() : git("rev-parse", "HEAD~1");
  // ページ（…/index.html）の追加・変更・削除だけを拾う。削除したページも「無くなった」と知らせる
  const lines = git("diff", "--name-status", `${base}..${head}`).split("\n").filter(Boolean);
  const toUrl = f => `https://${HOST}/` + (f === "index.html" ? "" : f.replace(/index\.html$/, ""));
  for (const ln of lines) {
    const [st, ...ps] = ln.split("\t"), f = ps[ps.length - 1];
    if (!/(^|\/)index\.html$/.test(f)) continue;
    const u = toUrl(f);
    if (st.startsWith("D") || inSitemap.has(u)) urls.push(u);
  }
  urls = [...new Set(urls)];
}
console.log(ALL ? `全ページ ${urls.length} 件` : `前回（${base.slice(0, 8)}）から変わったページ ${urls.length} 件`);
for (const u of urls.slice(0, 15)) console.log("  " + u);
if (urls.length > 15) console.log(`  …ほか ${urls.length - 15} 件`);
if (DRY) process.exit(0);
if (!urls.length) { fs.writeFileSync(LAST, head + "\n"); console.log("変わったページは無いので送りません"); process.exit(0); }

// 鍵ファイルが公開サイトで読めるか先に確かめる（読めないと送信が無効になる）
const k = await fetch(`https://${HOST}/${KEY}.txt`, { cache: "no-store" });
if (!k.ok || (await k.text()).trim() !== KEY) { console.error("鍵ファイルがまだサイトにありません（公開後に実行してください）"); process.exit(1); }
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow に ${urls.length} URL を送信: HTTP ${r.status} ${r.statusText}`, (await r.text()).slice(0, 200));
if (r.ok) fs.writeFileSync(LAST, head + "\n");
