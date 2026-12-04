// Per-language content for the "Graveyard Shift" post. Product, tool and
// feature names (Graveyard Shift, Kiro, Dr. Cornelius Grimsby, Graveyard
// Wrapped, Next.js, React, TypeScript, Tailwind, Dexie, IndexedDB, Vitest,
// fast-check, WCAG, spec, steering, hook, "Run all tasks", the on-screen
// button labels) stay untranslated; the prose around them is translated.
// Every figure matches the project's README.

const en = {
  title: 'Graveyard Shift — A Graveyard for Job Rejections, Built with Kiro',
  excerpt:
    'Every rejected job application becomes a tombstone, and an AI coroner performs its autopsy: what killed it, and three steps so the next one doesn’t die the same way. Built with Kiro for the Kiroween 2026 hackathon.',
  date: 'December 2026',
  readTime: '6 min read',
  badge: 'Project',

  // Hero
  heroP1:
    'A job hunt leaves a pile of rejections behind it. Most trackers mark each one “closed” and move on, and whatever it could have taught you goes with it. I wanted the opposite: a place where every dead application is buried properly, examined, and made to explain itself.',
  heroP2:
    'Graveyard Shift turns every rejected or ghosted application into a tombstone in a moonlit graveyard, and an AI coroner performs its autopsy: what killed it, and three steps so the next one doesn’t die the same way. I built it with Kiro for the Kiroween 2026 hackathon.',
  videoTitle: 'Graveyard Shift — demo video',
  videoPlay: 'Play the demo video',
  videoCaption:
    'The demo, in under three minutes: the graveyard, an autopsy, a resurrection and the coroner’s tour. Every company in it is fictional.',

  // TOC
  tocWhat: 'What it does',
  tocOmens: 'Omens that mean something',
  tocKiro: 'How Kiro built it',
  tocHooks: 'The hook that never ran',
  tocLessons: 'What I learned',
  tocTryIt: 'Try it yourself',

  // What it does
  whatHeading: 'What it does',
  whatP1:
    'Each grave is shaped by how far the application got: a plain stone for Applied, a cross for the recruiter screen, an obelisk for the technical interview, and a monument for the final round. Graves weather with age, from fresh earth to cracks to moss.',
  whatItem1Label: 'Autopsies. ',
  whatItem1Desc:
    'Dr. Cornelius Grimsby, a kind but darkly funny Victorian coroner, writes the cause of death, the fatal wound and a three-step prevention plan, then carves an epitaph into the stone. He’ll read the report aloud if you ask.',
  whatItem2Label: 'Premonitions. ',
  whatItem2Desc:
    'When a living application reaches a stage where earlier ones died, a crystal ball appears beside it. Open it and the coroner reminds you what those autopsies taught. It needs no AI call.',
  whatItem3Label: 'Resurrection. ',
  whatItem3Desc:
    'After a cooldown, a skeletal hand claws out of the grave. Resurrect it, and the new application carries the coroner’s plan as a checklist, while the old grave stands open and empty.',
  whatItem4Label: 'Ghosts. ',
  whatItem4Desc:
    'Applications that go silent for 30 days wander as ghosts, and one click drafts a polite follow-up email.',
  whatItem5Label: 'And more. ',
  whatItem5Desc:
    'Paste a rejection email and the coroner fills in the form. Walk through time to replay the job hunt night by night, ask for the coroner’s verdict on the pattern across all your autopsies, and turn the year into a Graveyard Wrapped card.',
  whatP2:
    'Everything stays in the browser: no accounts and no server database. It runs on a shared AI key or your own key for Claude, ChatGPT, Gemini or DeepSeek, works by keyboard, meets WCAG AA contrast, and stops every animation when the system asks for reduced motion.',
  autopsyAlt:
    'An autopsy report on cream paper: cause of death, fatal wound, contributing factors, lessons and a three-step prevention plan, signed by Dr. C. Grimsby',
  autopsyCaption:
    'An autopsy: what killed the application, and three steps so the next one doesn’t die the same way.',
  premonitionAlt:
    'A living application with a premonition panel listing three prevention steps from an earlier autopsy at the same stage',
  premonitionCaption:
    'A premonition: the lessons of earlier deaths, shown before the same stage kills again.',

  // Omens
  omensHeading: 'Omens that mean something',
  omensP1:
    'This was the rule I cared about most: every spooky effect has to say something true about your data, or it doesn’t ship. The graveyard reads like a dashboard that happens to be haunted.',
  omensItem1: 'The moon turns amber after a death in the last 30 days, and blood red after three.',
  omensItem2: 'Eyes watch from the dark while a grave waits for its autopsy, and close once it has one.',
  omensItem3: 'Ravens circle while applications wait for news, and fog thickens with every ghost.',
  omensItem4: 'Lightning strikes the moment an application dies.',
  omensItem5: 'Dawn breaks over the graves when an application becomes an offer.',
  lightningAlt:
    'The graveyard under a blood moon, with a lightning bolt striking down the right side of the sky',
  lightningCaption:
    'Lightning strikes, and with sound on a bell tolls, the moment an application dies.',
  dawnAlt:
    'A golden sunrise glowing up from below the list of living applications, two of them marked as offers',
  dawnCaption: 'Dawn breaks when an application becomes an offer.',
  omensTipTitle: 'Reading the omens',
  omensTipText:
    'Every effect is listed in the app’s own key to the omens, and a hook keeps that list in step with the design rules, so nothing appears on screen without an explanation.',

  // How Kiro built it
  kiroHeading: 'How Kiro built it',
  kiroP1:
    'The stack is Next.js 16, React 19, TypeScript, Tailwind and Dexie for IndexedDB. Kiro was involved at every level, in four different ways.',
  kiroItem1Label: 'Vibe coding. ',
  kiroItem1Desc:
    'The first version came from an empty repository and one chat session: 29 files and 12,687 lines, covering the scene, the autopsy, storage, resurrection and a dashboard. At that stage I needed to see the app before I could judge it.',
  kiroItem2Label: 'Specs. ',
  kiroItem2Desc:
    'Once the app was real, changes went through Kiro specs. The v2 spec had 12 requirements, 14 tasks and 15 correctness properties, each checked by a property-based test with Vitest and fast-check. Three smaller specs followed.',
  kiroItem3Label: 'Run all tasks. ',
  kiroItem3Desc:
    'Kiro built v4 entirely from one spec, handing each of its 29 subtasks to a task sub-agent. It added the demo graveyard, the coroner’s tour, the premonitions and 11 new correctness properties.',
  kiroItem4Label: 'Steering. ',
  kiroItem4Desc:
    'Seven steering files cover the product, structure, tech, the coroner’s voice, the spooky UI rules, dates and API routes. The last two record lessons from bugs.',
  kiroP2:
    'The date steering file exists because new Date("2026-11-03") means midnight UTC, so every date showed a day early for anyone in the Americas. Calendar days are now plain YYYY-MM-DD strings, the steering file forbids the old pattern, and the 126 property-based tests pass in both Sydney and New York time.',
  tourAlt:
    'The coroner’s tour: a card reading “Good evening” from Dr. Cornelius Grimsby, with Back, Next and End the tour buttons, over a dimmed graveyard',
  tourCaption:
    'One click loads a demo graveyard, and the coroner shows you around. Kiro built this tour in v4.',

  // Hooks
  hooksHeading: 'The hook that never ran',
  hooksP1:
    'Five hooks run the tests on save and after each task, check interface files against the spooky-UI rules, keep the key to the omens in step with the steering file, and check API routes. During the v4 build, Kiro’s session history records 142 hook runs: 85 interface checks, 35 omens checks and 22 test runs on save.',
  hooksP2:
    'Two things surprised me. First, with “Run all tasks” the hooks fire inside the task sub-agents, so the main chat never shows them; I found them in Kiro’s session history. Second, one hook never ran at all. Its trigger was spelled PostTaskExecution, but the name Kiro accepts is PostTaskExec. Kiro didn’t fail: it logged a warning that the trigger “is not a recognized name” and carried on.',
  hooksTipTitle: 'If a hook seems quiet',
  hooksTipText:
    'Check Kiro’s log before you assume it ran. The fix here was one word, but only the log said so.',

  // Lessons
  lessonsHeading: 'What I learned',
  lessonsP1:
    'Specs and steering files pay off most when they record lessons. The date bug and the “every effect must mean something” rule became steering files, and later work followed them without being reminded.',
  lessonsP2:
    'Correctness properties do the same for behaviour. Once a rule like “a grave’s resurrection date is never before its death” is a property, no later change can quietly break it. And every AI answer is checked against a schema before it is saved, so a malformed one gets an in-character error from the coroner instead of a crash.',

  // Try it
  tryItHeading: 'Try it yourself',
  tryItP1:
    'Open the live demo and press “Wander a demo graveyard”. Ten fictional applications load and the coroner starts his tour. There is nothing to install and no account, and your data never leaves your browser.',
  tryItDemoLabel: 'Open the live demo →',
  tryItRepoLabel: 'View the source on GitHub →',
  tryItBuilderLabel: 'Read the longer write-up on AWS Builder Center →',
  tryItTipTitle: 'Built for Kiroween 2026',
  tryItTipText:
    'I built Graveyard Shift for the Kiroween 2026 hackathon, with Kiro. The repository includes the .kiro folder with every spec, steering file and hook mentioned here.',
};

const zhHans = {
  title: 'Graveyard Shift — 用 Kiro 为求职被拒建一座墓园',
  excerpt:
    '每一份被拒的求职申请都会变成一块墓碑，由一位 AI 验尸官进行验尸：它死于什么，以及三个步骤，让下一份申请不再重蹈覆辙。为 Kiroween 2026 黑客松，用 Kiro 打造。',
  date: '2026 年 12 月',
  readTime: '6 分钟阅读',
  badge: '项目',

  heroP1:
    '求职总会留下一堆拒信。大多数求职追踪工具只把它们标成“已关闭”便继续前进，每一次失败本可以教给你的东西也随之消失。我想要相反的东西：一个让每份逝去的申请都能好好安葬、接受检验、并说清自己死因的地方。',
  heroP2:
    'Graveyard Shift 把每一份被拒或石沉大海的申请变成月光墓园里的一块墓碑，再由一位 AI 验尸官进行验尸：它死于什么，以及三个步骤，让下一份申请不再以同样的方式死去。我用 Kiro 为 Kiroween 2026 黑客松打造了它。',
  videoTitle: 'Graveyard Shift — 演示视频',
  videoPlay: '播放演示视频',
  videoCaption: '不到三分钟的演示：墓园、一次验尸、一次复活，以及验尸官的导览。其中所有公司均为虚构。',

  tocWhat: '它能做什么',
  tocOmens: '有意义的预兆',
  tocKiro: 'Kiro 如何打造它',
  tocHooks: '那个从未运行的 hook',
  tocLessons: '我学到了什么',
  tocTryIt: '亲自试试',

  whatHeading: '它能做什么',
  whatP1:
    '每座坟墓的形状取决于申请走到了哪一步：普通石碑代表止步于投递，十字架代表招聘官初筛，方尖碑代表技术面试，纪念碑代表终面。坟墓会随时间风化，从新翻的泥土，到裂痕，再到青苔。',
  whatItem1Label: '验尸。',
  whatItem1Desc:
    'Dr. Cornelius Grimsby 是一位和蔼却带点黑色幽默的维多利亚时代验尸官。他会写下死因、致命伤和三步预防计划，再把墓志铭刻在石碑上；你愿意的话，他还会把报告读给你听。',
  whatItem2Label: '预兆。',
  whatItem2Desc:
    '当一份仍在进行的申请走到曾有申请阵亡的阶段时，旁边会出现一颗水晶球。打开它，验尸官会提醒你那些验尸报告的教训。这一步不需要调用 AI。',
  whatItem3Label: '复活。',
  whatItem3Desc:
    '冷却期结束后，一只骷髅手会从坟墓里伸出来。复活它，新的申请会带着验尸官的计划作为清单，而旧的坟墓则敞开着，空空如也。',
  whatItem4Label: '幽灵。',
  whatItem4Desc: '沉寂 30 天的申请会化作幽灵四处游荡，一键即可起草一封礼貌的跟进邮件。',
  whatItem5Label: '还有更多。',
  whatItem5Desc:
    '粘贴一封拒信，验尸官会帮你填好表单。你可以穿越时间，逐夜回放整段求职历程；请验尸官对所有验尸报告给出总体裁决；还能把这一年做成一张 Graveyard Wrapped 卡片。',
  whatP2:
    '所有数据都留在浏览器里：没有账户，也没有服务器数据库。它可以使用共享的 AI 密钥，也可以用你自己的 Claude、ChatGPT、Gemini 或 DeepSeek 密钥；全程支持键盘操作，文字对比度符合 WCAG AA，系统要求减少动态效果时，所有动画都会停止。',
  autopsyAlt:
    '一份印在米色纸上的验尸报告：死因、致命伤、诱因、教训和三步预防计划，由 Dr. C. Grimsby 签名',
  autopsyCaption: '一次验尸：是什么杀死了这份申请，以及三个步骤，让下一份不再以同样的方式死去。',
  premonitionAlt: '一份仍在进行的申请，带有预兆面板，列出同一阶段早前验尸得出的三个预防步骤',
  premonitionCaption: '预兆：在同一阶段再次夺命之前，先给你看早前阵亡者的教训。',

  omensHeading: '有意义的预兆',
  omensP1:
    '这是我最在意的一条规则：每一个诡异效果都必须如实反映你的数据，否则就不上线。这座墓园读起来像一个恰好闹鬼的仪表盘。',
  omensItem1: '过去 30 天内有一份申请阵亡，月亮会变成琥珀色；有三份，就会变成血月。',
  omensItem2: '当一座坟墓还在等待验尸时，黑暗中会有一双眼睛盯着；验尸完成后，眼睛便会闭上。',
  omensItem3: '有申请仍在等消息时，乌鸦会在空中盘旋；每多一个幽灵，雾就更浓一分。',
  omensItem4: '一份申请阵亡的那一刻，闪电会劈下。',
  omensItem5: '一份申请变成录用通知时，曙光会照亮墓园。',
  lightningAlt: '血月下的墓园，一道闪电划过天空右侧',
  lightningCaption: '一份申请阵亡的那一刻，闪电劈下；打开声音的话，还会响起丧钟。',
  dawnAlt: '金色的日出从仍在进行的申请列表下方升起，其中两份被标记为录用通知',
  dawnCaption: '申请变成录用通知时，曙光降临。',
  omensTipTitle: '解读预兆',
  omensTipText:
    '每一种效果都列在应用自带的预兆说明里，并由一个 hook 让这份列表与设计规则保持同步，所以屏幕上不会出现没有解释的东西。',

  kiroHeading: 'Kiro 如何打造它',
  kiroP1:
    '技术栈是 Next.js 16、React 19、TypeScript、Tailwind，以及用于 IndexedDB 的 Dexie。Kiro 参与了每一个层面，方式有四种。',
  kiroItem1Label: 'Vibe coding。',
  kiroItem1Desc:
    '第一个版本从一个空仓库和一次对话开始：29 个文件、12,687 行代码，涵盖场景、验尸、存储、复活和仪表盘。在那个阶段，我必须先看到应用，才能判断它好不好。',
  kiroItem2Label: 'Specs。',
  kiroItem2Desc:
    '应用成形之后，改动都通过 Kiro 的 spec 进行。v2 的 spec 有 12 条需求、14 项任务和 15 条正确性属性，每条属性都由 Vitest 和 fast-check 编写的基于属性的测试来验证。之后又有三个较小的 spec。',
  kiroItem3Label: 'Run all tasks。',
  kiroItem3Desc:
    'v4 完全由 Kiro 依据一个 spec 构建，它把 29 个子任务逐一交给任务子代理。这一轮加入了演示墓园、验尸官导览、预兆功能，以及 11 条新的正确性属性。',
  kiroItem4Label: 'Steering。',
  kiroItem4Desc:
    '七个 steering 文件涵盖产品、结构、技术、验尸官的语气、诡异界面规则、日期和 API 路由。最后两个记录的是修 bug 得来的教训。',
  kiroP2:
    '日期的 steering 文件之所以存在，是因为 new Date("2026-11-03") 表示的是 UTC 午夜，于是美洲用户看到的每个日期都早了一天。现在日历日期以纯 YYYY-MM-DD 字符串保存，steering 文件禁止旧写法，126 个基于属性的测试在悉尼和纽约时间下都能通过。',
  tourAlt:
    '验尸官导览：昏暗的墓园上方，一张来自 Dr. Cornelius Grimsby 的“Good evening”卡片，带有 Back、Next 和 End the tour 按钮',
  tourCaption: '一键载入演示墓园，验尸官会带你四处看看。这个导览是 Kiro 在 v4 中构建的。',

  hooksHeading: '那个从未运行的 hook',
  hooksP1:
    '五个 hook 分别负责：保存时和每项任务后运行测试、按诡异界面规则检查界面文件、让预兆说明与 steering 文件保持同步，以及检查 API 路由。在 v4 构建期间，Kiro 的会话记录显示 hook 共运行了 142 次：界面检查 85 次、预兆检查 35 次、保存时测试 22 次。',
  hooksP2:
    '有两件事让我意外。第一，使用 “Run all tasks” 时，hook 是在任务子代理里触发的，所以主对话里根本看不到；我是在 Kiro 的会话记录里找到它们的。第二，有一个 hook 从来没有运行过。它的触发器写成了 PostTaskExecution，而 Kiro 接受的名称是 PostTaskExec。Kiro 并没有报错，只是在日志里警告这个触发器 “is not a recognized name”，然后继续运行。',
  hooksTipTitle: '如果某个 hook 好像没动静',
  hooksTipText: '先查看 Kiro 的日志，别假设它已经运行。这次的修复只改了一个词，但只有日志告诉了我。',

  lessonsHeading: '我学到了什么',
  lessonsP1:
    'spec 和 steering 文件在记录教训时最有价值。日期 bug 和“每个效果都必须有意义”这条规则都成了 steering 文件，之后的工作无需提醒就会遵守。',
  lessonsP2:
    '正确性属性对行为也起到同样的作用。一旦“坟墓的复活日期永远不早于死亡日期”这样的规则成为一条属性，之后的任何改动都无法悄悄破坏它。而且每个 AI 回答在保存前都会按 schema 校验，格式错误的回答只会得到验尸官一句符合角色的报错，而不会让应用崩溃。',

  tryItHeading: '亲自试试',
  tryItP1:
    '打开在线演示，点击 “Wander a demo graveyard”。十份虚构的申请会载入，验尸官随即开始导览。无需安装，无需账户，你的数据也不会离开浏览器。',
  tryItDemoLabel: '打开在线演示 →',
  tryItRepoLabel: '在 GitHub 上查看源代码 →',
  tryItBuilderLabel: '在 AWS Builder Center 阅读完整版文章 →',
  tryItTipTitle: '为 Kiroween 2026 而作',
  tryItTipText:
    '我用 Kiro 为 Kiroween 2026 黑客松打造了 Graveyard Shift。仓库里的 .kiro 文件夹包含了本文提到的所有 spec、steering 文件和 hook。',
};

const zhHant = {
  title: 'Graveyard Shift — 用 Kiro 為求職被拒建一座墓園',
  excerpt:
    '每一份被拒的求職申請都會變成一塊墓碑，由一位 AI 驗屍官進行驗屍：它死於什麼，以及三個步驟，讓下一份申請不再重蹈覆轍。為 Kiroween 2026 黑客松，用 Kiro 打造。',
  date: '2026 年 12 月',
  readTime: '6 分鐘閱讀',
  badge: '專案',

  heroP1:
    '求職總會留下一堆拒絕信。大多數求職追蹤工具只把它們標成「已關閉」便繼續前進，每一次失敗本可以教給你的東西也隨之消失。我想要的正好相反：一個讓每份逝去的申請都能好好安葬、接受檢驗、並說清自己死因的地方。',
  heroP2:
    'Graveyard Shift 把每一份被拒或石沉大海的申請變成月光墓園裡的一塊墓碑，再由一位 AI 驗屍官進行驗屍：它死於什麼，以及三個步驟，讓下一份申請不再以同樣的方式死去。我用 Kiro 為 Kiroween 2026 黑客松打造了它。',
  videoTitle: 'Graveyard Shift — 示範影片',
  videoPlay: '播放示範影片',
  videoCaption: '不到三分鐘的示範：墓園、一次驗屍、一次復活，以及驗屍官的導覽。其中所有公司皆為虛構。',

  tocWhat: '它能做什麼',
  tocOmens: '有意義的預兆',
  tocKiro: 'Kiro 如何打造它',
  tocHooks: '那個從未執行的 hook',
  tocLessons: '我學到了什麼',
  tocTryIt: '親自試試',

  whatHeading: '它能做什麼',
  whatP1:
    '每座墳墓的形狀取決於申請走到了哪一步：普通石碑代表止步於投遞，十字架代表招募人員初篩，方尖碑代表技術面試，紀念碑代表最終面試。墳墓會隨時間風化，從新翻的泥土，到裂痕，再到青苔。',
  whatItem1Label: '驗屍。',
  whatItem1Desc:
    'Dr. Cornelius Grimsby 是一位和藹卻帶點黑色幽默的維多利亞時代驗屍官。他會寫下死因、致命傷和三步預防計畫，再把墓誌銘刻在石碑上；你願意的話，他還會把報告唸給你聽。',
  whatItem2Label: '預兆。',
  whatItem2Desc:
    '當一份仍在進行的申請走到曾有申請陣亡的階段時，旁邊會出現一顆水晶球。打開它，驗屍官會提醒你那些驗屍報告的教訓。這一步不需要呼叫 AI。',
  whatItem3Label: '復活。',
  whatItem3Desc:
    '冷卻期結束後，一隻骷髏手會從墳墓裡伸出來。復活它，新的申請會帶著驗屍官的計畫作為清單，而舊的墳墓則敞開著，空空如也。',
  whatItem4Label: '幽靈。',
  whatItem4Desc: '沉寂 30 天的申請會化作幽靈四處遊蕩，一鍵即可草擬一封禮貌的後續追蹤郵件。',
  whatItem5Label: '還有更多。',
  whatItem5Desc:
    '貼上一封拒絕信，驗屍官會幫你填好表單。你可以穿越時間，逐夜重播整段求職歷程；請驗屍官對所有驗屍報告做出總體裁決；還能把這一年做成一張 Graveyard Wrapped 卡片。',
  whatP2:
    '所有資料都留在瀏覽器裡：沒有帳號，也沒有伺服器資料庫。它可以使用共用的 AI 金鑰，也可以用你自己的 Claude、ChatGPT、Gemini 或 DeepSeek 金鑰；全程支援鍵盤操作，文字對比度符合 WCAG AA，系統要求減少動態效果時，所有動畫都會停止。',
  autopsyAlt:
    '一份印在米色紙上的驗屍報告：死因、致命傷、誘因、教訓和三步預防計畫，由 Dr. C. Grimsby 簽名',
  autopsyCaption: '一次驗屍：是什麼殺死了這份申請，以及三個步驟，讓下一份不再以同樣的方式死去。',
  premonitionAlt: '一份仍在進行的申請，帶有預兆面板，列出同一階段先前驗屍得出的三個預防步驟',
  premonitionCaption: '預兆：在同一階段再次奪命之前，先讓你看看先前陣亡者的教訓。',

  omensHeading: '有意義的預兆',
  omensP1:
    '這是我最在意的一條規則：每一個詭異效果都必須如實反映你的資料，否則就不上線。這座墓園讀起來像一個恰好鬧鬼的儀表板。',
  omensItem1: '過去 30 天內有一份申請陣亡，月亮會變成琥珀色；有三份，就會變成血月。',
  omensItem2: '當一座墳墓還在等待驗屍時，黑暗中會有一雙眼睛盯著；驗屍完成後，眼睛便會閉上。',
  omensItem3: '有申請仍在等消息時，烏鴉會在空中盤旋；每多一個幽靈，霧就更濃一分。',
  omensItem4: '一份申請陣亡的那一刻，閃電會劈下。',
  omensItem5: '一份申請變成錄取通知時，曙光會照亮墓園。',
  lightningAlt: '血月下的墓園，一道閃電劃過天空右側',
  lightningCaption: '一份申請陣亡的那一刻，閃電劈下；開啟聲音的話，還會響起喪鐘。',
  dawnAlt: '金色的日出從仍在進行的申請列表下方升起，其中兩份被標記為錄取通知',
  dawnCaption: '申請變成錄取通知時，曙光降臨。',
  omensTipTitle: '解讀預兆',
  omensTipText:
    '每一種效果都列在應用程式自帶的預兆說明裡，並由一個 hook 讓這份列表與設計規則保持同步，所以畫面上不會出現沒有解釋的東西。',

  kiroHeading: 'Kiro 如何打造它',
  kiroP1:
    '技術堆疊是 Next.js 16、React 19、TypeScript、Tailwind，以及用於 IndexedDB 的 Dexie。Kiro 參與了每一個層面，方式有四種。',
  kiroItem1Label: 'Vibe coding。',
  kiroItem1Desc:
    '第一個版本從一個空的儲存庫和一次對話開始：29 個檔案、12,687 行程式碼，涵蓋場景、驗屍、儲存、復活和儀表板。在那個階段，我必須先看到應用程式，才能判斷它好不好。',
  kiroItem2Label: 'Specs。',
  kiroItem2Desc:
    '應用程式成形之後，改動都透過 Kiro 的 spec 進行。v2 的 spec 有 12 條需求、14 項任務和 15 條正確性屬性，每條屬性都由 Vitest 和 fast-check 撰寫的屬性導向測試來驗證。之後又有三個較小的 spec。',
  kiroItem3Label: 'Run all tasks。',
  kiroItem3Desc:
    'v4 完全由 Kiro 依據一個 spec 建構，它把 29 個子任務逐一交給任務子代理。這一輪加入了示範墓園、驗屍官導覽、預兆功能，以及 11 條新的正確性屬性。',
  kiroItem4Label: 'Steering。',
  kiroItem4Desc:
    '七個 steering 檔案涵蓋產品、結構、技術、驗屍官的語氣、詭異介面規則、日期和 API 路由。最後兩個記錄的是修 bug 得來的教訓。',
  kiroP2:
    '日期的 steering 檔案之所以存在，是因為 new Date("2026-11-03") 代表的是 UTC 午夜，於是美洲使用者看到的每個日期都早了一天。現在日曆日期以純 YYYY-MM-DD 字串儲存，steering 檔案禁止舊寫法，126 個屬性導向測試在雪梨和紐約時間下都能通過。',
  tourAlt:
    '驗屍官導覽：昏暗的墓園上方，一張來自 Dr. Cornelius Grimsby 的「Good evening」卡片，附有 Back、Next 和 End the tour 按鈕',
  tourCaption: '一鍵載入示範墓園，驗屍官會帶你四處看看。這個導覽是 Kiro 在 v4 中建構的。',

  hooksHeading: '那個從未執行的 hook',
  hooksP1:
    '五個 hook 分別負責：儲存時和每項任務後執行測試、依詭異介面規則檢查介面檔案、讓預兆說明與 steering 檔案保持同步，以及檢查 API 路由。在 v4 建構期間，Kiro 的工作階段紀錄顯示 hook 共執行了 142 次：介面檢查 85 次、預兆檢查 35 次、儲存時測試 22 次。',
  hooksP2:
    '有兩件事讓我意外。第一，使用「Run all tasks」時，hook 是在任務子代理裡觸發的，所以主對話裡根本看不到；我是在 Kiro 的工作階段紀錄裡找到它們的。第二，有一個 hook 從來沒有執行過。它的觸發器寫成了 PostTaskExecution，而 Kiro 接受的名稱是 PostTaskExec。Kiro 並沒有報錯，只是在日誌裡警告這個觸發器「is not a recognized name」，然後繼續執行。',
  hooksTipTitle: '如果某個 hook 好像沒動靜',
  hooksTipText: '先查看 Kiro 的日誌，別假設它已經執行。這次的修正只改了一個字，但只有日誌告訴了我。',

  lessonsHeading: '我學到了什麼',
  lessonsP1:
    'spec 和 steering 檔案在記錄教訓時最有價值。日期 bug 和「每個效果都必須有意義」這條規則都成了 steering 檔案，之後的工作無需提醒就會遵守。',
  lessonsP2:
    '正確性屬性對行為也有同樣的作用。一旦「墳墓的復活日期永遠不早於死亡日期」這樣的規則成為一條屬性，之後的任何改動都無法悄悄破壞它。而且每個 AI 回答在儲存前都會依 schema 驗證，格式錯誤的回答只會得到驗屍官一句符合角色的錯誤訊息，而不會讓應用程式當掉。',

  tryItHeading: '親自試試',
  tryItP1:
    '打開線上示範，點選「Wander a demo graveyard」。十份虛構的申請會載入，驗屍官隨即開始導覽。無需安裝，無需帳號，你的資料也不會離開瀏覽器。',
  tryItDemoLabel: '打開線上示範 →',
  tryItRepoLabel: '在 GitHub 上查看原始碼 →',
  tryItBuilderLabel: '在 AWS Builder Center 閱讀完整版文章 →',
  tryItTipTitle: '為 Kiroween 2026 而作',
  tryItTipText:
    '我用 Kiro 為 Kiroween 2026 黑客松打造了 Graveyard Shift。儲存庫裡的 .kiro 資料夾包含了本文提到的所有 spec、steering 檔案和 hook。',
};

const ja = {
  title: 'Graveyard Shift — 不採用になった応募のための墓地を、Kiro で作った',
  excerpt:
    '不採用になった応募はすべて墓石になり、AI の検視官が検視を行います。何が死因だったのか、そして次の応募が同じ死に方をしないための三つのステップ。Kiroween 2026 ハッカソンのために Kiro で作りました。',
  date: '2026年12月',
  readTime: '6分で読めます',
  badge: 'プロジェクト',

  heroP1:
    '就職活動には、不採用の通知が山のように残ります。多くの応募管理ツールはそれを「終了」とだけ記録して先へ進み、一つひとつの失敗が教えてくれたはずのことも一緒に消えてしまいます。私が欲しかったのはその逆でした。死んだ応募がきちんと埋葬され、調べられ、自分の死因を語らされる場所です。',
  heroP2:
    'Graveyard Shift は、不採用になった応募や返事の来ない応募を、月明かりの墓地の墓石に変えます。そして AI の検視官が検視を行います。何が死因だったのか、そして次の応募が同じ死に方をしないための三つのステップを。Kiroween 2026 ハッカソンのために、Kiro で作りました。',
  videoTitle: 'Graveyard Shift — デモ動画',
  videoPlay: 'デモ動画を再生',
  videoCaption: '3 分弱のデモ：墓地、検視、復活、そして検視官のツアー。登場する会社はすべて架空です。',

  tocWhat: 'できること',
  tocOmens: '意味のある予兆',
  tocKiro: 'Kiro はどう作ったか',
  tocHooks: '一度も動かなかった hook',
  tocLessons: '学んだこと',
  tocTryIt: '試してみる',

  whatHeading: 'できること',
  whatP1:
    '墓の形は、その応募がどこまで進んだかで決まります。書類応募で終わったものは素朴な石、リクルーター面談なら十字架、技術面接ならオベリスク、最終面接ならモニュメント。墓は時間とともに風化し、掘り返したばかりの土から、ひび割れ、そして苔へと変わっていきます。',
  whatItem1Label: '検視。',
  whatItem1Desc:
    'Dr. Cornelius Grimsby は、優しくて少しブラックユーモアのあるヴィクトリア朝の検視官です。死因、致命傷、三段階の予防計画を書き、墓石に墓碑銘を刻みます。頼めば報告書を読み上げてもくれます。',
  whatItem2Label: '予兆。',
  whatItem2Desc:
    '進行中の応募が、以前ほかの応募が命を落とした段階に達すると、その横に水晶玉が現れます。開くと、検視官がそれらの検視から得た教訓を思い出させてくれます。AI の呼び出しは不要です。',
  whatItem3Label: '復活。',
  whatItem3Desc:
    'クールダウンが終わると、墓から骸骨の手が這い出してきます。復活させると、新しい応募は検視官の計画をチェックリストとして引き継ぎ、古い墓は空のまま口を開けています。',
  whatItem4Label: '幽霊。',
  whatItem4Desc:
    '30 日間音沙汰のない応募は幽霊になってさまよい、ワンクリックで丁寧なフォローアップのメールを下書きできます。',
  whatItem5Label: 'ほかにも。',
  whatItem5Desc:
    '不採用メールを貼り付ければ、検視官がフォームを埋めてくれます。時間をさかのぼって就職活動を一夜ずつ再生したり、すべての検視に共通するパターンについて検視官の評決を求めたり、一年を Graveyard Wrapped のカードにまとめたりもできます。',
  whatP2:
    'データはすべてブラウザの中に残ります。アカウントもサーバーのデータベースもありません。共有の AI キーでも、Claude、ChatGPT、Gemini、DeepSeek の自分のキーでも動き、キーボードだけで操作でき、文字のコントラストは WCAG AA を満たし、システムが「動きを減らす」を求めればアニメーションはすべて止まります。',
  autopsyAlt:
    'クリーム色の紙に書かれた検視報告書：死因、致命傷、要因、教訓、三段階の予防計画、そして Dr. C. Grimsby の署名',
  autopsyCaption: '検視：何がこの応募を死なせたのか、そして次が同じ死に方をしないための三つのステップ。',
  premonitionAlt:
    '進行中の応募に表示された予兆のパネル。同じ段階での以前の検視から得た三つの予防策が並んでいる',
  premonitionCaption: '予兆：同じ段階が再び命を奪う前に、先に倒れた応募の教訓を見せてくれます。',

  omensHeading: '意味のある予兆',
  omensP1:
    'いちばん大事にしたルールはこれです。不気味な演出はすべて、あなたのデータについて本当のことを語っていなければならない。そうでなければ出さない。この墓地は、たまたま幽霊が出るダッシュボードのように読めます。',
  omensItem1: '過去 30 日以内に一つでも応募が死ぬと月は琥珀色になり、三つで血のように赤くなります。',
  omensItem2: '検視を待っている墓があると、暗闇から目が見つめています。検視が終わると、その目は閉じます。',
  omensItem3: '知らせを待つ応募があるあいだはカラスが旋回し、幽霊が増えるたびに霧が濃くなります。',
  omensItem4: '応募が死んだその瞬間に、稲妻が落ちます。',
  omensItem5: '応募が内定に変わると、墓地に夜明けが訪れます。',
  lightningAlt: '血の月の下の墓地。空の右側を稲妻が走っている',
  lightningCaption: '応募が死んだ瞬間に稲妻が落ち、サウンドをオンにしていれば鐘が鳴ります。',
  dawnAlt: '進行中の応募の一覧の下から金色の朝日が昇っている。そのうち二つは内定として表示されている',
  dawnCaption: '応募が内定に変わると、夜明けが訪れます。',
  omensTipTitle: '予兆の読み方',
  omensTipText:
    'すべての演出はアプリ内の「予兆の読み方」に載っていて、hook がその一覧をデザインのルールと同期させています。だから、説明のないものは画面に一つも現れません。',

  kiroHeading: 'Kiro はどう作ったか',
  kiroP1:
    '技術スタックは Next.js 16、React 19、TypeScript、Tailwind、そして IndexedDB のための Dexie です。Kiro はあらゆる段階で、四つの異なるやり方で関わりました。',
  kiroItem1Label: 'Vibe coding。',
  kiroItem1Desc:
    '最初のバージョンは、空のリポジトリと一回のチャットから生まれました。29 ファイル、12,687 行で、墓地の場面、検視、保存、復活、ダッシュボードまでそろっていました。その段階では、良し悪しを判断する前に、まずアプリを見る必要がありました。',
  kiroItem2Label: 'Spec。',
  kiroItem2Desc:
    'アプリが形になってからは、変更を Kiro の spec で進めました。v2 の spec には 12 の要件、14 のタスク、15 の正しさの性質があり、それぞれを Vitest と fast-check によるプロパティベーステストで確かめています。その後、小さな spec が三つ続きました。',
  kiroItem3Label: 'Run all tasks。',
  kiroItem3Desc:
    'v4 は、Kiro が一つの spec から丸ごと作りました。29 のサブタスクを一つずつタスク用のサブエージェントに渡し、デモ用の墓地、検視官のツアー、予兆、そして 11 の新しい正しさの性質を加えました。',
  kiroItem4Label: 'Steering。',
  kiroItem4Desc:
    '七つの steering ファイルが、プロダクト、構成、技術、検視官の語り口、不気味な UI のルール、日付、API ルートを扱っています。最後の二つは、バグから学んだ教訓の記録です。',
  kiroP2:
    '日付の steering ファイルがあるのは、new Date("2026-11-03") が UTC の午前 0 時を意味し、南北アメリカのユーザーにはすべての日付が一日早く表示されていたからです。いまでは暦の日付を YYYY-MM-DD の文字列のまま保存し、steering ファイルが古い書き方を禁じています。126 のプロパティベーステストは、シドニー時間でもニューヨーク時間でも通ります。',
  tourAlt:
    '検視官のツアー：暗くなった墓地の上に、Dr. Cornelius Grimsby からの「Good evening」のカードと、Back、Next、End the tour のボタン',
  tourCaption: 'ワンクリックでデモ用の墓地が読み込まれ、検視官が案内してくれます。このツアーは Kiro が v4 で作りました。',

  hooksHeading: '一度も動かなかった hook',
  hooksP1:
    '五つの hook が、保存時と各タスクの後にテストを実行し、UI ファイルを不気味な UI のルールに照らしてチェックし、予兆の一覧を steering ファイルと同期させ、API ルートを確認しています。v4 のビルド中、Kiro のセッション履歴には 142 回の hook 実行が記録されていました。UI のチェックが 85 回、予兆のチェックが 35 回、保存時のテストが 22 回です。',
  hooksP2:
    '驚いたことが二つあります。一つ目は、「Run all tasks」では hook がタスクのサブエージェントの中で動くため、メインのチャットには一切表示されないこと。私は Kiro のセッション履歴の中で見つけました。二つ目は、一度も動かなかった hook があったことです。トリガーが PostTaskExecution と書かれていましたが、Kiro が受け付ける名前は PostTaskExec でした。Kiro はエラーにはせず、そのトリガーが “is not a recognized name” だという警告をログに残して、そのまま処理を続けていました。',
  hooksTipTitle: 'hook が静かすぎると思ったら',
  hooksTipText:
    '動いたと思い込む前に、Kiro のログを確認してください。今回の修正は一語だけでしたが、それを教えてくれたのはログだけでした。',

  lessonsHeading: '学んだこと',
  lessonsP1:
    'spec と steering ファイルは、教訓を記録するときに最も役立ちます。日付のバグと「すべての演出に意味がなければならない」というルールは steering ファイルになり、その後の作業は言われなくてもそれに従いました。',
  lessonsP2:
    '正しさの性質は、振る舞いに対して同じ働きをします。「墓の復活日は死亡日より前にならない」といったルールが性質になれば、後の変更がそれをこっそり壊すことはできません。さらに AI の回答はすべて保存前にスキーマで検証されるので、形のおかしい回答はクラッシュではなく、検視官らしいエラーメッセージになります。',

  tryItHeading: '試してみる',
  tryItP1:
    'ライブデモを開いて「Wander a demo graveyard」を押してください。架空の応募が十件読み込まれ、検視官がツアーを始めます。インストールもアカウントも不要で、データがブラウザの外に出ることもありません。',
  tryItDemoLabel: 'ライブデモを開く →',
  tryItRepoLabel: 'GitHub でソースコードを見る →',
  tryItBuilderLabel: 'AWS Builder Center で詳しい記事を読む →',
  tryItTipTitle: 'Kiroween 2026 のために',
  tryItTipText:
    'Graveyard Shift は、Kiroween 2026 ハッカソンのために Kiro で作りました。リポジトリの .kiro フォルダには、この記事で触れた spec、steering ファイル、hook がすべて入っています。',
};

export default { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ja };
