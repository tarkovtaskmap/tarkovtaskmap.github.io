/* 简体中文界面文字。任务名、物品名、地图名、撤离点名等游戏内名称来自 tarkov.dev 的中文翻译（与游戏内一致）。
   界面文字由开发者借助机器翻译制作，如有不自然之处，欢迎通过「反馈」告知。缺少的文字会以英文显示。 */
window.__STR_ZH__ = {
  appTitle:"塔科夫 任务地图",
  refresh:"更新数据", traderAll:"▼ 商人（全部）", mapAll:"▼ 地图（全部）",
  followCurrentMap:"【跟随当前显示的地图】", searchPlaceholder:"搜索任务名…",
  clearSel:"取消选择", kappaOnly:"仅 Kappa ★", lvLabel:"Lv", showDone:"显示已完成",
  supportLink:"☕ 在 Ko-fi 上支持本工具", supportBtn:"☕ 赞助 (Tip)",
  supportBtnTitle:"感谢使用！本工具今后也会一直免费。如果对你有帮助，欢迎在 Ko-fi 上支持我们（完全自愿，量力而行）。",
  supportBtnSub:"感谢使用（自愿）",
  layersSection:"显示图层·分享", optTransit:"传送点（地图间移动）",
  hintExitBelow:"※ 撤离点请在上方的「撤离点」栏中选择", optHazard:"危险区域", optLock:"上锁的门",
  optSwitch:"开关", optBoss:"Boss", optSpawn:"刷新点", optIcons:"图标",
  optLoot:"物资点", loot_safe:"保险箱", loot_pc:"电脑", loot_jacket:"夹克", loot_weapon:"武器和弹药箱", loot_med:"医疗", loot_stash:"藏匿点", loot_tool:"工具箱", loot_cash:"收银机", loot_body:"尸体", loot_other:"包、箱子等", lootHint:"以彩色圆点显示。点击圆点可查看容器名称（数据：tarkov.dev，内容每局不同）。",
  optRoute:"路线编号（①②③…）", shareCreateBtn:"生成分享链接", shareLoadBtn:"读取代码",
  exitSection:"撤离点", hintFactionSelect:"选择本局的出击类型", showAll:"全部显示", hideAll:"全部隐藏",
  exitHint:(shown,total)=>`正在显示 ${shown} / ${total} 个撤离点`, noExitData:"这张地图没有撤离点数据",
  brightHead:"亮度·对比度", brightToggleTitle:"展开 / 收起（最小化）",
  brightness:"亮度", brightnessTitle:"地图亮度", contrast:"对比度", contrastTitle:"地图对比度",
  reset:"重置", raidStart:"开始战局",
  guideTitle:"新手指南",
  guideStep1:"在右侧栏 <b>「选择任务」</b> 中，按商人或地图筛选，勾选本局要做的任务。它们会以与地图标记相同的 A·B·C… 圆形编号显示在左侧的「已选择」中。",
  guideStep2:"用上方的标签切换地图。把鼠标移到地图标记上，会显示任务名。",
  guideStep3:"在左侧的 <b>撤离点</b> 栏选择出击类型（PMC/Scav），勾选本局要用的撤离点 → 地图上只显示这些撤离点（绿=PMC / 蓝=Scav / 橙=通用）。",
  guideStep4:"把这个窗口移到副显示器，按 <b>F11</b> 全屏，看起来更方便。",
  guideStep5:"重置（Wipe）后或新增任务时，请点击右侧栏的 <b>更新数据</b>。",
  guideStep6:"进度（已选任务、已完成任务、等级等）会<b>自动保存在此浏览器中</b>。换电脑或清除浏览器数据之前，请用左侧「设置」中的 <b>导出备份</b> 保存。",
  guideM1:"打开右上角的 <b>☰ 菜单</b>，向下滑到 <b>“选择任务”</b>，按商人或地图筛选，勾选本局要做的任务。",
  guideM2:"点击菜单外的暗色区域即可回到地图，所选任务会以标记显示。点击标记可查看任务名。",
  guideM3:"左右滑动上方的标签切换地图。要用的撤离点可在菜单的 <b>撤离点</b> 栏中选择。",
  guideM4:"进度（已选任务、已完成任务等）会<b>自动保存在此浏览器中</b>。",
  taskListLink:"📋 全部任务列表（英文）", featLink:"💡 功能介绍（英文）", taskLinkMissing:"当前模式的数据中没有此任务（请尝试切换 PvP / PvE）。",
  guideStart:"开始使用", loadingInitial:"正在加载数据…",
  multipleOrNone:"多个/无", doneBadge:"✓已完成(自己)", markDoneTitle:"标记完成",
  searchPrefix:mn=>`搜索：${mn}`, searchResults:"搜索结果", noMatch:"无匹配结果", selectedHeader:"已选择",
  filterHint:"在上方按「商人」或「地图」筛选，任务会按名称排序显示。也可以直接搜索任务名。",
  availableNow:"▶ 现在可接取", noQuestsToShow:"没有可显示的任务（请检查筛选条件）",
  labelSep:" ／ ",
  selCount:n=>`已选择 ${n} 个任务`,
  progressDone:(dn,total)=>`已完成 <b>${dn}</b>/${total}`,
  progressKappa:(kapDn,kapAll)=>` · Kappa 所需 <b>${kapDn}</b>/${kapAll}`,
  progressLK:(lkDn,lkAll)=>` · Lightkeeper <b>${lkDn}</b>/${lkAll}`,
  unknownName:"（未知）", kindPMC:"PMC", kindScav:"Scav", kindShared:"通用", sharedGlyph:"通",
  kindCoop:"合作（需两方同时在场）", coopListNote:"🟠 「合作」= 只有 PMC 和 Scav 同时在场时才能使用",
  floorNote:floor=>`※ 这个撤离点在${floor}层（与当前查看的楼层不同）`,
  extractPopup:(name,kind,fac)=>`<b>撤离点：${name}</b><br>类型：${kind}（本局：${fac==="scav"?"Scav":"PMC"}）`,
  transitLabel:"传送点", transitPopup:desc=>`<b>传送点</b><br>${desc}`,
  hazardSniper:"Scav 狙击手射界", hazardMinefield:"雷区", hazardOther:"危险区域",
  dangerousAreaPopup:label=>`<b>${label}</b><br><span style="color:#888">这片区域很危险</span>`,
  lockedDoor:"上锁的门", lockType:"类型", needsPower:"※ 需要通电", lockGlyph:"锁", routeLabel:"路线", routeFloorGo:f=>`显示 ${f}`, routeNeed2:"本地图上有 2 个以上标记时，会按巡回顺序编号（也包括其他楼层的标记）。", floorLabel:"楼层：",
  lockPopup:(type,power)=>`<b>上锁的门</b><br>类型：${type}${power?"<br>※ 需要通电":""}`,
  switchLabel:"开关", switchPopup:name=>`<b>开关</b><br><span style="color:#555">${name}</span>`,
  spawnChanceApprox:pct=>`刷新概率约 ${pct}%`,
  spawnPoint:"刷新点", sideOther:s=>s,
  optionalTag:"（可选）", conditionsLabel:"条件：",
  noCoordHeader:"这张地图上没有坐标（请查看 Wiki）",
  noQuestSelected:"未选择任务",
  legendSniper:"狙击手射界", legendMinefield:"雷区", legendOtherHazard:"其他危险",
  legendLockedDoor:"上锁的门", legendSwitch:"开关", legendBoss:"Boss 刷新点",
  legendPmcSpawn:"PMC 刷新点", legendScavSpawn:"Scav 刷新点", legendRoute:"— — 路线（按编号顺序）",
  legendToggle:open=>`图例 ${open?"▲":"▼"}`,
  legendExitLine:fac=>`撤离点（本局：<b>${fac==="scav"?"Scav":"PMC"}</b>）：<span class="dot" style="background:var(--ok)"></span>PMC&nbsp; <span class="dot" style="background:var(--scav)"></span>Scav&nbsp; <span class="dot" style="background:var(--shared)"></span>合作（需两方同时在场）— 只显示在「撤离点」栏中勾选的撤离点。楼层角标 = 该撤离点位于其他楼层`,
  legendMarkerLine:'<span class="dot" style="background:#888"></span>圆圈=任务目标（字母 A/B..）　📌=你的备注（右键添加；点击图钉可编辑/删除）',
  legendHazardLine:"虚线轮廓=危险区域。进入会有危险",
  legendColorLine:"地图颜色（来自 tarkov.dev）：深灰=室内 / 斜线=楼梯·坡道 / 浅蓝=水域 / 虚线=地图边界",
  legendLhTitle:"地图上的符号（re3mr.com 绘制）",
  legendLhAiScav:"AI Scav 刷新点", legendLhRogues:"Rogue 刷新点", legendLhGoons:"军团（Goons）活动区域",
  legendLhPmcSpawn:"PMC 刷新点", legendLhCache:"藏匿点", legendLhRogueCache:"Rogue 藏匿点",
  legendLhBoss:"Boss（Zryachiy）", legendLhBossGuard:"Boss 护卫", legendLhBtrStop:"BTR 停靠点",
  condClimb:items=>`携带 ${items}（放在物品栏任意位置即可），并脱下防弹衣`,
  condNoBag:"卸下背包（无论大小都不行）",
  condHandIn:item=>`在出口交出 ${item}`,
  condPay:amt=>`支付 ${amt}（每人，最多4人，每局一次）`,
  condFlare:item=>`在信号区发射绿色信号弹（${item}）`,
  condD2:"用指挥部区域的拉杆接通电源，然后按门的按钮",
  condBunker:"用地面的拉杆启动发电机，约4分钟内撤离（注意警报和 Raider）",
  condSaferoom:"在发电站恢复供电，用 Object #11SR keycard 进入并关上门（仅一次）",
  condLabElev:a=>`操作电源面板（${a} 附近）（可能出现 Raider）`,
  condSewage:"用面板排水（约80秒）",
  condLabGate:a=>`使用控制面板（${a}）。有的对局无法启动，会响警报。可用 TerraGroup Labs keycard (Yellow) 提前关闭警报（可选）`,
  condTrainReserve:"对局后半段（剩余约20〜10分钟）到达，停靠约7分半",
  condTrain:"到点才会到达、只停靠一小段时间的列车",
  condWayUp:"对局开始15分钟后开放",
  condVexLh:"费用待确认。并非每局都有车。位置根据地图图片手动标注",
  tcondLabCard:"需要 1 张 TerraGroup Labs access keycard（一次性）",
  tcondLabrys:"需要 Labrys access keycard（Resort 西楼地下的门）",
  tcondTerminal:"仅限游戏内 21:00–6:00。还需要剧情进度和入场钥匙卡（会消耗）",
  tcondSudak:"需要 1 个 Sudak-Tudak marine repair kit（一次性）",
  transitTo:d=>`传送点 → ${d}`,
  transitRules:"・对局开始 1 分钟后可用<br>・使用后其他撤离点全部失效<br>・在区域内停留 20 秒即转移（离开则重置为 30 秒）",
  transitGo:d=>`打开 ${d} 地图`,
  transitUnsupported:"本工具暂不支持该目的地地图",
  condLbl:k=>({climb:"RR+绳", nobag:"禁背包", item:"交出物品", card:"钥匙卡", tool:"工具", flare:"信号弹", pay:"付费", power:"电源/操作", timer:"限时"})[k],
  condNoArmorRow:"脱下防弹衣", condNoBagRow:"卸下背包", condFlareRow:"在信号区内发射（仅限绿色）", condPopupHead:"条件",
  exitCondNote:"带标记的撤离点和传送点有使用条件（鼠标悬停查看）。只勾选要用的，所需物品会出现在「战前清单」中。",
  prepExit:"🚪 所用撤离点和传送点的条件",
  legendCondLine:"撤离点或传送点标记左上角的符号＝有条件（点击查看）：",
  prereqLabel:"前置任务：", nextLabel:"后续任务：", andMore:" 等",
  shareCopiedAlert:"分享链接已复制。请发给你的朋友。",
  sharePromptCopy:"请复制这个分享链接，发给你的朋友：",
  sharePromptLoad:"请粘贴分享代码（#s= 之后的部分）或完整链接：",
  shareLoadedAlert:"已读取分享数据。",
  shareLoadFailedAlert:msg=>`读取失败：${msg}`,
  ttBtn:"导入 TarkovTracker", ttTitle:"导入 TarkovTracker 的进度",
  ttHow:"<ol><li>打开<a href='https://tarkovtracker.org/settings#backup-restore' target='_blank' rel='noopener'>TarkovTracker 的备份页面</a>，点击“<b>导出进度备份</b>”保存文件</li><li>在下方选择该文件，或粘贴其内容</li></ol>可以应用已完成/已失败的任务、已完成的目标和你的等级。",
  ttPrivacy:"🔒 文件只在此浏览器内处理，不会发送到任何地方。",
  ttPasteLabel:"或粘贴 JSON 内容：",
  ttErrJson:"无法作为 JSON 读取。请确认这是备份文件。",
  ttErrFormat:"这不是 TarkovTracker 的备份文件。",
  ttErrEmpty:"没有找到可导入的进度数据。",
  modeLabel:"游戏模式", modePvp:"PvP", modePve:"PvE", modeSeasonal:"赛季",
  modeHintPvp:"普通 PvP 角色。进度（已完成任务、等级等）按模式分别保存。",
  modeHintPve:"PvE 角色。切换为 PvE 专属的任务、撤离点和 Boss 数据（进度与 PvP 分开保存）。",
  modeHintSeasonal:"赛季 PvP 角色（每个赛季重置）。普通任务使用与 PvP 相同的数据；赛季限定的 Kord Breach 任务尚未支持。进度分开保存。",
  ttTarget:(n,cur)=>cur ? `导入到：<b>${n}</b>（当前显示的模式）` : `导入到：<b>${n}</b>（与当前显示的模式不同，切换后生效）`,
  ttOtherMode:(n)=>`已保存到「${n}」模式。用上方的模式按钮切换到 ${n} 即可查看。`,
  ttEmptyProfile:"这个来源里没有进度。请在上方「导入模式」中选择有进度的模式。",
  menuBtn:"☰ 菜单", closeMenu:"关闭",
  jumpTitle:"在地图上显示（选中该任务，并跳到对应地图和楼层的标记处）", jumpNoPins:"没有可显示的标记（没有坐标，或已完成）",
  helpBtn:"帮助", helpTitle:"使用方法", helpClose:"关闭",
  fbLink:"💬 发送反馈 / 建议", fbSub:"欢迎提出想法和报告错误（可匿名）", fbBtn:"反馈 / 错误报告", fbTitle:"反馈 / 错误报告",
  fbIntro:"欢迎告诉我们想要的功能、不便之处或错误。你发送的内容<b>只有开发者能看到</b>（不会原样公开）。对于建议，我们会在下方「📮 对建议的回复」中以简短摘要回复。无需登录、姓名或邮箱。请不要填写个人信息。",
  fbTypeIdea:"💡 功能建议", fbTypeBug:"🐞 错误", fbTypeOther:"💬 其他", fbTypeTr:"🌐 翻译修正", fbMsgPhTr:"例如：“○○”改成“△△”更自然（如能注明出现在哪个界面就更好了）", installBtn:"📲 安装为应用", installTip:"在没有地址栏的独立窗口中打开，放在第二块显示器上很方便（Chrome / Edge）", installDone:"已安装。可以从桌面或开始菜单打开。",
  fbMsgLabel:"内容", fbMsgPh:"例：任务 X 的标记位置不对 / 希望增加……功能",
  fbInfoLabel:"一并发送的信息（可查看）",
  fbCopy:"复制文本", fbSend:"发送", fbCopied:"已复制。", fbEmpty:"请输入内容。",
  fbSent:"已发送。感谢你的反馈！", fbSending:"发送中…", fbWait:"请稍等片刻再发送下一条。", fbSendErr:"发送失败。请检查网络，或使用下方的「直接打开表单」。", fbDirect:"直接打开表单",
  guideMore:"随时可以通过侧栏顶部的「帮助」按钮查看详细说明。",
  helpBody:`
<details open><summary>1. 快速开始</summary><div><ol>
<li>把左上角的<b>游戏模式</b>（PvP / PvE / 赛季）设为你正在玩的模式。</li>
<li>在侧栏中按<b>商人</b>或<b>地图</b>筛选，勾选<b>本局要做的任务</b>。</li>
<li>用上方标签切换地图。已选任务的目标会以<b>标记</b>显示。把鼠标移到标记上，可看到说明、条件、前置任务和后续任务。</li>
<li>在<b>撤离点</b>栏中勾选你要使用的撤离点（→ 5.）。</li>
<li>把窗口移到副显示器，按 <span class="k">F11</span> 全屏。</li>
</ol></div></details>

<details><summary>2. 游戏模式（PvP / PvE / 赛季）</summary><div>
<p>每个模式在游戏中是独立的角色，所以本工具会<b>按模式分别保存进度</b>（已完成/已失败的任务、等级、已选任务、撤离点选择）。切换模式会重新加载页面。</p>
<ul>
<li><b>PvP</b>：普通 PvP 角色。</li>
<li><b>PvE</b>：切换为 PvE 专属的任务（[PVE ZONE]）、撤离点、Boss 和刷新点。</li>
<li><b>赛季</b>：赛季（会重置）角色。没有单独的数据源，所以普通任务使用 PvP 数据。<b>赛季限定的 Kord Breach 任务尚未支持</b>。</li>
</ul></div></details>

<details><summary>3. 看懂地图</summary><div><ul>
<li><b>楼层按钮</b>（地图上方）：在多层地图上切换楼层。查看上层时，1 层会淡淡地画在下面作为参照。按钮上的数字是该楼层上你已选标记的数量。<span class="allfloors-help">打开按钮右侧的「显示所有楼层的标记」，其他楼层的目标也会以淡色并带「2F」之类的标签显示（点击可切换到该楼层）。</span></li>
<li><b>标记的颜色和字母</b>：每个任务都有一种颜色和一个字母（A、B、C…），与任务列表中的字母对应。</li>
<li><b>📍 按钮</b>（每个任务行上）：选中该任务，必要时切换到对应的地图和楼层，并把地图移到它的标记处（标记周围会闪出一圈光环）。</li>
<li><b>图例</b>：左下角的「图例 ▼」会说明各种符号和颜色。</li>
<li><b>图层</b>：在「显示图层·分享」中，可开关传送点、危险区域、上锁的门、开关、Boss、刷新点和物资点（保险箱、电脑、夹克等）。</li>
<li><b>路线编号</b>：开启后，标记会按最短路线顺序标上 ①②③…，并用线连起来。本地图上有 2 个以上标记时才会编号；其他楼层的标记也会加入（半透明并带“2F”等标签，点击可切换到该楼层）。巡回顺序也会显示在图例中。</li>
<li><b>自定义标记</b>：在地图上<b>右键</b>可添加带备注的标记（点击标记可编辑/删除）。</li>
<li><b>亮度 / 对比度</b>：地图左上角的滑块。</li>
<li><b>🔑 钥匙位置</b>（左侧）：按名称或编号搜索并选择钥匙，它能打开的每扇门都会出现 🔑 标记（地图和楼层会自动切换）。钥匙数量不限，也会计入路线编号。也可以从「上锁的门」标记，或战前清单中钥匙旁的 🔑 选择。</li>
<li class="pos-help"><b>📍 我的位置</b>（地图左上角）：在战局中用游戏截图（PrtSc），工具会从文件名读取你的位置和朝向，在当前地图上显示箭头。选好一次截图文件夹（文档 → Escape from Tarkov → Screenshots）后，每次截图都会自动更新（Chrome、Edge 等）。图片不会上传到任何地方。 如果按 PrtSc 会打开 Windows 截图工具，请把游戏的截图键改成 F11 等（见 📍 窗口里的截图注意事项）。</li>
</ul></div></details>

<details><summary>4. 任务列表的标记与完成</summary><div><ul>
<li><span class="k">★</span> … Kappa 容器所需的任务。「仅 Kappa ★」可只显示这些任务。</li>
<li><b>A / B / C 角标</b>：左上「已选择」中的每个任务，都有与它在地图上的标记相同颜色和字母的角标。对照角标，或把鼠标移到标记上看任务名即可。</li>
<li><b>放大地图</b>：点击左上的「◀ 放大地图」可收起整个左侧面板，让地图占满屏幕。收起后，点地图左上角的 <b>▶</b> 可重新打开（下次会记住）。</li>
<li><b>两列布局</b>：左列是「已选择 → 战前清单 → 撤离点 → 剧情 → 设置」，右列是「选择任务」（筛选与搜索 → 任务列表）。可以只收起右列（收起后，地图上方的「🗂 选择任务」可重新打开）。窄屏幕上会变成一列。</li>
<li><b>按地图汇总</b>：在已选任务下方，每张地图会显示任务数和目标数。目标最多的地图会标上「推荐」；点击某一行可切换到该地图。还会列出可接取任务最多的地图（输入等级或已完成任务后显示）。每个地图标签上的数字是已选任务在该地图上的目标数（包含没有坐标的目标）。</li>
<li><span class="k">○ / ✓</span> … 点击可将任务标记为完成 / 撤销。已完成的任务会自动从列表中隐藏；「显示已完成」可以把它们找回来。</li>
<li class="objdone-help">单个目标<b>完成</b> … 点击目标标记，再点「✓ 此目标已完成」：只有该目标变为完成，标记消失，并从突袭前清单中移除（适合跨两张地图的任务）。要撤销，请打开「显示已完成」，在标记中点「↩ 标记为未完成」。</li>
<li><span class="k">⚠</span> … 有失败条件的任务（鼠标悬停，或选中该任务即可查看）。其中包括按名称列出的<b>互斥任务</b>（完成其中一个会导致另一个失败）。</li>
<li><span class="k">✗ 已错过</span> … 你已完成了它的互斥任务，所以这个任务再也无法接取。会从列表和「现在可接取」中隐藏。</li>
<li><span class="k">✗ 已失败</span> … 已失败的任务（由 TarkovTracker 导入设置）。会从列表和「现在可接取」中隐藏。</li>
<li>在 <b>Lv</b> 中输入你的等级，「<b>▶ 现在可接取</b>」会列出前置任务已完成、且满足等级要求的任务。</li>
<li>合作游玩时，<b>你自己选择的</b>或<b>通过分享链接收到的</b>任务，即使已完成也会保持显示，并带有「✓ 已完成」角标。</li>
</ul></div></details>

<details><summary>5. 选择撤离点</summary><div>
<p>在「撤离点」栏中，先选择 <b>PMC 或 Scav</b>，再勾选你要使用的撤离点 —— 地图上<b>只显示勾选的</b>。有「全部显示 / 全部隐藏」按钮。颜色：绿 = PMC，蓝 = Scav，橙 = 通用。PvE 模式下显示 PvE 的撤离点。<span class="exnames-help">打开「在地图上显示名称」后，名称会一直显示在标记旁边。</span></p>
<p><b>有使用条件的撤离点</b>会在地图标记的左上角和列表中显示符号（🧗 Red Rebel ice pick＋Paracord、不能穿防弹衣 / 🎒 禁背包 / 📜 交出物品 / 💳 钥匙卡 / 🎆 绿色信号弹 / 💰 付费 / ⚡ 电源・操作 / ⏱️ 限时）。鼠标悬停（手机上点击）即可查看详情。只勾选要用的撤离点，所需物品会出现在「战前清单」的「🚪 所用撤离点的条件」中。金额和要交出的物品来自 tarkov.dev 的数据，其他条件只手动收录已确认的信息。</p>
<p><b>传送点</b>（紫色 T）默认显示（可在「显示图层」中关闭）。点击可查看目的地、条件、使用要点，以及「打开目的地地图」按钮。需要钥匙卡或道具的传送点也会显示相同符号（💳 / 🔧 / ⏱️）。传送点也列在「撤离点」栏的最后，只勾选要用的，所需钥匙卡或道具会出现在「战前清单」中。</p>
</div></details>

<details><summary>6. 战前检查</summary><div>
<p>「战前清单」面板会列出已选任务需要的东西。每行的复选框会被保存（「重置」可清除）。</p>
<ul><li>🔑 要带的钥匙 / 📤 要带的或要放置的物品 / 📥 要在战局中找到的物品（FiR = 必须在战局中找到） / 🎯 武器与装备要求（要使用的武器、必需的配件、要穿戴的装备 —— 数量多时，悬停可看完整列表）</li></ul>
<p>点击标题栏的<b>「全部地图」</b>，可以把已选任务在所有地图上需要的东西合并成一张清单（数量会累加，每个物品会显示对应的地图）。「本图」可切换回来。</p>
<p>地图上方的<b>战局计时器</b>会倒数该地图的时间限制（剩 5 分钟变黄，剩 2 分钟变红）。</p>
</div></details>

<details><summary>7. 剧情章节</summary><div>
<p>除了商人任务，还有<b>剧情章节的目标清单</b>（Tour / Falling Skies / Batya / The Unheard / Blue Fire / They Are Already Here / Accidental Witness / The Labyrinth / The Ticket / Boreas）。在侧栏中打开<b>「剧情」</b>即可查看每个章节的目标。</p>
<ul>
<li>勾选目标即可记录进度（按模式分别保存）。还有「完成全部主线目标」和「全部清除」按钮。</li>
<li>点击章节的 <b>📍</b>，会在地图上显示该章节未完成目标的位置（方形 📖 标记和同色的范围）。点击目标旁的<b>地图名</b>可跳到该位置。点击标记可查看目标，点 <b>✓</b> 标为完成。没有固定地点的目标、Icebreaker，以及少数无法确认的位置不会显示。说明文字由本工具从英文翻译而来（可能与游戏内的措辞不同）。将鼠标悬停在说明上可查看英文原文。</li>
<li>需要某个剧情目标的商人任务会带有 <span class="k">📖</span> 标记（未满足的会列出所需条件；满足后显示 ✓）。</li>
<li>TarkovTracker 导入也会应用章节的完成情况。</li>
</ul></div></details>

<details><summary>8. 导入 TarkovTracker</summary><div>
<p>适合已经在 TarkovTracker 上记录进度的人：一次性应用已完成任务、已失败任务、已完成目标和你的等级。</p>
<ol>
<li>打开<a href="https://tarkovtracker.org/settings#backup-restore" target="_blank" rel="noopener">TarkovTracker 的备份页面</a>，点击“<b>导出进度备份</b>”保存 <b>.json</b> 文件。</li>
<li>在这里打开「显示图层·分享」，点击<b>导入 TarkovTracker</b>并选择该文件（或粘贴其内容）。</li>
<li>确认摘要后点击<b>导入</b>。可以选择「仅添加 / 覆盖」，导入后可立即撤销。</li>
</ol>
<p>文件只在你的浏览器内处理，不会发送到任何地方。它会保存到你在文件中所选<b>档案对应的模式</b>（PvE 的进度会保存到 PvE；如果与当前显示的模式不同，切换后生效）。如果你不使用 TarkovTracker，可以忽略 —— 也可以用 ○/✓ 手动记录完成情况。</p>
</div></details>

<details><summary>9. 分享链接</summary><div>
<p>「生成分享链接」会把当前状态（模式、已选任务、完成情况、等级、自定义标记、地图、撤离点选择）复制为一个 URL。朋友打开它，或粘贴到「读取代码」中，就能得到相同的状态。已失败的任务和已完成的目标不会被分享。</p>
<p><b>分享到 𝕏</b>：用已选任务（地图名和数量）生成一条 X 帖子。发布前可以随意修改文字。</p>
<p><b>📺 直播叠加层</b>：可以叠加到 OBS 等直播画面上的透明画面，只显示当前地图上已选任务的目标。按照弹出窗口中的步骤，把 URL 粘贴到 OBS 的“浏览器”来源即可。在同一浏览器中以单独窗口打开时，每次更改选择都会自动更新。</p>
</div></details>

<details><summary>10. 更新数据与故障排除</summary><div><ul>
<li><b>备份</b>：你的进度（已选任务、已完成任务、等级、勾选项、自定义标记等）只保存在此浏览器内。在清除浏览器数据之前，或换到另一台电脑时，请用「显示图层·分享」下的<b>导出备份</b>保存为文件，然后在新的地方点击<b>导入备份</b>（会用文件内容替换当前数据）。如果你有进度但已超过 30 天没有备份，左列顶部会出现一条小提示（点「稍后」会隐藏 14 天）。</li>
<li><b>更新数据</b>：重置（Wipe）后或新增任务时点击它。会更新任务、撤离点、Boss 刷新点等（大约每天也会自动更新一次）。</li>
<li><b>🔄 Wipe 后清空进度</b>：重置（Wipe）后从头开始时点击它。一次清空当前模式的已完成任务、等级、已选择的任务等（可以选择要清空的内容）。7 天内可以撤销。</li>
<li>如果数据无法加载：请检查网络并点击「更新数据」。如果无法获取，会使用内置数据，并显示「⚠ 已过期」。</li>
<li>地图是黑的：图片服务器繁忙，请稍等片刻后重新加载。</li>
<li>地图图片与新布局不一致（例如灯塔）：在 tarkov.dev 更新之前，地图图片会保持旧版；地图上方会显示提示。</li>
<li>任务、物品、地图和撤离点的名称，显示为与游戏内一致的中文名称（来自 tarkov.dev 的翻译；没有翻译的部分显示英文）。</li>
<li><b>使用统计</b>：为了改进工具，我们只匿名统计访问次数、各功能的使用次数，页面大约打开了多久，以及加载大约用了多久（GoatCounter，不使用 Cookie）。你选择的任务名称、你的进度以及你输入的任何内容都不会被发送。</li>
<li>功能建议、错误和反馈，可以通过地图标签右端的「💬 发送反馈 / 建议」按钮（或本窗口底部的按钮）发送。</li>
<li>本界面的中文由开发者借助机器翻译制作。如果有不自然之处，欢迎通过反馈告知。</li>
</ul></div></details>

<details><summary>11. 安全性（担心被封号？）</summary><div>
<p>本工具是与游戏<b>完全独立的网页</b>——只是在浏览器中打开的外部地图工具，和 tarkov.dev 属于同一类工具。</p>
<ul>
<li>它<b>完全不接触</b>游戏的程序、内存、文件和网络通信（不读取、不修改、不注入）。</li>
<li>它不会截取你的屏幕，也不会监视游戏日志。不会从游戏中获取任何东西，也不会追踪你的位置。</li>
<li>它只使用 <b>tarkov.dev 的公开数据和地图</b>，以及你自己选择的任务。你的选择和进度只保存在你自己的浏览器中。</li>
<li>无需安装，也没有任何控制或自动操作游戏的功能。</li>
</ul>
<p>它的工作方式与读取或写入游戏数据的工具（外挂）完全不同。不过，这是<b>非官方的粉丝工具</b>，并未得到 Battlestate Games（BSG）的认可，所以我们无法保证绝对不会发生任何问题 —— 如果你有顾虑，请查阅 BSG 的官方条款。</p>
</div></details>

<p class="muted">本工具不会接触游戏（不读取内存、不注入）。使用 tarkov.dev 的公开数据和地图（地图：CC BY-NC-SA 4.0）。</p>`,
  ttModeLabel:"游戏模式：", ttModePvp:"PvP", ttModePve:"PvE", ttModeSeasonal:"赛季",
  ttSummary:(lv,c,cKnown,f,o,s)=>`等级 <b>${lv||"-"}</b> / 已完成任务 <b>${c}</b>（此处可识别 ${cKnown} 个）/ 已失败 <b>${f}</b> / 已完成目标 <b>${o}</b> / 剧情目标 <b>${s}</b>`,
  storySection:"📖 剧情", storyHint:"点击章节的 📍，会在地图上显示该章节未完成目标的位置。点击目标旁的地图名可跳到该位置（对话、上交等没有固定地点的目标不会显示）。说明文字由本工具从英文翻译而来（可能与游戏内的措辞不同）。将鼠标悬停在说明上可查看英文原文。",
  storyShowBtn:(n,on)=>on?`📍 已显示在地图上（剩余 ${n}）——点击隐藏`:`📍 在地图上显示本章节（剩余 ${n}）`, storyPlaceTip:"在地图上查看此位置", storyNotOnMap:"本地图没有", storyMarkDone:"标记为完成（再次点击可撤销）", storyHideBtn:"📖 隐藏本章节的标记", storyNoLeft:"本章节有位置的目标都已完成",
  storyNone:"无法加载剧情数据（请点击更新数据）。", storyOptional:"可选",
  storyDoneAll:"完成全部主线目标", storyClear:"全部清除", storyReqLabel:"需要剧情目标：",
  ttMerge:"仅添加（保留我现有的完成情况）", ttOverwrite:"覆盖（与 TarkovTracker 完全一致）",
  ttLevelLabel:lv=>`同时应用等级（Lv ${lv}）`,
  ttRun:"导入", ttClose:"关闭", ttUndoBtn:"撤销上次导入",
  ttDoneMsg:(c,f,o,s)=>`已导入：完成 ${c} / 失败 ${f} / 目标 ${o} / 剧情目标 ${s}`,
  ttUndoneMsg:"已恢复。",
  failBadge:"✗ 已失败", lockedBadge:"✗ 已错过",
  failExclusive:(n)=>`如果你完成了以下任务，这个任务会失败：${n}`,
  failGenShoot:"有关于击杀特定目标的失败条件", failGenStanding:"可能因商人声望而失败",
  failGenPlant:"有关于放置物品的失败条件", failGenUse:"有关于使用物品的失败条件",
  failGenExtract:"如果你死亡或离开战局（撤离除外）就会失败", failGenVisit:"有失败条件", failGenOther:"有失败条件",
  prepHeader:mjp=>`战前清单 — ${mjp}`,
  prepEmpty:"这张地图上不需要钥匙或要带走的物品（只有标记）。",
  prepKeys:"🔑 要带的钥匙", prepBring:"📤 要带的物品（放置/标记）", prepCollect:"📥 现场寻找",
  prepHeaderAll:"战前清单 — 全部地图", prepAllBtn:"全部地图", prepOneBtn:"本图", prepAllTip:"显示已选任务在所有地图上需要的东西", prepOneTip:"回到当前查看的地图",
  prepAnyMap:"任意地图", prepEmptyAll:"你选择的任务不需要钥匙、拾取物品或装备。",
  bkNote:"你的进度（已选任务、已完成任务、等级等）只会自动保存在此浏览器中。换设备或清除浏览器数据之前，请先导出备份。",
  bkRemind:d=>`已经超过 ${d} 天没有备份了。现在保存进度吗？`, bkRemindNow:"导出", bkRemindLater:"稍后",
  bkExportBtn:"导出备份", bkImportBtn:"导入备份", bkExported:n=>`已导出备份（${n} 项）`, bkBad:"无法将此文件作为备份读取。", bkConfirm:n=>`要导入备份（${n} 项）吗？你当前的选择、已完成任务、等级、勾选项、自定义标记等，将被文件中的内容替换。`, bkReplaced:"已导入。正在重新加载…",
  collapseBtn:"◀ 放大地图", collapseTip:"收起左侧面板，让地图更大（收起后，点地图左上角的 ▶ 可重新打开）", reopenTip:"打开左侧面板",
  pickTitle:"选择任务", pkCollapseTip:"只收起这一列（选择任务）", pkReopenBtn:"🗂 选择任务", pkReopenTip:"打开「选择任务」列",
  filtSection:"筛选与搜索", settingsSection:"设置（图层、分享、备份）", selEmpty:"你选择的任务会连同 A / B / C… 角标显示在这里（请在右侧的「选择任务」列中选择任务）。", chipTip:l=>`地图标记「${l}」`,
  mapSumFoldTip:"点击折叠 / 展开",
  mapSumTitle:"按地图汇总（已选任务）", mapSumBest:"推荐", mapSumCount:(t,o)=>`${t} 个任务 · ${o} 个目标`, mapSumDoable:"现在可接取任务最多的地图：",
  prepGear:"🎯 武器与装备要求", gearWeapons:"武器", gearMods:"必需配件", gearWear:"穿戴", gearNotWear:n=>`不要穿戴指定的装备（${n} 件）`, gearMore:n=>`另有 ${n} 件`,
  pinPromptAdd:"这个标记的备注（例：有狙击手危险 / 休息点）",
  pinPromptEdit:"编辑备注",
  pinPopupMemo:"备注", pinPopupEmpty:"<span style='color:#888'>（无）</span>",
  pinEdit:"编辑", pinDelete:"删除",
  mapLoading:jp=>`正在加载 ${jp}…`,
  mapAttribution:'地图：<a href="https://tarkov.dev" target="_blank">tarkov.dev</a> (CC BY-NC-SA)',
  lighthouseArtCredit:'Lighthouse地图图像：<a href="https://reemr.se/Lighthouse/" target="_blank" rel="noopener">RE3MR (re3mr.com)</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>, 已为本工具转换格式)',
  askMsg:"感谢使用 Tarkov Task Map！如果方便，请告诉我们哪些功能有用、还希望增加什么（匿名，约 1 分钟）。", askSend:"💬 留言", askClose:"关闭",
  fetchingFirst:"正在从 json.tarkov.dev 获取最新数据…（首次加载需要一点时间）",
  fetchingData:"正在从 json.tarkov.dev 获取最新数据…",
  fetchFailed:msg=>`<div class="err">获取数据失败。<br>${msg}<br><br>请检查网络后点击「更新数据」。</div>`,
  fetchFailedAlert:msg=>`获取失败：${msg}`,
  staleData:"⚠ 已过期：", updatedData:"更新于：",
  leafletLoadError:'<div class="err">地图库（Leaflet）加载失败。<br>请检查网络连接后重新加载页面。</div>',
  noTaskData:"任务数据为空",
  bodyHead:"头部", bodyThorax:"胸部", bodyStomach:"腹部", bodyLeftArm:"左臂", bodyRightArm:"右臂", bodyLeftLeg:"左腿", bodyRightLeg:"右腿",
  condShoot:parts=>"命中 " + parts.join("/"),
  condDistIn:v=>`${v}m 以内`, condDistOut:v=>`${v}m 以外`,
  condWeaponOnly:n=>`仅限指定武器（${n} 种）`, condWearing:"必须穿戴指定装备", condNotWearing:"必须脱下指定装备",
  condTimeRange:(a,b)=>`${a}:00–${b}:00`, condKillCount:n=>`击杀×${n}`,
  attrErgo:"人机工效", attrAccuracy:"精度 (MOA)", attrDurability:"耐久", attrRecoilV:"垂直后坐力",
  attrRecoilH:"水平后坐力", attrWeight:"重量", attrEffDist:"有效射程", attrMagCap:"弹匣容量", attrMuzzleV:"枪口初速", attrRecoil:"后坐力", attrHeight:"高度（格）", attrWidth:"宽度（格）",
  objVisit:"到达地点", objFindItem:"寻找物品", objFindQuestItem:"寻找任务物品",
  objGiveItem:"上交物品", objGiveQuestItem:"上交任务物品", objPlantItem:"放置物品",
  objPlantQuestItem:"放置任务物品", objMark:"放置标记", objShoot:"消灭（击杀）",
  objExtract:"从地点撤离", objBuildWeapon:"组装武器", objUseItem:"使用物品",
  objSellItem:"在跳蚤市场上架", objExperience:"达成条件", objSkill:"达到技能等级",
  objTraderLevel:"商人忠诚等级", objTraderStanding:"商人声望",
  objTaskStatus:"其他任务状态", objDialogue:"对话", objGlobalVariable:"进度标记",
  // 𝕏 で共有・配信用の表示(?obs=1)
  xShareBtn:"分享到 𝕏", xShareTip:"用已选任务生成一条 X 帖子（发布前可以修改文字）", xShareText:(map, n, first)=>`今天在 ${map} 做 ${n} 个任务（${first}${n > 1 ? " 等" : ""}）。目标和撤离点都在一张地图上`, xShareGeneric:"在一张地图上查看塔科夫任务目标和撤离点",
  obsBtn:"📺 直播叠加层", obsTip:"可叠加到 OBS 等直播软件上的透明画面", obsTitle:"直播叠加层（OBS 等）",
  obsHow:`<ol><li>在 OBS 的“来源”中点击 <b>+</b>，添加 <b>浏览器</b> 来源。</li><li>把下面的 URL 粘贴到 <b>URL</b>，尺寸设为约 <b>450</b> × <b>700</b>。</li><li>背景透明，只显示当前地图上已选任务的目标（带有与地图标记相同的 A、B、C 字母）。</li></ol>`,
  obsCopyBtn:"复制 URL", obsCopied:"已复制", obsNote:"更换任务或地图后，请重新复制 URL 并在 OBS 中替换（OBS 的数据与本浏览器分开保存，不会自动更新）。", obsWindowBtn:"在单独窗口中打开（自动更新）",
  obsWindowNote:"在本浏览器中以单独窗口打开时，每次在工具中更换任务或地图都会自动更新。可以放在第二块显示器上，或用 OBS 的“窗口采集”捕获。", obsCount:n=>`${n} 个任务`, obsEmpty:"此地图上没有已选任务", obsHelpBar:"直播叠加层（在 OBS 中不会显示此提示；点 × 关闭）",
  // 新しくなったこと・お礼
  newsTip:"更新内容", newsThanksTitle:"感谢", newsThanksBody:"感谢所有发送反馈、错误报告和翻译修正的朋友。工具正是根据这些意见不断改进的。", newsTrNote:"除日语和英语外，其他语言的界面基于机器翻译。如有不自然的地方，请通过反馈表中的“🌐 翻译修正”告诉我。", newsNames:"经本人同意：",
  keySection:"🔑 钥匙位置", keySearchPh:"搜索钥匙（例：314）", keyHint:"选择钥匙后，它能打开的每扇门都会出现 🔑 标记。可以选任意多把。", keyNoHit:"没有找到钥匙", keyMore:n=>`还有 ${n} 把——请输入更多内容缩小范围`, keyNoLoc:"没有位置数据", keyOtherMap:m=>`在本工具没有的地图上：${m}`, keyCount:n=>`${n} 处`, keyRemove:"移除", keyRemoveBtn:"🔑 移除这把钥匙", keyClearAll:"移除所有钥匙", keyChoose:"🔑 显示这把钥匙的所有门", keyShowTip:"在地图上显示这把钥匙能打开的门", keyLabel:"钥匙", keyUnknown:"未知", keyTasks:"需要它的任务", keyNotOnMap:"不在此地图", keyMapSwitched:m=>`已切换到 ${m}`, lockKindDoor:"门", lockKindTrunk:"车门／后备箱", lockKindContainer:"容器", lockKindOther:"锁", news1205:"🗺 现在可以在地图上显示物资点（保险箱、电脑、夹克、武器箱、藏匿点等）：在「显示图层」中打开「物资点」。突袭前清单也会显示需要携带的标记器、Wi-Fi 摄像头等的数量（来自用户反馈）。", posHintTitle:"🆕 新功能：我的位置", posHintText:"在战局中用游戏截图（PrtSc），地图上就会显示你的位置和朝向。", posHintTry:"📍 试试看", posTipsTitle:"⚠ 截图注意事项", posTipsHtml:"<ul><li>只有<b>在战局中</b>用<b>游戏自己的截图键</b>（默认 PrtSc）截的图才包含位置。Windows 截图（Win + Shift + S 等）、Steam 截图（F12）和在菜单里截的图都没有。</li><li>如果<b>按 PrtSc 会打开 Windows 截图工具</b>，说明 Windows 先占用了这个键（Windows 11 默认如此）。请在塔科夫的 设置 → 控制 中把“截图”改成 <b>F11</b> 等空闲的键。也可以在 Windows 设置 → 蓝牙和其他设备 → 键盘 中关闭用 Print Screen 键打开屏幕截图的选项。</li><li>Steam 版如果设为 F12，Steam 也会保存同一张截图。</li><li>这个文件夹会在你第一次在游戏里截图后出现。使用 OneDrive 时位于“OneDrive → 文档 → Escape from Tarkov → Screenshots”。</li></ul>", allFloors:"显示所有楼层的标记", allFloorsTip:"其他楼层的目标也会以淡色并带「2F」之类的标签显示。点击即可切换到该楼层。", news1218:"🏢 楼层按钮旁新增「显示所有楼层的标记」：其他楼层的目标会以淡色并带「2F」之类的标签显示，不用切换楼层也能看到全部目标（来自用户的建议）。", repTitle:"📮 对建议的回复", repIntro:"通过意见箱收到的建议和我们的回复。不会公开你写的原文，只放简短的摘要。", repGot:"收到", repSt_done:"已实现", repSt_fixed:"已修复", repSt_exists:"已有此功能", repSt_later:"考虑中", repSt_no:"暂时无法实现", rep1217q:"不论选了哪一层，都能在地图上显示所有任务标记（在战局中用 Alt+Tab 切换楼层很麻烦）", rep1217a:"地图上方楼层按钮旁新增了「显示所有楼层的标记」。打开后，其他楼层的目标会以淡色并带「2F」之类的标签显示；点击即可切换到该楼层。", rep1209q:"在地图上显示我当前的位置", rep1209a:"新增了「📍 我的位置」。在战局中用游戏截图，工具会从文件名读取位置和朝向，并在地图上显示箭头。只要选一次截图文件夹，之后每次截图都会自动更新。", rep1208q:"能把单个目标标记为完成（例如 Chumming 跨 Woods 和 Customs，只完成了其中一部分）", rep1208a:"点击目标标记，再按 ✓ 按钮：只有这个目标会标记为完成，标记消失，也会从战前检查中移除。", rep1205q:"在战前检查中显示要带多少个标记器或 Wi-Fi 摄像头", rep1205a:"战前检查现在会显示「×4」这样的数量（例如 Wi-Fi 摄像头 ×4、MS2000 标记器 ×3）。", rep1201q:"在地图上显示剧情目标", rep1201a:"在左侧 📖 栏中按章节的 📍，未完成的目标就会被标记。目标文字有 10 种语言。Icebreaker 和无法确认位置的地方不会显示。", rep1121q:"路线编号不显示，而且会跳过其他楼层的标记（例如 Customs 的 The Courier → 宿舍的 Golden Swag）。2 条错误报告", rep1121a:"已修复。其他楼层的标记现在也会加入路线，以淡色并带「2F」之类的标签显示；点击可显示该楼层。图例会列出顺序。", news1218r:"📮 意见箱新增「对建议的回复」：每条建议我们都会回复是否已实现或已有此功能（从 💬 打开）。", exNames:"在地图上显示名称", exNamesTip:"撤离点和传送点的名称会一直显示在标记旁边。", wipeBtn:"🔄 Wipe 后清空进度", wipeTip:"重置（Wipe）后从头开始时，一次清空已完成的任务、等级等", wipeTitle:"🔄 Wipe 后清空进度", wipeLead:m=>`清空当前模式（${m}）进度中勾选的项目。要清空其他模式，请先切换到该模式，再重新打开这里。`, wipeItemTasks:n=>`已完成 / 失败的任务（${n} 个）和已完成的目标`, wipeItemStory:n=>`已完成的剧情目标（${n} 个）`, wipeItemLevel:n=>`玩家等级（${n} → 1）`, wipeItemSel:n=>`已选择的任务（${n} 个）`, wipeItemChecks:n=>`战前清单的勾选（${n} 个）`, wipeNothing:"没有需要清空的内容。", wipeKeep:"自定义标记、钥匙列表、显示设置以及其他模式的进度都会保留。", wipeRun:"清空", wipeDoneMsg:"已清空。如果是误操作，请点「撤销」（7 天内有效）。", wipeUndoBtn:"撤销", wipeUndoNote:d=>`${d} 的清空仍可撤销。`, wipeUndoConfirm:"要恢复到清空前的状态吗？清空之后标记的内容将会丢失。", wipeUndoneMsg:"已恢复。", news1222:"🔄 新增「Wipe 后清空进度」：可按模式一次清空已完成的任务、等级等（在左侧「设置（图层、分享、备份）」中）。7 天内可以撤销。", news1221:"🚪 「撤离点」栏新增「在地图上显示名称」：打开后，撤离点和传送点的名称会一直显示在标记旁边（来自意见箱的建议）。", rep1221q:"希望在标记旁边显示撤离点名称，并且可以开关，不用逐个把鼠标移上去确认是哪一个", rep1221a:"左侧「撤离点」栏新增了「在地图上显示名称」。打开后，撤离点和传送点的名称会一直显示在标记旁边。关闭时，把鼠标移到标记上现在也一定会显示名称。", posTipsOpen:"查看注意事项", posBadMenu:"这张截图没有位置（在战局外截的，例如菜单）。请在战局中截图。", posBadSteam:"Steam 截图没有位置。请用游戏自己的截图键。", posBadOther:"这似乎不是塔科夫保存的截图（例如 Windows 截图）。如果按 PrtSc 会打开截图工具，请把游戏的截图键改成 F11 等空闲的键。", posWrongFolder:"⚠ 这个文件夹里没有塔科夫的截图。请选择“文档 → Escape from Tarkov → Screenshots”（第一次在游戏里截图后才会出现）。", posBtn:"📍 我的位置", posTip:"根据游戏截图，在地图上显示你当前的位置和朝向", posTitle:"📍 在地图上显示我的位置", posHow:`<ol><li>在战局中，在游戏里<b>截图</b>（默认按键：<b>PrtSc</b>）。</li><li>塔科夫会把你当时的位置和朝向写进截图的<b>文件名</b>。本工具读取文件名，在<b>当前打开的地图</b>上显示箭头（地图标签请自己切换）。</li><li>图片不会上传到任何地方，只读取文件名。</li></ol>`, posFolderBtn:"📁 选择截图文件夹", posFolderNote:"位置：文档 → Escape from Tarkov → Screenshots。选好一次后，每次截图箭头都会自动移动。截图会越积越多，请不时删除。", posFolderNo:"此浏览器无法监视文件夹（Chrome、Edge 等可以）。仍可用下面的方法一张一张地显示。", posResume:"📁 重新监视文件夹", posStop:"停止", posWatching:n=>`● 正在监视：${n}（新截图会自动显示）`, posFileBtn:"🖼 选择图片", posPastePh:"或粘贴文件名（也可以把图片拖到地图上）", posShowBtn:"显示", posClear:"清除位置", posBadName:"这个文件名里没有位置。请使用在战局中用塔科夫截的图。", posOutside:"该位置在这张地图之外。请确认打开的是正确的地图标签。", posAgo:n=>n < 1 ? "刚刚" : `${n} 分钟前`, news1211:"📍 现在可以在地图上看到自己的位置了。在战局中用游戏截图，工具会从文件名读取位置和朝向并显示箭头。选好一次截图文件夹后，每次截图都会自动更新（来自用户反馈）。", objDoneBtn:"✓ 此目标已完成", objUndoBtn:"↩ 标记为未完成", objDoneTag:"✓ 已完成", objDoneToast:"已将目标标记为完成", objUndo:"撤销", objProg:(d,n)=>`目标已完成 ${d}/${n}`, objProgTip:"标记为完成的目标会从地图和突袭前清单中消失。要撤销，请打开「显示已完成」，点击标记，再点「↩ 标记为未完成」。", news1209:"✓ 现在可以把任务的单个目标标记为完成。点击地图上的目标标记，再点「此目标已完成」：该标记会消失，相关物品也会从突袭前清单中移除。适合跨两张地图的任务在完成其中一部分时使用（来自用户反馈）。", news1206:"🚪 需要使用指定撤离点或传送点的任务（例如 V-Ex、传送点）现在会把目标标记直接放在那个出口上。以前只在地图右下角以文字列出。", news1203:"剧情目标的说明现已提供中文（由本工具从英文翻译，可能与游戏内的措辞不同）。将鼠标悬停在说明上可查看英文原文。", news1202:"新功能：可以在地图上显示剧情章节目标的位置（左侧「📖 剧情」）。点击章节的 📍，未完成的目标会标在地图上，地图和楼层会自动切换。点标记里的 ✓ 即可标为完成，也会计入路线编号。坐标来自 szepiz 的公开数据（CC0），并与其他资料核对过。Icebreaker 和少数无法确认的位置没有标记。", news1130:"新功能：左侧的「🔑 钥匙位置」。选择一把钥匙，它能打开的每扇门都会在地图上标出，地图和楼层会自动切换。可按名称、简称或房间号搜索；钥匙数量不限，也会计入路线编号。",
  newsThanksHow:"希望在这里列出你的名字（或昵称）吗？请在反馈表中写上“可以列出我的名字：___”。", pwLblPower:"电源", pwLblGate:"开门", pwLblDrain:"排水", powerFor:n=>`${n} 的电源/操作面板`, powerAt:(f,l)=>`操作位置：地图上的“⚡ ${l}”标签${f ? "（" + f + "）" : ""}`, news1129:"新增“Task items”页面：列出任务中需要上交的所有物品（数量、是否需要 FIR、用于哪个任务），入口在任务列表顶部。按地图分类的任务页面新增按钮，可直接在该地图上打开工具。提示：点击右键添加的 📌 备注即可编辑或删除。", news1121:"修正了巡回路线编号会跳过其他楼层标记的问题（例：Customs 的 The Courier → 宿舍里的 Golden Swag）。其他楼层的标记现在也会编号，以半透明加“2F”等标签显示，点击即可切换到该楼层。图例中会显示巡回顺序。感谢反馈！", news1117b:"修正了 Shoreline、Customs 等地图上户外任务标记被当作“地下”或“2F”、地图打开时停在昏暗楼层的问题。楼层判定改为与 tarkov.dev 相同，地下撤离点（Customs 的 Old Gas Station、Reserve 的 D-2 等）也显示在正确楼层。", news1117:"The Lab 的撤离点现在显示在正确的楼层（地下/2F），电源、开门、排水的操作位置也以“⚡ 电源”等标签标在地图上（Reserve 的 D-2 等也是）。", news1116:"修复了 The Lab 地图显示过大、标记位置错位的问题（所有楼层）。", news1116b:"Mechanic 的“To the Light”任务（Trust but Verify 等）尚未收录到数据源（tarkov.dev）中，因此暂时无法显示。收录后会自动显示。", news1115:"新增韩语。", news1114:"新增“分享到 𝕏”按钮和直播叠加层（可叠加到 OBS 等的透明画面）。", news1112:"新增西班牙语和土耳其语、“📲 安装为应用”，以及反馈表中的“🌐 翻译修正”。", news1104:"新增德语。",
  news1027:"新增全部任务的列表页面（目标、地点和奖励；英文），改进手机显示，并新增波兰语和葡萄牙语。", news1016:"在灯塔地图上新增撤离点“Road to Military Base V-Ex”。", news1013:"有条件的撤离点（攀爬装备、不能带背包、付费等）现在会显示标记，传送点也会显示目的地和条件。",
};
