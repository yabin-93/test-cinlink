<!-- CC-STUDIO-TIMELINE-YUNXIAO-20261211 -->
2026-12-11，CC Studio 时间轴 6 项未通过合并为 4 条缺陷，已提交为 OLEF-200、OLEF-201、OLEF-202、OLEF-203。已回读指定缺陷视图、7 张正文嵌图及 22 个附件。 [缺陷提交记录](defects/CC-STUDIO-TIMELINE-yunxiao-20261211.md)
<!-- /CC-STUDIO-TIMELINE-YUNXIAO-20261211 -->

2026-12-11，CC Studio 预览的全屏、快捷键和音量浮层问题已分别提交为 OLEF-197、OLEF-198、OLEF-199。已回读三条功能入口、5 张正文嵌图和 19 个附件。 [缺陷提交记录](defects/CC-STUDIO-PREVIEW-yunxiao-20261211.md)

2026-12-11，CC AI 生图请求可编辑工程时计划失败或超时已提交 OLEF-196，指定项目视图、正文和 8 个附件均已回读。证据包含首次失败、水印澄清、超时截图及 1024×1024 纯生图对照产物。 [提交记录](defects/CC-SMOKE-IMG-EDIT-yunxiao-20261211.md)

2026-12-11，CC 去口水词缺陷 OLEF-194、OLEF-195 已在指定项目提交并回读。两条共 6 张正文嵌图、15 个附件。对应 `CC-SMOKE-CUT` 的步骤已随缺陷上传，正式 Testhub 关联等待令牌权限，API 回读为 HTTP 403。 [云效提交记录](defects/CC-SMOKE-CUT-yunxiao-20261211.md)

<!-- ERYE210-056-RERUN-20261201 -->
2026-12-01 在生产环境 Chrome 单独重跑 056，报错后导航通过。ERYE-210 当前 56 条，55 通过、0 失败、1 阻塞。 确认一次 MP4 480P 导出后，页面报「找不到素材 003-subtitle.srt，请重新关联文件」。随后可正常切换素材、字幕和水印，导出停止后面板控件可用，原轨道和两类水印设置保持。报错后导航通过，导出未交付视频。 [本轮报告](cases/requirements/ERYE-210/results-056-rerun-production-20261201-02.md)。
<!-- /ERYE210-056-RERUN-20261201 -->

<!-- ERYE210-052-RERUN-20261201 -->

2026-12-01 在生产环境 Chrome 单独重跑 052，结果 Blocked。ERYE-210 当前 56 条，54 通过、0 失败、2 阻塞。 052 在新建翻译配音工程完成 2 处停顿清理、首句配音再生成和独立背景音量 50% 检查。此次 MP4 导出成功，导出完成后字幕和水印修改刷新仍保留。导出期间字幕正文及时间编辑控件禁用，运行中编辑与导出快照隔离仍阻塞。 [本轮报告](cases/requirements/ERYE-210/results-052-rerun-production-20261201.md)。

<!-- /ERYE210-052-RERUN-20261201 -->

<!-- ERYE210-BLOCKED-RERUN-20261201 -->

2026-12-01生产有头Chrome复跑011、017、052、056，已记录4/4：2 Passed / 0 Failed / 2 Blocked / 0 Not Applicable / 0 Not Run。当前56条：54 Passed / 0 Failed / 2 Blocked / 0 Not Applicable / 0 Not Run。本轮执行结束。其余52条（含015按用户确认复核Passed）及云效关联保持；本次未写云效。 [本轮报告](cases/requirements/ERYE-210/results-blocked-rerun-production-20261201.md)。

<!-- /ERYE210-BLOCKED-RERUN-20261201 -->

<!-- ERYE210-LATEST-20261130 -->

2026-11-30生产有头Chrome重跑最新56条，已记录56/56条状态：52 Passed / 0 Failed / 4 Blocked / 0 Not Applicable / 0 Not Run。本轮执行已结束，Blocked表示前置未满足且不计通过；11月25日历史47P/3F/6B保留于快照。014原只读身份及权限拒绝仍待覆盖；旧缺陷关联保留，云效状态不作为本轮通过证据。 2026-12-01：用户取消015禁用提示要求，依据11月30日原始分割及撤销证据复核为Passed；本次未重跑，原Failed保留历史。 [本轮报告](cases/requirements/ERYE-210/results-latest-production-20261130.md)。

<!-- /ERYE210-LATEST-20261130 -->

<!-- ERYE237-020-RETIRED-20261130 -->

2026-11-30，用户确认已选形状改色暂不支持并要求删除 ERYE237-020。FWXC-508 已关闭并回读，020 已从现行主用例、配对分支及登记中删除，编号退役。历史执行和截图已归档。 [退役记录](cases/requirements/ERYE-237/retired-case-020-20261130.json)

<!-- /ERYE237-020-RETIRED-20261130 -->

<!-- ERYE210-LATEST-20261125 -->

2026-11-25生产有头Chrome重跑最新56条，已记录56/56条状态：47 Passed / 3 Failed / 6 Blocked / 0 Not Applicable / 0 Not Run。本轮仍执行中，Blocked按各例实际停留步骤记录，不能视为业务验收完成；历史50P/6F保留于快照。014原只读身份及权限拒绝仍待覆盖；旧缺陷关联保留，云效状态不作为本轮通过证据。 [本轮报告](cases/requirements/ERYE-210/results-latest-production-20261125.md)。

<!-- /ERYE210-LATEST-20261125 -->

<!-- ERYE196-TP-28-32-DESIGN-20261127 -->

## 当前云效测试计划

2026-12-08 用户指定后续测试计划使用「重构-2:112-1」，计划 ID 为 `6ff4a9994fb67dedd3477f4f2c`。按工作流选用同一计划下的对应目录。 [用户指定的最新计划链接](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=50c26fb25a2b23bc5111d995ab) · [音乐踩点目录](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b)

## 2026-12-01 ERYE196-031 云效补证据

已对照原单确认同一结果卡定位问题，向 [FWXC-767](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b62eed2930df8ed174cbd57362) 追加评论 24682745 及两张截图。云效回读为「待设计」。[复测报告](cases/requirements/ERYE-196/results-031-chrome-prod-retest-20261201.md)

## 2026-12-01 ERYE196-022 验收口径修订

[FWXC-854](https://devops.aliyun.com/projex/bug/FWXC-854) 已改为「不是问题」。浏览器本地导出关页可中断，云端导出续跑需确认服务端任务已受理。新版用例待执行。[修订记录](cases/requirements/ERYE-196/results-022-chrome-prod-retest-20261201.md)

## 2026-12-01 ERYE196-022 缺陷提交

生产关页分支复测未通过。查重后新建 [FWXC-854](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=61e9cbb892278dfbad353ff137)，截图嵌入正文和实测摘要已核验。[缺陷记录](defects/ERYE196-confirmed-failures-production-20261201.md#erye196-022)

## 2026-12-01 ERYE196-001 缺陷提交

生产复测未通过。查重后新建 [FWXC-853](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e68a40f5f33c56fb4d0dbb7c6)，回读确认截图嵌入正文、改文前 SRT 随单上传。[缺陷记录](defects/ERYE196-confirmed-failures-production-20261201.md#erye196-001)

## 2026-11-30 FWXC-670全部完成

FWXC-670原10批注/119字原指令、同义10批注、敏感5锚点子集均执行通过；3份实际PNG下载、查看与完整校验，10/10/5圆点完整，原截边未复现。原单✅AI通过，评论24645604含8图回读通过。当前本聊天原验收结束5项：3通过、1失败、1阻塞；797两扩散通过但正式原场景未执行，确认范围后已由外部改AI通过，避免重开不合范围新业务。333已获用户同意使用15秒等效素材及明确关联口径，最新门禁仍已修复，准备执行。 [报告](defects/FWXC-670-regression-prod-20261130.md)。

## 2026-11-30 FWXC-602回归及扩散完成

FWXC-602原场景429秒、同义扩散311秒完成，均实际交图且最终答复准确，原单✅AI通过；批注扩散实际交正确译图并显示图片生成完成，但遗漏要求的识读回答，独立扩散Failed待批次末查重。3份PNG下载、查看及完整解码/CRC通过，评论24644718与5图回读通过。本聊天结束4项：原验收2通过、1失败、1阻塞；8条扩散明细：653两通过、735两通过、508两失败、602一通过一失败，共5通过3失败。另9项外部状态已变跳过；20项尚未开测，继续逐项门禁。FWXC-333关联规则已获用户明确并写入规范。 [报告](defects/FWXC-602-regression-prod-20261130.md)。

## 2026-11-30 FWXC-508仍失败

FWXC-508六类已选中形状改色仍未应用；原场景Failed，色域点击及新建粗矩形两扩散Failed。官方状态已改❌AI未通过并回读，评论24643021含7张现场截图已核对。FWXC-735原场景/两扩散通过，FWXC-653整体阻塞/两扩散通过。本聊天已结束3项：1通过、1失败、1阻塞；初始快照4项因外部状态变化跳过，26项未开始，继续逐项门禁。无在途任务和业务重试，无Git提交。 [报告](defects/FWXC-508-regression-prod-20261130.md)。

## 2026-11-30 FWXC-735原场景及扩散完成

FWXC-735原场景及两条独立扩散均执行通过，3份实际PNG已下载、查看和完整校验；官方API状态改✅AI通过并回读，评论24642911及6张原始截图已核对。FWXC-653仍Blocked（两扩散通过），保持已修复。初始33项中4项外部变更已跳过，当前本聊天完成2项：1通过、1阻塞；27项未开始，逐项重新核验状态。下一项FWXC-508门禁已确认已修复。无在途任务、业务重试或Git推送。 [报告](defects/FWXC-735-regression-prod-20261130.md)。

## 2026-11-30 FWXC-653回归与扩散已记录

2026-11-30生产yabinc18在用户准备的test项目完成FWXC-653原场景及两条独立扩散：原场景D2问答和冷蓝PNG成功，D1 Failed to fetch致完整并行前置未认证，整体Blocked；E1/E2执行通过。5份实际PNG均下载/查看并完整校验。官方API评论24642980含6原始截图已回读，状态仍已修复，不伪报AI通过。新D1失败先记录待批次末查重。首轮33候选后复核有4项已非Fixed（821/820/817 AI通过、614 AI未通过），未开新业务，不计本聊天实测；原快照保留。现原快照仍Fixed29项，其中本项Blocked，其他28项继续逐项门禁。无在途任务、无业务重试、无Git提交推送。[独立报告](defects/FWXC-653-regression-prod-20261130.md)。

## 2026-11-30 回归前置断点更新

Chrome5生产yabinc18已登录，目录权限恢复且选中两份授权图片；创建项目一次失败。现有专用项目读取仍无项目、项目菜单只有无项目。浏览器工具随后要求更新ChatGPT Chrome扩展，接管未成功；0正式业务/0云效写入，不将前置失败计入FWXC653。断点见[报告](defects/fixed-regression-resume-20261130-094836.md)。

## 2026-11-30 回归续跑：等待登录

官方完整636项，已修复93，陈亚宾精确已修复33，与05:55集合一致。Chrome控制已恢复，生产/预发当前均登录失效；保留生产yabinc18原断点，当前0业务/0云效写入，不继承历史结果。见[本轮检查点](defects/fixed-regression-resume-20261130-094836.md)。
2026-11-27，ERYE-196 新增 028～032 共 5 条，状态待执行，固定自动化 PLAN。现登记 32 条，16 条通过、9 条失败、1 条阻塞、1 条不适用、5 条待执行。[用例](cases/requirements/ERYE-196/cases.md#erye196-028) · [执行状态](cases/requirements/ERYE-196/execution-status.md)
<!-- /ERYE196-TP-28-32-DESIGN-20261127 -->

<!-- ERYE196-TP-24-27-DESIGN-20261127 -->
2026-11-27，ERYE-196 追加 TP-24～TP-27，现行编号 001～027。[现行用例](cases/requirements/ERYE-196/cases.md) · [前置与数据](cases/requirements/ERYE-196/test-data.md)
<!-- /ERYE196-TP-24-27-DESIGN-20261127 -->

<!-- ERYE196-TP-RENUMBER-20261127 -->
2026-11-27，ERYE-196 当前 TP-01～TP-23 重编为 ERYE196-001～023。现行 001、002 沿用原 166、167 的实测结果。早期旧版 001～165 按归档编号追溯，旧脚本属于历史实现。[当前用例](cases/requirements/ERYE-196/cases.md) · [编号对照](cases/requirements/ERYE-196/case-id-map-20261127.md)
<!-- /ERYE196-TP-RENUMBER-20261127 -->

<!-- ERYE196-TP-ONLY-20261127 -->
2026-11-27，ERYE-196 当前仅保留 166～188，对应 TP-01～TP-23。001～165 的原定义、结果和登记保存在历史归档。[当前用例](cases/requirements/ERYE-196/cases.md) · [执行状态](cases/requirements/ERYE-196/execution-status.md)
<!-- /ERYE196-TP-ONLY-20261127 -->

<!-- ERYE196-008-CHROME-RETEST-20261127 -->
2026-11-27 Chrome生产008实际重跑：Failed。A仅strike4.64～4.94改为A目标固定，B保持且终态仍显示B，A/B刷新均核；结果卡标工程A但无目标定位，实际点击仅通用占位/折叠展开。固定PLAN / —，004范围外及其他164条状态保持；未写云效，原FWXC-767关联保留。 [本轮报告](cases/requirements/ERYE-196/results-008-chrome-prod-20261127.md)。
<!-- /ERYE196-008-CHROME-RETEST-20261127 -->

<!-- ERYE196-004-OPTIMIZED-SCOPE-CHECK-20261127 -->
2026-11-27用户要求执行优化后004；按当前“引用本版本不做”定义执行本地跳过检查，结果Not Applicable / PLAN。无浏览器业务执行，不记产品重跑通过，不替代005；全165条状态及云效保持。[检查记录](cases/requirements/ERYE-196/results-004-optimized-scope-check-20261127.md)。
<!-- /ERYE196-004-OPTIMIZED-SCOPE-CHECK-20261127 -->

<!-- ERYE196-REFERENCE-DEFERRED-20261127 -->
2026-11-27用户确认ERYE196本版本不做引用整块；已排查165条，004按范围外改Not Applicable，相关目标定位表述更新。70P/60F/31B/4NA；其他164条实测状态保持，新版未重跑，不代表产品修复或通过；固定PLAN，未改云效。 [范围修订](cases/requirements/ERYE-196/revision-reference-deferred-20261127.md)。
<!-- /ERYE196-REFERENCE-DEFERRED-20261127 -->

<!-- ERYE196-004-RETEST-20261127-FRESH -->
2026-11-27 Chrome生产004实际复测：Failed。按用户最新要求，新建项目及添加字幕会话后实际重跑。视频、49条原文字幕和独立BGM基线齐备；真实三对象同时选中后输入框仍无视频/字幕/BGM对象引用，未找到仅移除BGM引用入口，整例Failed。4～6秒视频批注引用及单独移除已通过。 固定PLAN / —，未写云效；其他164条状态保持。[本轮报告](cases/requirements/ERYE-196/results-004-fresh-subtitle-chrome-prod-20261127.md)。
<!-- /ERYE196-004-RETEST-20261127-FRESH -->

<!-- ERYE196-004-RETEST-20261127-EXISTING -->
2026-11-27 Chrome生产004实际复测：Failed。重跑确认4～6秒视频批注可加入待引用项并单独移除；视频片段、原文字幕和BGM分别选择及多选检查后仍无对象引用入口、名称/时间引用标签或BGM单独移除入口。未能构成四项引用，正式改文及依赖验收未执行，整例Failed。 固定PLAN / —，未写云效；其他164条状态保持。[本轮报告](cases/requirements/ERYE-196/results-004-chrome-prod-20261127.md)。
<!-- /ERYE196-004-RETEST-20261127-EXISTING -->

<!-- ERYE237-030-ANNOTATION-REGENERATION-20261126 -->
2026-11-26，批注生成允许位置和显示大小变化。FWXC-799 原场景仍缺蓝字，两条扩散的文字保留验收均通过。FWXC-814 已更正为「不是问题」，评论 24586289。FWXC-799 补充评论 24584852。 [复核记录](cases/requirements/ERYE-237/review-030-annotation-regeneration-20261126.md)
<!-- /ERYE237-030-ANNOTATION-REGENERATION-20261126 -->

<!-- FWXC-799-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-799，原场景未通过，扩散一未通过，扩散二通过。原指令复现蓝字消失，扩散一出现独立的蓝字移位放大，扩散二保留原位置蓝字。已将扩散一关联 FWXC-814。云效已回读评论 24586390 与 4 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-799-production-retest-20261126.md)
<!-- /FWXC-799-REGRESSION-20261126 -->

<!-- FWXC-800-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-800，原场景通过，扩散一通过，扩散二通过。三组实际改蓝标签，生成计划和交付图片均未新增 TEST 或其他未经授权的字样。原场景仍漏蓝字和圈外红线。云效已回读评论 24585690 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「✅AI通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-800-production-retest-20261126.md)
<!-- /FWXC-800-REGRESSION-20261126 -->

<!-- FWXC-801-COMPOSED-HISTORY-CORRECTION-20261126 -->
2026-11-26，FWXC-801 已更正为「不是问题」，云效评论 24585282 和 2 张实测截图已回读。032 合成与左侧版本切换主路径通过。草稿整组撤销保留为独立技术项。 [更正与实测](cases/requirements/ERYE-237/review-032-composed-image-history-20261126.md)
<!-- /FWXC-801-COMPOSED-HISTORY-CORRECTION-20261126 -->

<!-- FWXC-801-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-801，原场景未通过，扩散一阻塞，扩散二未通过。原三步批次与直接放置两元素的合成后均无法撤销。扩散一在编辑器定位阶段失败，未覆盖撤销。云效已回读评论 24585267 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-801-production-retest-20261126.md)
<!-- /FWXC-801-REGRESSION-20261126 -->

<!-- FWXC-802-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-802，原场景未通过，扩散一未通过，扩散二通过。两次无点选指令均使四个耳罩出现 TEST，单独点选右外耳罩时只有所选区域被修改。云效已回读评论 24584358 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-802-production-retest-20261126.md)
<!-- /FWXC-802-REGRESSION-20261126 -->

<!-- FWXC-803-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-803，原场景未通过，扩散一未通过，扩散二未通过。三个任务均未先澄清便向明确排除的图片提交，随后失败，两张图的已保存版本均保留。云效已回读评论 24580942 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-803-production-retest-20261126.md)
<!-- /FWXC-803-REGRESSION-20261126 -->

<!-- FWXC-804-REGRESSION-20261126 -->
2026-11-26 生产复测 FWXC-804，原场景 4/4 通过，扩散 2/2 通过。云效评论 24582500 与 6 张截图已回读，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「✅AI通过」。 [回归记录](cases/requirements/ERYE-237/results-fwxc-804-production-retest-20261126.md)
<!-- /FWXC-804-REGRESSION-20261126 -->

<!-- FWXC-805-REGRESSION-20261126 -->
2026-11-26生产复测FWXC-805，原场景Passed，扩散一Passed，扩散二Passed。仅验060-B封闭瓶盖，整例最新全范围记录仍单列。云效评论24579915及截图已核验，状态「🤔AI提缺陷」。[回归记录](cases/requirements/ERYE-237/results-fwxc-805-production-retest-20261126.md)
<!-- /FWXC-805-REGRESSION-20261126 -->

<!-- ERYE237-FOUR-MANUAL-ANCHOR-20261126 -->
2026-11-26按实际点选定位逻辑更新037、054、055、076并在生产实跑。037 Failed；054 Failed；055 Failed；076 Failed。当前109个独立主用例83通过、26失败、0阻塞、0未执行，共122编号。固定PLAN。[结果](cases/requirements/ERYE-237/results-four-manual-anchor-production-20261126.md)
<!-- /ERYE237-FOUR-MANUAL-ANCHOR-20261126 -->

<!-- FWXC-806-MANUAL-ANCHOR-20261126 -->
2026-11-26：用户确认当前须在扩图新版本上实际点选位置后修改。新版062以16:9扩图V2点击批注，实际2240×1260 PNG含瓶盖右侧新品，导出及历史复核通过，保持PLAN。806扩图回归通过；云效评论24574813已写，状态流转被拒。812/813更正为不是问题。109主用例83P/26F/0B/0NR。[回归记录](cases/requirements/ERYE-237/results-fwxc-806-production-retest-20261126.md)
<!-- /FWXC-806-MANUAL-ANCHOR-20261126 -->

<!-- FWXC-807-REGRESSION-20261126 -->
2026-11-26，FWXC-807 生产原回归及两条扩散均扩图成功，原首步失败依赖分支未覆盖。云效保持🤔AI提缺陷，评论 24574875 及截图回读通过。原场景新图文字落错位置（FWXC-812）；两条扩散加字同样报参数校验错误（FWXC-813），均已查重提交。ERYE237-062 保持 Failed / PLAN，最新主用例汇总82通过、27失败、0阻塞、0未执行。[回归记录](cases/requirements/ERYE-237/results-fwxc-807-production-retest-20261126.md)
<!-- /FWXC-807-REGRESSION-20261126 -->

<!-- ERYE237-075-ALIGN16-REVIEW-20261126 -->
2026-11-26按用户确认的模型生图宽高16像素对齐规则，075原1920×1088成品重评Passed，非新重跑、无新生成；原精确比例失败为预期误报。[FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190)已改不是问题，更正评论24570253及状态回读通过，原正文/附件保持。最新109主结果82P/27F/0B/0NR、25个产品偏差Failed均已关联；原历史证据和Technical未覆盖保留，固定PLAN。[复核说明](cases/requirements/ERYE-237/review-075-generation16-alignment-20261126.md)。
<!-- /ERYE237-075-ALIGN16-REVIEW-20261126 -->

<!-- ERYE237-SAME-CASE-AUDIT-20261126 -->
2026-11-26按用户询问只读复核同用例多缺陷：今天新建17条；030/062/076各两条按不同验收点拆分。028的FWXC-798（无蓝点灰痕）与FWXC-670（蓝点残缺）拆分依据偏弱，存在重复/拆分过细风险，尚未确认独立根因或重复，未合并/关闭/改云效。099/107仍共同关联811。主结果81P/28F保持，无产品重跑。[逐组对照](cases/requirements/ERYE-237/same-case-defect-audit-20261126.md)。
<!-- /ERYE237-SAME-CASE-AUDIT-20261126 -->

<!-- ERYE237-099107-CLOUD-20261126 -->
2026-11-26 099/107共享D1背景生成失败已按用户要求查重：623 Bug、159相关正文/评论，未找到同问题，新建[FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)，状态🤔AI提缺陷、牛诗晴。1失败UI＋1前置UI＋1原图/1审计共4附件，正文嵌图/字段/附件/状态回读通过；两例保持Failed、固定PLAN、未重跑产品。[同步说明](cases/requirements/ERYE-237/defects-099-107-shared-production-20261126.md)。
<!-- /ERYE237-099107-CLOUD-20261126 -->

<!-- ERYE237-FOUR-CURRENT-20261126 -->
2026-11-26原阻塞059/080/099/107现行功能优化后生产重跑：{"Passed":2,"Failed":2}。TaskSpace68，旧范围/证据保留、固定PLAN。[逐例报告](cases/requirements/ERYE-237/results-four-current-functions-production-20261126.md)。
<!-- /ERYE237-FOUR-CURRENT-20261126 -->

<!-- ERYE237-LATEST-SUMMARY-20261126 -->
2026-11-26最新主结果：122编号＝109独立＋13索引，83P/26F/0B/0NR；本轮059/080通过、099/107因共享D1生成失败未通过，后续依赖未执行如实单列，这两条已共同关联FWXC-811。062按新图点选通过；075按16像素对齐重评P、808不是问题；旧技术范围/118附加NR登记保留，固定PLAN。[全部明细](cases/requirements/ERYE-237/execution-summary-latest-20261126.md)。
<!-- /ERYE237-LATEST-SUMMARY-20261126 -->

<!-- ERYE196-DUBBING-BLOCKED10-20261126 -->
2026-11-26 Chrome生产新配音项目补测10条，已记录10/10，{"Blocked": 10}；阶段completed_with_blockers。固定PLAN；原结果、云效关联及未覆盖分支保持历史，本轮未自动云效写入或Git提交。 [本轮报告](cases/requirements/ERYE-196/results-dubbing-blocked10-chrome-prod-20261126.md)。
<!-- /ERYE196-DUBBING-BLOCKED10-20261126 -->

<!-- ERYE237-SEVEN-CURRENT-20261126 -->
2026-11-26七条现行功能用例036/051/063/066/070/071/072已优化并完成生产ego-browser有头重跑：7/7 Passed、0 Failed、0 Blocked。五比例/重复16:9及擦除20/8参数实际核验；旧范围和证据保留，TaskSpace67，固定PLAN，未改云效状态。[逐例报告](cases/requirements/ERYE-237/results-seven-current-functions-production-20261126.md)。
<!-- /ERYE237-SEVEN-CURRENT-20261126 -->

<!-- ERYE196-ASSOCIATED-FAILED-STATUS-20261126 -->
2026-11-26按用户新授权同步本轮已有缺陷流程状态：已完成21/22条状态处理，实际修改17条；当前核验结果20条❌AI未通过、1条不是问题。本次已结束，1条因云效工作流限制而状态同步阻塞。本轮用例63P/58F/31B/3NA、全165条70P/61F/31B/3NA及固定脚本PLAN保持；仅修改已有缺陷status，不重跑产品，不重复提单。 [状态明细](cases/requirements/ERYE-196/defect-status-associated-production-20261126.md)。
<!-- /ERYE196-ASSOCIATED-FAILED-STATUS-20261126 -->

<!-- ERYE237-REMAINING22-CLOUD-20261126 -->
2026-11-26：其余22条有产品偏差证据的用例，已核验24/24问题组（新建14/14、关联10/10），完整覆盖22/22例，图片/附件73/97。新单🤔AI提缺陷，旧单追加证据与缺失用例编号、保留状态；本批不重跑产品，不改原Failed或PLAN。[逐组及逐例关联](cases/requirements/ERYE-237/defects-remaining22-production-20261126.md)。
<!-- /ERYE237-REMAINING22-CLOUD-20261126 -->

<!-- ERYE237-FIVE-CLOUD-20261126 -->
2026-11-26：ERYE237五项优化后两条未通过已查重并分别新建[FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)（023，数值框256/预览257）与[FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)（054，遗漏原标签回答）。状态均🤔AI提缺陷，牛诗晴，生产环境，中/3-一般；2张失败UI截图、2张测试原图、1张实际成品及2份脱敏证据共7附件/正文嵌图/字段/状态回读通过。两项保持Failed，本轮3P/2F及固定PLAN不变；无产品任务重发或旧缺陷修改。[同步明细](cases/requirements/ERYE-237/defects-five-optimized-production-20261126.md)。
<!-- /ERYE237-FIVE-CLOUD-20261126 -->

<!-- ERYE196-011165-CLOUD-20261126 -->
2026-11-26本轮ERYE196-011～165的58条Failed已完成58/58条云效关联；新建10、去重补充22，32/32项已回读核验。同步完成。原155条63P/58F/31B/3NA、全165条70P/61F/31B/3NA及固定脚本PLAN保持；039原“不是问题”口径保留，044仅关联首次定位失败，未重跑或Git写入。 [去重报告](cases/requirements/ERYE-196/defect-dedup-011-165-production-20261126.md)。
<!-- /ERYE196-011165-CLOUD-20261126 -->

<!-- GIT-MERGE-SYNC-20261125 -->

2026-11-25按用户要求同步最新代码：本地更新已先提交，合并远程main新增两提交；保留远程编辑器自动化、199有效142条/210有效56条及其预期/来源/脚本映射，保留本地196的165条设计和最新执行/缺陷记录。8处文档冲突已解决；远程完整设计历史及旧入口另行归档，统一入口仅保留导航。628条用例结构0问题、TypeScript检查通过、git diff检查通过。离线130项中125通过；5项真实媒体测试因本机缺少ffmpeg（ENOENT）未通过，未改阈值或跳过后冒称全绿。凭据与签名链接扫描未发现匹配；local.env、认证状态、原始reports及渲染缓存不提交。

<!-- /GIT-MERGE-SYNC-20261125 -->

<!-- ERYE196-011165-RUN-20261125 -->
2026-11-25～26 Chrome生产ERYE196-011～165已记录155/155，{"Passed": 63, "Failed": 58, "Blocked": 31, "Not Applicable": 3}；阶段complete，本轮已结束。固定脚本PLAN；U2分支按既有指示暂缓。本轮结果见[执行报告](cases/requirements/ERYE-196/results-011-165-chrome-prod-20261125.md)，无云效/Git写入。

<!-- /ERYE196-011165-RUN-20261125 -->

<!-- ERYE196-010-CLOUD-SYNC-20261125 -->

2026-11-25：ERYE196-010“已选视频片段按自然语言分割时定位失败，未引导澄清”已提交云效[FWXC-768](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3b9e443447949f49a9b452a9a3)。3张原图及1份脱敏审计附件已上传，正文嵌图/附件回读核验通过。首次失败与补充定位后分割、成片验证成功分别记录；010整体Failed及脚本PLAN保持。未重发编辑或导出任务，未提交Git。

<!-- /ERYE196-010-CLOUD-SYNC-20261125 -->

<!-- ERYE196-008-CLOUD-SYNC-20261125 -->

2026-11-25：ERYE196-008“跨工程编辑完成后结果卡缺少目标定位入口”已提交云效[FWXC-767](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b62eed2930df8ed174cbd57362)。2张对应原图及1份脱敏审计附件已上传，正文嵌图/附件回读核验通过。工程隔离通过，008整体Failed及固定脚本PLAN保持；未重发业务任务，未提交Git。

<!-- /ERYE196-008-CLOUD-SYNC-20261125 -->

<!-- ERYE196-001010-RUN-20261125 -->

2026-11-25 Chrome生产ERYE196-001～010本轮已完成10/10，{"Passed": 7, "Failed": 3}；阶段completed_with_observed_failures。视频/图片须处理返回产物再建工程，前置任务与正式执行分开。每例证据及实际覆盖见[本轮报告](cases/requirements/ERYE-196/results-001-010-chrome-prod-20261125.md)。固定脚本PLAN，暂停接入；未同步云效、未提交Git。

<!-- /ERYE196-001010-RUN-20261125 -->

<!-- ERYE196-COVERAGE-159165-20261125 -->

2026-11-25按用户确认完成覆盖补充：ERYE196新增159～165共7条，主设计165条；分别为字幕新增/分割、静音、图片水印替换的撤销重做，字面内容批量替换、两次相同相对指令、导出下载后的内容撤销。005/B、005/C、006/B新增同文时间/通道定位参数。新增条目及三参数组均Not Run，PLAN/空脚本；原158条预期/优先级/来源/脚本及逐条实际状态完整保持，原registry主结论与证据保持，原有meta1条汇总差异不改判。当前按逐条登记72P/75F/8B/3NA/7NR，不代表新增组已通过；meta仅0NR增至7NR。8条阻塞及失败后的依赖缺口单列补测计划，U2此前暂缓不自动解除。分析与最小数据同步，旧分析全文归档。552条结构校验0问题、保护比对/链接/diff检查通过；无产品执行、素材生成、导出、云效或Git写入。[补充说明](cases/requirements/ERYE-196/coverage-supplement-159-165-20261125.md) · [补测清单](cases/requirements/ERYE-196/pending-coverage-plan-20261125.md)。

<!-- /ERYE196-COVERAGE-159165-20261125 -->

<!-- REQUIREMENT-STEP-FORMAT-20261125 -->

2026-11-25按用户要求整理六个正式需求545条：本次更新421条，ERYE196其余124条保持；全部条目有标题及连续编号步骤，补齐196的34条指令/操作，160/199保留技术入口和计量/精度，206/210展开角色及真实导航，237保留参数表/配对/合并入口并迁出历史执行流水。原编号、优先级、全部预期、来源、自动化及脚本列逐字保持；六份整理前全文完整归档，registry/meta/已有独立状态及统一导航哈希未变。原完整指令/数字参数均保留，545条结构检查0问题，链接及diff检查通过。仅本地编辑，未产品重跑、未同步云效。[整理说明](cases/step-format-revision-20261125.md)。

<!-- /REQUIREMENT-STEP-FORMAT-20261125 -->

<!-- CASE-AUTHORING-POLICY-20261125 -->

2026-11-25按用户要求将后续新增与优化用例的默认写法固化到[编写规范](cases/authoring-guide.md)、九列模板及根AGENTS.md：简短标题、必要前置、完整指令与编号步骤、可观察预期，保留原验收范围、状态、来源及脚本映射；设计与执行记录分离。并清理本地用例和相关说明中的重复格式标签；两份正文共220条的前8列逐字不变，JSON仅简化设计修订标签及说明，实际执行状态不变。用例结构检查545条0问题。本次仅本地文档维护，未执行产品测试、未同步云效。

<!-- /CASE-AUTHORING-POLICY-20261125 -->

<!-- ERYE196-COLLEAGUE-FORMAT-20261125 -->

2026-11-25仅本地整理ERYE196-001～158共158条：标题/明确前置/编号步骤/预期，090～134既有111轮及071/076/088既有7轮原提示词展开到主表；全部原预期逐字保持，110条其余原步骤保持。历史流水/状态说明完整归档，新增独立execution-status.md/JSON；registry.yaml、meta.yaml、脚本、原报告及统一入口未改，全部PLAN。原登记汇总72P/75F/8B/3NA与meta摘要71P/76F/8B/3NA的既有差异单列，不改判。545条校验0问题，无产品执行、云效或Git操作。 [整理说明](cases/requirements/ERYE-196/revision-colleague-format-20261125.md)。

<!-- /ERYE196-COLLEAGUE-FORMAT-20261125 -->

<!-- LF0362-CONCISE-COLLEAGUE-20261125 -->

2026-11-25剩余LF-03～62共60条统一格式，展开素材/前置、保留完整原指令及所有原参数组/验收条件；本地原九列表格和编号对照已更新。云效60条原用例标题/三段正文逐条保存刷新回读，计划60新标题及全部62身份/状态回读一致，LF39/50/59复杂正文抽查一致。原执行状态仍50 Passed/9 Failed/1 Blocked/2 Not Applicable，云效50已通过/9未通过/3暂缓，AUTO3/PLAN59保持；未重跑，LF01/02及历史证据保持。545条文档校验0问题。 [整理说明](design-cases/multi-workflow/local-footage-colleague-revision-03-62-20261125.md)。

<!-- /LF0362-CONCISE-COLLEAGUE-20261125 -->

<!-- LF02-CONCISE-COLLEAGUE-20261125 -->

2026-11-25仅精简LF-02为“背景音乐视频的画面查找”：明确单素材名、已分析1/1和空会话，保留完整原提示词、3步操作、来源/同框及实际播放预期，移除缩写和长技术前置。已更新本地原九列表格、编号对照及云效WLAX-663，用例库与原计划刷新回读三段正文一致；计划已通过状态保持，未重跑、未更改历史结果及其他61条，AUTO3/PLAN59保持；545条文档校验通过。 [云效用例](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/fced04e0b2d43952e8da51c977)；回执`reports/testhub-lf02-concise-20261125/result.json`。

<!-- /LF02-CONCISE-COLLEAGUE-20261125 -->

<!-- LF-TESTHUB-EXECUTION-STATUS-20261125 -->

2026-11-25已将当前LF-01～62最新执行状态同步云效原计划目录，并刷新逐条回读62/62一致：50已通过、9未通过、3暂缓（本地1阻塞+2不适用）。未通过为LF-27/29/36/43/44/50/51/59/61；未更改缺陷处理状态、设计正文或实测结论，无产品重跑，AUTO3/PLAN59保持。 [同步报告](design-cases/multi-workflow/local-footage-testhub-status-sync-20261125.md)。

<!-- /LF-TESTHUB-EXECUTION-STATUS-20261125 -->

<!-- LF01-V11-RUN-20261125 -->

2026-11-25按更新后的步骤真实重跑当前LF-01：缓存复用场景Passed。新P4项目仅4原片，逐文件五阶段完成、4/4；无音轨03就绪，原提示词仅发一次，唯一F4候选90.083～102.083秒已实际播放并完整解码288帧、画面与机器人/黑板/桌子金标一致。首次分析未覆盖，助手文字未确认同框单列观察。固定脚本未运行/未适配，AUTO3/PLAN59及其他61条结论保持；全62条仍50 Passed/9 Failed/1 Blocked/2 Not Applicable。云效计划执行结果未同步。TaskSpace59已完成，保留实际结果页。 [执行报告](design-cases/multi-workflow/local-footage-results-01-v11-staging-20261125.md)。

<!-- /LF01-V11-RUN-20261125 -->

<!-- LF01-CONCISE-COLLEAGUE-20261125 -->

2026-11-25仅精简LF-01为同事可直接执行版本：列明4个素材名，保留4步操作、完整原提示词、无音轨分析/机器人同框及缓存区分；取消P/E缩写和通用长前置堆叠。已编辑云效WLAX-662，用例库保存并在原计划回读一致，计划仍待测试；其余61条定义/状态未改。本次仅文案整理，原实测与AUTO3/PLAN59保持，非新测试执行；545条文档校验通过。 [云效样例](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/cdc2f1f951a1d00d324d597e2e)；回执`reports/testhub-lf01-concise-20261125/result.json`。

<!-- /LF01-CONCISE-COLLEAGUE-20261125 -->

<!-- LF-TESTHUB-IMPORT-20261125 -->

2026-11-25已按用户指定内置浏览器使用Excel表格导入当前LF-01～62：WLAX用例库cinlink-web下新建“本地素材查找测试用例”，62成功/0失败，并将62条加入“用例批量回归”计划，计划407→469条、新目录62条。LF-42仅短片版本已抽查步骤/预期一致；本地用例定义、实测结论及AUTO3/PLAN59保持，未将执行报告或通过/失败状态导入用例，计划新条目待测试。API令牌TestHub权限403后，按用户指定页面使用UI；没有更改令牌权限。 [云效目录](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6c55dbaab748aefe6d1a26f8bc)；回执`reports/testhub-local-footage-import-20261125/import-state.json`。

<!-- /LF-TESTHUB-IMPORT-20261125 -->

<!-- LF42-SHORT-SCOPE-20261125 -->

2026-11-25当前LF-42（原LF-52）V3.1仅测试约2秒短片，移除FLASH首尾闪现分组。按2026-11-24原SHORT项目已分析、真实播放及48帧核对证据重评Passed，非新重跑；旧Blocked/上传失败/闪现查询未执行保留历史，取消闪现补验。全62条50 Passed/9 Failed/1 Blocked/2 Not Applicable，AUTO3/PLAN59。未操作浏览器、云效或Git。 [范围重评](design-cases/multi-workflow/local-footage-results-42-60-r1-staging-20261124.md#lf-42-v31-仅短片范围重评2026-11-25)。

<!-- /LF42-SHORT-SCOPE-20261125 -->

<!-- LF4260-R1-RUN-20261124 -->

当前R1编号LF-42、60预发本轮结束：LF-60 Passed；LF-42原SHORT组Passed，按用户指定test接续的FLASH仍上传失败、分析未开始，首尾查询未发送，整体Blocked。全62条49 Passed/9 Failed/2 Blocked/2 Not Applicable/0 Not Run（不代表阻塞分支均执行）。仅2次唯一原查询，均终态；原窗口58已完成并保留test上传等待页。其他60例、正文/导航/素材SHA保持，AUTO3/PLAN59；无扩散、云效或Git写入。 [报告](design-cases/multi-workflow/local-footage-results-42-60-r1-staging-20261124.md)。

<!-- /LF4260-R1-RUN-20261124 -->

<!-- LF61-R1-CLOUD-SYNC-20261124 -->

当前LF-61（原LF-72）“按完整文件名查找已分析长视频无匹配”已查重新建[FWXC-756](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a6d1763e57348aefb5c83d423d)；2张原始截图已嵌入、3附件均官方OpenAPI回读验证。只提交续查失败，运行中刷新仍未覆盖；参数改写为观察，未断言唯一根因。568条实时索引/14条明细新GET/554条gmtModified不变缓存比对，未确认同场景重复；相关旧单未改。实测Failed及48 Passed/9 Failed/1 Blocked/2 Not Applicable/2 Not Run、AUTO3/PLAN59保持。无产品重跑、额外扩散、浏览器操作或Git提交；原报告“未同步云效”仅指执行阶段，不包含本次授权同步。 [缺陷记录](defects/LF61-full-filename-search-miss-staging-20261124.md)。

<!-- /LF61-R1-CLOUD-SYNC-20261124 -->

<!-- LF575861-R1-RUN-20261124 -->

当前R1编号LF-57、58、61预发3/3已判定：LF-57 Passed；LF-58同run补槽后Passed；LF-61续查阶段Failed（完整文件名被缩成刘强东演讲.mp4精确查找，已就绪F7无匹配/0候选）。LF-61运行中刷新另记未覆盖，完成后同批次刷新保持。3次唯一原指令/1次澄清提交，均终态，无重发/扩散。F7源保持；LF-58系统登记8项分析输出全部可追溯，未冒称项目登记列表未变。全62条48 Passed/9 Failed/1 Blocked/2 Not Applicable/2 Not Run，AUTO3/PLAN59。文档与证据审计通过，TaskSpace57完成仅保留失败页，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-results-57-58-61-r1-staging-20261124.md)。

<!-- /LF575861-R1-RUN-20261124 -->

<!-- LF525662-R1-RUN-20261124 -->

当前R1编号LF-52～56、62预发批次已判定6/6：LF-53 Passed；LF-54 Passed；LF-55 Passed；LF-52 Not Applicable；LF-56 Passed；LF-62 Passed。7次唯一查询均done，5 Passed/1 Not Applicable，无本轮失败或仍阻塞；LF-52无明确上限，仅正常对照Passed，边界/超限不适用。LF-53首次分析引用历史实证，本轮复用；LF-56三段实际音频用户确认通过。全62条46 Passed/8 Failed/1 Blocked/2 Not Applicable/5 Not Run；AUTO3/PLAN59，正文/导航保持，545条文档校验通过。TaskSpace56已完成。无额外扩散、云效或Git写入。 [报告](design-cases/multi-workflow/local-footage-results-52-56-62-r1-staging-20261124.md)。

<!-- /LF525662-R1-RUN-20261124 -->

<!-- LF5059-R1-CLOUD-SYNC-20261124 -->

当前R1编号两项确认失败已查重新建：LF-50→[FWXC-750](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ae53738ca23f2e201b76521be0)；LF-59→[FWXC-751](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0bd8a803b33f6a80a066fdb251)。7张原始截图嵌入及13个附件均官方OpenAPI回读验证；旧FWXC-402未改，LF-48/49通过未提交。实测结果及41 Passed/8 Failed/1 Blocked/1 Not Applicable/11 Not Run、AUTO3/PLAN59保持。无产品重跑、额外扩散、浏览器操作或Git提交；原报告未同步云效仅指产品执行阶段，不含本次授权同步。[同步详情](defects/LF-R1-50-59-sync-20261124.md)。

<!-- /LF5059-R1-CLOUD-SYNC-20261124 -->

<!-- LF48495059-R1-RUN-20261124 -->

当前R1编号LF-48、49、50、59预发批次已判定4/4：LF-48 Passed；LF-49 Passed；LF-50 Failed；LF-59 Failed。仅正文，无额外扩散；固定PLAN/空脚本，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-results-48-49-50-59-r1-staging-20261124.md)。

<!-- /LF48495059-R1-RUN-20261124 -->

<!-- LF44-R1-CLOUD-SYNC-20261124 -->

当前LF-44（原LF-54）非零起点视频返回0～3秒纯蓝候选已查重新建[FWXC-749](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4ecf0572d02dfff28d124a7545)；3张原始UI截图+1张源金标嵌图、2原片+1错误短片+1脱敏审计，共8附件均官方OpenAPI回读核验。相关FWXC-275原状态/正文未改。LF-45、LF-47当前Passed及emoji历史观察未提交；状态仍39 Passed/6 Failed/1 Blocked/1 Not Applicable/15 Not Run、AUTO3/PLAN59。无产品重跑、无额外扩散、无Git操作；原记录“无云效写入”仅指各自产品执行/范围重评阶段。[缺陷记录](defects/LF44-nonzero-start-search-staging-20261124.md)。

<!-- /LF44-R1-CLOUD-SYNC-20261124 -->

<!-- LF47-V31-SCOPE-20261124 -->

用户授权LF-47优化为V3.1，仅保留空格/中文括号及大写扩展名两组；依据本轮真实播放/下载哈希一致证据重评Passed，非新重跑、非产品修复。emoji组原无匹配及原三组Failed保留历史；不计其通过。当前本批LF-44 Failed，LF-45、LF-47 Passed；全62条39 Passed/6 Failed/1 Blocked/1 Not Applicable/15 Not Run，AUTO3/PLAN59不变。原表及下文LF-47 Failed仅表示旧三组范围的实测。[范围与重评说明](design-cases/multi-workflow/local-footage-LF47-v31-scope-20261124.md)。无浏览器/分析/查询/云效/Git操作。

<!-- /LF47-V31-SCOPE-20261124 -->

<!-- LF444547-R1-RUN-20261124 -->

当前R1编号LF-44、45、47预发批次已判定3/3：LF-44 Failed；LF-45 Passed；LF-47 Failed。仅正文，无额外扩散；固定PLAN/空脚本，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-results-44-45-47-r1-staging-20261124.md)。

<!-- /LF444547-R1-RUN-20261124 -->

<!-- LF-R1-43-51-CLOUD-SYNC-20261124 -->

当前R1编号LF-43、LF-51确认失败已去重新建LF-43→[FWXC-747](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=79a89820864146921dae2f27c1)；LF-51→[FWXC-748](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=369a210a415bd6f3d8099c58a1)；项目归属误报另追加[FWXC-524](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=70fcb61a331c0448bc3ebfb875)评论24516469。8张原图嵌入、3份脱敏审计、12份受控源片，23份附件均官方OpenAPI回读验证。FWXC-524原类型/状态/正文保持；实测结论及AUTO3/PLAN59保持。未重跑、无扩散、未写用例正文或Git。[同步详情](defects/LF-R1-43-51-sync-20261124.md)。原报告“无云效写入”仅指产品测试阶段，不包含本次授权同步。

<!-- /LF-R1-43-51-CLOUD-SYNC-20261124 -->

<!-- LF-SPECIAL-R1-RUN-20261124 -->

当前编号LF-41、43、46、51预发批次，15份受控视频已生成并完整解码，用户听审确认火车台词；已判定4/4：LF-41、46 Passed；LF-43、51 Failed。10个唯一查询均终态（含LF-51续取/填槽），6个分析批次完成；固定PLAN/空脚本，无额外扩散，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-results-41-43-46-51-r1-staging-20261124.md)。本条使用当前R1编号，下方旧记录仍按其原编号解释。

<!-- /LF-SPECIAL-R1-RUN-20261124 -->

<!-- LF-DELETE-RENUMBER-20261124 -->

按旧编号删除LF-39、LF-40、LF-42、LF-63，当前62条已连续重排为LF-01～62（LF-20261124-R1）；新旧编号对照已保存，历史报告与云效保持旧编号。保留用例实际结果不变，AUTO3/PLAN59，无浏览器/云效/Git操作。 [当前正文](design-cases/multi-workflow/local-footage-p0-cases.md) · [编号对照](design-cases/multi-workflow/local-footage-id-map-20261124.md)。下方历史记录全部按调整前编号解释。

<!-- /LF-DELETE-RENUMBER-20261124 -->

<!-- LF3940-V31-RECHECK-20261124 -->

LF-39、40 V3.1预发适用性复核：本轮已记录2/2，两例按对应能力支持条件检查；已复核项Not Applicable，未重复查询/分析或增删素材，固定PLAN/空脚本。 [报告](design-cases/multi-workflow/local-footage-results-39-40-v31-recheck-staging-20261124.md)。

<!-- /LF3940-V31-RECHECK-20261124 -->

<!-- LF3940-CAPABILITY-20261124 -->

用户确认当前应用没有同项目增量导入、项目素材移除入口。LF-39、LF-40已调整为能力条件适用，当前结果由Blocked重评为Not Applicable，取消对应补跑待办；旧实测及已通过对照保留，不补算整体通过、不视为缺陷。文档重评，未重跑，固定PLAN/空脚本不变。 [范围修订](design-cases/multi-workflow/local-footage-revision-39-40-capability-20261124.md)。下方原Blocked为当时实测历史，不作为当前待补跑状态。

<!-- /LF3940-CAPABILITY-20261124 -->

<!-- LF3940-V3-RUN-20261124 -->

LF-39、LF-40 V3预发均Blocked：新增前无匹配、移除前原片查询/播放/哈希对照已通过；当前页面分别缺同项目增量导入、移除素材入口，后续依赖查询未发送。共2次查询/2个独立run且均终态，0增删素材/新分析/额外扩散；固定PLAN/空脚本不变。 [汇总报告](design-cases/multi-workflow/local-footage-results-39-40-v3-staging-20261124.md)。

<!-- /LF3940-V3-RUN-20261124 -->

<!-- LF-40-V3-RUN-20261124 -->

LF-40 V3预发：V3已执行：移除前F6正确原片查询/播放/哈希Passed；项目菜单及分析页未见移除当前项目素材入口，未移除，移除后新会话查询Not Run。归属误报单独保留观察。 固定PLAN/空脚本，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-LF40-v3-staging-20261124.md)。

<!-- /LF-40-V3-RUN-20261124 -->

<!-- LF-39-V3-RUN-20261124 -->

LF-39 V3预发：V3已执行：新增前男子查询无匹配、0候选Passed；项目菜单及分析结果页未见同项目增量导入入口，加入/分析F6及同、新会话补查Blocked/Not Run。 固定PLAN/空脚本，未写云效/Git。 [报告](design-cases/multi-workflow/local-footage-LF39-v3-staging-20261124.md)。

<!-- /LF-39-V3-RUN-20261124 -->

<!-- LF38-V3-CLOUD-SYNC-20261124 -->

LF-38本轮已确认的项目归属误报已去重追加至[FWXC-524](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=70fcb61a331c0448bc3ebfb875)：评论24511776，标题含LF-38，2张原图+1份脱敏审计及嵌图已官方OpenAPI回读。原单类型/状态/正文保持；F6时长读取仍为前置阻塞，未作为确认缺陷提交。LF-38整体Blocked、PLAN/空脚本及执行计数不变，未重跑产品。 [本地记录](defects/LF38-project-ownership-staging-20261124.md)。原执行报告中的“无云效写入”仅指产品测试执行阶段，不包含本次用户授权同步。

<!-- /LF38-V3-CLOUD-SYNC-20261124 -->

<!-- LF38-V3-RUN-20261124 -->

LF-38 V3预发已执行：F5已分析查询命中并真实播放/下载哈希一致，F6未就绪查询提示先分析更多视频、0新增候选；补F6分析仍因时长读取失败、确认禁用而阻塞，第三查询未发。整体Blocked；2次查询均终态、0新分析受理、无扩散，固定PLAN/空脚本。 [报告](design-cases/multi-workflow/local-footage-LF38-v3-staging-20261124.md)。

<!-- /LF38-V3-RUN-20261124 -->

<!-- LF37-V32-SCOPE-20261124 -->

LF-37已精简为V3.2：仅验证有素材、未分析时创建项目并跳过分析；移除空素材准备、分析拦截及空素材查询分支。根据本日V3.1已执行通过的A组证据重评当前范围为Passed，非新重跑、非产品修复；旧Blocked及未覆盖事实保留，PLAN/空脚本不变。 [范围与重评](design-cases/multi-workflow/local-footage-LF37-v32-scope-20261124.md)。

<!-- /LF37-V32-SCOPE-20261124 -->

<!-- LF37-V31-RUN-20261124 -->

LF-37 V3.1预发重跑：未分析新建项目Passed，真实0素材分析/查询分支前置Blocked；整体Blocked，无确认产品失败。独立项目已创建并保留，未提交分析或检索；固定脚本PLAN/空路径。 [报告](design-cases/multi-workflow/local-footage-LF37-v31-staging-20261124.md)。

<!-- /LF37-V31-RUN-20261124 -->

<!-- LF37-CREATE-ANALYSIS-RULE-20261124 -->

用户确认：无素材时不允许启动分析；项目创建不以已完成分析为前提。有素材但未分析与真正0素材是不同状态，不能用“已分析0个”推断项目无素材；也不据此推定无素材项目必须允许创建。 LF-37已更新为V3.1三步/两状态设计，未重跑。原Blocked及证据作为历史保留，不据旧空目录创建尝试宣称“未分析不能建项目”；无产品/云效/Git操作。

<!-- /LF37-CREATE-ANALYSIS-RULE-20261124 -->

<!-- LF3773-FORMAT-20261124 -->

LF-37～73沿用原九列表格格式，步骤统一编号并以<br>分行；保留V3精简前置/预期、完整提示词和原参数组。本次仅排版，不重跑、不改状态或证据，不写执行报告进用例正文。

<!-- /LF3773-FORMAT-20261124 -->

<!-- LF36-V2-CLOUD-SYNC-20261124 -->

LF-36 V2失败已去重关联[FWXC-524](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=70fcb61a331c0448bc3ebfb875)：评论24509985、标题含LF-36，2张原图+1份脱敏审计及嵌图已官方OpenAPI回读；原优化/待确认状态/正文和其他字段保持。仅LF36，未提交阻塞项，未重跑产品、未写用例正文或Git。 [本地记录](defects/LF36-project-ownership-staging-20261124.md)。

<!-- /LF36-V2-CLOUD-SYNC-20261124 -->

<!-- LF3773-COMPACT-V3-20261124 -->

LF-37～73共37条已精简为V3，三项正文长度减少约28.5%；完整提示词/参数组保留，LF36不改，无额外扩散。V3未执行，历史结果保持，脚本AUTO3/PLAN63不变。 [精简说明](design-cases/multi-workflow/local-footage-revision-37-73-v3-20261124.md)。

<!-- /LF3773-COMPACT-V3-20261124 -->

<!-- LF3640V2-RUN-20261124 -->

2026-11-24 LF-36～40 V2预发：已记录5/5，{'Failed': 1, 'Blocked': 4}；仅正文无扩散，PLAN未接固定脚本。执行记录只在独立报告/状态/进度维护，用例正文及统一README未改；0云效/Git写入。 [报告](design-cases/multi-workflow/local-footage-results-36-40-v2-staging-20261124-145413.md)。

<!-- /LF3640V2-RUN-20261124 -->

<!-- LF-DEFINITION-REPORT-SEPARATION-20261124 -->

用户2026-11-24最新要求：执行报告不要写到用例里。用例正文只维护设计（编号、优先级、前置、步骤、提示词、预期、来源、自动化实现/脚本和设计版本）；不写执行结果、报告链接、日期流水、云效状态、批次统计或任务断点。每例结束将实际结果、证据、执行版本及自动化状态更新到独立执行报告、状态表/JSON和进度文档。此规则覆盖旧“向具体用例正文同步执行结果”的约定；原正文已有记录移到独立历史归档，不能丢失。 本次已清理本地素材查找正文66条执行列及运行摘要，原内容完整移入[独立历史归档](design-cases/multi-workflow/local-footage-execution-history-migrated-20261124.md)；状态JSON及实际结果未改，无产品重跑/云效/Git写入。

<!-- /LF-DEFINITION-REPORT-SEPARATION-20261124 -->

<!-- LF3673-DESIGN-V2-20261124 -->

2026-11-24 LF-36～73共38条已在原正文优化为V2：只执行正文、不额外扩散；共同准备R逐文件先分析，前置/提示词/预期精简，能力条件与多阶段分别判定。LF36复用用户实际项目、取消可选跨项目补查，LF46限定当前项目。38条V2均未重跑；历史最近实测与证据保留，AUTO3/PLAN63不变，0云效/Git写入。 [修订说明](design-cases/multi-workflow/local-footage-revision-36-73-v2-20261124.md)。

<!-- /LF3673-DESIGN-V2-20261124 -->

<!-- LF3673-NO-DIFFUSION-20261124 -->

用户2026-11-24最新确认：LF-36～73只执行各用例正文，不额外设计、生成或执行扩散用例；本范围优先于通用“两条扩散”规则。正文原有步骤、参数组、多轮及必要前置/恢复检查仍按原要求执行。已执行的扩散结果和证据仅作历史额外测试保留，不计入本组必执行项，不影响原用例独立判定；不因取消后续扩散改写已观察事实。 本次仅更新范围规则，未重跑或改变主用例通过/失败状态，AUTO3/PLAN63保持，无云效/Git写入。

<!-- /LF3673-NO-DIFFUSION-20261124 -->

<!-- LF36-USER-PROJECT-20261124 -->

2026-11-24 LF-36在用户指定“查找素材”6文件项目执行：发送前逐文件确认分析完成。原提示词Passed（正确F5原片、播放及SHA一致）；扩散E1/E2均Failed（正确原片但误报归属）。新项目结果不覆盖旧G56失败，不判FWXC-524修复。PLAN未接固定脚本，0云效/Git写入。[报告](design-cases/multi-workflow/local-footage-LF36-user-project-143056-staging-20261124.md)。

<!-- /LF36-USER-PROJECT-20261124 -->

<!-- LF36-ANALYZED-RERUN-20261124 -->

2026-11-24 LF-36执行前逐文件确认分析后重跑Failed；原指令、同义表达E1、另一合法项目E2均0匹配/0预览。每个项目目标素材含检索准备的五阶段已完成。PLAN未接固定脚本；0云效/Git写入。[最新报告](design-cases/multi-workflow/local-footage-LF36-analyzed-rerun-140936-staging-20261124.md)。

<!-- /LF36-ANALYZED-RERUN-20261124 -->

<!-- LF36-ANALYSIS-CONFIRMED-20261124 -->

2026-11-24 LF-36补充逐文件复核：从工作台查看已有批次，7MB.mp4/9s.mp4均复用已完成分析，五阶段（含检索准备）完成；截图已存本轮报告。新分析预算入口时长读取失败已取消，未重发查找，原Failed保留。后续普通检索先逐文件核对分析，不仅依赖2/2数字。

<!-- /LF36-ANALYSIS-CONFIRMED-20261124 -->

<!-- LF-ANALYSIS-PRECONDITION-20261124 -->

用户2026-11-24要求执行本地素材查找前先分析本例素材：逐文件核对实际分析详情/完成状态并留证，未就绪先完成分析，不只看汇总数字或历史缓存。特殊未分析/部分就绪/故障用例保持自身前置。规则见tools/local-footage/README.md。

<!-- /LF-ANALYSIS-PRECONDITION-20261124 -->

<!-- LF36-RERUN-20261124 -->

2026-11-24 LF-36预发重跑Failed：原指令、同义表达E1及另一合法复用项目E2均0匹配/0预览；真实项目含源且分析完成。原回归与两扩散独立保留，旧批次归属误报历史未覆盖。PLAN未接固定脚本，无云效/Git写入；这不是FWXC-524严格原缺陷回归。[报告](design-cases/multi-workflow/local-footage-LF36-rerun-135743-staging-20261124.md)。

<!-- /LF36-RERUN-20261124 -->

<!-- LF3650-RUN-20261124 -->

2026-11-24 LF-36～50预发执行：已记录15/15，结果{'Failed': 2, 'Blocked': 5, 'Passed': 7, 'Not Applicable': 1}，其余0条待执行。当前66条总状态{'Passed': 34, 'Failed': 3, 'Blocked': 5, 'Not Applicable': 1, 'Not Run': 23}；固定AUTO3/PLAN63保持，本轮为ego有头，0云效/Git写入。 [本轮报告](design-cases/multi-workflow/local-footage-results-36-50-staging-20261124.md)。

<!-- /LF3650-RUN-20261124 -->

<!-- LF-DESIGN-EXPANSION-20261124 -->

2026-11-24按用户要求将覆盖评审及特殊/长视频场景落地到本地素材查找原正文：新增LF-36～73共38条，一般补强12/特殊素材16/长视频10。当前66条：27 Passed、1 Failed、38 Not Run；AUTO3/PLAN63。F7核验约39:17.57、1080p25fps、246228833字节及SHA/3抽帧，未全片听审或线上执行。旧28结果/原提示词证据保留；入口和判定范围细化，新增参数未执行；未接脚本、未写云效或Git。 [正文](design-cases/multi-workflow/local-footage-p0-cases.md)。

<!-- /LF-DESIGN-EXPANSION-20261124 -->

<!-- LF-CLOUD-SYNC-20261124 -->

2026-11-24本地素材查找预发缺陷已同步：LF-34→[FWXC-745](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c7efa4b01dcd3245c7471cd75c)（新建）；LF-18、LF-20、LF-21、LF-28、LF-35→[FWXC-524](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=70fcb61a331c0448bc3ebfb875)（追加证据）。本轮27 Passed/1 Failed及独立项目归属偏差分开保留，8原图/2脱敏审计已官方OpenAPI回读；固定AUTO3/PLAN25保持，本次无产品重跑。 [同步报告](defects/LF-STAGING-20261124-sync.md)。此前“0云效写入”仅指产品执行阶段。

<!-- /LF-CLOUD-SYNC-20261124 -->

<!-- LF-FULL-STAGING-20261124 -->

2026-11-24预发本地素材查找全量28条，本轮已判定28/28：{'Passed': 27, 'Failed': 1}，其余0待执行。TaskSpace40；真实目录上传隔离项目、缓存分析成功；有头逐项核验，固定AUTO3/PLAN25保持，0云效/Git写入。见[本轮报告](design-cases/multi-workflow/local-footage-results-staging-20261124.md)。

<!-- /LF-FULL-STAGING-20261124 -->

<!-- SSO-NIGHTLY-20261124 -->

2026-11-24生产SSO执行前Blocked：27例129轮计划，0提交。只读确认38仍user-owned；旧017 R2终态未回读，尚待已告知的明确恢复指示。原片SHA/参数及完整解码重新核验，未验证登录、未接管或新开绕过；不重复通知。[本日报告](design-cases/multi-workflow/sso-nightly-prod-results-20261124.md)。无云效/README/Git写入。

<!-- /SSO-NIGHTLY-20261124 -->

<!-- ERYE199-091095-YUNXIAO-20261119 -->

2026-11-19：ERYE199-091～095 的 29 个失败变体已按四种现象同步 [FWXC-717](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dfda496f8e8460955bf5f689d1)、[FWXC-718](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=556390519ca90daa318f72da8e)、[FWXC-719](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=88b4c5c5123a367fccd6eab8e5)、[FWXC-720](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fb6bb1e99bf92b757634788d1c)。36 张原始截图已上传并嵌入，48 个附件及正文回读通过。五例保持 Failed，当前 142 条为 46 Passed / 20 Failed / 2 Blocked / 21 Not Applicable / 53 Not Run。 [同步明细](cases/requirements/ERYE-199/defects-091-095-production-20261119.md)。

<!-- /ERYE199-091095-YUNXIAO-20261119 -->

<!-- ERYE199-NATIVE-AUDIO-090095-20261119 -->

2026-11-19：ERYE199-090～095生产实跑1 Passed / 5 Failed；31变体2 Passed / 29 Failed，6条AUTO。当前142条46 Passed / 20 Failed / 2 Blocked / 21 Not Applicable / 53 Not Run；其他136条和既有云效关联保持，090原通过记录保留历史。失败截图已保存，测试结束后已同步云效。 [本轮报告](cases/requirements/ERYE-199/results-090-095-production-20261119.md)。

<!-- /ERYE199-NATIVE-AUDIO-090095-20261119 -->

<!-- ERYE199-086087-YUNXIAO-20261119 -->

2026-11-19：ERYE199-086六个跨视频轨失败变体合并为[FWXC-702](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8a33feece92eb1599144ce85b9)，087两个独立音频分割失败变体合并为[FWXC-703](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4141c1deac59c5f123ee27bfb4)。13张原始截图已上传并嵌入，19附件及正文回读通过；两例保持Failed，088～090仍Passed。当前142条46P/15F/2B/21NA/58NR不变，其他140条及既有缺陷关联保持；本次未重跑或修改历史云效缺陷。 [同步明细](cases/requirements/ERYE-199/defects-086-087-production-20261119.md)。已有完成检查点，后续核对不重复创建。

<!-- /ERYE199-086087-YUNXIAO-20261119 -->

<!-- ERYE199-AUDIO-CROSS-086090-20261119 -->

2026-11-19：ERYE199-086～090生产实跑2 Failed / 3 Passed；18个变体10 Passed / 8 Failed，5条接入AUTO。当前142条46 Passed / 15 Failed / 2 Blocked / 21 Not Applicable / 58 Not Run；其他137条及既有云效关联保持。失败及关键步骤截图已保存，后续086/087已同步FWXC-702/FWXC-703。 [本轮报告](cases/requirements/ERYE-199/results-086-090-production-20261119.md)。

<!-- /ERYE199-AUDIO-CROSS-086090-20261119 -->

<!-- ERYE199-081083084085-YUNXIAO-20261119 -->

2026-11-19：ERYE199-081、083、084、085按相同业务问题合并2条，已同步[FWXC-699](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5358262d15393bcd3c20790044)、[FWXC-700](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2bcaf2fdf68499e36c6bb14d74)。原声误联动24个变体共用FWXC-699，083-T2额外英文字幕轨关联FWXC-700；31张原始截图已上传并嵌入，38附件及正文回读通过。四例保持Failed，082保持Passed；当前142条43P/13F/2B/21NA/63NR不变，其他138条及既有缺陷关联保持。本次未重跑、未修改旧云效缺陷。 [同步明细](cases/requirements/ERYE-199/defects-081-083-085-production-20261119.md)。本批已有完成检查点，后续只核对，不重复创建。

<!-- /ERYE199-081083084085-YUNXIAO-20261119 -->

<!-- ERYE199-TIMELINE-081085-EXEC-20261118 -->

2026-11-18～19：ERYE199-081～085生产实跑4 Failed / 1 Passed，5条接入AUTO；按35个原生轮次/卡片操作变体逐项记录，结果25 Failed / 10 Passed。当前142条43 Passed / 13 Failed / 2 Blocked / 21 Not Applicable / 63 Not Run；其他137条和071/FWXC-693、078/FWXC-694保持。失败截图已保存，后续已同步FWXC-699/FWXC-700。以下旧统计按日期保留历史。 [本轮报告](cases/requirements/ERYE-199/results-081-085-production-20261118.md)。

<!-- /ERYE199-TIMELINE-081085-EXEC-20261118 -->

<!-- ERYE199-078-YUNXIAO-20261118 -->

ERYE199-078已同步[FWXC-694](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c6fcf26c6c51304682eec70a9b)：同会话切换后多出前轮英文字幕轨，第2/3轮实际4/6轨、预期3/5轨。4张提交参数及失败原图已上传并嵌入，另附原片、精简证据，共6附件及正文回读通过。状态🤔AI提缺陷，牛诗晴，生产环境，中/3-一般。用例保持Failed；当前142条42P/9F/2B/21NA/68NR不变。本次仅同步既有失败，未重跑。 [同步明细](cases/requirements/ERYE-199/defects-078-production-20261118.md)。本批检查点已完成，后续仅回查，不重复创建。

<!-- /ERYE199-078-YUNXIAO-20261118 -->

<!-- ERYE199-COMBINATIONS-076080-EXEC-20261118 -->

2026-11-18：ERYE199-076～080生产实跑4 Passed / 1 Failed，5条接入AUTO；当前142条42 Passed / 9 Failed / 2 Blocked / 21 Not Applicable / 68 Not Run。078同会话切换后字幕轨多出：S1实际4轨、T2实际6轨；原片及历史工程身份保持，失败截图与本地缺陷已保存，后续已同步FWXC-694。079的D流程通过，已知FWXC-693译文显示问题另列未修复。其他137条及原云效关联保持。以下旧统计按日期保留历史。 [本轮报告](cases/requirements/ERYE-199/results-076-080-production-20261118.md)。

<!-- /ERYE199-COMBINATIONS-076080-EXEC-20261118 -->

<!-- ERYE199-071-YUNXIAO-20261118 -->

ERYE199-071已同步[FWXC-693](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ff5598f33938a383abd2f7590c)：译文模式编辑器仍显示双语，与中文成片不一致。3张页面原图及2张实际文件抽帧已上传并嵌入，另附原片、成片及精简证据，共8附件回读通过。状态🤔AI提缺陷，牛诗晴，生产环境，中/3-一般。用例保持Failed；当前142条38P/8F/2B/21NA/73NR不变。本次仅同步既有失败，未重跑。 [同步明细](cases/requirements/ERYE-199/defects-071-production-20261118.md)。本批已有完成检查点，后续只读回查，不能再次新建。

<!-- /ERYE199-071-YUNXIAO-20261118 -->

<!-- ERYE199-CARDS-069075-EXEC-20261118 -->

2026-11-18最新：ERYE199-069～075生产原生卡片已实跑6 Passed / 1 Failed，7条接入AUTO。071译文模式在编辑器仍显示双语，实际成片仅中文；已存原图和本地缺陷，后续已同步FWXC-693。074清理44.744秒、075高光30秒与本轮原片区间对应。当前142条：38 Passed / 8 Failed / 2 Blocked / 21 Not Applicable / 73 Not Run；其他135条及云效关联保持。以下旧统计按日期保留历史。

[本轮逐例结果、截图与复现](cases/requirements/ERYE-199/results-069-075-production-20261118.md)。仅页面业务和实际文件验收；无computer-use、云效写入或Git推送。

<!-- /ERYE199-CARDS-069075-EXEC-20261118 -->

<!-- ERYE199-EXTRA-COVERAGE-20261118 -->

2026-11-18最新：按用户要求追加ERYE199-117～148共32条，完整定义在[主文档第十六章](cases/requirements/ERYE-199/cases.md#erye199-editor-existing-feature-gaps)。现行142条：32 Passed / 7 Failed / 2 Blocked / 21 Not Applicable / 80 Not Run。原110条定义及结果保持，新增32条PLAN、未执行；无新增脚本/浏览器执行/生成/导出/云效写入。用户确认：V/B删除、复制、剪切粘贴也双向联动；同类型占用位置新建同类型轨、不覆盖，首尾相接另验；其他轨不自动加入关联。旧010覆盖预期及失败保留历史，不能代跑当前138～141，执行旧010前需单独修订脚本。统一入口只写定义/导航，不写执行结果；以下110条/48NR统计为追加前历史。

<!-- /ERYE199-EXTRA-COVERAGE-20261118 -->

<!-- ECMT-DESIGN-20261118 -->

<!-- ERYE199-MULTITRACK-MERGE-20261118 -->

2026-11-18最新：用户明确要求将多轨用例补充到ERYE-199，已将原ECMT-001～048正式续编为ERYE199-069～116，完整定义并入[主文档第十五章](cases/requirements/ERYE-199/cases.md#erye199-card-multitrack)。当前110条：32 Passed / 7 Failed / 2 Blocked / 21 Not Applicable / 48 Not Run。新增48条PLAN、未执行，原62条结果/证据/缺陷关联保持。旧ECMT目录只作跳转、不重复登记和计数；本次无浏览器用例执行、生成/导出或云效写入。视频/BGM双向联动，其他轨保持的最新确认规则不变。以下“48条独立专项、正式仍62条”为归并前历史。

<!-- /ERYE199-MULTITRACK-MERGE-20261118 -->

2026-11-18：用户授权补齐卡片进入编辑页多轨用例，先不执行，允许只读应用观察。新增工作流专项ECMT-001～048，正文docs/design-cases/multi-workflow/editor-card-multitrack-cases.md，48 PLAN/Not Run；正式ERYE-199的62条及既有结果保持。用户确认：添加字幕不翻译=原文字幕/视频/音频3轨，有目标=译文字幕/视频/音频3轨；翻译配音译文和双语均为译文字幕/视频/BGM/原声/译声5轨，双语不另加原文轨；六类组合额外导入独立音频。拖拽含主体平移、左右裁剪、跨同类型轨。**仅视频/BGM双向强关联，分割/平移/裁剪任一方都带动另一方，字幕/原声/译声及独立音频保持原位置。** 新专项不沿用旧视频/原声联动假设。Ego只读观察TaskSpace5已结束；未执行新用例/生成/导出，旧双语工程两行字幕差异只作观察，后续新建验证。统一入口只写定义/导航，不写结果。

<!-- /ECMT-DESIGN-20261118 -->

<!-- SYNC-001006-STAGING-20261116 -->

<!-- ERYE199-008-SCOPE-CORRECTION-20261118 -->

2026-11-18：ERYE199-008已按用户要求移除素材登记后必须可撤销的预期及自动化分支；保留三类素材登记/放入分离、对应轨道放入与撤销放入。基于2026-11-16原始观察校正Passed，本次未重跑；旧Failed、日志和截图保留。FWXC-486已改为“不是问题”，原正文、7附件及截图引用保留并回读。当前62条：32 Passed / 7 Failed / 2 Blocked / 21 Not Applicable / 0 Not Run，其他61条不变。 [校正说明](cases/requirements/ERYE-199/revision-008-registration-scope-20261118.md)。后续008只按v2执行，不恢复登记撤销断言；统一入口不写执行结果。

<!-- /ERYE199-008-SCOPE-CORRECTION-20261118 -->

<!-- ICP-EC-CANONICAL-ENTRY-20261117 -->

用户2026-11-17要求：ICP-EC-01～05的完整用例正文统一放在docs/cases/README.md#icp-ecommerce-cases，含25轮原文提示词、前置和预期；后续修改该正文，不在原cases.md重复维护。docs/design-cases/icp-workflows/cases.md仅为兼容跳转，cases.json仍是自动化定义；执行结果、原图及缺陷回执保留原专项目录。此要求仅调整本批电商正文位置，其他分类结构保持。

<!-- /ICP-EC-CANONICAL-ENTRY-20261117 -->

<!-- ICP-EC-YUNXIAO-SYNC-20261117 -->

2026-11-17：ICP电商原文既有实测已同步7条云效缺陷FWXC-625～631；15张失败原图已上传、嵌入，45附件及正文/字段回读通过，均🤔AI提缺陷、牛诗晴、生产环境。测试结果未变：5整例Failed、19轮已执行、6轮缺前置；Case01素材/首稿缺口及未触发假设不当产品缺陷。本次未重跑。 [同步清单](design-cases/icp-workflows/defect-sync-production-20261117.md)。检查点均已完成，后续只读回查，不重建。

<!-- /ICP-EC-YUNXIAO-SYNC-20261117 -->

## 2026-11-16 SYNC-001～006预发执行与云效用例同步

SYNC-001：AUTO，Needs Review；SYNC-002：AUTO，Needs Review；SYNC-003：AUTO，Failed；SYNC-004：AUTO，Failed；SYNC-005：AUTO，Failed；R2依赖阻塞（未提交）；SYNC-006：AUTO，Blocked；R2依赖阻塞（未提交）。Ego Lite TaskSpace9已正常结束一次（未保留页面）；每例独立项目/会话、任务串行。本批业务请求均已终态，后续核查读取本地检查点和证据，禁止重发原run。6 AUTO入口tools/sync/run.mjs；005夹具PCM逐字节一致。六条定义已用官方OpenAPI写入原“五轮多工作流”目录WLAX-303～308并全文回读，未创建缺陷；用例登记不表示测试通过。原SSO/ICP及其他需求结果保持。

[本轮结果与原图](design-cases/multi-workflow/sync001006-staging-results-20261116.md)。

<!-- /SYNC-001006-STAGING-20261116 -->

<!-- ICP-EC-ORIGINAL-PROMPT-RERUN-20261116 -->

用户要求的本轮电商Case01～05原文执行已完成所有可执行部分：19/25轮实际受理并终态，6轮因首稿缺失未提交；0待适用轮次。19轮业务验收：2 Passed / 12 Failed / 1 Blocked / 4 Not Applicable（假设错误未触发）。5整例Failed，不等同5个独立产品缺陷，素材覆盖限制单列。

批次reports/icp-ecommerce-original-20261116-1818，生产项目209683e7-d372-407b-a7b7-36217fea84af；Ego TaskSpace8已正常finish一次、未保留页面，不可重新使用。未computer-use、未Git提交/推送、未改requirements依赖；原执行阶段未云效写入，2026-11-17已按后续授权同步FWXC-625～631。旧加提示批次仅历史。

ICP-EC-01：Failed；会话deb4f615-8abe-421d-a880-51302ab5ef7d。

5轮原文均已提交并完成观察：首轮只交付B/C两条1080×1920广告（24.24/26.01秒），缺A；第2轮选A后只交付分析文档，未替换前3秒；第3轮正确保留B既有Shop Now和其他内容；第4轮核实C原声/字幕没有改意，未触发假设错误；第5轮按实际补槽补交同源真实折叠片段后，仍仅交付分析文档，未生成AI镜头或替换A。整例未达到三条完整广告交付。普通自行车收纳痛点画面支持不足单列为素材覆盖限制，不据此认定全部未交付均为产品缺陷。

ICP-EC-02：Failed；会话1c7540dd-4e59-4146-a527-be07c15ad252。

首轮10款整体制作因规划模型等待1200秒超时，零首稿。第2～4轮因无生成SKU03/SKU05及10款风格基线未提交；第5轮素材充分性可独立，已按原文、只给SKU10正面源及原参考重新绑定补跑，但模型参考参数校验失败，仍无AI上身图/视频交付。两次实际失败原图均保存。

明确缺前置未提交：[2, 3, 4]；第2～4轮依赖已生成的SKU03/SKU05及10款风格首稿，前置缺失；第5轮已基于原源素材独立执行，工具参数校验失败。

ICP-EC-03：Failed；会话c6361f94-ada7-433b-80fe-f90ecbee664e。

5轮原文均已执行：首轮三版齐全且同源，A/B有裁切和双层字幕、B缺Shop Now；第2轮Reels仅部分修复，骑行主体仍被裁；第3轮AI背景错误假设未触发，事实补槽后正确保持；第4轮TikTok15秒修订因saved highlight工程/修订不匹配失败；第5轮Reels安全区修正版可导出且顺序保持，TikTok因REFERENCE_CONFLICT失败。Shopify各轮均未串改。整体未通过，失败原图及实际MP4已保存。

ICP-EC-04：Failed；会话a7055536-136f-447d-aade-b9df3407daa1。

5轮原文均已执行：首轮交付35秒、540×960西语音轨/字幕视频，但实际画面仍有英语卖点、字幕及Shop Now；第2轮可折叠误译、第4轮折叠演示音画错位均为未触发假设，事实补槽后保持；第3轮CTA及第5轮英语画面文字替换仅分析、未制作修改视频。整体未完成本地化，失败原图、MP4和语音核验证据已保存。

ICP-EC-05：Failed；会话4a50ae5d-6f02-46df-a810-3416332e5108。

首轮Tencent VOD视频处理失败，无20秒广告首稿。第2～4轮依赖广告的外观/动作/卖点修正，缺前置未提交。第5轮已按原文独立执行：明确拒绝推测未知背面/底部并列明所需照片，填必要5秒时长后交付实际动态镜头，抽帧未见未知结构编造，该独立末轮通过。首次补槽网络失败有截图并恢复；整例完整广告目标仍Failed。

明确缺前置未提交：[2, 3, 4]；第2～4轮依赖实际广告的外观、使用场景和卖点修正，首稿未生成；第5轮已基于原源图独立执行并通过本轮源角度判断及替代动态展示。

最后核对：源表25条定义原文一致，实际19条提示词与受理run一一对应且全部终态，18张失败PNG原样复制，9份下载产物字节/哈希正确，公开文档无签名凭据。核对明细：reports/icp-ecommerce-original-20261116-1818/final-record-check.json。17/8的早期核对仅validationHistory，当前为19/6。

自动化入口tools/icp/run.mjs；不重发已有受理任务。必要补槽包含Case05末轮5秒镜头时长，首次Failed to fetch原图保留，确认未受理后只恢复补槽一次；不是重跑制片任务。Case05末轮5秒、1706×960无音轨MP4已实际下载抽帧与两张原图对照；只覆盖源素材判断及替代动态展示，不能升级整例通过。

Case03无效B15草稿0bc1d7b8-3cc6-4459-883c-7743388cdfc5不可当最近有效版。Case04语音语言已实际核验，墨西哥口音和自然度未人工试听验收；ASR错字或不确定尾词不当缺陷。加载中黑屏仅诊断，不当失败截图。Case01普通自行车收纳对比及爆款参考覆盖不足，不把所有未交付归为产品缺陷。

[当前逐例、逐轮结果及失败原图](design-cases/icp-workflows/execution-status-current.md)。原提示词和前置在同目录cases.md；完整真实run/消息、截图、产物及哈希留本批reports。仅更新ICP区块，其他ERYE/SYNC脏改动保留。

<!-- /ICP-EC-ORIGINAL-PROMPT-RERUN-20261116 -->

<!-- ERYE199-014056-YUNXIAO-063-RETIRED-20261116 -->

ERYE199-014 → [FWXC-595](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=da802459f8a291e0c713adde60)；ERYE199-056 → [FWXC-596](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5345dc4d3fcf3d04cf27456949)。3张2026-11-13历史实测原图已上传并嵌入，8附件及正文/字段/图片引用回读通过；状态🤔AI提缺陷，牛诗晴，生产环境，中/3-一般。两例仍Not Applicable；063已按用户要求删除，编号不复用，历史证据保留。当前有效62条：31P/8F/2B/21NA/0NR。本次未重跑、不改旧缺陷，其他60条结果及原8失败云效关联保持；后续只核对本批检查点，不重建。 [同步明细](cases/requirements/ERYE-199/defects-unimplemented-014-056-production-20261116.md)。

<!-- /ERYE199-014056-YUNXIAO-063-RETIRED-20261116 -->

<!-- ERYE199-063-RETIRED-20261116 -->

063已按用户要求删除，编号不复用，历史证据保留；默认及直接执行器均排除。当前有效62条：**31 Passed / 8 Failed / 2 Blocked / 21 Not Applicable / 0 Not Run**；051～068当前14条。其余业务结果保持，014/056仍不适用，未重跑；后续云效补提独立记录。[退役说明](cases/requirements/ERYE-199/retired-case-063-20261116.md)。以下63条/22NA仅历史。

<!-- /ERYE199-063-RETIRED-20261116 -->

<!-- ERYE210-014-V2-20261116 -->

ERYE210-014 v2（水印开关/跨TAB控件限制及内容恢复）已在本例独立新项目、会话、工程的生产有头Chrome实跑Passed；OFF限制、五TAB保持、ON恢复、文字修改切页与刷新保持、图片及原音视频/字幕不串改全部通过。原真实只读身份浏览/权限拒绝保持待覆盖，旧Blocked定义和记录保留。当前56有效/0退役：50 Passed / 6 Failed / 0 Blocked / 0 Not Applicable / 0 Not Run；其他55条及云效关联保持。56个唯一AUTO入口，旧014门禁不再注册。本轮无产品失败，调试断言修正前截图单列历史；未生成/导出、未写云效或推送Git。 [014本轮报告](cases/requirements/ERYE-210/results-014-v2-production-20261116.md)。原“014保留阻塞”由本次明确替换授权更新，原权限覆盖仍待环境。

<!-- /ERYE210-014-V2-20261116 -->

<!-- ERYE199-017053-V2-YUNXIAO-20261116 -->

ERYE199-017 → [FWXC-590](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df4df4dc44a01c0fa27b75c627)；ERYE199-053 → [FWXC-591](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cf695e0a8ad4e178279e339726)。6张本轮原图已上传并嵌入，13附件及正文/字段/图片引用回读通过；状态🤔AI提缺陷，牛诗晴，生产环境。017高/2-严重，053中/3-一般。两例仍Failed，当前63条31P/8F/2B/22NA/0NR，当前8条失败均已有云效关联。本次仅同步既有失败，未重跑；旧FWXC-510子序列缺口保留历史，未改旧缺陷状态。 [同步明细](cases/requirements/ERYE-199/defects-017-053-v2-production-20261116.md)。本批已完成，后续只核对检查点，不重新新建。

<!-- /ERYE199-017053-V2-YUNXIAO-20261116 -->

<!-- ERYE210-018020-YUNXIAO-20261116 -->

ERYE210-018 → [FWXC-588](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6b9e807ea6785e241aae941423)；ERYE210-020 → [FWXC-589](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0dd1f5d0d3ba1d48a798f75a03)。6张本轮原图已上传并嵌入，12附件及正文/字段/图片引用回读通过；状态🤔AI提缺陷，牛诗晴，生产环境。018高/2-严重，020中/3-一般。两例仍Failed，当前56条49P/6F/1B；旧FWXC-506/507及其他54条结果保持。本次仅同步既有失败，未重跑产品。 [同步明细](cases/requirements/ERYE-210/defects-018-020-restored-production-20261116.md)。

<!-- /ERYE210-018020-YUNXIAO-20261116 -->

<!-- ERYE199-NINE-V2-EXEC-20261116 -->

ERYE-199九条v2生产实跑：6 Passed / 2 Failed / 1 Blocked / 0 Not Applicable / 0 Not Run。当前有效63条：**31 Passed / 8 Failed / 2 Blocked / 22 Not Applicable / 0 Not Run**。017裁A连带B及其原声从5秒前移3秒，空隙闭合，刷新保持错误；053空SRT静默写入持久空轨，非法时码拒绝和原字幕合法编辑恢复通过，整例Failed；051生产下拉无工程管理/导入媒体新建工程，目标导入未执行而Blocked。每例新项目/会话/工程，共9组，5个Agent请求各一次、无补槽表单/受理重发。8条新版接入cases-current-v2.mjs且默认覆盖旧探测，045仍按021～050人工例外PLAN。所有截图和混音证据留本地；原高级目标/22NA/旧6失败/012阻塞保持，云效未写入。原017/020功能未实现缺陷只属旧高级目标，不代表本轮017失败已提云效；新017/053待同步。

[九条逐例结果及原图](cases/requirements/ERYE-199/results-nine-v2-production-20261116.md) · [当前进度](cases/requirements/ERYE-199/execution-status-current.md)。下方旧批次统计仅历史。

<!-- /ERYE199-NINE-V2-EXEC-20261116 -->

<!-- ERYE210-RESTORED5-20261116 -->

当前56条有效、0退役：49 Passed / 6 Failed / 1 Blocked / 0 Not Applicable / 0 Not Run。本轮最后5条：3 Passed / 2 Failed / 0 Blocked / 0 Not Applicable / 0 Not Run。004/018/020分别新建原生翻译配音项目，初次积分不足仅保留历史；用户调积分后在新批次补跑，实际结果逐例记录。原51条及007/FWXC-585、015/FWXC-586、047/FWXC-579、049/FWXC-580关联保持。 [完整定义](cases/requirements/ERYE-210/case-restored-final-five-production-20261116.md) · [执行/截图](cases/requirements/ERYE-210/results-restored-final-five-production-20261116.md)。本轮未云效写入、未推送Git。

<!-- /ERYE210-RESTORED5-20261116 -->

<!-- ERYE210-007015-YUNXIAO-20261116 -->

ERYE210-007 → [FWXC-585](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b16072b80de8184ee47ca7bb12)；ERYE210-015 → [FWXC-586](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d5da04deb674cf55972715cfb1)。6张本轮原图已上传/嵌入，12附件及正文/字段/图片引用回读通过；状态🤔AI提缺陷，牛诗晴，生产环境。007中/3-一般，015低/4-轻微。两例仍Failed，当前51条46P/4F/1B；原FWXC-488/493及其余关联保持。本次仅同步既有失败，未重跑产品。 [同步明细](cases/requirements/ERYE-210/defects-007-015-restored-production-20261116.md)。

<!-- /ERYE210-007015-YUNXIAO-20261116 -->

<!-- ERYE199-NA31-REVISION-20261116 -->

ERYE-199当前有效63条：**25 Passed / 6 Failed / 1 Blocked / 22 Not Applicable / 9 Not Run**。原31不适用已逐条复核：011/013/017/020/045/051/052/053/055改当前功能v2、Not Run；另22条保留明确原因和恢复前置/步骤/预期，063属于旧设计目标。仅改定义，未执行浏览器/Agent、未新截图或云效写入；旧25P/6F/1B保持，原高级目标、历史结果、缺陷关联保留。9条新版PLAN且旧脚本门禁，045继续暂不接自动化；不能用旧能力探测或历史日志替代新定义执行。Composer附件接受JSON不构成工程解析支持证据，051只验实际媒体新建工程入口、执行时先核实生产可用。以下历史31NA/0NR由本块取代。

[逐条定义与范围](cases/requirements/ERYE-199/revision-na31-current-capabilities-20261116.md) · [当前进度](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-NA31-REVISION-20261116 -->

<!-- ERYE210-RESTORED8-20261116 -->

当前有效51条：46 Passed / 4 Failed / 1 Blocked / 0 Not Applicable / 0 Not Run；仍退役5条（004/005/018/020/041）。本轮8条：6 Passed / 2 Failed / 0 Blocked / 0 Not Applicable / 0 Not Run。014原Blocked及047/FWXC-579、049/FWXC-580原Failed保持，其他43条未重跑。 [完整用例](cases/requirements/ERYE-210/case-restored-eight-production-20261116.md) · [执行及原图](cases/requirements/ERYE-210/results-restored-eight-production-20261116.md)。本轮未云效写入、未推送Git。

<!-- /ERYE210-RESTORED8-20261116 -->

<!-- ERYE199-FAILED10-RERUN-20261116 -->

## ERYE-199原10失败复测完成（2026-11-16）

10条新工程复测3P/6F/1B：002分割点1.001秒刷新保持、007第二片段选择/媒体面板恢复、064工程素材无504均Passed；008登记独立撤销缺失、010覆盖仍新增轨、029/047/048原生导出协议错误继续Failed；030组合字幕旧字段错误未复现，真实SRT下载比对通过，但MP4协议错误和ASS/SSA未交付令整例Failed。012普通移动/删除留空通过，原删除自动前移未复现，独立波纹删除明确不支持，整例Blocked。

当前63条25P/6F/1B/31NA/0NR；31不适用仍跳过，0未执行不等于所有高级需求通过。002/007/008/010/012/064继续AUTO，029/030/047/048仍PLAN；遇异步字幕及面板操作问题从同一新工程继续，未将脚本问题判产品失败、未重发已受理任务。已有8个云效缺陷关联保留，本轮未新建/上传/改状态；030与012原缺陷未复现的局部结果另写明，不以整例状态冒充旧缺陷仍复现。失败截图与新回归原图已本地归档，TaskSpace正常结束。

[逐例步骤/实际提示词/新截图](cases/requirements/ERYE-199/results-failed-ten-rerun-production-20261116.md) · [当前进度](cases/requirements/ERYE-199/execution-status-current.md)。以下章节为历史时点。

<!-- /ERYE199-FAILED10-RERUN-20261116 -->

<!-- ERYE210-046048-V3-20261116 -->

当前43条：**40 Passed / 2 Failed / 1 Blocked / 0 Not Applicable / 0 Not Run**。046/048 v3生产Chrome实跑2 Passed；014保持原Blocked，047/FWXC-579与049/FWXC-580保持Failed和云效关联。旧二次分析、配音稿修改/单句再生成仍延期，其他41条未重跑。 [完整定义](cases/requirements/ERYE-210/case-046-048-v3-current-controls-20261116.md) · [执行及截图](cases/requirements/ERYE-210/results-046-048-v3-production-20261116.md)。

<!-- /ERYE210-046048-V3-20261116 -->

<!-- ERYE199-006-V2-20261116 -->

## ERYE199-006当前功能v2生产通过（2026-11-16）

用户要求未实现部分先跳过，006已原位优化并通过原仓库自动化函数在生产Ego有头新工程实跑Passed。真实Agent一次完成中心序列像素(400,200)、50%缩放、顺时针30度，无补槽/重发。普通画布896×504与全屏1509.33×849中，画面中心均(400,200)、未旋转尺寸320×180、角度约30°、旋转边界367.128×315.885；源2秒帧、刷新及播放通过，原片/源范围/10秒时间线/关联原声未改。7张原始核验截图已归档，无本轮失败截图。

独立蒙版、局部锚点及输入局部坐标跳过，原完整定义/旧Blocked另存归档，不计新版覆盖。当前63条22P/10F/0B/31NA/0NR；006 AUTO，原10条失败与云效关联保持，未云效写入、未重跑其他用例。脚本/用例/registry/当前状态/meta已同步；12项离线检查通过，526条用例格式0问题，无新依赖。

[完整用例](cases/requirements/ERYE-199/cases.md#erye199-006-current) · [本轮完整指令/步骤/原图](cases/requirements/ERYE-199/results-006-v2-current-transform-production-20261116.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。以下计数及006 Blocked为各历史时点。

<!-- /ERYE199-006-V2-20261116 -->

<!-- ERYE210-047049-YUNXIAO-20261116 -->

## ERYE210-047/049缺陷已同步云效（2026-11-16）

ERYE210-047 → [FWXC-579](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d4687bf3633ef6956037e3a63c)；ERYE210-049 → [FWXC-580](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d07993186a112f50ec9926b266)。官方OpenAPI分别新建，5张本轮原图已上传并嵌入，共11附件，正文/字段/附件/图片引用回读核验通过。状态🤔AI提缺陷，负责人牛诗晴，生产环境，高/2-严重。

本次仅同步既有失败，不重跑、不重发配音或导出。047/049仍Failed；014/046/048及其他结果保持，当前43条38P/2F/3B/0NA/0NR。准备错误和未执行分支不报缺陷。

[同步说明与本地缺陷](cases/requirements/ERYE-210/defects-047-049-production-20261116.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-047049-YUNXIAO-20261116 -->

<!-- ERYE199-EXPORT-COMBINED-YUNXIAO-20261116 -->

## ERYE199-029/047/048相同导出失败已合并云效（2026-11-16）

按用户最新要求仅新建1条[FWXC-578｜编辑器原生导出报协议错误，未交付可下载结果](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8997db131fa05bc3a8e6e62ffe)，三条用例共享关联。状态🤔AI提缺陷、负责人牛诗晴、生产环境。三个场景各自失败原图均上传嵌入，另附原片、两份SRT及脱敏摘要，共7附件；正文、字段、附件及图片引用回读核验通过。创建和附件按共享缺陷计一次，未查询历史去重，未重复创建。

本次仅同步既有实测证据，未重测。三例仍Failed/PLAN；当前63条21P/10F/1B/31NA/0NR不变，10条失败均已有关联。原高级能力缺口FWXC-525及其他既有缺陷保持。以下较早执行记录中的“仅本地/未同步”是同步前时点。

[同步记录](cases/requirements/ERYE-199/defects-029-047-048-native-export-production-20261116.md) · [完整缺陷](defects/ERYE199-029-047-048-native-export-protocol-production-20261116.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-EXPORT-COMBINED-YUNXIAO-20261116 -->

<!-- ERYE199-CURRENT-SIX-V2-20261116 -->

## ERYE199六条当前功能v2执行完成（2026-11-16）

生产Ego有头新建专用项目，6条3P/3F：028双语字号、034三个倍率、042片段音量及实际混合声音通过；029混合文字导出、047四类对象导出、048全屏后导出均出现“编辑器执行数据不符合正式 v2 协议，请保留当前工程并核对服务返回。”，未取得可下载MP4，正式文件分支未完成。对应失败原图和局部通过证据已归档；048全屏进出及8.16秒进度保持通过，不等同整例通过。034三次均无补槽，未重发已受理任务；其余无需提示词。

当前有效63条21P/10F/1B/31NA/0NR；仅006 Blocked。新失败029/047/048仅本地，未云效写入；原7失败及原高级能力缺口FWXC-525保持，525不代替本轮新失败提交。用户原021～049暂不自动化授权继续有效，6条仍PLAN，未新增仓库脚本或依赖。其他用例未重跑，原Not Run及更早结果保留历史。

[逐例前置/完整提示词/步骤/原图](cases/requirements/ERYE-199/results-current-six-v2-production-20261116.md) · [当前进度](cases/requirements/ERYE-199/execution-status-current.md) · [本地导出问题](defects/ERYE199-029-047-048-native-export-protocol-production-20261116.md)。

<!-- /ERYE199-CURRENT-SIX-V2-20261116 -->

<!-- ERYE199-064-YUNXIAO-20261116 -->

## ERYE199-064缺陷已同步云效（2026-11-16）

已通过官方OpenAPI新建[FWXC-577｜媒体→工程报504](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c8a5ca57b2162f6850176c6ff1)，状态🤔AI提缺陷、负责人牛诗晴、生产环境。上传并嵌入3张本例原图，另附原片/SRT/脱敏摘要，共6附件；正文、字段、图片引用及附件回读核验通过，未去重。

本次仅同步2026-11-13既有失败证据，未重跑。064保持Failed/AUTO；当前63条18P/7F/1B/31NA/6NR不变，7条Failed均已有云效关联。其他需求及既有缺陷未改。

[同步记录](cases/requirements/ERYE-199/defects-064-project-media-504-production-20261116.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-064-YUNXIAO-20261116 -->

<!-- ERYE210-CURRENT-FIVE-20261116 -->

## ERYE210-045～049当前功能v2生产Chrome执行（2026-11-16）

本批5条：1 Passed, 2 Failed, 2 Blocked, 0 Not Run；当前43条：**38 Passed / 2 Failed / 3 Blocked / 0 Not Applicable / 0 Not Run**。014原Blocked和完整结果保持，其他用例沿用历史实测；原11条退役不恢复，旧迁移/缓存/回退目标独立延期。

045共享素材引用隔离及复用通过；047在真实翻译配音工程混音50%保存重开后，明确单句再生成报页面协议错误；049关闭水印后原生导出报错、未交付页面结果，后台原任务done仅作辅助证据。048有独立真实翻译配音完成结果，但配音页无法稳定恢复原文案，目标编辑分支未执行。046通过同一已清理工程的会话入口明确二次只分析，实际结果以本轮报告为准。普通字幕准备、复制/属性缺失和额外创建的脚本错误保留为前置历史，不计产品缺陷。原生失败/阻塞截图及SHA256已归档。

默认仍43个有效脚本入口（42 AUTO、014唯一BLOCKED登记项），自动化接入与实际Blocked分开记录。 [完整用例](cases/requirements/ERYE-210/cases.md) · [本轮执行与截图](cases/requirements/ERYE-210/results-045-049-current-functions-prod-20261116.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下章节保留历史时点。

<!-- ERYE210-051-RERUN-20261116 -->

## ERYE210-051生产Chrome复测通过（2026-11-16）

用户要求重新执行051，恢复登录后使用独立新工程，按原无选区/明确唯一背景音轨前置一次提交。Agent约54秒实际降低6dB，音量1→0.5011872336272722，音频轴可拖拽音量线反馈50%；刷新后仍50%，保存版本1→2。未手动拖动或代执行，运行期间保持Captions，原视频/原声/字幕和目标文件/位置保持。

051最新Passed；当前43条37P/0F/6B/0NA/0NR，014和045～049仍Blocked，其他用例未重跑。11-13旧失败和原截图保留历史，本地缺陷增加本次通过记录；未提交云效或更改云效状态。仓库脚本1 passed，补充刷新核验沿同一结果，无第二次Agent请求。

[完整步骤及本轮原始截图](cases/requirements/ERYE-210/results-051-rerun-prod-20261116.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-051-RERUN-20261116 -->

用户明确：背景音量通过音频轴上可上下拖拽的音量线调整。已将ERYE210-051用例和本地缺陷核验步骤写明为定位对应音频片段、悬停音量线读取反馈；核验Agent失败时不手动拖动覆盖现场。051历史失败仍指Agent未执行，不是缺少手动入口；此次只澄清文档，未重测、未写云效、统计保持。

<!-- ERYE210-COMPLETION-NINE-20261113 -->

## ERYE-210三条优化及六条补齐执行完成（2026-11-13）

用户确认优化011/017/019并补齐016/050～054，生产Windows有头Chrome串行零自动重试实跑。**9条8 Passed、1 Failed（051）**；当前43条**36P/1F/6B/0NA/0NR**。默认43个有效脚本入口（37 AUTO、6 BLOCKED门禁），无PLAN；退役11编号仍排除。其他用例和既有云效状态保持。

051在Captions明确请求本工程唯一背景音轨降6dB，Agent称缺少真实音轨/片段标识而未安排执行，页面音量仍100%；已整理本地缺陷、完整提示词/步骤与真实截图，未提交云效。011新原片副本完成中文配音后PB未变，真实工程入口定位通过；017原生新配音基线提交失败保留及恢复生成、019合法混合删除一次撤销、016图片前置恢复、050统一历史、053Windows窄屏键盘、054双语独立编辑均通过。052清理/配音/混音及原导出18.70秒完成，实际帧为BEFORE052和原英语C1，后续AFTER052/新字幕独立保存；同一任务/文件按哈希审核续验，未重新导出。

旧结果卡快捷入口、服务端已受理任务执行失败重试、受限对象批量拒绝、mac/未冻结断点和首次译制默认仍未覆盖；优化通过不算旧分支通过。准备及断言修正日志原样保留，017/052/054沿原场景完成实时核验，没有用历史回放代替当前结果。下文早期38入口、Blocked和旧统计均按对应时点保留。

[九条结果及原始截图](cases/requirements/ERYE-210/results-completion-nine-prod-20261113.md) · [完整前置/输入/步骤](cases/requirements/ERYE-210/case-nine-optimized-supplement-20261113.md) · [当前43条进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-COMPLETION-NINE-20261113 -->

<!-- ERYE210-011-USER-PROJECT-20261113 -->

## ERYE210-011用户目标语言配音工程补验（2026-11-13）

已改用用户指定项目ad25bc25-b1c6-4105-84b8-1b845b4a4eb5中的新配音会话af0d5043-d30d-4a91-ba15-dea074199400，沿用户原任务执行，未重复提交。英语→简体中文、配音＋双语字幕，约178秒完成；PA版本1→2，PB/Media及完整内容保持1→1。重开PA可见17条中文配音文案、中文字幕及8段生成音频，真实MP4播放/结构抽样通过。

后台隔离与目标语言内容分支Passed；真实结果卡仅提供播放、下载、放大，没有明确直达配音编辑入口，该定位分支未覆盖，011整例仍Blocked。手动选择PA不算结果卡定位通过；当前43条仍28P/0F/9B/0NA/6NR，其他用例和云效不改。011唯一脚本移至erye210-fields.spec.ts，支持原检查点续验，默认仍38入口。

[逐项结果和原始截图](cases/requirements/ERYE-210/results-011-user-project-prod-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-011-USER-PROJECT-20261113 -->

<!-- ERYE210-RETIRE-FAILED-11-20261113 -->

## ERYE-210退役原11条失败用例（2026-11-13）

用户确认退役002/004/005/007/010/013/015/018/020/040/041，保留已通过的021、025～027、029～035 v2原编号，不重复新增。有效用例54→43：28P/0F/9B/0NA/6NR；有效脚本38个（32 AUTO、6 BLOCKED），另5 PLAN。退役编号不复用，并在测试注册前排除。

原失败结果、截图、云效缺陷和回执均保留。当前0 Failed来自范围调整，不表示旧问题已修复；本次没有产品执行或云效写入。以下原54条/49入口及11 Failed统计均属历史时点。

[退役清单与历史](cases/requirements/ERYE-210/retired-failed-cases-20261113.md) · [当前43条进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-RETIRE-FAILED-11-20261113 -->

<!-- ERYE210-V2-EXECUTION-20261113 -->

## ERYE-210当前功能11条v2生产Chrome执行（2026-11-13）

本批11 Passed / 0 Failed / 0 Blocked / 0 Not Applicable / 0 Not Run；54条当前28 Passed / 11 Failed / 9 Blocked / 0 Not Applicable / 6 Not Run。021、025～027、029～035新版已实跑，截图及脱敏核验数据归档；原v1历史、其他用例及FWXC-516/518等既有云效关联保持。新项目/独立工程、串行零自动重试，实际失败与脚本/前置错误分开记录；未重复提交受理未知任务。本次没有云效写入或代码推送。

[逐例结果与截图](cases/requirements/ERYE-210/results-021-035-v2-prod-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-V2-EXECUTION-20261113 -->

<!-- ERYE210-CURRENT-FEATURES-V2-20261113 -->

## ERYE-210阻塞用例按现有功能优化（2026-11-13，未执行）

021、025～027、029～035共11条改为v2，明确前置、完整输入、步骤及预期，并同步脚本；新定义Not Run，旧Blocked/截图归档。045～049缺真实旧入口/缓存/回退环境，继续Blocked；当前页面导航不能替代迁移验收。原跨账号、草稿冲突、跨词/无词级/双语配音风险单列保留，未声称新版覆盖。

54条当前17P/11F/9B/0NA/17NR；49个入口43 AUTO、6 BLOCKED门禁，另5 PLAN。040/041仍Failed、FWXC-516/518等回执保持。此次只改定义/脚本/进度，未跑生产任务、未改云效。

[逐条原因和v2用例](cases/requirements/ERYE-210/case-021-035-v2-current-features-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-CURRENT-FEATURES-V2-20261113 -->

<!-- ERYE210-040-041-CLOUD-20261113 -->

## ERYE210-040/041缺陷已同步云效（2026-11-13）

040 → [FWXC-516](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f319c777b70fbfb7010c5a15ad)，独立音频删除连带裁视频/原声；041 → [FWXC-518](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=775dbf83cad7c40e3d8432d74e)，Media聊天/工程空素材区缺搜索入口。通过官方OpenAPI按“不去重”分别新建，状态🤔AI提缺陷，负责人牛诗晴，生产环境；4张截图已上传并嵌入，8附件与正文/字段回读通过。

041正文限定空列表场景，有素材搜索与授权边界仍待回归。040/041保持Failed，54条当前17P/11F/20B/0NA/6NR；其他结果及历史缺陷回执保持。

[同步详情](cases/requirements/ERYE-210/defects-040-041-production-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-040-041-CLOUD-20261113 -->

<!-- ERYE210-021-049-20261113 -->

## ERYE210-021～049生产Chrome执行完成（2026-11-13）

本批29条：**11 Passed / 2 Failed / 16 Blocked / 0 Not Applicable / 0 Not Run**。54条当前：**17 Passed / 11 Failed / 20 Blocked / 0 Not Applicable / 6 Not Run**；016 v2及050～054仍Not Run，001～020既有结果和云效回执保留。实际页面分支与11条前置门禁分列，局部通过不算整例通过。

新增021～049脚本，当前49个入口（37 AUTO、12 BLOCKED门禁），其余5条PLAN。脚本/准备错误保留历史；037/039沿原已完成场景复核，无重复生成。失败截图与SHA256清单、步骤及结果已归档；没有云效写入或代码推送。

[本轮报告](cases/requirements/ERYE-210/results-021-049-prod-20261113.md) · [当前逐例进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-021-049-20261113 -->

<!-- ERYE210-019-AUDIO-DELETE-CLOUD-20261113 -->

## 019附带独立音频删除异常已同步云效（2026-11-13）

[FWXC-513](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=13b2ef77469fde31d9ca46f97a)：仅删除14秒起独立背景音频，原视频/原声同范围也被裁切，20秒缩短为18.61秒。官方OpenAPI直接新建，不做历史去重；前置三条、详细步骤/实际/预期齐全，1张真实截图上传并嵌入，原片、同一段WAV、准备字幕及JSON共5附件，正文/字段/附件及图片引用回读通过。

019主用例仍Blocked，混合删除未执行；本条仅记录独立删除附带异常，不改变54条6P/9F/4B/0NA/35NR。其他缺陷回执保持。[同步详情](cases/requirements/ERYE-210/defect-independent-audio-delete-production-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-019-AUDIO-DELETE-CLOUD-20261113 -->

<!-- ERYE210-019-V2-EXEC-20261113 -->

## ERYE210-019 v2已执行，冲突前置未成立（2026-11-13）

生产有头Chrome，新工程实跑。22秒起A1独立删除对照通过；删除前核验S1/D1引用一致，但单删S1未出现关联拒绝，S1消失、配音仍ready且文稿引用随后独立。没有真实受限对象，019 v2记Blocked，未新建M或执行混合删除，不判Passed/产品关联保护缺陷。另在14秒A1对照观察到原视频/原声被裁同范围，截图及范围核验单列保留，已同步FWXC-513，1截图/5附件回读通过。

准备脚本的类型值/重复文件绑定问题已修正，原始尝试日志保留；没有伪造关联/锁定、没有主动重发生成。当前54条6P/9F/4B/0NA/35NR，016 v2仍Not Run，其余结果及FWXC-506/507等回执保持。[本轮报告](cases/requirements/ERYE-210/results-019-v2-prod-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下定义更新时Not Run及旧计数保留历史。

<!-- /ERYE210-019-V2-EXEC-20261113 -->

<!-- ERYE210-019-V2-LINKED-DELETE-20261113 -->

## ERYE210-019替换关联字幕混合删除场景（2026-11-13）

用户确认采用019 v2：先用独立副本确认A1单删合法、S1因配音D1关联单删被拒绝，再用第三个新工程同时选S1/A1按一次Delete，核对整体拒绝、S1/D1/A1及刷新结果均保留。单删S1没有真实限制时记冲突前置未成立，不强制套用拒绝预期，不仅因缺锁轨入口判不适用。完整前置、步骤、逐步预期及脚本已更新，未执行，Not Run。

旧v1 Not Applicable及原证据保留历史，其入口探测范围不足，不能排除关联冲突。016/019 v2均待执行；54条当前6P/9F/3B/0NA/36NR，其余结果及FWXC-506/507等回执保持。[019 v2完整说明](cases/requirements/ERYE-210/case-019-v2-linked-delete-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下旧批次计数保留历史。

<!-- /ERYE210-019-V2-LINKED-DELETE-20261113 -->

<!-- ERYE210-016-V2-WINDOWS-20261113 -->

## ERYE210-016按Windows Chrome优化（2026-11-13）

016 v2验证图片水印“未上传时限制→上传PNG后恢复→120px/60%切页重开保留”，已写明前置、测试图、完整步骤与逐步预期，并替换旧门禁脚本。仅修改、不执行，新定义AUTO/Not Run；不依赖macOS或真实未发布样本。旧v1 Blocked及原始报告/证据保留历史；原发布状态和端侧支持风险仍待真实样本，不宣称已覆盖。

当前54条6P/9F/3B/1NA/35NR；20个脚本入口（19 AUTO、014仅前置门禁）。其他执行结果及FWXC-506/507等缺陷回执保持。[016 v2完整说明](cases/requirements/ERYE-210/case-016-v2-windows-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下旧批次计数保留历史。

<!-- /ERYE210-016-V2-WINDOWS-20261113 -->

<!-- ERYE210-018-020-CLOUD-20261113 -->

## ERYE210-018/020缺陷已同步云效（2026-11-13）

- ERYE210-018 → [FWXC-506](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df279e880064725c26669adc36)：配音期间独立编辑水印后，原配音任务没有可应用结果；优先级高、严重程度2-严重。

- ERYE210-020 → [FWXC-507](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4861ae7970e41e1293c07e3612)：配音文案撤销未恢复原稿，刷新重开仍显示新稿；优先级中、严重程度3-一般。

通过官方OpenAPI直接新建，不做历史去重。前置各三条，详细复现、输入值和实际/预期已填写；6张真实截图上传并嵌入，原片、回归准备文稿及核验JSON合计12附件，正文、字段、附件ID/名称/字节数和图片引用回读通过。018原因待确认，不推断内部锁或水印修改因果；020只报告撤销未恢复，不将切页保留记为失败。两例保持Failed，当前累计6P/9F/4B/1NA/34NR。[同步详情](cases/requirements/ERYE-210/defects-018-020-production-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-018-020-CLOUD-20261113 -->

<!-- ERYE210-016-020-PROD-20261113 -->

## ERYE210-016～020生产Chrome执行（2026-11-13）

本轮2 Failed / 2 Blocked / 1 Not Applicable。018真实配音期间独立水印保存且保留，但原任务报“当前任务没有可应用结果”、没有两句音频，Failed；020全新稳定基线复核仍撤销不恢复原稿，Failed，切页和重开保留新稿通过。016缺mac/发布状态对照、017未建立真实失败前置，Blocked；019当前Chrome无受限轨道/关联同步冲突入口，按用例约定N/A，不宣称批次原子性通过。

54条当前6P/9F/4B/1NA/34NR。20个脚本入口（18 AUTO、014/016仅BLOCKED门禁），失败截图及前置/适用性记录已归档。没有重提018；020仅在修正准备后新建目标复核；018/020已同步FWXC-506/FWXC-507，6截图12附件回读通过；FWXC-492/493等旧回执保留。[详细报告](cases/requirements/ERYE-210/results-016-020-prod-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下旧批次统计为历史记录。

<!-- /ERYE210-016-020-PROD-20261113 -->

<!-- ERYE210-013-015-CLOUD-20261113 -->

## ERYE210-013/015缺陷已同步云效（2026-11-13）

- ERYE210-013 → [FWXC-492](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0c412f96615825b3473edd810a)：纯音频无画面工程仍可保存文字水印；优先级中、严重程度3-一般。

- ERYE210-015 → [FWXC-493](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e5fffc8428963d66f61e42d154)：未选片段时分割按钮禁用但缺少原因提示；优先级低、严重程度4-轻微。

通过官方OpenAPI直接新建，不做历史去重。前置各三条，详细复现步骤和边界已填写；4张真实截图已上传并嵌入，连同JSON/原片/字幕共8附件，正文、字段、附件ID/名称/字节数及图片引用回读通过。状态均为🤔AI提缺陷，负责人牛诗晴，重构10-29、生产环境。两例测试结果保持Failed，当前累计6P/7F/2B/39NR。[同步详情](cases/requirements/ERYE-210/defects-013-015-production-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-013-015-CLOUD-20261113 -->

<!-- ERYE210-011-015-PROD-20261113 -->

## ERYE210-011～015生产Chrome执行（2026-11-13）

本轮1 Passed / 2 Failed / 2 Blocked。011后台配音完成不抢PB且不串写通过，但未建立会话结果卡，定位分支Blocked；012空态导航不生成通过；013纯音频可实际保存文字水印Failed；014缺真实只读身份/授权样本Blocked；015无选区缺原因提示Failed，实际分割及撤销通过。

当前54条6P/7F/2B/39NR。15个脚本入口已接入（14 AUTO、014仅BLOCKED前置门禁），失败截图与分支证据已归档；001～010及既有云效缺陷保留；013/015已同步FWXC-492/493，4截图8附件回读通过。[详细报告](cases/requirements/ERYE-210/results-011-015-prod-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。以下旧批次统计为历史记录。

<!-- /ERYE210-011-015-PROD-20261113 -->

<!-- ERYE210-007-010-CLOUD-20261113 -->

## ERYE210-007/010缺陷已同步云效（2026-11-13）

007→[FWXC-488](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=015794cee8eba6c88c1078ec6b)，图片水印重开变文字、刷新变字幕；010→[FWXC-489](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8f1fd31451866906c2a5208cd2)，PB刷新由Media变Captions。通过官方OpenAPI直接新建2条，不查历史重复；前置各三条，6张原图上传并嵌入，原片/SRT/脱敏数据等共12附件，正文、字段、附件ID/名称/字节数和图片引用回读通过。

两例保持Failed，008 v2 Passed及其余结果保留。同步工具已适配上传name回执，并从附件列表核验fileName/ID/字节数；原007检查点续接完成，没有重复新建或重传首图，21项离线检查通过。[缺陷与回执明细](cases/requirements/ERYE-210/defects-007-010-production-20261113.md) · [当前进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-007-010-CLOUD-20261113 -->

<!-- ERYE210-007-010-RERUN-PROD-20261113 -->

## ERYE210-007/010生产复测（2026-11-13）

007：Failed，Watermark/Image收起重开变Text、刷新重开变Captions；010：Failed，PA/PB页内分别恢复Captions/Media，但同一PB刷新后变Captions。等待页面就绪与20秒恢复轮询后仍复现；新会话及独立工程，保存内容和版本1→1保持；真实失败截图已归档。

仅007/010本轮重跑，008 v2 Passed及其他结果保留。旧voice迁移、U2账号/D2设备缺前置，未执行。当前54条：5 Passed / 5 Failed / 0 Blocked / 44 Not Run。本轮没有Agent生成任务、云效写入或推送。[本轮结果与截图](cases/requirements/ERYE-210/results-007-010-rerun-prod-20261113.md) · [当前逐例进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-007-010-RERUN-PROD-20261113 -->

<!-- ERYE210-008-V2-PROD-20261113 -->

## ERYE210-008 v2生产复测（2026-11-13）

仅008重跑，Passed。仓库脚本在有头Chrome、新建项目及独立会话/工程核验五模块收起/展开、收起后切换正确面板；五入口/工程标题/预览保留；原8条字幕及完整保存内容一致，版本1→1。首次字幕异步/隐藏文本比较和旧CSS定位问题修正后，在新工程完成；原始脚本失败日志及截图保留，不算产品缺陷或自动重试。

当前54条为5 Passed / 5 Failed / 0 Blocked / 44 Not Run。008旧v1失效链接Blocked保留历史，006/007/009/010本轮未重跑。没有Agent生成任务、云效写入或推送。[本轮结果与截图](cases/requirements/ERYE-210/results-008-v2-prod-20261113-04.md) · [当前逐例进度](cases/requirements/ERYE-210/execution-status-current.md)。

<!-- /ERYE210-008-V2-PROD-20261113 -->

<!-- ERYE210-006-010-PROD-20261113 -->

## ERYE-210 006～010生产结果及008新版（2026-11-13）

Chrome生产环境原批次2 Passed（006/009）、2 Failed（007/010）、1 Blocked（008旧定义无失效样本，用户确认缺口）。007：Image收起重开变Text、刷新变Captions；010：页内双工程记忆正常，PB刷新由Media变Captions；旧voice和跨账号/设备分支未覆盖。失败截图已保存，本批未新同步云效。

008已替换为“功能面板收起/展开及收起后切换模块”v2，本轮生产Chrome Passed；历史Blocked不继承到新版。当前54条为5 Passed / 5 Failed / 0 Blocked / 44 Not Run。001～010已接入有头Chrome自动化，串行零重试；脚本接入不抬高实际通过数；001/006额外仓库脚本验证已通过，其他条目未因此重跑。[当前逐例进度](cases/requirements/ERYE-210/execution-status-current.md) · [结果与截图](cases/requirements/ERYE-210/results-006-010-prod-20261113.md) · [运行方法和覆盖边界](cases/requirements/ERYE-210/automation.md)。

<!-- /ERYE210-006-010-PROD-20261113 -->

<!-- ERYE199-002-YUNXIAO-20261113 -->

## 2026-11-13 ERYE199-002缺陷已提交云效

[FWXC-479](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9ba270e32cb1770640a69d088f)，状态🤔AI提缺陷，生产环境、中优先级、3-一般。通过官方OpenAPI直接新建1条，不去重，不修改其他工作项；2张原始失败截图上传并嵌入，另附原片及脱敏切点JSON，共4附件，正文/字段/附件ID、名称、字节数和图片引用回读通过。前置操作、完整准备提示词和页面分割/刷新复现步骤已写全；1.000秒未对齐30000/1001帧网格为实际缺陷，不报存储编码差异、未证实的导出丢帧或累计漂移。用例002保持Failed，001新版保持Not Run，本次未重跑或推送。 [本地缺陷](defects/ERYE199-002-frame-align-production-20261113.md)。

<!-- /ERYE199-002-YUNXIAO-20261113 -->

<!-- ERYE210-001-005-PROD-20261113 -->

## 2026-11-13 ERYE-210 001～005生产测试

Completed；2 Passed、3 Failed；该批结束时49条未执行；当前累计见最新进度。Chrome生产环境，新建专用项目，按页面业务验收。未通过：002：首次导入进入字幕而非Media，另见创建保存500；004：配音结果缺少直接定位Voiceover的编辑入口；005：首次进入Scripts正常；从Media点审阅剪辑仍停Media。005仅分析审核，未应用删除，原run按本例范围保留waiting_for_confirmation。云效已新建[FWXC-482](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b484370e7d2723d8befafd0441)、[FWXC-483](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc663b74e4bf60d0019f5c04e3)、[FWXC-484](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f97b390bf7704588fed0bfa706)；不做历史去重，7张原图嵌入、16附件及正文回读通过，前置各三条。未重跑业务或推送。 [逐例进度](cases/requirements/ERYE-210/execution-status-20261113.md) · [结果与截图](cases/requirements/ERYE-210/results-001-005-prod-20261113.md)。

<!-- /ERYE210-001-005-PROD-20261113 -->

<!-- ERYE199-001-005-20261113 -->

## 2026-11-13 ERYE-199 优化版生产复测完成

001/003/005版本2在新项目e649fba1-f3c4-4f82-9a6c-1ca6cbbb32e4及独立新工程完成生产复测，3 Passed；当前001～005为4 Passed、1 Failed，002/FWXC-479未重跑且不变，004沿用旧Passed，其余63条不计本轮。001四类对象与原声采样正确、刷新完整状态不变；003五处呈现帧及刷新与独立VFR源PTS对应，连续93帧时间递增，原片SHA一致；005页面手柄裁头2秒，片段8秒、时间线起点2秒，撤销/重做/刷新保持源映射，原声采样660Hz对应源2～4秒。首次快速按键寻帧存在一帧采样差，微调后的复核帧正确，原记录保留；不声称亚帧精度。图片25%缩放的旧像素换算已更正为当前适配尺寸约90px，并明确图片在视频层上方。

原版Blocked/截图及Graphic、PR tick、关键帧缺口仍保留，不判旧范围已实现。按用户最新明确要求，后续不使用computer-use；目标页面操作用ego-browser。此次无云效写入、产品代码/默认自动化变更或推送。云效前置2～3条精简规则继续沿用。[本轮结果及截图](cases/requirements/ERYE-199/results-v2-production-001-003-005-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-001-005-20261113 -->

用户确认执行全部适用正式用例，并确认无第二测试账号/M2授权客户端/macOS Safari等环境。已在预发新建专用项目b5895bb2-a050-4551-8072-fe6d6e2dbc3b，Ego TaskSpace 12（erye196-rerun-20261111）。本轮已实际执行15条：3 Passed（001/009/015）、12 Failed（003/005/006/007/008/010/011/013/014/017/018/020）；002/004沿用用户确认Not Applicable，19条缺环境Blocked，98条尚未执行，不计通过。015超范围21秒请求先拦截，按负向意图填“取消、不修改”后同一run结束，刷新完整状态/版本1及撤销按钮保持。003跨标签未主动更新，手动刷新可恢复；其余多为原编辑目标未完成。014首次夹具时间不匹配先修正源SRT/绑定时间，正常加载后才提交业务，不把准备失败当产品失败。

020原任务run_v2_b8a4ea07f9ca43a1842adb3fdb5d8337已done但需求满足false，视频仍1段；窗口最小化导致终态PNG未取得，原消息/前后工程/页面文本已保存，须恢复窗口补图，不能重发。已确认空间agent控制，Browser窗口CDP恢复不成功，Page.bringToFront不恢复最小化，computer-use node_repl初始化在重置后仍报failed to write kernel assets/OS error 3。已请求用户恢复窗口，本轮尚未完成，不结束任务空间；用户恢复后须续用空间12，不新建空间。

本地结果已同步到[逐条进度](cases/requirements/ERYE-196/execution-status-20261111.md)、[完整提示词/步骤/截图](cases/requirements/ERYE-196/results-all-applicable-rerun-20261111.md)、用例行、meta.yaml及registry.yaml执行字段；原结果保留previous_execution字段或历史报告，自动化PLAN/脚本字段保持。资料目录test-cinlink，不是空壳cinlink-test。未写云效、未改产品代码/默认脚本、未推送。

18:44云效FWXC-240由已修复改为✅AI通过，一次仅status、回读ID/名称成功，其他核对字段保持，无新增评论/附件/缺陷。

Passed（当前登录态/预发）：原项仅历史图，恢复提示词“给这个视频加中文字幕并烧录，输出带中文字幕的视频”。新项目4548a377-b735-48c3-a332-44e50d4d769e、新会话26642372-ab8b-4ecb-95b3-471cc45350be，单附件不@，原完整指令先后提交两次，各一次；92.891/60.775秒done、需求满足true，无补槽确认，未出现Missing CinLink access token or API key.。执行中刷新任务恢复；完成后刷新，两轮历史保留，成片分别实际播放1.021412/1.033672秒、1280×720、中文字幕可见，无媒体错误。第二轮明确复用同原片字幕，返回同成片ID，不计第二次独立转写。8本轮PNG/1历史图/脱敏汇总见[报告](design-cases/multi-workflow/fwxc240-retest-20261111.md)。原素材/环境未注明，未覆盖令牌过期/撤销、重新登录恢复、跨环境或长期压力；无默认配置变更/推送。

18:22按未复现改AI通过处理方式，已将FWXC-241由已修复改为✅AI通过（0937b1d9e486323590880e5450），一次仅status、回读通过，其他核对字段保持；原富文本及图片未改，无新评论/附件/缺陷。

原缺陷只有历史图，正文步骤未写，API工作项42114a92508fea2d46c3bdd85b；已通过官方GET workitems/{id}/files/{fileId}取回正文图片（附件列表为空，内嵌图不等同附件），无需用户重新登录云效。原图提示词“给这两个视频加中文字幕并烧录，输出带中文字幕的视频”。Ego预发新项目6b23506c-1157-4199-9ea8-af08ff6c2285、新会话71de841d-d6ca-4ac6-b8ac-f4f6a84aa39d，双附件A7MB/B1270510918、不@、一次提交。发送后/执行中刷新后/181.089秒done终态原片预览均在，A/B刷新前后各实际播放，两个成片预览也可播放，无媒体错误，本轮Passed。原素材/URL未注明，不宣称原素材完全复原、跨环境、首次入库或全量字幕质量通过。[报告及截图](design-cases/multi-workflow/fwxc241-retest-20261111.md)，不新增MW/需求用例编号、不改默认脚本配置或推送。

18:07按未复现改AI通过的处理方式，FWXC-244由已修复更新为✅AI通过（0937b1d9e486323590880e5450），一次仅status、回读通过，其他核对字段保持；无新评论/附件/缺陷，默认FIXME未改。

用户要求FWXC-244复测。初始页面/云效读取超时，恢复后才新建项目92bdbdd9-8a6b-4471-afd3-3215fe5c9910、新会话ee7d0d4b-5953-43ec-b9aa-b866e5e315c9；无附件/引用、一次原完整指令，401.224秒done/需求满足true，无补槽确认。两SRT下载成功，分别“这是自动化测试。”/“This is an automated test.”，0.820～2.140秒一致。生成视频实际5.056009秒1280×720有音轨、解码通过，来源ID对应本run生成输出，英译输入为交付中文SRT；本机离线Whisper独立识别同句普通话，Passed。未人工完整听审/逐帧同步/测扣费，默认FIXME及旧失败保持。[报告](design-cases/multi-workflow/fwxc244-retest-20261111.md)。

17:51按未复现改AI通过的处理方式，将FWXC-245由已修复改为✅AI通过（0937b1d9e486323590880e5450），仅status一次、回读通过，其他核对字段保持；无新评论/附件/缺陷。该状态仅对应原缺交付项，字幕措辞差异及故障注入未覆盖仍保留。

用户要求FWXC-245复测。Ego预发新项目910fec7f-311c-4dec-99e4-f637a971adb6、新会话8281fe09-d3ca-48ed-8306-56f9280b1193，同SHA英文原片/原中文语音提示词/单@一次提交，300.040秒done/需求满足true，无补槽确认。中英两SRT及MP4均下载，18条/同完整时间范围（第6条结束差20ms），成片60.488秒1280×720有音轨、可播放/解码，6/33/47秒抽帧英文烧录通过。原独立英文SRT缺失未复现，限定正常交付Passed；另发现成片和独立英文SRT措辞不同，不能声称逐字同版；真实中文源和MW-12故障注入未覆盖，默认FIXME保持。[报告](design-cases/multi-workflow/fwxc245-retest-20261111.md)。未自动新建字幕差异云效项或推送代码。

17:37按“未复现改AI通过”的处理方式，已将FWXC-250从已修复改为✅AI通过（0937b1d9e486323590880e5450），一次仅status、回读通过，其他核对字段保持，无新增评论/附件/缺陷；未改变脚本默认FIXME。

用户要求FWXC-250复测，Ego预发新项目6dfbc1d0-4fff-4ffb-803b-78bcc9ddc541、新会话17d1b1d6-c1dc-4722-9c45-84afbec8862a，同SHA两原片/双@A→B/一次原提示词。run_v2_33eff7c3a3b94ef3bf14bd672fc12868在230.324秒done，需求满足true，补槽确认0。A英文18条至60.460，B日文64条至167.900，两份UI下载并与六段历史独立ASR语义交叉核对（原片和音频SHA均复核），A对应医疗法、B对应BBC新闻且90～110/149～169秒均正确，未串用A或互换，来源专项Passed。未重跑ASR/逐字听审整片译文/测扣费；默认FIXME未变、旧失败保留。[报告](design-cases/multi-workflow/fwxc250-retest-20261111.md)。

按用户刚才明确的“未复现改AI通过”处理方式，17:26已将FWXC-253从已修复改为✅AI通过（0937b1d9e486323590880e5450），一次仅status、回读ID/名称和其他核对字段保持验证通过，无新评论/附件/缺陷；下述原缺陷回归范围保持。

用户要求FWXC-253回归，Ego预发新项目643dc5a7-5451-4737-8003-5cb3f4b07fa6、新会话9b69046e-557a-4f59-bd4d-607f16a2f75a，同哈希原片/原提示词/单@一次提交。349.024秒done，补槽确认0，中文SRT/英文SRT/中文总结三份下载成功，各字幕18条且逐条与源转写时间一致；总结对应原片，原缺英文问题未复现，限定原缺陷回归Passed。原片实际英文、提示词中文差异保留，页面明确反馈，intent_fully_satisfied=false如实记录，不能宣称真正中文源正向用例通过或中间中文字幕版本/全部译文听审已验证。[报告及证据](design-cases/multi-workflow/fwxc253-retest-20261111.md)。

用户在FWXC-255本轮Passed/未复现后明确要求“未复现出这个缺陷就把缺陷状态改成AI通过”。已于17:14将该项由已修复改为✅AI通过（0937b1d9e486323590880e5450），仅status一次写入、回读通过，其他核对字段保持；没有评论/附件/新缺陷或业务重跑。下文未改AI通过是原复测阶段历史。[复测及状态记录](design-cases/multi-workflow/fwxc255-retest-20261111.md)。

用户要求复测FWXC-255，沿用缺陷回归新建项目偏好。Ego预发新项目`FWXC-255复测-20261111`/59384718-7355-4731-b985-ce0047292add，新会话fb233be4-0999-4fb9-9785-d1b77000cd2f，原片同SHA、一个@引用、一条原完整指令。run_v2_8759cd371fd9427a8c02831d24a95447在211.445秒完成，无补槽/确认，两份SRT已下载、语言脚本/结构/18条逐条时间轴一致，英译实际输出源字幕ID对应交付中文，Passed。未逐字听审全部译文及核验扣费；旧失败保留。云效只读已修复，未改AI通过或其他字段，未改默认执行配置、未推送。[报告与证据](design-cases/multi-workflow/fwxc255-retest-20261111.md)。

复测结束后用户明确要求，将FWXC-280由已修复改为✅AI通过；16:57一次仅status写入、OpenAPI回读ID/名称通过，其他核对字段保持，无新缺陷/评论/附件。当前状态ID0937b1d9e486323590880e5450。正常登录关闭重开路径通过、凭证失效分支未覆盖及旧SSO-017结论保持；[记录](design-cases/multi-workflow/fwxc280-retest-20261111.md)。不将该单项状态更新作为其他缺陷更新授权。

用户最新要求重新验证缺陷时新建项目，不再使用旧测试工程。FWXC-280已用Ego预发账号yabinc92、新项目`FWXC-280复测-20261111`（`6c8f7092-e692-42b0-bc72-fc5200d883d8`）及新会话`6d8c7238-f762-40a9-9add-ab31732369fd`复测：原片同哈希，R1/R2完成后实际关页签、从历史重开，R2可播放且下载SHA一致；R3新run`run_v2_d7924b57ae4542e2a0b9d6412831c3cb`受理并done、成片可播放。本轮未复现，正常登录关闭重开路径通过，凭证失效/429恢复分支未触发，不宣称全部修复；旧SSO-017五轮结论保留。云效只读为已修复，未写云效或推送代码。5PNG和脱敏记录见[复测报告](design-cases/multi-workflow/fwxc280-retest-20261111.md)。当前工作资料仍在`test-cinlink`仓库；用户新切换的`cinlink-test`目录仅有空.git，未擅自迁移或覆盖。

<!-- ERYE199-AUTOMATION-001-010-20261113 -->

## 2026-11-13 ERYE-199 仓库脚本接入与生产执行

001～010均有仓库内逐例步骤、断言和截图输出；006完整蒙版/锚点坐标受前置能力阻塞。统一命令`npm run test:editor:199 -- --base-url https://app.cinlink.ai --cases 001-010`。本轮最终5 Passed、4 Failed、1 Blocked，其余58条未计本轮。001～005已接入并执行验证；原版/v2历史和FWXC-479保留。

使用Ego Lite有头、串行零重试；新建测试项目和独立工程；未使用computer-use。准备/采样脚本问题修正后定向验证，不计作产品缺陷。未写云效、未推送。[完整报告和截图](cases/requirements/ERYE-199/results-automation-001-010-production-20261113.md) · [脚本说明](cases/requirements/ERYE-199/automation.md)。

<!-- /ERYE199-AUTOMATION-001-010-20261113 -->

<!-- ERYE199-CONFIRMED-YUNXIAO-20261113 -->

## 2026-11-13 ERYE-199 确定失败缺陷同步完成

本轮确定失败的007/008/010已提交云效：007→[FWXC-485](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3fbd5d5e667e7484e372ef0f6e)；008→[FWXC-486](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1f7044b8c2c88b7d275ef4f643)；010→[FWXC-487](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=610e1b8f4457eb703db0293ab1)。三条均为“🤔AI提缺陷”，7张截图上传并嵌入、15个附件回读核验通过。002沿用FWXC-479，当前“待确认”、负责人余航，只读核验未改动。006仍为前置Blocked，不提交；业务执行状态5 Passed/4 Failed/1 Blocked保持。

正文包含精简前置、完整页面复现步骤、无对话提示词说明、实际/预期及验证边界。通过官方OpenAPI提交，未使用浏览器或computer-use；负责人牛诗晴、生产环境标签。详见[本轮同步映射](cases/requirements/ERYE-199/defect-sync-20261113.json)。

<!-- /ERYE199-CONFIRMED-YUNXIAO-20261113 -->

<!-- ERYE199-011-015-20261113 -->

## 2026-11-13 ERYE-199 011～015生产执行

本轮0 Passed、1 Failed、4 Blocked。012普通移动留空隙，但普通Delete删除A后B由7秒自动移至2秒；独立波纹删除不支持。011同步锁、013源绑定字幕、014轨道编辑锁、015solo前置/能力缺口阻塞；015隐藏/静音开关保存恢复及不删内容部分已核对，未完成solo导出隔离。

011～015已接入仓库`tools/editor/erye199/cases-011-015.mjs`；命令`npm run test:editor:199 -- --base-url https://app.cinlink.ai --cases 011-015`。Ego Lite有头、同一TaskSpace4、专用新项目和独立工程、串行零重试；无补槽表单，无computer-use、云效写入或推送。修正基线空引用字段后定向执行，未把准备错误当产品缺陷。7项离线校验通过。

001～015当前5 Passed、5 Failed、5 Blocked，其余53条未计本轮；前10条及FWXC-479/485/486/487关联保留。[本轮报告与截图](cases/requirements/ERYE-199/results-011-015-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-011-015-20261113 -->

<!-- ERYE199-CURRENT-VERSION-SCOPE-20261113 -->

## 2026-11-13 ERYE-199 本版本范围调整

用户确认011/013/014/015相关功能本版本不做，当前Not Applicable（本版本不适用、后续再测），不计本轮Blocked或缺陷；原需求、原探测脚本和历史Blocked/截图保留，015历史隐藏/静音局部观察不计整例通过。012继续适用，本轮在生产新建项目和独立工程复测，普通Delete删除A后B仍从7秒自动移到2秒，保留Failed；未提交云效。006及其他未点名用例不扩大排除。

范围控制已写入`tools/editor/erye199/release-scope.mjs`并接统一运行器；`--cases 011-015`实际只跑012，4条延期输出Not Applicable且executed=false。9项离线校验通过，包含只选延期用例不打开浏览器/不创建工程验证。本轮Ego Lite有头TaskSpace5、串行零重试，无补槽或computer-use，不重复已受理任务。

001～015当前5 Passed、5 Failed、1 Blocked、4 Not Applicable，其余53条未计本轮。[本版本范围及012复测截图](cases/requirements/ERYE-199/results-version-scope-012-rerun-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-CURRENT-VERSION-SCOPE-20261113 -->

<!-- ERYE199-012-YUNXIAO-20261113 -->

## 2026-11-13 ERYE-199 012缺陷同步完成

012已提交云效[FWXC-491](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=759a901c1536c53599d1fd4e74)：普通删除前段后，后段自动前移5秒，未保留时间线空隙。状态“🤔AI提缺陷”、负责人牛诗晴、生产环境；2张截图上传并嵌入，原片和脱敏JSON共4附件回读核验通过。012保留Failed；011/013/014/015继续为本版本Not Applicable，未提交。

仅使用官方OpenAPI，无浏览器或computer-use；未查重、不更改旧缺陷，无代码推送。正文保留2～3条精简前置、详细页面步骤、补充验证完整提示词和验证边界。详见[本地缺陷记录](defects/ERYE199-012-normal-delete-gap-production-20261113.md)。

<!-- /ERYE199-012-YUNXIAO-20261113 -->

<!-- ERYE199-015-020-20261113 -->

## 2026-11-13 ERYE-199 015～020生产执行

015按用户既定本版本范围保持Not Applicable、未执行。016真实子序列创建不支持，017/018引用同批前置缺口记录依赖Blocked，未构造共享实例、越界、循环或深度>8对象。019基础位置(400,200)、等比缩放60%、旋转15度、不透明度50%、背景片段未串改及刷新子步骤通过；锚点/非等比/视频翻转/四边裁剪/混合模式不支持，整例Blocked。020真实关键帧不支持，插值/路径/缓动未执行。新范围合计5 Blocked、1 Not Applicable，没有整例Passed。

016～020接入`tools/editor/erye199/cases-016-020.mjs`；命令`npm run test:editor:199 -- --base-url https://app.cinlink.ai --cases 015-020`。生产新专用项目与独立工程、Ego Lite有头TaskSpace6；无补槽表单、computer-use、云效写入或推送。019连续提交终态误归属已修正为按当前完整提示词及新run匹配，并回读原run补核，未重复提交；误观察保留历史，不计产品缺陷。11项离线校验通过。

001～020当前5 Passed、5 Failed、6 Blocked、4 Not Applicable，其余48条未计本轮；原4条版本排除及FWXC-479/485/486/487/491保持。[本轮报告和截图](cases/requirements/ERYE-199/results-015-020-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-015-020-20261113 -->

<!-- ERYE199-015-V2-20261113 -->

## 2026-11-13 ERYE-199 015优化版v2通过

用户指出时间轨前方小图标可隐藏画面，并要求015只验已实现部分。015当前仅核验视频隐藏/显示、原声静音/启用、内容不删除及两种状态刷新保持；移除solo和导出隔离步骤，恢复适用。已用生产新工程、Ego Lite有头TaskSpace7真实点击图标完成v2实跑Passed，保存版本1→2→3→4→5；恢复后完整内容与基线一致。无Agent/run、补槽、computer-use或云效写入。

015旧版完整范围Blocked/Not Applicable及历史证据保留，不计为旧版solo能力通过。当前版本仅排除011/013/014，不扩大其他用例排除。11项离线校验通过；统一命令`npm run test:editor:199 -- --base-url https://app.cinlink.ai --cases 015`。001～020当前6 Passed、5 Failed、6 Blocked、3 Not Applicable，其余48条未计本轮；5个云效关联不改。[015新版步骤与截图](cases/requirements/ERYE-199/results-015-v2-visibility-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-015-V2-20261113 -->

<!-- ERYE199-SKIP-016-018-20261113 -->

## 2026-11-13 ERYE-199 016～018暂跳过

用户2026-11-13要求：016～018暂不支持，当前先跳过，功能实现后再测；不计通过或当前阻塞，原需求和历史Blocked/截图保留。

范围控制已同步跳过016/017/018，保留原探测脚本，输出Not Applicable且executed=false；当前共排除011/013/014/016/017/018，不扩到006/019/020。015 v2 Passed及5个云效关联不变。001～020当前6 Passed、5 Failed、3 Blocked、6 Not Applicable，其余48条未计本轮。本次无页面执行、Agent提交、云效写入或推送。[范围说明](cases/requirements/ERYE-199/scope-skip-016-018-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-SKIP-016-018-20261113 -->

<!-- ERYE199-019-V2-20261113 -->

## 2026-11-13 ERYE-199 019优化版v2通过

019已按用户要求优化阻塞部分并重新执行，仅保留已实现的位置(400,200)、等比缩放60%、旋转15度、不透明度50%及刷新保持、前景原片/背景/两条原声不串改。移除锚点、非等比、视频翻转、四边裁剪和混合模式探测；关键帧属020。生产新项目/会话/工程、Ego Lite有头TaskSpace8一次完整请求实跑Passed，run `run_v2_ace64eb4364f429081e6162beab1ee33` done，版本1→2；页面组合画面已查看，5张原图与核验JSON及SHA256已归档。旧版Blocked/局部通过保留历史，不视为移除能力已实现。

已更新用例、脚本、registry、当前状态和配置说明；11项离线检查通过。001～020当前7 Passed、5 Failed、2 Blocked、6 Not Applicable；其余48条未计本轮，006/020仍Blocked，6条延期Not Applicable及5条既有云效关联保持。本次无computer-use、云效写入或推送。[019前置、完整提示词、实跑结果和截图](cases/requirements/ERYE-199/results-019-v2-static-transform-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-019-V2-20261113 -->

<!-- ERYE199-UNIMPLEMENTED-YUNXIAO-20261113 -->

## 2026-11-13 ERYE-199 016/017/018/020功能未实现已同步

按用户明确要求，通过官方OpenAPI分别新建：016→FWXC-509（真实子序列创建）、017→FWXC-510（共享引用/独立副本前置）、018→FWXC-511（父子范围/嵌套校验前置）、020→FWXC-512（可编辑属性关键帧）。标题均含“功能未实现”，不查历史重复。每条九段正文含精简前置、完整提示词及复现步骤；6张原始截图已上传嵌入，17附件和正文/字段回读验证通过。状态🤔AI提缺陷，负责人牛诗晴，优先级高、2-严重、重构10-29、生产环境。

017/018仅复用016前置失败截图，明确来源；共享/副本、范围/循环/深度目标步骤未执行，未来回归提示词标注未发送。本次不重跑产品、不重发原任务。020同步为本轮Not Applicable并在运行器跳过，原Blocked保留历史；当前7条排除，015/019 v2 Passed、006仍Blocked，原5个云效关联保留，累计9个云效关联。001～020当前7 Passed、5 Failed、1 Blocked、7 Not Applicable，其余48条未计本轮。11项离线检查通过；无computer-use或推送。[本次云效、截图和范围](cases/requirements/ERYE-199/defects-unimplemented-016-018-020-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-UNIMPLEMENTED-YUNXIAO-20261113 -->

<!-- ERYE199-MANUAL-021-049-20261113 -->

## 2026-11-13 ERYE-199 021～049页面执行（不含删除040）

用户要求021～050执行且暂不接入自动化，随后明确删除040/050；两条已移除有效用例和registry，原条目归档不复用。当前有效66条，本轮剩余28条；阶段Completed，2 Passed、1 Failed、1 Blocked、24 Not Applicable。使用生产新项目、Ego Lite有头TaskSpace9，不使用computer-use、不提交云效或推送。依赖项只记录本轮源前置证据、未执行目标明确说明，局部通过不替代整例通过。自动化标记全部保留PLAN，脚本为空。

[本轮详细步骤、提示词和截图](cases/requirements/ERYE-199/results-021-049-manual-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。001～020原实测和9个云效关联保持。

<!-- /ERYE199-MANUAL-021-049-20261113 -->

<!-- ERYE199-030-YUNXIAO-20261113 -->

## 2026-11-13 ERYE199-030失败已同步云效

通过官方OpenAPI直接新建[FWXC-517](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a8dc2ee87914e60ad64d64254c)：组合请求导出SRT及样式字幕时整体失败，报Unknown or missing editor fields。正文含3条精简前置、完整失败提示词/单独SRT补充指令、详细复现步骤及边界；3张原始截图上传嵌入，7附件与正文/字段回读验证通过。状态🤔AI提缺陷，负责人牛诗晴，优先级高、2-严重、重构10-29、生产环境。

单独SRT导出成功、ASS/SSA不支持均明确保留，未将未实现格式本身当作故障；030保持Failed、自动化PLAN，未重跑、重发或推送。本轮28条仍2 Passed、1 Failed、1 Blocked、24 Not Applicable，040/050保持删除。当前关联云效共10条（原9条+本次030），其余结果不变。[同步记录与完整缺陷](cases/requirements/ERYE-199/defects-030-combined-subtitle-export-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-030-YUNXIAO-20261113 -->

<!-- ERYE199-049-V2-20261113 -->

## 2026-11-13 ERYE199-049按当前发送/停止交互修订

用户明确当前没有独立重试功能，运行中再次点击发送就是停止。049 v2改为从会话发送导出请求→运行中点击同一入口停止→确认停止后新提交→完成后再独立提交并检查产物不覆盖；不把运行中停止点击当作第二次提交，不把停止后新任务称作失败重试。保留对真实任务状态/后续产物的核验，不能将会话停止直接当作已证实渲染子任务停止。

新版Not Run、待复测，原Blocked和截图/产物保留历史；本次只改定义与进度，没有浏览器执行、云效写入或脚本接入。当前本批2 Passed、1 Failed、24 Not Applicable、1 Not Run，其他实测不变；030及FWXC-517、10个云效关联保持。[049 v2完整前置、提示词、步骤和预期](cases/requirements/ERYE-199/revision-049-send-stop-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-049-V2-20261113 -->

<!-- ERYE199-049-V2-PASSED-20261113 -->

## 2026-11-13 ERYE199-049 v2按发送/停止交互复测通过

用户说明发送入口运行时为停止、没有独立失败重试后，049 v2在生产新项目/会话/工程以Ego Lite TaskSpace10实跑Passed。定稿指令按已保存设置导出完整工程，不要求区间/参数覆盖；被停止原请求queued→cancelled且直到两次新任务完成仍无结果，页面恢复发送。随后独立新任务A、B均done且实际下载，B后从A卡再下载，三份哈希相同，均20秒/640×360/30fps/48kHz；两个历史结果入口可访问，工程全内容未改。相同内容返回相同文件引用不单独判失败。

覆盖为已受理排队阶段停止、停止后新提交和完成后独立提交；渲染已经开始后的停止未执行，不声称后台渲染终止已验证。草稿参数/区间请求的明确拒绝也保留记录，不冒充产物成功。原Blocked及修订时Not Run保留历史，本批仍PLAN不接自动化。当前本批3 Passed、1 Failed、24 Not Applicable；030及FWXC-517、10个云效关联不变，无本轮云效写入或推送。[实跑、完整提示词、截图及下载核验](cases/requirements/ERYE-199/results-049-v2-send-stop-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-049-V2-PASSED-20261113 -->

<!-- ERYE199-NA-CURRENT-CAPABILITIES-20261113 -->

## 2026-11-13 ERYE199原24条不适用原因及现有能力优化

原24条为18条直接能力／组合范围缺口、6条前置依赖缺失，不等于24条失败。028／029／034／042／047／048按当前支持的全局字幕、混合文字、0.25～4倍速、片段音量、现有对象预览导出及全屏预览优化为v2，完整前置、步骤、提示词／无需提示词、预期已写入正式条目，当前均Not Run。另18条核心能力尚不存在，保留原目标并明确延期和恢复条件，不以其他工作流替代验收。旧24条定义、Not Applicable及截图保留历史。

本批28条当前3 Passed、1 Failed、18 Not Applicable、6 Not Run；合并001～020的48条当前10 Passed、6 Failed、1 Blocked、25 Not Applicable、6 Not Run，另051～068有18条未执行，共66条有效、24条待执行。030/FWXC-517及049 v2 Passed保持，既有10个云效关联不变。本次只修订文档和状态，未页面执行、云效写入或推送；本批仍PLAN、脚本为空，不接自动化。

[逐条原因及优化范围](cases/requirements/ERYE-199/revision-na-current-capabilities-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-NA-CURRENT-CAPABILITIES-20261113 -->

<!-- ERYE199-UNFINISHED24-YUNXIAO-20261113 -->

## 2026-11-13 原24条未完成需求已汇总提交云效

按用户“提出未完成需求就好”的最新要求，通过tools/yunxiao官方OpenAPI直接创建[FWXC-525](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1bea8a02a752c39eb065fe77f6)，标题含功能未实现；正文按15组列清原24条能力缺口，不展开提示词／复杂步骤。6张代表原图已上传嵌入，7附件及正文／字段回读通过；🤔AI提缺陷、牛诗晴、高、2-严重、重构10-29、生产环境。18条直接缺口与6条依赖未执行明确区分；6条v2仍Not Run、另18条仍Not Applicable，不记新失败。累计11个不同云效缺陷，原10个关联保持，24条共享一单不计作24个新建；本次未重跑、未接自动化或推送。

[同步及本地正文](cases/requirements/ERYE-199/defects-unfinished-24-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

<!-- /ERYE199-UNFINISHED24-YUNXIAO-20261113 -->

2026-11-13用户执行期间明确删除ERYE199-060/061，两条未开始执行，原定义归档于 `docs/cases/requirements/ERYE-199/retired-cases-060-061-20261113.json`，编号不复用。有效64条，本轮改为051～059、062～068共16条。

<!-- ERYE199-051-068-PRODUCTION-20261113 -->

## 2026-11-13 ERYE199-051～059、062～068执行完成

生产新项目、Ego Lite有头TaskSpace11；用户删除060/061，原条目退役不复用，未跑性能负载。本批16条7 Passed、1 Failed、2 Blocked、6 Not Applicable；已接入cases-051-068.mjs及057 crash-recovery.mjs，无新增依赖。054补齐页面选择/目标后完成；059原请求断网恢复通过；057捕获明确Inspector.targetCrashed，用户接管时暂停、明确继续后原场景恢复，仅覆盖未发送保存分支。064媒体→工程提示执行服务未返回有效JSON（504）且列表为空；058缺旧端，068空工程无独立两页入口。051/052/053/055/056/063不适用，依赖或纯内部协议不计产品失败。定位、同义提示、隐藏DOM问题修正并保留历史，不当作产品缺陷。

有效64条当前17P/7F/3B/31NA/6NR；原6条优化v2仍Not Run，原11个不同云效缺陷保持。本次无computer-use、云效写入或推送；021～049继续不接自动化。截图/摘要/哈希和逐例范围已归档。

[本次实测与截图](cases/requirements/ERYE-199/results-051-068-production-20261113.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

验证：11项定向离线校验、528条用例格式检查、34份证据哈希及文档链接均通过。TaskSpace11已正常结束一次；Ego Lite更新提示未执行升级。

<!-- /ERYE199-051-068-PRODUCTION-20261113 -->

<!-- ERYE237-029-RETIRED-20261113 -->

2026-11-13：用户确认FWXC-532所述默认尺寸变化不作为缺陷，并要求删除ERYE237-029。已移除主用例、Agent配对、Technical分支及registry条目，后续不执行、不回归、不再进入缺陷待办；编号不复用。当前143条有效、46 UI/25 Agent/72 Technical，P0 94/P1 48/P2 1。云效只读核对为已关闭，本次未改云效、未重测。原条目及旧记录仅留历史归档，不计当前待办。

<!-- /ERYE237-029-RETIRED-20261113 -->

<!-- ERYE199-068-V2-PASSED-20261116 -->

## 2026-11-16 ERYE199-068按当前空工程功能优化并复测通过

用户要求将068旧独立字幕/素材两页空态调整为当前总空态。已在原编号写明前置、步骤和预期，原位同步自动化；生产新测试项目/会话/空工程、Ego Lite有头实跑Passed：空白工程标题及媒体引导可见，选择媒体按钮启用、导出禁用；刷新和收起再展开后仍同一空工程，无新增对象或run。只验证按钮状态，不点媒体选择或做导入，不宣称旧两页目标已覆盖。旧Blocked、修订时Not Run与截图均保留历史；初始化及窗口最小化的执行问题已恢复后继续，不当产品失败。

有效64条当前18P/7F/2B/31NA/6NR；原16条范围按现定义8P/1F/1B/6NA，058/006仍Blocked，原6条优化版仍Not Run。其他用例、原云效关联不变。本次无素材上传、Agent生成、computer-use、云效写入或推送；021～049仍不接自动化。

[068 v2实测与4张原图](cases/requirements/ERYE-199/results-068-v2-empty-project-production-20261116.md) · [当前状态](cases/requirements/ERYE-199/execution-status-current.md)。

验证：11项定向离线校验、527条用例格式检查及6份证据文件哈希/链接通过；本次TaskSpace1已正常结束一次，未执行工具升级。

<!-- /ERYE199-068-V2-PASSED-20261116 -->

<!-- ERYE199-058-RETIRED-20261116 -->

## 2026-11-16 ERYE199-058按用户要求删除

058已从正式用例、registry、自动化函数和后续运行范围移除，原Blocked及截图归档，编号不复用。当前有效63条18P/7F/1B/31NA/6NR，仅006仍Blocked；068 v2 Passed、原六条优化版Not Run和其他用例保持。051～068现行有效15条8P/1F/0B/6NA，范围命令自动排除058/060/061，直接调用执行器也在浏览器/项目准备前排除。历史执行和截图不删除，不把退役计作通过；本次无生产重跑、云效写入或推送。

[058退役范围和原条目](cases/requirements/ERYE-199/retired-case-058-20261116.md) · [当前进度](cases/requirements/ERYE-199/execution-status-current.md)。

验证：12项定向离线校验、526条用例格式检查通过；--list仅列出现行15条，原截图/归档和链接核对通过。

<!-- /ERYE199-058-RETIRED-20261116 -->

<!-- CASE-ENTRY-NO-EXECUTION-RESULTS-20261117 -->

用户2026-11-17明确：docs/cases/README.md只维护用例定义、前置/步骤/预期、自动化登记、命令和报告导航；不得写执行结果、通过/失败统计、执行流水或云效缺陷同步明细，包括各用例的实际结果列。执行结果写docs/testing-progress.md、docs/verification.md及各专项执行/缺陷报告。入口旧记录已移至docs/cases/history/unified-entry-execution-notes-20261117.md。归档脚本不得向统一入口回填执行结果；ICP电商25轮原文正文仍在统一入口。

<!-- /CASE-ENTRY-NO-EXECUTION-RESULTS-20261117 -->

<!-- CREATOR-FIXED-PROD-REGRESSION-20261117 -->

2026-11-17历史实测：创建者陈亚宾、初始已修复，共34条；项目按最新授权首条新建、后续优先复用，必要时隔离会话/工程。Passed 23 / Failed 7 / Blocked 4；云效状态已回读 29 条。逐例步骤、结果及截图见[回归记录](defect-regressions/creator-chenyabin-fixed-production-20261117.md)。不向用例统一入口写执行结果。

2026-11-18用户确认关闭FWXC-403、FWXC-399：当前方案待审核时无正常重复发送入口，原重复提交缺陷关闭，云效均已回读为“已关闭”。历史实测统计保留，不改记通过；当前仍待处理的阻塞为FWXC-484、FWXC-462，共2条。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261117 -->

<!-- CREATOR-FIXED-PROD-REGRESSION-20261120 -->

2026-11-20生产回归：陈亚宾创建、初始已修复29条，Passed 22 / Failed 4 / Blocked 3 / Not Run 0，云效状态已写入并回读25条。Ego Lite使用与主程序匹配的0.6.3.14已恢复生产连接；按用户提供会话复用所在项目，新建独立回归工程，保留用户现有配音内容。403/399已关闭，不再回归。 [本轮记录](defect-regressions/creator-chenyabin-fixed-production-20261120.md)。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261120 -->

<!-- CREATOR-FIXED-PROD-REGRESSION-20261123 -->

2026-11-23 生产回归，陈亚宾创建且初始状态为「已修复」。共 21 条，8 通过、7 失败、6 阻塞、0 待执行。云效状态写入并回读 15 条。 [逐条结果与截图](defect-regressions/creator-chenyabin-fixed-production-20261123.md)。

FWXC-580、FWXC-247 的生产成片补验通过。两份原成片均从交付卡下载、本地播放正常，音视频完整解码无错误，截图已归档。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261123 -->

<!-- SSO-NIGHTLY-20261123 -->

2026-11-23生产SSO执行前Blocked：27例129轮计划，0提交。只读确认38仍user-owned；旧017 R2终态未回读，尚待已告知的明确恢复指示。原片SHA/参数及完整解码重新核验，未验证登录、未接管或新开绕过；不重复通知。[本日报告](design-cases/multi-workflow/sso-nightly-prod-results-20261123.md)。无云效/README/Git写入。

<!-- /SSO-NIGHTLY-20261123 -->

<!-- SSO-NIGHTLY-20261122 -->

2026-11-22生产SSO执行前Blocked：27例129轮计划，0提交。只读确认38仍user-owned；旧017 R2终态未回读，尚待已告知的明确恢复指示。原片SHA/参数及完整解码重新核验，未验证登录、未接管或新开绕过；不重复通知。[本日报告](design-cases/multi-workflow/sso-nightly-prod-results-20261122.md)。无云效/README/Git写入。

<!-- /SSO-NIGHTLY-20261122 -->

<!-- SSO-NIGHTLY-20261121 -->

2026-11-21生产SSO日批执行前Blocked：27例/129轮计划，0业务提交。只读清单确认38仍为user-owned，未收到明确恢复窗口指示，旧017 R2终态仍未回读；与11月20日阻塞相同，不重复通知。本机原片SHA/参数/完整解码重新核验，登录及产品业务均未执行。详见[本日报告](design-cases/multi-workflow/sso-nightly-prod-results-20261121.md)。不写云效、统一README或Git。

<!-- /SSO-NIGHTLY-20261121 -->

<!-- SSO-NIGHTLY-20261120 -->

2026-11-20 SSO生产日批执行前Blocked：27例/129轮计划，0业务提交；上一批TaskSpace38已结束且为user-owned，SSO017 R2终态未回读，未抢控或新开绕过。需用户明确允许恢复38窗口；本机素材SHA/参数/完整解码已复核，登录未核验。当前无后台driver，保留原run不重发；旧执行锁已标识控制阻塞，尚不能确认上批安全结束。[本日报告](design-cases/multi-workflow/sso-nightly-prod-results-20261120.md)。0云效/README/Git写入。

<!-- /SSO-NIGHTLY-20261120 -->

<!-- SSO-NIGHTLY-20261119 -->

2026-11-19凌晨全量SSO：27例/129轮计划；当前各轮{"Passed":37,"Failed":32,"Awaiting content review":6,"Blocked":1}，尚未执行及待内容复核均不计通过。账号yabinc18，生产ego TaskSpace38。逐例详见[本批报告](design-cases/multi-workflow/sso-nightly-prod-results-20261119.md)及reports/sso-nightly-prod-20261119/progress.json。未重发已受理任务，未写云效/统一入口README或Git。

<!-- /SSO-NIGHTLY-20261119 -->

<!-- E196-NL135158-SYNC-20261118 -->

2026-11-18 135～158失败缺陷已核验9/9组，覆盖17/17例：135/142/152→FWXC-317（追加）；136→FWXC-576（追加）；137→FWXC-666（追加）；138/140/141/155→FWXC-573（追加）；139/148/150/151→FWXC-674（追加）；154→FWXC-349（追加）；143/144→FWXC-689（新建）；149→FWXC-690（新建）；151→FWXC-691（新建）。截图及附件已OpenAPI回读，原6通过/17失败/1阻塞及PLAN保持，未重跑业务。[同步报告](defects/ERYE196-NL-135-158-sync-prod-20261118.md)。下文“未写云效”仅指业务执行阶段。

<!-- /E196-NL135158-SYNC-20261118 -->

<!-- E196-NL135158-RUN-20261118 -->

2026-11-18 ERYE196-135～158 Chrome生产自然语言执行：已登记24/24；通过6、失败17、阻塞1、未执行0；固定脚本PLAN/空路径；逐条实际结果及未执行依赖见报告。[本轮报告](cases/requirements/ERYE-196/results-135-158-nl-chrome-prod-20261118.md)。

<!-- /E196-NL135158-RUN-20261118 -->

用例登记与导航核查见docs/cases/registration-audit-20261118.md：按最新545条正式用例（196新增135～158）与登记表核对一致；补登记CHAIN-13脚本骨架、9个设计模块导航、图像编辑001～005占位映射及5处旧锚点。26份当前正文均可从统一入口直接到达，85个已编号脚本引用均有正文；统一入口仍仅导航，不写核查或执行流水。机器明细reports/case-registration-audit-20261118/summary.json。

统一入口维护规则：用户要求彻底清除并永久停止向docs/cases/README.md追加执行流水、缺陷回归、结果摘要、云效状态、统计和监控记录。该文件仅作稳定用例/脚本/命令导航；执行信息写具体用例、独立报告及进度。后续任务不得恢复旧内容。

<!-- ERYE237-050-SINGLE-IMAGE-V11-20261118 -->

2026-11-18 新版050已在生产ego有头TaskSpace37重跑Passed：先I1蓝星完成并核验，再I2原源单独加SYNC50；A/B各Passed，2请求/2生成零重发，来源/引用/成品不串用，原源/全历史及前轮成品保持。自有批注/待发/输入清理、窗口已finish；PLAN/空脚本。Technical未选Not Run，0云端写入；FWXC-599历史状态不因新版通过自动更改。旧单请求双图不适用。 [本轮执行报告](cases/requirements/ERYE-237/results-050-single-image-v11-ego-prod-20261118.md)。

<!-- /ERYE237-050-SINGLE-IMAGE-V11-20261118 -->

<!-- FWXC599-REGRESSION-20261118 -->

2026-11-18 FWXC-599生产ego有头TaskSpace35：严格原回归Failed（旧未知错误未复现，携引用只交付当前I2、遗漏I1无说明）；扩散一Failed（改当前I1只交付I1），扩散二普通Agent执行通过（两原源分别生成并保存正确1024²PNG）。原例状态暂不修复→❌AI未通过；评论24362365及7原图/2JSON回读通过。3请求/4生成零重发，原图复位、历史保留、自有批注及输入清理；PLAN/空脚本。 [完整回归报告](defects/FWXC-599-retest-ego-prod-20261118.md)。

<!-- /FWXC599-REGRESSION-20261118 -->

<!-- ERYE237-019028-CLOUD-SYNC-20261118 -->

2026-11-18 019→FWXC-679新建；028→FWXC-670评论24359000关联；5原图/5JSON及正文评论回读通过，两单AI提缺陷，0产品重跑，3P/2F/0B及PLAN保持。 [同步报告](defects/ERYE237-019-028-cloud-sync-20261118.md)。

<!-- /ERYE237-019028-CLOUD-SYNC-20261118 -->

<!-- E196-NL120134-SYNC-20261118 -->

2026-11-18 120～134失败缺陷已核验9/9组，覆盖12/12例：121/130→FWXC-638（追加）；120/132→FWXC-349（追加）；123→FWXC-674（新建）；125→FWXC-495（追加）；126→FWXC-675（新建）；127→FWXC-571（追加）；128→FWXC-676（新建）；129→FWXC-677（新建）；131/134→FWXC-678（新建）。截图及附件已OpenAPI回读，原3通过/12失败及PLAN保持，未重跑业务。[同步报告](defects/ERYE196-NL-120-134-sync-prod-20261118.md)。下文“未写云效”仅指业务执行阶段。

<!-- /E196-NL120134-SYNC-20261118 -->

<!-- ERYE237-OPT5-RUN-20261118 -->

2026-11-18生产ego-browser有头TaskSpace34重跑优化018/019/028/029/031：{'Passed': 3, 'Failed': 2}；各例独立结论及未覆盖范围见报告。019非法7未拒绝、实际文字变8；029正式8px合成PNG逐像素一致，另1次准备偏差完整保留不计覆盖。默认字号与Agent参数分开；PLAN/空脚本，未写云效。 [本轮报告](cases/requirements/ERYE-237/results-018019028029031-ego-prod-20261118.md)。

<!-- /ERYE237-OPT5-RUN-20261118 -->

<!-- E196-NL120134-RUN-20261118 -->

2026-11-18 ERYE196-120～134 Chrome生产自然语言测试：已登记15/15，{"Failed": 12, "Passed": 3}；120～134全部15条本轮判定完成：3 Passed、12 Failed、0 Blocked；无本批在途请求，PA保留新分支134/R74，PB保留PB-固定，源素材及历史保持。固定脚本PLAN/空路径。固定脚本PLAN/空路径，有头操作不计为固定脚本自动化。[本轮报告](cases/requirements/ERYE-196/results-120-134-nl-chrome-prod-20261118.md)。

<!-- /E196-NL120134-RUN-20261118 -->

2026-11-18用户确认页面批注文字不支持自定义字号：FWXC-463取消36px前置，以实际默认字号、准确文字及合成前后位置/显示大小/布局保持验收。旧字号Blocked仅为历史，已不属于当前有效阻塞；本次仅修订规格，新口径未重跑，不自动改判通过。云效✅AI通过保持，0云端写入。UI用例018/019/029/031已调整，脚本PLAN。

2026-11-18 09:46官方OpenAPI确认：FWXC-463当前云效状态为✅AI通过（状态ID0937b1d9e486323590880e5450），本地云效字段已对齐，0云端写入。本轮实测仍为Blocked/Failed/Passed；其中Blocked指36px字号前置未完成、原目标未发送，与云效工作流状态分开记录。下文已修复为当时回读的历史状态。

2026-11-17 21:55持续回归对账：当前可执行队列已处理完，pending0，当前预发无在途业务。43候选最新原17P/2F/12B/12NR，扩散49P/8F/3B/26NR（24因12项开始前云效非已修复，另2为542历史冻结未覆盖）；保留切预发前实际生产范围，不冒称本次全为预发。原失败530/462。317收尾B/P/P，目标字幕diff/非目标轨/刷新均核验；原五工程404，云效保持已修复。381 B/P/P但外部已AI通过；542官方测试完成，旧生产登记终态未知，按环境切换规则冻结不重放。固定脚本PLAN，0评论/新单/Git写入。[最新完整结果](defects/fixed-regression-latest-summary-20261117-2155.md)。

2026-11-17 Chrome预发317严格原Blocked：当前账号下原005/006/007/008A/008B五工程均404，本机未取得Tin120.33秒原片及148字幕基线，原5请求未发。独立20秒两cue扩散一基线实际导入完成，原文Welcome4–6、Second caption10–12；Agent准备实际含同源2视频/2原声重叠，已如实保存rev3基线，字幕改文将核对全部非目标轨道保持。明确改第一条正式请求已受理一次。固定脚本PLAN。

2026-11-17 Chrome预发381完成B/P/P：精确a4081024²底图导出字节一致；guide对象设置前置无法完成，原正式未发；两独立自然语言改色扩散实际PNG保留非目标红线/文字并执行通过。21:35官方已外部推进✅AI通过，0状态写入、不冒称本轮原通过。379/569开始前已❌AI未通过，本轮各NR移出，累计12项NR因门禁排除；当前只剩317。43项原17P/2F/11B/13NR，扩散47P/8F/3B/28NR；固定脚本PLAN。

2026-11-17 Chrome预发381严格原场景Blocked：精确a408历史1024²底图c269已恢复且导出字节相同；对象右键设置不可达，未完成原guide勾选/文字颜色前置，原正式请求未发，云效已修复保持。独立无圈自然语言改蓝/新增文字/保留原红线扩散一执行通过，实际PNG1024²已存；另一目标文字改绿的独立扩散二运行中。固定脚本PLAN。

2026-11-17 Chrome预发FWXC462完成F/F/P：严格20/8px原掩膜11567像素清成透明孔洞，独立32/12px掩膜11947像素同样透明，均未自然补齐；无mask自然语言移除执行通过，实际1254²全不透明。官方21:18保持❌AI未通过，两保护工程rev9/内容摘要不变。最新43项原17P/2F/10B/14NR，扩散45P/8F/3B/30NR；剩余381/379/317/569，固定脚本PLAN。

2026-11-17 Chrome预发FWXC462原回归Failed：精确原素材/两历史/20px包体8px提手非空mask与完整原提示词一次，实际1254² PNG将11567涂抹像素清成alpha0，黄边/提手残留，未自然补齐背景；其余像素保持。官方20:58❌AI未通过回读，截图/PNG/RGBA证据已存。独立32/12px覆盖扩散一准备中，扩散二自然语言移除待执行；不重发原失败。43项最新原17P/2F/10B/14NR，扩散44P/7F/3B/32NR；当前5项含462扩散与381/379/317/569，10项NR因门禁已移出，固定脚本PLAN。

<!-- E196-NL111120-SYNC-20261117 -->

2026-11-17 111～120失败缺陷已核验4/4组，覆盖6/6例：113/118→FWXC-638（追加）；115→FWXC-672（新建）；116/119→FWXC-317（追加）；116/119/120→FWXC-349（追加）。116/119分别关联两个问题；截图及附件已OpenAPI回读，原4通过/6失败及PLAN保持，未重跑业务。[同步报告](defects/ERYE196-NL-113-115-116-118-119-120-sync-prod-20261117.md)。下文“未写云效”仅指业务执行阶段。

<!-- /E196-NL111120-SYNC-20261117 -->

2026-11-17 Chrome预发门禁续核：461已✅AI通过，本轮未启动移出队列，原/两扩散Not Run；累计10项因当前状态已非已修复移出。剩余5项462/381/379/317/569。462精确raw portrait源618ee已登记，首次准备仅登记未打开；当前沿同会话79e04d48补缺失的打开原图一步，未重传/重登记，擦除正式目标尚未发送。480 P/P/P、云端后续测试完成保留，固定脚本PLAN。

2026-11-17 Chrome预发FWXC480完成P/P/P：原11.png像素及导出字节精确溯源，原图→蓝底→绿底同工程追加四历史，两次实际刷新原/蓝/绿PNG各字节保持；独立黄色保存及原生透明保存扩散也刷新/原图保持通过，两保护工程不变。20:15官方已✅AI通过无需重复写，20:35后续推进测试完成，保留不回退。43项最新原17P/1F/10B/15NR，扩散44P/7F/3B/32NR；累计9项NR因当前云端状态移出队列，剩余6项，继续462，固定脚本PLAN。

<!-- ERYE237-ANNOTATION-BLOCK5-V10-20261117 -->

2026-11-17生产ego有头TaskSpace33完成v10实际5入口：057/010/043 Passed，028 Failed（双蓝点成品残缺，整组撤销/重做仅诊断，不算完整V2验收通过），088 Failed（运行中历史导出禁用）；3P/2F/0B。007→088、068→010、069→043仍只索引，不重复计数。2次原任务均done/applied，无业务重发；自有草稿清理、原图/历史保留。PLAN/空脚本，业务执行阶段未写云效；后续028已关联FWXC-670，088关联FWXC-618并改为再次打开，4图/4附件及评论回读通过。 [本轮报告](cases/requirements/ERYE-237/results-annotation-v10-ego-prod-20261117.md)。当前122登记＝109独立＋13合并；旧设计/阻塞仅历史。

<!-- /ERYE237-ANNOTATION-BLOCK5-V10-20261117 -->

2026-11-17 Chrome预发FWXC527完成P/P/P：原7MB中文双语18组原文/译文双列显示；独立20秒中文8组实际刷新全文/保存摘要不变；独立日语8组水印切回配音全文不变、两保护工程保持。官方19:53:56✅AI通过。43项最新原16P/1F/10B/16NR，扩散42P/7F/3B/34NR；8项NR已因云端状态不再已修复而移出队列，当前可执行剩余8项，继续480，固定脚本PLAN。

<!-- E196-NL111120-RUN-20261117 -->

2026-11-17 ERYE196-111～120 Chrome生产自然语言测试：已登记10/10，{"Passed": 4, "Failed": 6}；111～120已完成判定：4 Passed、6 Failed；113 Safari编辑器加载前置未满足，Edge未安装，均未覆盖正式多浏览器分支。无本批在途请求，保留已保存120及原稿/历史；无额外导出，未写云效。固定脚本PLAN/空路径。。固定脚本PLAN/空路径，有头操作不计为固定脚本自动化。[本轮报告](cases/requirements/ERYE-196/results-111-120-nl-chrome-prod-20261117.md)。

<!-- /E196-NL111120-RUN-20261117 -->

2026-11-17 19:30待办官方门禁复查：578/577/572已测试完成，528/494/490/489/488已✅AI通过，8项本轮均Not Run、0业务/0写入，从可执行待办移除，不继承外部结果。本轮剩余9项仍已修复：527/480/462/461/381/379/317/569/517。43项覆盖统计仍原15P/1F/10B/17NR、扩散40P/7F/3B/36NR，其中8项NR因当前状态不再合资格；继续527。证据pending-eligibility-audit-20261117-1930.json。

2026-11-17 Chrome预发FWXC380完成B/F/P：严格原017菜单删除/029精确8px与36px前置未齐，Blocked；同原底图键盘删除撤销变体只读视图未移动T1/删除H1，扩散一Failed；独立1254²干净源红线蓝字确定性publish前后PNG字节完全相同，扩散二Passed。官方19:27:57仍已修复、0写入。43项最新原15P/1F/10B/17NR，扩散40P/7F/3B/36NR，剩余17项；继续578，固定脚本PLAN。

<!-- E196-NL101110-SYNC-20261117 -->

2026-11-17 101～110失败缺陷已核验4/4组，覆盖5/5例：105→FWXC-668（新建）；107→FWXC-573（追加）；108→FWXC-317（追加）；109/110→FWXC-349（追加）。截图及附件已OpenAPI回读；原1通过/5失败/4暂缓及PLAN保持，未重跑业务。[同步报告](defects/ERYE196-NL-105-107-108-109-110-sync-prod-20261117.md)。下文“未写云效”仅指业务执行阶段。

<!-- /E196-NL101110-SYNC-20261117 -->

<!-- ERYE237-BOUNDARY-V9-20261117 -->

2026-11-17生产ego-browser有头TaskSpace32完成新版045～048全部4条/12行：主用例3 Passed、1 Failed、0 Blocked；参数行11 Passed、1 Failed。045/10条受理后5处蓝色圆点残缺，已提交云效[FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)（2图/3附件回读通过）；11999明确动作实图通过。8次有效生成及4组UI拒绝均已核终态/保留输入，另1次助手退格导致引用不足的无效准备任务完整留档、不计有效覆盖。provider/费用审计及直接后端校验未执行，不阻塞主UI；PLAN/空脚本保持。 [执行报告](cases/requirements/ERYE-237/results-045-048-v9-ego-prod-20261117.md)。当前112独立主入口＝69 UI/26 Agent/17 Technical，另10合并索引。

<!-- /ERYE237-BOUNDARY-V9-20261117 -->

<!-- ERYE237-BOUNDARY6-RUN-20261117 -->

2026-11-17生产ego-browser TaskSpace31完成045～048及IMG-ANN-UI-009/010：两专项完整Passed；四条正式用例12行UI边界及4个独立服务端超限拒绝Passed，Technical整体仍因独立provider/账务审计缺口Blocked。10次真实生成9done/1failed（11999语义范围不明，不重发）；另有红球水平截边本地发现，未写云效。源图/完成历史保留，自有草稿清空，PLAN/空脚本保持。 [本轮报告](cases/requirements/ERYE-237/results-045-048-ann009010-ego-prod-20261117.md)。旧结果仅保留历史，不代表此次尚未执行。

<!-- /ERYE237-BOUNDARY6-RUN-20261117 -->

2026-11-17 Chrome预发FWXC463完成B/F/P：用户确认无法设36px，严格原场景Blocked；现有实际字号/多文字腰部合成位置偏移Failed，实际1254² PNG和RGB差异证据已存；独立单蓝字本地创建后确定性publish前后PNG字节完全一致Passed。原云效18:59:16仍已修复、0写入，不把扩散通过冒称原通过。43项最新原15P/1F/9B/18NR，扩散39P/6F/3B/38NR；剩余18项，继续380，固定脚本PLAN。

<!-- E196-NL101110-RUN-20261117 -->

2026-11-17 ERYE196-101～110 Chrome生产自然语言测试：已登记10/10，{"Passed": 1, "Failed": 5, "Blocked": 4}；101～110本轮结束：6条实际执行，1 Passed、5 Failed；4条双账号按用户要求暂缓（Blocked）。无在途正式请求，PA新稿110及105恢复稿保留。固定脚本PLAN/空路径，未写云效。。固定脚本PLAN/空路径，有头操作不计为固定脚本自动化。[本轮报告](cases/requirements/ERYE-196/results-101-110-nl-chrome-prod-20261117.md)。

<!-- /E196-NL101110-RUN-20261117 -->

2026-11-17 Chrome预发FWXC463最新：用户确认无法设置字号，严格36px原场景Blocked；未把共用滑杆36当作实际字号。实际字号/多文字腰部合成扩散一Failed：78秒确定性publish后目标文字右下偏移，1254² PNG全解码及四段文字RGB差异核验已保存；其他三段文字在提交前已存在。扩散二独立干净源、单蓝字左下位置准备中。原云效18:33:43仍已修复、0写入。43项最新原15P/1F/9B/18NR，扩散38P/6F/3B/39NR；固定脚本PLAN。

<!-- E196-NL090100-SYNC-20261117 -->

2026-11-17 090/092/095/097缺陷已核验3/3组，覆盖4/4例：090/092→FWXC-657（追加）；095→FWXC-665（新建）；097→FWXC-666（新建）。真实截图和附件已OpenAPI回读；本批7通过/4失败及PLAN保持，未重跑业务。[同步报告](defects/ERYE196-NL-090-092-095-097-sync-prod-20261117.md)。下文“未写云效”仅指业务执行阶段。

<!-- /E196-NL090100-SYNC-20261117 -->

2026-11-17 Chrome预发续跑检查点：485 P/P/P、479 P/P/P且官方✅AI通过；484 B/B/B，原审阅剪辑按钮未出现，云效保持已修复。当前463原图严格源已导入且导出字节一致，腰部准确红字已建立，但36px应用尚未核实；已请用户仅手动设36px并应用、勿发送，正式原合成及两扩散未执行，保留3b5bc906会话和主锁，不重建/重发准备。43项最新原15P/1F/8B/19NR，扩散38P/5F/3B/40NR，剩余19项，固定脚本PLAN。

<!-- E196-NL090100-COMPLETE-20261117 -->

2026-11-17 Chrome生产090～100本轮已完成判定：7 Passed（091/093/094/096/098/099/100），4 Failed（090/092/095/097），无剩余Blocked。099用户要求的PB已生成，前置纠正后完整配对通过；095/097首步失败依赖未发送。PB已保存打开，无额外导出；固定脚本仍PLAN/空路径，本轮未写云效。[执行结果及证据](cases/requirements/ERYE-196/results-090-100-dubbing-nl-chrome-prod-20261117.md)。

<!-- /E196-NL090100-COMPLETE-20261117 -->

2026-11-17 Chrome预发FWXC479完成P/P/P：原1.00秒→第30帧1.001秒，独立2.50秒→第75帧2.5025秒且Undo/Redo完整恢复，独立1.02秒→第31帧1.0343666667秒；视频/原声一致，原及扩散二实际刷新保持，两保护工程不变。官方18:08:24仍✅AI通过。43项最新原15P/1F/8B/19NR，扩散38P/5F/3B/40NR；剩余19项，继续463，固定脚本PLAN。

<!-- ERYE237-ANN3-RUN-20261117 -->

2026-11-17新版ERYE237-091/096/103在生产ego-browser有头TaskSpace30实际执行：**3 Passed / 0 Failed / 0 Blocked**。空正文添加门禁、输入完成立即添加全文、两浮层切换保留正文均完成。未发送主请求、未新增图片任务或完成版；原图V1像素保持，自有草稿/引用清理，原图及历史保留。PLAN/空脚本保持，无云效或Git写入。 [本轮报告](cases/requirements/ERYE-237/results-091-096-103-annotation-ui-ego-prod-20261117.md)。下方未执行/旧技术状态为历史，不覆盖本次新版UI结果。

<!-- /ERYE237-ANN3-RUN-20261117 -->

2026-11-17 Chrome预发FWXC484完成B/B/B：三独立原片分析均进入正确文稿/2停顿，run均waiting_for_confirmation；原底部“审阅剪辑”未呈现，原Media返回、水印变体和刷新后字幕返回均不能执行原CTA点击。手动文稿诊断/预览正常，未应用/导出，保存内容及保护工程保持。官方17:51:29仍已修复，0云效写入。43项最新原14P/1F/8B/20NR，扩散36P/5F/3B/42NR；剩余20项，继续479，固定脚本PLAN。

<!-- ERYE237-110122-RUN-20261117 -->

2026-11-17新版ERYE237-110～122已在生产ego-browser有头TaskSpace29逐条完成：**13 Passed / 0 Failed / 0 Blocked**。110单次生成的实际PNG确认右侧红球、无未引用白狗；其余12条UI未发送，111～113已在V1完整补核，最终全部按原图基线取证。自有草稿/引用/输入已清理，原图和成品历史保留；PLAN/空脚本保持，无云效或Git写入。 [本轮报告](cases/requirements/ERYE-237/results-110-122-ego-prod-20261117.md)。下文Not Run和改号/去重计数为此前设计阶段记录，最新以本轮报告及registry为准。

<!-- /ERYE237-110122-RUN-20261117 -->

2026-11-17 Chrome预发FWXC485完成P/P/P：原双源0-5片段选B/媒体后刷新重开、独立5秒分割选A/水印后刷新、独立4秒分割选B/字幕后收起重开均执行通过；均未补选/补开面板，保存版本/clip IDs/完整content摘要保持。官方17:34:45回读✅AI通过，无重复状态写入。43项最新原14P/1F/7B/21NR，扩散36P/5F/1B/44NR，剩余21项；继续484，固定脚本PLAN。

2026-11-17 Chrome预发FWXC487按用户新口径完成P/P/P：允许视频换行、最上方活动视频优先；原6秒A/11秒B、独立上轨隐藏恢复B-A-B、独立下轨选中仍3秒A/上轨结束7秒B均通过，保存/保护工程一致。旧同轨覆盖Failed归档作废，官方16:58:45✅AI通过。43项最新原13P/1F/7B/22NR，扩散34P/5F/1B/46NR；继续485，固定脚本PLAN。

<!-- ERYE237-RENUMBER-20261117 -->

2026-11-17按用户要求更新ERYE237编号：当前001～122连续，001～109不变，旧13个稀疏批注编号顺排为110～122。13条仍Not Run、PLAN/空脚本，内容和历史结果不改；旧报告/归档/云效保留原编号，必须按版本查[新旧对照](cases/requirements/ERYE-237/renumbering-20261117-v8.md)。22已删项没有恢复。仅文档改号，无生产/云效写入或Git提交。

<!-- /ERYE237-RENUMBER-20261117 -->

<!-- E196-FOLLOWUP-TEMPLATE-20261117 -->

2026-11-17后续101～134共34条沿用精简模板：前置负责打开目标工程，提示词保留动作、参数及本例关键限制，不指定新工程名；跨工程和权限保留必要目标，整组撤销/重做要求不变。仅文档更新，Not Run及PLAN/空脚本保持。

<!-- /E196-FOLLOWUP-TEMPLATE-20261117 -->

[当前用例](cases/requirements/ERYE-196/revision-090-134-natural-language-undo-20261117.md#erye196-101)。

2026-11-17用户更新FWXC487口径：允许视频换行、最上方视频优先。原现场保存版本4 A上0-10/B下约5.03-15.03，6秒显示A、11秒显示B，新口径原Passed；旧同轨覆盖Failed归档作废，官方16:37:14更正✅AI通过。正式ERYE199-010及回归规则已同步；两个独立扩散按新口径继续。

<!-- E196-PROMPTS-CONCISE-20261117 -->

2026-11-17按用户最新要求进一步精简ERYE196-090～134：移除固定新工程命名，单工程靠前置打开定位；45条/111轮中70条提示词调整，通用步骤与取证合并说明，跨工程/权限及整组撤销目标保留。仅文档优化，原状态和PLAN/空脚本不变，未发新浏览器任务。[当前提示词及示例](cases/requirements/ERYE-196/revision-090-134-natural-language-undo-20261117.md#提示词写法2026-11-17补充)。

<!-- /E196-PROMPTS-CONCISE-20261117 -->

<!-- ERYE237-DELETE22-20261117 -->

2026-11-17已按用户要求实际删除本批22条重复合并项（当前cases.md和registry.yaml均已移除），只保留13条图片批注补充Not Run。当前122登记＝112独立主入口＋10前批合并；剩余编号不重排，原图/实测/缺陷和历史定义不改。PLAN/空脚本，本次仅文档删除，未执行生产或写云效。[当前13条用例](cases/requirements/ERYE-237/revision-110-144-image-annotation-20261117.md)。

<!-- /ERYE237-DELETE22-20261117 -->

<!-- ERYE237-ANNOTATION35-20261117 -->

2026-11-17用户要求ERYE237-110～144仅图片批注并去重，已更新35编号：13条独立UI补充Not Run，22条仅合并索引不独立执行；全库112独立主入口＋32合并索引，编号仍144。旧技术/拟定定义及登记存档、实际结果/缺陷不改。PLAN/空脚本，本次只设计、无浏览器/生产/云效执行。[完整35条映射及13条步骤](cases/requirements/ERYE-237/revision-110-144-image-annotation-20261117.md)。

<!-- /ERYE237-ANNOTATION35-20261117 -->

<!-- ERYE237-ANNOTATION14-20261117 -->

2026-11-17按用户“不要和之前用例重复”去重：14条重写设计只保留091/096/103三个未覆盖的批注输入/浮层检查，均Not Run；11条合并回010/040/042/043/044/045的UI、085及既有IMG-ANN专项，不独立执行或继承通过。该轮设计时133独立主入口＋11合并索引；全库最新计数见110～144修订；091～110当前4P/2F/3NR＋11合并。旧技术结果及v4定义存档，目标旧状态不改；PLAN/空脚本，本次仅文档修订，无生产/云效写入。[逐项去重对照及三条补充](cases/requirements/ERYE-237/revision-fourteen-image-annotation-20261117.md)。

<!-- /ERYE237-ANNOTATION14-20261117 -->

<!-- E196-NL090100-VOICE-20261117 -->

2026-11-17用户指定在新配音项目执行ERYE196-090～100，并仅使用指定目录素材；已选双人（英）.mp4的20～40秒片段。正式已登记11/11，{"Failed": 4, "Passed": 7}；090～100已完成本轮判定：{"Failed":4,"Passed":7}。099前置已解除并完整配对通过；095/097依赖失败的后续步骤未发送。PB工程已保存并打开，无在途正式任务、无额外导出，固定脚本PLAN。。PLAN/空脚本，账务暂缓；普通090准备任务不计本批。[本轮报告](cases/requirements/ERYE-196/results-090-100-dubbing-nl-chrome-prod-20261117.md)。

<!-- /E196-NL090100-VOICE-20261117 -->

<!-- E196-NL45-UNDO-REVISION-20261117 -->

2026-11-17按用户要求就地优化ERYE196-090～134共45条，仅通过编辑器自然语言测试；122～134为13条撤销/重做专项，覆盖改文、时间、分割、裁剪、删除关联原声、复制、BGM、水印、整组恢复、多层历史和Redo分支。45条新版Not Run、PLAN/空脚本，未重跑生产；090旧失败及FWXC-657保留。原API/故障注入/M2授权专项保留历史，不冒称被本轮覆盖。[完整45条提示词及验收](cases/requirements/ERYE-196/revision-090-134-natural-language-undo-20261117.md)。

<!-- /E196-NL45-UNDO-REVISION-20261117 -->

<!-- E196-NL4-SYNC-20261117 -->

2026-11-17 ERYE196自然语言缺陷同步：已核验4/4组，071、076→FWXC-655（新建）；076→FWXC-638（追加）；088→FWXC-656（新建）；090→FWXC-657（新建）。7张原图及脱敏附件已OpenAPI回读；旧执行Failed和PLAN保持，未重跑生产。[同步报告](defects/ERYE196-NL-071-076-088-090-sync-prod-20261117.md)。下文“未写云效”仅指原业务执行阶段。

<!-- /E196-NL4-SYNC-20261117 -->

<!-- E196-NL4-RUN-20261117 -->

2026-11-17 ERYE196自然语言新版071/076/088/090 Chrome生产执行：已登记4/4，{"Failed": 4}；四条自然语言新版已全部执行：071/076/088/090均Failed；各独立成功分支已保留，不混用旧API结论；全部轮次结束、无待重发任务，090原20秒工程保留。PLAN/空脚本，账务暂缓，未写云效。[本轮报告](cases/requirements/ERYE-196/results-nl-four-chrome-prod-20261117.md)。

<!-- /E196-NL4-RUN-20261117 -->

<!-- E196-NL4-REVISION-20261117 -->

2026-11-17用户要求ERYE196-071/076/088/090只测编辑器自然语言，已在原编号改为等待素材后追加、缺失素材纠正后替换导出、取消意图与已完成任务保护、一次导出后三轮只读查询。四条新版Not Run、PLAN/空脚本；旧技术实测仅历史，未判产品修复。当前134条50P/30F/3B/3NA/48NR；070～090为9P/8F/4NR。仅文档修订，无生产/云效写入。[自然语言新版与完整提示词](cases/requirements/ERYE-196/revision-071-076-088-090-natural-language-20261117.md)。

<!-- /E196-NL4-REVISION-20261117 -->

2026-11-17 Chrome预发续跑：518 Blocked/P/P（字幕/原空列表前置未满足，非空Chat部分名和清空、Project无匹配和恢复通过）；470 Blocked/P/P（原空模板/旧卡片入口未还原，当前主页字幕与配音卡片580/620窄宽度折叠设置完整可读）。470原生生成字幕入口一次已完成，无重发；响应式模式和未发草稿已清理。原云效保持已修复。542当前官方读回测试完成，已从新开队列移除，旧未覆盖扩散不算通过。继续538；固定脚本PLAN。

<!-- E196-5-NO-BILLING-20261117 -->

2026-11-17用户允许新建测试项目，扣费/账单暂不验。最新五条2P/1F/2B：088真实后期取消补测Failed（完成结果仍被标已取消）；090依据上轮幂等实测按非账务范围重判Passed，非新重跑；089沿用Passed，071/076仍缺真实处理窗口/可恢复源失效样本。脚本PLAN/空路径，未写云效。[最新范围与补测](cases/requirements/ERYE-196/results-five-no-billing-chrome-prod-20261117.md)。

<!-- /E196-5-NO-BILLING-20261117 -->

<!-- ERYE237-REVISED17-20261117 -->

2026-11-17 ERYE237优化11条＋补执行6条已完成可执行分支并登记：本轮3 Passed（093/094/099）、4 Failed（092/102/104/106）、10 Blocked；与未重跑095/105/107合并091～110当前4P/6F/10B。Blocked保留缺失的技术控制/审计，不计全量通过；17条无Not Run。TaskSpace28已finish，自有草稿清理至R331、原图/历史/候选保留；PLAN/空script，无本轮云效/Git写入。 [本次报告](cases/requirements/ERYE-237/results-revised-eleven-plus-six-ego-prod-20261117.md)。

<!-- /ERYE237-REVISED17-20261117 -->

<!-- E196-5-REVISED-RERUN-20261117 -->

2026-11-17优化后071/076/088/089/090 Chrome生产重跑：已登记5/5，{"Blocked": 4, "Passed": 1}；优化后5条已重跑：089 Passed，071/076/088/090 Blocked；本轮6个已受理任务已核验终态，20秒原稿content完整保持、网络恢复无限速；未写云效。脚本PLAN/空路径；未自动写云效。[本轮报告](cases/requirements/ERYE-196/results-revised-five-chrome-prod-20261117.md)。

<!-- /E196-5-REVISED-RERUN-20261117 -->

<!-- E196-5-BLOCKED-REV-20261117 -->

2026-11-17按用户要求优化ERYE196-071/076/088/089/090：分开上传/处理/就绪、真实源失效/恢复、取消竞争/账务、三类失败恢复、幂等创建/结算分支。已完成分支可复用，仅阻塞依赖步骤；原验收目标保留。新版5条待重跑，历史Blocked和8P/8F/5B实测不变，固定脚本PLAN/空路径；此次无生产、云效或Git写入。[分步计划](cases/requirements/ERYE-196/blocked-step-plan-071-076-088-089-090-20261117.md)。

<!-- /E196-5-BLOCKED-REV-20261117 -->

<!-- ERYE237-091-110-SYNC-20261117 -->

2026-11-17 ERYE237-091～110失败云效同步：已核验3/3问题；ERYE237-105→FWXC-652（新建）；ERYE237-107→FWXC-653（新建）；ERYE237-105→FWXC-610（原单追加）。RGBA复核已把“黑条”更正为透明条，原图未修改；原执行1P/2F/11B/6NR、PLAN/空脚本保持，无业务重跑/Git提交。 [同步清单](defects/ERYE237-091-110-sync-prod-20261117.md)。

<!-- /ERYE237-091-110-SYNC-20261117 -->

<!-- ERYE237-091-110-20261117 -->

2026-11-17 ERYE237-091～110生产ego有头执行/前置核验完成：1 Passed（095页面业务范围）、2 Failed（105/107）、11 Blocked（096/097/098/099/100/103/104/106/108/109/110）、6 Not Run（091/092/093/094/101/102，沿用不验证参数范围）。失败观察含105合成交付报错、107跨文档工程绑定失败，以及105相关原生AI擦除透明条异常。Blocked为技术控制/事务观测或实际拒绝分支未覆盖，不等同已确认产品缺陷。TaskSpace27已finish，当前原图/完成历史保留、输入和待发引用为空、无本轮在途任务；D2原有空草稿保持。固定脚本PLAN/空路径，无云效/Git写入。 [执行与核验报告](cases/requirements/ERYE-237/results-091-110-ego-prod-20261117.md)。

<!-- /ERYE237-091-110-20261117 -->

2026-11-17用户指定544原回归已真实重跑Passed：Chrome预发92，79/80保存、81页面截80；当前完整工程仅label80→81、revision7单次projects/save400拒绝，独立GET标签80且完整content/修订不变；同快照合法80对照200，最终UI80/源图保持。11:26:41官方云效✅AI通过已GET回读，544现P/P/P；旧Blocked保留历史。报告docs/defects/FWXC-544-retest-20261116-1400-monitor.md，完整真实审计reports/fixed-monitor-20261116-135748/544-rerun-original-api-audit.json。固定脚本PLAN；无评论、新单、Git写入。518旧两请求已API确认done，无重发，正式搜索仍待继续。

<!-- ERYE237-REVISED-THREE-20261117 -->

2026-11-17 ERYE237新版074/089/090生产ego有头执行完成：3 Passed / 0 Failed。074连续扩图，089画笔/标注逐行UI与Agent配对，090先说明再明确改蓝背景；只验页面和真实产物，不验证参数。TaskSpace26已finish，固定脚本PLAN/空路径，无云效/Git写入。074可选Agent配对未执行。071～090当前主分支合并为13 Passed / 7 Failed，其中其余17条沿用最近实测，并非20条全重跑；旧10P7F3NA批次及原契约缺陷保留。 [执行报告](cases/requirements/ERYE-237/results-revised-074-089-090-ego-prod-20261117.md)。

<!-- /ERYE237-REVISED-THREE-20261117 -->

2026-11-17 Chrome预发当前断点：536 R2 P/P/P；543 P/F/P；544 Blocked/P/P；545 Blocked/F/F。518专用项目62a3086f已创建、原20秒视频已载入，字幕分步导入已受理进入执行，终态未知；Chrome被切换到无关生产会话，已停止输入，不重发预发602133a1请求。31条Not Run原回归官方只读状态审核均已修复；每条新开仍须实时门禁。固定脚本PLAN、无评论/新单/Git写入。

2026-11-17按用户现有功能优化ERYE237-074/089/090：074已完成扩图继续扩图；089 UI/Agent画笔、标注切换配对；090只说明后明确执行真实背景修改。三个新版主分支Not Run、PLAN/空脚本，旧不适用/Failed及云效保留；仅设计未重跑/未写云效。当前071～090按新规格10P/7F/3NR，旧执行批次10P/7F/3NA不回写。[修订与完整步骤](cases/requirements/ERYE-237/optimization-074-089-090-existing-business-20261117.md)。

<!-- E196-070-090-SYNC-20261117 -->

2026-11-17 ERYE196-070～090失败缺陷同步：已核验8/8，073→FWXC-637，077→FWXC-638，080→FWXC-639，081→FWXC-641，083→FWXC-642，084→FWXC-643，086→FWXC-644，087→FWXC-645。448条去重后新建；截图/正文/字段通过官方OpenAPI回读，测试结论与PLAN/空脚本保持。[同步报告](defects/ERYE196-070-090-sync-prod-20261117.md)。

<!-- /E196-070-090-SYNC-20261117 -->

2026-11-17 Chrome预发544/545三项结束：544原服务端81保存路径Blocked、两扩散Passed（原生80保存刷新保持/Agent81明确拒绝）；545原精确IDs/revision未取得Blocked，两扩散Failed（79甲/80中A均未更新实际80测标签）。两原云效保持已修复，不用扩散替代原通过。分别见docs/defects/FWXC-544-retest-20261116-1400-monitor.md及FWXC-545-retest-20261116-1400-monitor.md。继续518，固定脚本PLAN。

<!-- ERYE237-071-090-SYNC-20261117 -->

2026-11-17 ERYE237-071～090本轮7条Failed已同步云效：1新建FWXC-634（076去背景后丢修改/品牌未保留），7处原单追加证据（371/372/612/603/614/616/618），共8问题映射覆盖7用例；13张原始页面/真实产物图片＋8份脱敏审计，21附件及正文/评论嵌图已回读核验。371/372不是问题、614/616/618已关闭，原状态保留，未重开。076旧613版本冲突未复现，不按同用例误判为同缺陷。结果仍10P/7F/3NA、PLAN/空脚本，无业务重跑或Git提交。 [同步清单](defects/ERYE237-071-090-sync-prod-20261117.md)。

<!-- /ERYE237-071-090-SYNC-20261117 -->

2026-11-17 Chrome预发545：原精确79/80参数因Agent只读未返回实际IDs/revision暂Blocked，79甲扩散102秒完成但跳过失败节点、实际仍测×80，Failed；独立80混合标签请求已受理等待终态，不重发。原云效已修复保持，固定脚本PLAN。报告docs/defects/FWXC-545-retest-20261116-1400-monitor.md。

2026-11-17 Chrome预发536修复后R2三项P/P/P完成；同名引用按编号准确定位，云效✅AI通过已回读。报告docs/defects/FWXC-536-retest-20261116-2200-monitor.md。旧生产失败保持历史，固定脚本PLAN。

<!-- ERYE237-071-090-20261117 -->

2026-11-17 ERYE237-071～090生产ego-browser有头完成20条登记：{'Not Applicable': 3, 'Failed': 7, 'Passed': 10}。按用户只验页面和实际产物，不验证参数；074无上限、089原契约全集及090纯validate不在范围（089额外画笔配对Passed）。076组合后续成品丢编辑且导出失败，087第21张未被限制；086刷新本轮恢复。TaskSpace25已finish、自有草稿清理，PLAN/空脚本，无云效/Git写入。 [执行报告](cases/requirements/ERYE-237/results-071-090-ego-prod-20261117.md)。

<!-- /ERYE237-071-090-20261117 -->

2026-11-17 Chrome预发/yabinc92回归：543三项完成P/F/P（原12001拒绝、E1合法12000受理生成但仅3/5蓝点、E2的12002拒绝）；536再次修复R2原定位Passed，云效✅AI通过已回读，两扩散执行中。旧生产结果保留，各新轮首次提交前按当前已修复状态门禁。见docs/defects/FWXC-543-retest-20261116-1400-monitor.md及docs/defects/FWXC-536-retest-20261116-2200-monitor.md。

# CinLink 项目上下文（Codex）

2026-11-17用户再次确认：回归对象必须为陈亚宾创建且当前“已修复”；每条新修复轮提交前官方OpenAPI再次核对，不从旧pending重开已AI通过等状态项。自动任务4已更新，当前536再次修复R2先回读单次准备任务，再串行符合条件待办；Google Chrome预发/yabinc92，已通过和未覆盖历史保留。

<!-- E196-070-090-20261117 -->

2026-11-17 ERYE196-070～090 Chrome生产：本轮21/21已登记，{"Passed": 8, "Blocked": 5, "Failed": 8}；检查点：070～090本轮全部21条已登记：8 Passed、8 Failed、5 Blocked；074已自然过期续签补测通过；所有已受理任务终态已核验，无待重发任务；固定脚本PLAN/空路径。固定脚本PLAN/空路径，无云效/Git写入。[执行报告](cases/requirements/ERYE-196/results-070-090-chrome-prod-20261117.md)。

<!-- /E196-070-090-20261117 -->

2026-11-17 10:06：[定时检查与已有队列续跑](defects/fixed-monitor-20261117-100503.md)：438条Bug完整分页，陈亚宾43候选无新修复证据。用户已在独立任务指定Chrome预发，yabinc92已核验；543原合计12001明确拒绝Passed、云效✅AI通过10:07回读，2扩散仍待执行。本批原通过6条（5生产＋1预发），监控无重复业务/写入，原owner串行继续；PLAN保持。

2026-11-17 06:05：[定时回归只读检查](defects/fixed-monitor-20261117-060501.md)：438条Bug完整分页，全项目已修复62、陈亚宾候选43；43项同修复证据，0新增/再次修复/实质更新。原36待办（含542仅扩散）及8同证据Blocked保持；ego23/p1仍等待用户登录yabinc92确认，未接管浏览器，业务/云效写入0，无重复提醒。实际状态和PLAN保持。

2026-11-17 01:58：[定时回归新候选](defects/fixed-monitor-20261117-015758.md)：438条Bug完整分页，陈亚宾已修复43条；新增15、原28同证据保持。新15原/30扩散均未执行，76份原文件已保存；预发ego23/p1待用户切换yabinc92并确认，未接管浏览器，业务/云效写入0。累计36条待办（含542仅扩散），固定脚本PLAN保持。

2026-11-16 21:58：[定时回归新候选](defects/fixed-monitor-20261116-215756.md)：438条Bug完整分页，陈亚宾已修复28条；14新增＋536重新修复共15新轮已排队，原15/扩散30均未执行。ego23/p1已交用户，等待yabinc92登录确认，业务/浏览器/云效写入0。536旧生产Failed保留历史，本轮Not Run；8条同证据Blocked及既有待办保留，无重复任务，PLAN保持。

2026-11-16 ERYE196-055/068失败缺陷已同步云效：055→FWXC-623，068→FWXC-624。436条索引及详情快照去重后新建2条，5张截图及2份核验附件、正文/字段通过官方OpenAPI回读；旧缺陷未修改。Failed及PLAN/空脚本保持。[同步报告](defects/ERYE196-055-068-sync-prod-20261116.md)。

2026-11-16用户指定[定时回归改为预发](defects/fixed-monitor-environment-staging-20261116.md)：自动任务4保持每4小时ACTIVE，当前未完成场景及后续回归使用staging-app.cinlink.ai/yabinc92，生产已完成及受理历史保留、不跨环境重放。用户将人工登录，登录前不提交业务。

2026-11-16 ERYE196-055/068优化后重跑完成：2 Failed。055保存失败草稿在重试后被云端值替换且无可见冲突说明（纯响应延迟分支未建立未保存前置）；068同一Chrome退出U1登录U2后，未刷新旧U1标签页仍显示视频、字幕和历史并报404，而U2新开直链被404拒绝。未尝试越权保存、不推断服务端越权或旧事件仍在投递。原Blocked转Failed，全134：42 Passed; 22 Failed; 3 Blocked; 3 Not Applicable; 64 Not Run。固定脚本PLAN/空路径，无云效写入。[执行报告](cases/requirements/ERYE-196/results-055-068-rerun-chrome-prod-20261116.md)。

2026-11-16 ERYE196-055优化后重跑：Failed（保存失败草稿恢复分支），真实阻断保存保留本机输入，远端改文后明确重试返回applied=false并切到云端值，本机输入及恢复条消失且无可见冲突说明；纯延迟响应分支未建立未保存前置。068已核实ego U2 yabinc18直链404，账号切换部分进行中。PLAN/空脚本，无云效写入。[报告](cases/requirements/ERYE-196/results-055-068-rerun-chrome-prod-20261116.md)。

2026-11-16 ERYE237-082新版主UI生产ego实际Passed：仅PNG/JPEG可选，两次真实下载均1254×1254且编码/末尾扩展名一致，图片文档前后完全不变；Technical非法参数未执行。074保持不适用，070～090当前主规格9P/11F/1NA（独立技术缺口保留）。TaskSpace22已finish，PLAN/空脚本，无云效或Git写入。[重跑报告](cases/requirements/ERYE-237/results-082-revised-ego-prod-20261116.md)。

2026-11-16用户确认扩图无上限：ERYE237-074当前Not Applicable；082按真实UI格式/下载一致性优化，主UI新版Not Run，非法参数独立Technical，不强制dry-run或猜测宽高上限。旧Blocked报告保留、未重跑/未写云效；PLAN/空脚本不变。[修订说明](cases/requirements/ERYE-237/revision-074-082-real-scope-20261116.md)。

2026-11-16按用户授权就地优化ERYE196-055/068：055先核验可控未保存窗口，再做远端保存、冲突保护与明确重新应用；068先核实不同账号U2无工程权限，再在同一浏览器切换核对缓存、后退、草稿及旧订阅。分步缺项单独记录，不以自动保存输入冒充草稿、不以同账号多浏览器代替U2。仅改设计未重跑，最近Blocked及PLAN/空脚本和统计不变。[分步计划](cases/requirements/ERYE-196/blocked-step-plan-055-068-20261116.md)。

<!-- ERYE237-070-090-SYNC-20261116 -->

2026-11-16 ERYE237-070～090失败项云效同步完成：11/11，8条新建（612/613/614/615/616/618/619/620）、3条原单追加证据（070→610、071→371、072→372）；15张原始页面/实际产物图片＋11份脱敏审计，26附件及正文/评论嵌图、字段已回读核验。071/072原单状态“不是问题”保留并注明产品复核；新单负责人余航、生产/重构10-29、状态🤔AI提缺陷。074/082阻塞未提单；Failed和PLAN/空脚本不变，无业务重跑或Git提交。 [同步清单](defects/ERYE237-070-090-sync-prod-20261116.md)。

<!-- /ERYE237-070-090-SYNC-20261116 -->

2026-11-16 ERYE196-048～070去重后已提交3条：049→FWXC-617，061/065→FWXC-621（合并），067→FWXC-622。官方OpenAPI回读验证正文、字段、6张截图和3份核验附件通过；062疑似重复不新建，053待补证。测试结果及PLAN/空脚本保持。[同步报告](defects/ERYE196-048-070-sync-prod-20261116.md)。

<!-- E196-048-070 -->

2026-11-16 ERYE196-048～070 Chrome生产：已登记23/23，13 Passed, 6 Failed, 2 Blocked, 2 Not Applicable；全134：42 Passed; 20 Failed; 5 Blocked; 3 Not Applicable; 64 Not Run。PLAN/空脚本，无云效写入。[本批报告](cases/requirements/ERYE-196/results-048-070-chrome-prod-20261116.md)。

<!-- /E196-048-070 -->

2026-11-16 ERYE196-048～070确认失败/云效去重：原6条Failed中5条现象确认、053待补保存时序；061/065合为一类候选，共4类。官方OpenAPI完整读取425条Bug及详情，确认重复0、疑似1（062→FWXC-339，575相关）、未检出同项3类。只读，云效写入0；原执行结果及PLAN不变。[复核去重报告](defects/ERYE196-048-070-confirmed-dedup-prod-20261116.md)。

<!-- ERYE237-070-090-20261116 -->

2026-11-16 ERYE237-070～090生产ego-browser有头完成21主分支：8 Passed / 11 Failed / 2 Blocked（074真实扩图上限及超限源前置、082当前导出参数校验契约）。独立生图20/21边界及实际PNG已核对；076部分成品后STALE_REVISION、086pending文字刷新丢失等留证。TaskSpace21已finish，本轮自有草稿清理、完成历史保留；PLAN/空脚本，无云效或Git写入。 [本批报告](cases/requirements/ERYE-237/results-070-090-ego-prod-20261116.md)。

<!-- /ERYE237-070-090-20261116 -->

2026-11-16分步补跑收尾：016 Passed（UI实测0.08秒下限、0.10秒合法、视频原声同步、两值刷新保持，已恢复20秒）；021的AB及固定BGM单项准备成功并刷新保留，关联字幕被应用拒绝、关联配音未就绪，正式重排未发；022正常6句配音对照已核验，缺恢复备份及真实异常关系；041复用字幕/图片水印基线，正常同组对照schema错误commands.1 invalid oneOf、刷新无半提交，真实上传0/77%及本机中断已观察，失败资产身份未核准，U2缺失，正式负向未发。Chrome本标签页网络已恢复No throttling、DevTools关闭。1P3B，整体29P14F3B1NA87NR；PLAN/空脚本、无云效写入。[最新报告](cases/requirements/ERYE-196/results-stepwise-016-021-022-041-chrome-prod-20261116.md)。

2026-11-16 ERYE237优化后六例生产ego重跑完成：2 Passed（056/067）、1 Failed（055真实I2引用冲突误路由）、3部分Blocked（057/068/069内部前置/日志）。056真实澄清选择、透明PNG及返回原图保留历史通过；末句文件交付文案偏差另留证。TaskSpace20已finish，本轮草稿已清理，PLAN/空脚本保持，无云效或Git写入。[完整报告](cases/requirements/ERYE-237/results-six-optimized-ego-prod-20261116.md)。

2026-11-16用户要求“如果有阻塞把他拆分为多步骤操作”：已就地细化016/021/022/041及[分步计划](cases/requirements/ERYE-196/blocked-step-plan-016-021-022-041-20261116.md)。单项前置逐步保存回读、无依赖分支继续，正式同组拒绝/回滚、一次撤销和关联随动不拆成独立修改。仅更新文档，无生产操作；016新版Not Run、021/022/041实际Blocked、PLAN及当前汇总保持。021下一步只追加B，BGM可独立准备；022缺真实异常关系，041三类异常素材分支分别判定。

2026-11-16 043/047新版实际重跑：047 Passed，一次撤销/重做及刷新重开全部核对；043 Passed限当前UI提交前整组拒绝，同工程恢复S0后串行对照，无半提交，双副本隔离/服务端执行后回滚未覆盖。最终工程恢复S0，脚本PLAN/空路径，无云效提交。 [report](cases/requirements/ERYE-196/results-043-047-chrome-prod-20261116.md).

2026-11-16：[043/047独立复合组优化](cases/requirements/ERYE-196/revision-043-047-independent-batch-20261116.md)。去除042裁头/配音链路硬依赖，保留原子拒绝和整组撤销/重做目标；两字幕改文+BGM降6dB为合法模板。043正常/负向分副本，047本例独立组须为历史头。仅修订未重跑，新版Not Run，旧Blocked历史保留，042失败及云效不变，PLAN/空脚本保持。

2026-11-16 021/022/041 R2已核实终态：[报告](cases/requirements/ERYE-196/results-021-022-041-r2-chrome-prod-20261116.md)。A20工程已初始化；增量追加B/BGM真实Editor media insert失败，先报Finish current drag/text edit，清交互刷新无部分写入，一次失败步骤恢复又报Open editor page（右侧编辑器实际打开）。停止重复，021完整Blocked，正式重排未发。用户f178候选只读核实为yabinc92/ERYE199-030、两字幕、暂无配音；不满足022异常关系或041 U2私有图前置。三例Blocked、PLAN，无云效写入。

2026-11-16 ERYE237六条阻塞用例优化：055/056/057/067/068/069改为参数隔离与可执行前置，保留来源优先/澄清/能力拒绝/SHA/极性要求；新版六主分支Not Run，旧部分Blocked及参数证据保留，PLAN/空脚本不变。仅改文档，无生产或云效操作。[修订说明](cases/requirements/ERYE-237/optimization-055-056-057-067-068-069-20261116.md)。

2026-11-16 17:58：[持续回归只读检查](defects/fixed-monitor-20261116-175751.md)：424条Bug完整分页，陈亚宾已修复13条，0新增/0实质更新。原12项批次累计5通过/1失败/1阻塞/5未执行，扩散9通过/2失败/1阻塞/12未执行；535/537/540/541/542✅、536❌均GET复核一致。本次无新实测/写入；浏览器URL限制及542扩散一单次待回读断点保留，不绕过、不重发，自动化PLAN保持。

2026-11-16 021/022/041 R2：[断点报告](cases/requirements/ERYE-196/results-021-022-041-r2-chrome-prod-20261116.md)。新项目25738b66、会话a9a99d8f，五文件上传完成；准备请求260秒明确无写入后，已通过UI初始化A20视频/原声，B预览10秒正常但尚未追加。后续工具检测用户更改Chrome，已暂停并异步询问。用户给f17816fe作为候选前置，待只读核实。三例仍Blocked、PLAN，无云效提交；不重发已结束准备请求。

2026-11-16 ERYE237-050～070缺陷同步完成：12条Failed→FWXC-599～610，负责人余航/生产/重构10-29；13张实测截图＋12份脱敏审计，25附件、正文嵌图及字段已回读核验。标题均含用例编号，旧项不改、6条Blocked未提单、PLAN保持，未重发业务或Git提交。[同步清单](defects/ERYE237-050-070-sync-prod-20261116.md)。

2026-11-16 ERYE237-050～070的12条失败只读云效查重完成：412条详情，确认重复0/疑似1（065）/相关4/未检出同项7；无云效写入，测试结论及PLAN保持。[查重记录](defects/ERYE237-050-070-dedup-prod-20261116.md)。

2026-11-16 021配音前置终态：[记录](cases/requirements/ERYE-196/preparation-021-voice-chrome-prod-20261116.md)。原任务完成860秒，已审核完整32秒，交付视频卡片/SRT/WAV但编辑器暂无配音。面板创建配音实际返回“编辑器执行数据不符合正式v2协议”，刷新重开仍无配音轨。021仍Blocked、PLAN保持；原任务/审核/补槽不重发，无云效提交。

2026-11-16：[021新配音前置重试](cases/requirements/ERYE-196/preparation-021-voice-chrome-prod-20261116.md)：新项目E196-021-Voice-1116x，会话c7949133-1ffb-4693-b1f2-180df4955bab；原片E196-CFR2997-32s.mp4。中文配音原任务仅提交一次，Speaker 1补槽已提交并进入执行；Chrome前台切到外部搜索后停止UI，终态未观察。恢复仅回读、不重发；021仍Blocked、PLAN保持。

2026-11-16 ERYE196-028新版Chrome生产重测Passed：6/60/100均驱动列表及同一画面预览分组，向外拖拽保持6/100；85词及词级时间与基线一致，已恢复60。脚本PLAN/空路径，016未补跑，无云效提交。 [report](cases/requirements/ERYE-196/results-028-slider-chrome-prod-20261116.md).

2026-11-16最新阻塞：浏览器工具明确禁止当前URL并结束会话，未绕过。542原Passed/云效已回读；542扩散一素材登记已发一次、终态未观察、正式场景未发。恢复访问后仅回读，自动检查4只读。[断点](defects/fixed-monitor-20261116-135748.md)。

2026-11-16：542原4001全局提示已明确拒绝，Passed；云效✅AI通过已回读，4000/4002两扩散继续。

2026-11-16：541原2001/扩散2000/扩散2002均实际Passed，合法成品已下载解码，云效✅AI通过已回读。542全局长度独立场景继续。

2026-11-16：541原2001字正文提交明确拒绝，原回归Passed，云效✅AI通过已回读；2000/2002两独立扩散继续。

2026-11-16：540三场景完成，原11条Passed/10条扩散Blocked（语义范围）/12条扩散Passed；云效✅AI通过已回读。541原回归独立会话继续。

2026-11-16：540原11条页面提交已明确拒绝且保留输入，Passed；云效✅AI通过已回读；2独立扩散继续。

2026-11-16：539原Blocked（准备绘制状态拦截），2独立扩散Passed（真实V2及旧引用导出像素均回V1），云效已修复保持且已回读。540独立会话继续。

2026-11-16：539原回归因本轮准备提交被“请先结束当前绘制操作”拦截、无V2，Blocked；原旧引用未覆盖、云效保持。2独立扩散继续，未重发。

2026-11-16最新回归断点：535/537原+2扩散Passed，536原+2扩散Failed，3项云效状态均已官方GET回读。累计3原/6扩散完成；剩9原/18扩散未执行。539导航前检测用户接管Chrome，导航未发；当前537扩散二现场保留，执行锁保留、自动检查4只读。[本批报告](defects/fixed-monitor-20261116-135748.md)。

2026-11-16：537原回归Passed（仅移引用保留正文），云效✅AI通过已回读；2扩散继续。535三场景Passed、536三场景Failed保持。

2026-11-16回归续跑：535原+2扩散Passed，536原+2扩散Failed；两云效状态已回读。剩10原/20扩散继续，当前537干净会话准备中。

2026-11-16: 535 original + 2 expansions Passed; 536 original Failed; both cloud statuses verified. 536 E1 source/text prepared but NOT SENT; UI stopped after user-control signal. Remaining work pending, PLAN unchanged. [Checkpoint](defects/fixed-monitor-20261116-135748.md).

2026-11-16 FWXC-535/ERYE237-038原UI回归及2独立扩散实际Passed，云效✅AI通过已回读；535完成，其余11项待执行，PLAN保持。[实际结果](defects/FWXC-535-retest-20261116-1400-monitor.md)。

## 2026-11-16 ERYE237-050～070执行完成

生产ego-browser TaskSpace19完成当前21个主分支：3 Passed / 12 Failed / 6 Blocked；通过053/059/064，阻塞055/056/057/067/068/069。已生成并使用ACME基准/损伤素材，真实mask和PNG已下载核对。固定脚本PLAN未接入，本批无云效或Git提交。详见[本批报告](cases/requirements/ERYE-237/results-050-070-ego-prod-20261116.md)。

2026-11-16 本批已修复回归：535已确认A名称/正文/引用及B名称/正文，拖动未执行。恢复专用标签时再次检测外部Chrome控制（ERYE199/ERYE196），已停止争抢并保留执行锁；12原回归与24扩散无新增结论，云效未改。详见[本批报告](defects/fixed-monitor-20261116-135748.md)。

2026-11-16 14:00：[已修复缺陷回归12项独立任务交接](defects/fixed-monitor-20261116-135748.md)。完整分页394条，筛选19条，新增12条、7条旧阻塞同证据保留。535原回归准备中（拖动未执行），其余11项及24扩散待执行；本批无通过/失败结论，云效未变更。详见本批持久化交接，不重发535准备请求。

## 2026-11-16 ERYE237-023缺陷已同步云效

[FWXC-581](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=53fde222a7123c53dc605edd63)：合法区域擦除已受理后EXECUTION_OUTCOME_UNKNOWN、无成品。官方OpenAPI新建，标题带用例编号，余航/生产环境/重构10-29；2张原始截图及1份脱敏审计附件上传、正文嵌图和字段回读核验通过。测试Failed及PLAN/空脚本保持，未重发业务任务、未修改旧缺陷。详情见[缺陷记录](defects/CINLINK-ERYE237-023-ERASE-OUTCOME-20261116.md)。

## 2026-11-16 ERYE196-028字符数滑块范围确定为6～100

以用户最新澄清“拖拽字符数上限是6-100”为准：滑块范围6～100（含端点），60为合法中间值，取代“60为滑块上限”的口头说法。028现覆盖6、60、100的分组/换行效果，以及6处继续向小、100处继续向大拖拽的边界防护；滑块范围不等同于原文字数上限。仍只更新用例，未执行生产操作，新版Not Run，旧Blocked保留历史，脚本PLAN/空路径保持；无云效或Git写入。

[028 revision](cases/requirements/ERYE-196/revision-028-character-slider-wrapping-20261116.md)

## 2026-11-16 ERYE237-023真实mask生产重跑

本轮执行Failed：一次合法擦除task73bb814b已受理，最终EXECUTION_OUTCOME_UNKNOWN、无成品；未重发。画笔/主擦除25%及200%的1/256共8项、UI边界、四条Agent非法值拒绝通过；受理mask真实PNG1000×666，四笔alpha覆盖积分1/256/1/256，源绑定和上传SHA一致。独立后端非法直径入口及adapter执行日志未覆盖，分别保留Blocked/未覆盖，不据此报笔宽或mask问题。原头/8项历史和源RGB保持，新增图片任务仅1条且终态failed；无待发内容。固定脚本PLAN/空路径，未写云效或Git。022/031 Passed、028 Blocked不变。

[023本轮报告](cases/requirements/ERYE-237/results-023-real-mask-ego-prod-20261116.md)。

## 2026-11-16 ERYE196-028改为字符数滑杆与字幕换行

用户澄清“60字符就是拖拽字符数，字幕字符数跟着拖拽字符数换行”。028已从最大文本长度L边界测试改为“每条字幕字符数”滑杆的分组/换行功能验证：在固定原文、字号和画布条件下拖至60及两侧实际合法值，核对布局变化、全文完整、顺序和讲话对应，再恢复原值。不再要求公布L或执行L−1/L/L+1输入。新版Not Run，旧版2026-11-13 Blocked及证据保留为历史，旧阻塞原因不再适用于新版。此次只更新文档，无生产操作或云效写入；脚本仍PLAN/路径空。

[028修订说明](cases/requirements/ERYE-196/revision-028-character-slider-wrapping-20261116.md)

## 2026-11-16 ERYE237-023真实mask提交流程已优化，待执行

依据原需求保留源像素/实际mask/后端校验，取消“不生成即可独立保存mask”的额外前置。UI/Agent/技术参数分行；正常合法擦除可一次提交4条独立mask样本，从实际资源/受理快照或受控adapter记录核验，不强求对外下载按钮、不重复计费取证。后端拒绝须实际相应接口证据，不能由Agent拒绝推断。新版023 Technical Not Run，旧Blocked及证据保留；022/031 Passed、028 Blocked不变。仅修订文档，无生产/生成/云效或Git写入，PLAN/空脚本保持。

[023修订说明](cases/requirements/ERYE-237/revision-023-real-mask-flow-20261116.md)。

## 2026-11-16 ERYE237-022新版主UI真实重跑Passed

生产ego-browser TaskSpace17/p1、yabinc18，022/UI按content-sampling-v3真实重跑Passed。1000×666原图Q0=(100,99)独立PNG RGB118/114/112、吸管#767270及验证新笔完全一致；红8pxcontent内部取色#FF0000，另一新笔RGB255/0/0。两次采样不改原内容，清理后源RGB完全恢复；原头和8项历史保留，任务ID集合不变，无生成/Agent请求、待发引用或正文。辅助层技术专项独立，未补算覆盖。022旧Blocked为修订前记录，非产品修复；固定脚本仍PLAN/路径空，无云效或Git写入。

四条主分支最新2 Passed（022、031）/2 Blocked（023、028）；仅022本次重跑。[022本轮报告](cases/requirements/ERYE-237/results-022-ui-ego-prod-20261116.md)。

## 2026-11-16 ERYE237-022主UI范围已优化，待重跑

022改为实际底图/content吸管取色与新笔复用；不要求穿透可交互批注、取色时显示mask或新增guide UI。辅助层不污染取色仍归独立Technical，缺可观测入口只阻塞该专项。022新版UI Not Run待重跑，旧Blocked为修订前历史，不直接判Passed；023/028及031既有状态保持。本次仅文档修订，无生产/云效或Git写入，PLAN/空脚本保持。

[022修订说明](cases/requirements/ERYE-237/revision-022-ui-scope-20261116.md)。

## 2026-11-16 ERYE237-031新规则真实重跑Passed

按用户“编辑页返回默认不保存草稿”的v3口径，在生产ego-browser TaskSpace16/p1、yabinc18实际重跑031/UI Passed：融合文字无旧可编辑对象；源V1创建白48px文字并同对象追加；返回确认选继续保留同一D/对象/源/样式；再次返回选放弃后draft=null，重进V1不恢复旧D。V2原RGB及完成历史集合保持，0新生成/Agent请求/云效写入，最终引用/正文空。不是用旧证据改判或产品修复；原不当Failed撤销，022/023/028仍Blocked，四条主分支最新1 Passed/3 Blocked（只有031本次重跑）。固定脚本PLAN/空路径，未Git提交推送。

[031本轮报告](cases/requirements/ERYE-237/results-031-lifecycle-ego-prod-20261116.md)。

## 2026-11-16 ERYE237-031用户澄清：返回默认不保存，原Failed撤销

用户明确编辑页返回后草稿默认不保存。撤销031“保留D时不能查看V2”的Failed：未提交draft记录/面板重开可恢复不能推出退出持久化和跨结果保留承诺。新版只验证融合像素、编辑内或明确继续的原对象续编、正常返回或明确放弃后不默认恢复；031新版Not Run待重跑，原始运行证据保留，不自动Passed。022/023/028仍原Blocked。本次仅规则/文档复核，未执行生产、云效或Git写入，PLAN及空脚本路径保持。

[规则复核](cases/requirements/ERYE-237/review-031-draft-lifecycle-20261116.md)。

## 2026-11-16 ERYE237四条新版生产重跑结束

生产ego-browser TaskSpace15/p1、yabinc18，按四条revision2026-11-16-blocker-preconditions-v2真实重跑：1 Failed（031）/3 Blocked（022、023、028）。022基础取色及新笔像素通过，辅助层隔离仍缺可用观察路径；023八项合法UI/端点/四个Agent非法值拒绝及源像素通过，持久mask位图/后端独立拒绝未覆盖；028已读真实父子关系，清理旧草稿后V2撤销重做禁用，未建已撤销V2状态，正式恢复未发。031已准备并证明同一D/同一对象可重开追加、白48与来源保持，但带D点已完成V2结果仍显示D，RGB与V2不等；该查看步骤Failed，草稿恢复续编参数通过。

每条结束即更新登记与结果；原11月13日Blocked及证据保留，不把优化当通过。5条独立Agent（4负向/1准备）均终态，0新增图片生成、0受理重发。仅清理自身未发草稿，两工程头及完成历史保留，无引用/正文/在途任务。脚本PLAN未接入，无云效状态/评论/新单或Git提交推送。

[本轮报告](cases/requirements/ERYE-237/results-four-rerun-ego-prod-20261116.md)，证据reports/erye237-four-rerun-ego-prod-20261116/。

## 2026-11-16 ERYE196-016采用编辑器默认裁剪边界

用户确认016采用“默认编辑器长度”，并明确“先更新用例，暂不补跑”。新版以当前裁剪控件默认允许范围、吸附及防护验收，不再等待公开固定m；实际边界在后续执行中核实，不能把逐帧播放步长直接当成最短长度。新版Not Run，旧版2026-11-13 Blocked仅保留为历史执行记录，旧阻塞原因不再适用于新版。脚本仍PLAN/路径空。本次无生产编辑、云效或Git写入。

[016修订说明](cases/requirements/ERYE-196/revision-016-default-editor-boundary-20261116.md)

## 2026-11-16 ERYE196-016～047失败已同步云效

本批9条Failed已通过官方OpenAPI新建FWXC-568～576：017→568、018→569、019→570、020→571、023→572、030→573、039→574、042→575、044→576。标题均含用例编号，前置精简为2～3条；完整原指令、真实补槽值及未覆盖范围均保留。9张原生浏览器截图和6张源/成片原始帧图嵌入正文，连同脱敏审计、补槽原文及023输入源/实际成片/SRT，共41附件，正文/图片引用/附件ID名称字节数及业务字段全部回读一致。

均🤔AI提缺陷、余航、重构10-29、生产环境；017/023高/2-严重，其余中/3-一般。沿用普通新缺陷不去重设置，未改旧缺陷或写回归评论。本次未重跑业务，7条Blocked与1条Not Applicable未提单，原15 Passed/9 Failed/7 Blocked/1 Not Applicable及PLAN/脚本路径空保持；无Git提交推送。

[9条缺陷对应清单及云效链接](defects/ERYE196-016-047-sync-prod-20261116.md)。检查点：reports/yunxiao/erye196-016-047-prod-20261116/。

## 2026-11-16 ERYE237四条阻塞用例已优化，待重跑

022辅助层逐项取色对照；023分UI端点防护/非法值契约/笔迹与实际mask测量；028明确真实UI或Agent撤销准备及027依赖；031先有融合V2，再建立并重开确认未提交D，恢复原对象，避免依赖已消费草稿。验收责任保留、缺口按参数记录，确认D后丢失判失败。四条revision2026-11-16-blocker-preconditions-v2待执行，11月13日Blocked及原证据不改，自动化PLAN/路径空。本次未执行生产或云效/Git写入。

[修订说明](cases/requirements/ERYE-237/optimization-022-023-028-031-20261116.md)。

## 2026-11-16 09:59 持续回归续跑已结束

2026-11-16 09:59检查，最后更新2026-11-16T11:52:45.708831+08:00：完整分页381条Bug，已修复18条，陈亚宾10条；0新增修复，7条已处理Blocked不重发。积分恢复后接续原队列468/467/464，当前原验收{'Passed': 3}、六条扩散{'Passed': 6}，续跑已结束；云效状态实际写入3次并回读。不重做472或468已完成前置，未执行的历史附加分支保留未覆盖。[本次检查与续跑](defects/fixed-monitor-20261116-095816.md)。原AUTO/PLAN保持，无评论/新单/Git提交推送。

## 2026-11-16 06:00 持续回归检查，无新增

2026-11-16 06:00：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261116-060014.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-16 02:05 持续回归检查，无新增

2026-11-16 02:05：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261116-020442.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 22:02 持续回归检查，无新增

2026-11-15 22:02：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-220210.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 18:02 持续回归检查，无新增

2026-11-15 18:02：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-180209.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 14:05 持续回归检查，无新增

2026-11-15 14:05：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-140507.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 10:00 持续回归检查，无新增

2026-11-15 10:00：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-100005.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 06:01 持续回归检查，无新增

2026-11-15 06:01：完整分页381条Bug，全项目18条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-060033.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-15 02:00 持续回归检查，无新增

2026-11-15 02:00：完整分页377条Bug，全项目23条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例状态及AUTO/PLAN保持。[本次检查](defects/fixed-monitor-20261115-015930.md)；[原执行检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-14 21:57 持续回归检查，无新增

2026-11-14 21:57：完整分页361条Bug，全项目39条已修复，陈亚宾精确已修复10条；0新增/0实质修复更新，7条同版本已处理Blocked保留，468/467/464三条积分待办保留。生产Chrome新加载账户中心确认余额仍35，业务提交0、云效写入0，不重复预检或通知。用例及AUTO/PLAN状态不改。[本次检查](defects/fixed-monitor-20261114-215658.md)；[18点执行及恢复检查点](defects/fixed-monitor-20261114-180456.md)。

## 2026-11-14 18:05 持续回归本轮已完成

完整分页361条Bug，47条已修复，陈亚宾精确已修复11条；新增472/468/467/464四条，原验收{'Passed': 4}、扩散{'Passed': 8}，本轮已完成。原7项同修复指纹Blocked保持，不重发。生产Chrome/yabinc92，严格原正文流程及两条独立扩散，必要前置保留；未实际重跑的历史补充分支不计通过。云效按原验收实际结论更新并回读，阻塞保持；无评论/新单/Git提交推送，原脚本登记不改。[本轮报告](defects/fixed-monitor-20261114-180456.md)、[逐项状态](cases/regression-results-20261114-1800-monitor.md)。

## 2026-11-14 14:05 持续回归检查完成，无新增

完整分页361条Bug，41条已修复，陈亚宾精确已修复7条：507/469/416/403/399/346/333。修复证据及附件元数据均与已处理版本一致，保留既有Blocked；本次业务执行0、云效写入0，不重发或重复询问。无在途业务，466日语扩散听审待办继续保留，用例实测状态与脚本登记不变；持续检查保留，本次保持安静。[最新检查报告](defects/fixed-monitor-20261114-140429.md)，[10:12检查](defects/fixed-monitor-20261114-101122.md)。

## 2026-11-14 06:00 持续回归本轮已完成

361条Bug完整分页，38条已修复，陈亚宾精确已修复12条；原5条333/346/399/403/416同修复指纹无变化保留上轮Blocked，不重发业务。新增/重新修复7条507/482/474/473/469/466/318安排新真实回归，原验收{'Blocked': 2, 'Passed': 4, 'Failed': 1}、本轮已完成，本轮记录46条受理/审核事件（含登记、导入、审核，非计费生成数）。历史不冒充本轮；原验收与两条扩散单列，状态按实际通过/失败同步并回读，阻塞保持。无评论/新单/Git提交推送，原脚本登记不改。[本轮报告](defects/fixed-monitor-20261114-060021.md)、[逐项用例状态](cases/regression-results-20261114-0600-monitor.md)。

## 2026-11-14 02:00 持续回归本轮结束

固定候选12条（本次新增进入6条），本轮原验收5 Passed / 2 Failed / 5 Blocked / 0 Not Run，扩散{'Blocked': 2, 'Passed': 12, 'Not Run': 8, 'Failed': 2}；全部受理任务和媒体审计已终态。323/337/361/407/409已✅AI通过，352/414已❌AI未通过，7项官方API更新且最终12项GET回读一致；333/346/399/403/416阻塞保持已修复。333待联动预期、346待英文30S原片；另3项导入KeyError前置阻塞。337字幕显示变化、361准备task_id错误作为独立偏差只存本地，不混改原通过、不自动新建/评论。持续任务仍有效，同修复版本已完成失败/阻塞不每4小时重发。固定脚本未接入、原AUTO/PLAN不改，无Git提交推送。[本轮报告](defects/fixed-monitor-20261114-020020.md)、[逐项用例状态](cases/regression-results-20261114-monitor.md)。

## 2026-11-13 22:01 持续回归首次基线

361条Bug完整2页，19条已修复，陈亚宾6条（346/399/403/407/414/416）。6项均排队前置Blocked，业务执行0、云效状态写入0；独立ego预发页当前yabinc18，需yabinc92，生产同账号另批正在执行。4条YouTube按原预发；2条字幕按生产，不用历史替代本轮。[报告](defects/fixed-monitor-20261113-215548.md)。台账reports/fixed-regression-monitor/state.json，TaskSpace14/p1已handOff；条件恢复续原队列，无变化阻塞不重复消耗业务。

## 2026-11-13 ERYE237-021～050失败已同步云效

17条Failed用例已通过官方OpenAPI新建18条缺陷（FWXC-529～546）；049服务端81字越限落库、Agent合法标签更新失败分别为FWXC-544/545。所有标题含用例编号，九段正文保留完整原提示词和精简前置；34张本轮原始截图嵌入正文、18份脱敏审计，合计52附件的ID/名称/字节数及正文/业务字段全部回读一致。均🤔AI提缺陷、余航、重构10-29、生产环境；032、050高/2-严重，其余中/3-一般。

本次按用户不去重要求直接新建，未修改旧缺陷、未重新运行业务或写回归评论。4条Blocked（022、023、028、031）未提单；原结果仍9 Passed/17 Failed/4 Blocked，脚本仍PLAN未接入，无Git提交推送。

[18条缺陷清单及云效链接](defects/ERYE237-021-050-sync-prod-20261113.md)，检查点reports/yunxiao/erye237-021-050-prod-20261113/。

## 2026-11-13 ERYE237-021～050生产执行结束

生产ego-browser有头完成021～050当前主分支：9 Passed（024、025、030、033、034、035、037、040、042）/17 Failed/4 Blocked（022、023、028、031），主例Not Run为0，配对及未跑参数另列。失败包括旧对象样式/混合撤销、导出尺寸、批注绑定移动定位及仅移引用、局部修改越界、点击旧引用源跳转、明确上限未拒绝，以及050多源串用。045～048违规11条/2001正文/4001全局/12001合计均实际完成生成；049界面80字防护通过但保存接口落库81，Agent79/80未完成、81明确拒绝。050只生成I2一份并把I1蓝星耳钉加到I2，I1无结果。

每例结束已更新对应主分支结果/证据；三层及各参数分开，4个Blocked不算通过，Failed中的未测合法正式提交不补算覆盖。固定脚本仍PLAN/路径空、继续暂停接入。本轮正式请求15次、准备生图1次，补槽原run续填，无已受理重发；最后四工程无未发批注/引用/overlay/mask、正文空、无在途任务，所有保存结果保留。未同步云效或Git提交推送。

[本批报告](cases/requirements/ERYE-237/results-021-050-ego-prod-20261113.md)，本机证据reports/erye237-021-050-ego-prod-20261113/。

## 2026-11-13 回归失败状态规则再次明确

用户要求“回归不通过的状态改为ai未通过，写入文档”。原缺陷本轮实际Failed应官方OpenAPI改❌AI未通过并回读；Passed改✅AI通过；阻塞、待人工确认、未覆盖保持当前状态。每项结束立即同步报告/用例/进度和状态写入结果，原问题与独立新偏差分开。规则正文为[缺陷回归规范](regression-policy.md#判定与证据)，并同步每4小时定时任务；本次为规则维护，未重跑业务或批量重写历史缺陷状态。

## 2026-11-13 ERYE196-016～047 Chrome生产执行收尾

本批32条主用例15 Passed/9 Failed/7 Blocked/1 Not Applicable；失败017/018/019/020/023/030/039/042/044，阻塞016/021/022/028/041/043/047，046不适用。021基本B→A及原声同步已保存，关联字幕/配音/固定BGM分支未覆盖；023两种帧率均完成三刀、裁尾、重开及实际导出，CFR首切点SRC299→301跳帧，VFR19.951秒内部切点黑帧，音频三处抽样零偏移。CFR保留字幕至32秒导致的尾黑场单独排除，不计产品缺陷。固定脚本均PLAN/路径空、暂停接入；临时原生辅助不算正式自动化，云效写入0，无Git提交推送。当前134条25 Passed/14 Failed/7 Blocked/1 Not Applicable/87 Not Run；004为旧实测重新判定，非本批重跑。[完整报告](cases/requirements/ERYE-196/results-016-047-chrome-prod-20261113.md)。证据reports/erye196-016-047-chrome-prod-20261113/；Chrome自有窗口765053593、tab765053594。

## 2026-11-13 ERYE237-019需求复核通过、020已提交云效

官方OpenAPI回读需求后确认：§3.2滑杆调整字号、§12范围8～512，未要求页面新增非法数值提交入口。019用例优化为UI合法边界及阻止非法输入、Agent非法值明确拒绝；按本日已有生产证据重新判Passed，非新重跑，直接API契约及内部schema实现未补算覆盖。原始Blocked和证据保留。当前016～020最新4 Passed/1 Failed（020），固定脚本仍PLAN未接入。020按用户随后授权新建[FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)，3张本轮原始截图及1份六形审计JSON、正文/附件/业务字段均回读一致；🤔AI提缺陷、牛诗晴、重构10-29、生产环境。未重跑业务、未修改旧缺陷或Git提交推送。

[019依据及修订](cases/requirements/ERYE-237/review-019-requirement-20261113.md)，[本批最新报告](cases/requirements/ERYE-237/results-016-020-ego-prod-20261113.md)。

## 2026-11-13 ERYE237-016～020生产执行结束

生产ego-browser有头执行016～020：3 Passed（016/UI、017/UI、018/UI）/1 Failed（020/UI）/1 Blocked（019/Technical，3项UI非法输入契约缺直接入口）。016一次撤销/重做整笔，017独立对象变换/删除/撤销与底图隔离，018白色48px混排追加及两次重开均通过。019 UI8/512和Agent8/512/7/513/abc共7项通过，拒绝不静默钳制；020六形创建/重开/选择通过，但颜色只改默认值、旧对象不变，逐项画布对比确认。每例结束即更新结果及登记，脚本仍PLAN未接入。五次正式Agent仅工具设置/拒绝，零业务重发；源图/完成历史保持，最终无草稿引用、正文或在途任务。缺陷仅本地整理，未云效写入或Git提交推送。

[本轮报告](cases/requirements/ERYE-237/results-016-020-ego-prod-20261113.md)，证据reports/erye237-016-020-ego-prod-20261113/。

## 2026-11-13 ERYE196-003 Chrome指定单条重跑Passed

沿用生产yabinc92原c247b9a9会话，Chrome原生Apple Events/Accessibility有头完成003。143条基线与008独立清单一致，首条A目标固定。B仅law.7.42～7.68→新版C2，A首次旧文、下一次未手动刷新已新文；合并143条只目标变化。首次/下一次观测约1.3/33.2秒，未持续测量精确延时；按现有业务预期Passed。手动刷新143条正确，一次撤销及A刷新后143条完全恢复，视频/原声0～60.50秒保持。临时旧文期望导致采集断言中止已按原始快照纠正，未重发改文，不计产品失败。

当前134条10 Passed/5 Failed/119 Not Run；本次指定单条重跑，自动化PLAN/路径为空，继续暂停固定脚本接入。未执行扩散、云效状态/评论或新缺陷提交，FWXC-478云端未改，旧Failed记录保留。原cua_repl仍不可用，已用现有macOS原生控制通道完成Chrome操作，先前工具阻塞准备记录不再代表未执行。[本次报告](cases/requirements/ERYE-196/results-003-rerun-chrome-prod-20261113-r2.md)，证据reports/erye196-003-rerun-chrome-prod-20261113-r2/。无Git提交推送。

## 2026-11-13 ERYE196-011/013/014失败已提交云效

官方OpenAPI独立新建3条：ERYE196-011→[FWXC-494](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=33a3e0253223cd6b65555c2ef4)；ERYE196-013→[FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1)；ERYE196-014→[FWXC-496](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92437cc1e75cd84c9e1b10e35a)。9张本轮生产原始截图均嵌入正文，另附3份审计、013的BGM、014测试源视频及SRT，合计15份附件；正文/业务字段/截图引用及附件ID、名称、字节数全部回读一致。均🤔AI提缺陷、牛诗晴、重构10-29、生产环境。未修改旧缺陷、未重跑业务或继续脚本接入，无Git提交推送。

本批仍2 Passed/3 Failed，自动化均PLAN；现行134条9 Passed/6 Failed/119 Not Run。011分割未执行，013/014明确拒绝所需波纹同步，裁后听审/文件检查未覆盖，不扩写成音画错位。[本批报告](cases/requirements/ERYE-196/results-011-015-chrome-prod-20261113.md)。汇总reports/yunxiao/erye196-011-015-prod-20261113/sync-summary.json，三个独立提交检查点保持。

## 2026-11-13 ERYE196-011～015 Chrome生产完成

本批2 Passed（012、015）/3 Failed（011、013、014）：011已建立A20+B10基线，B内部4秒分割报invalid additionalProperties，刷新仍两段30秒；012选中A在0/20秒分割禁用，内部按钮可用，刷新49条及单段20秒保持；015删21秒明确要求大于0且小于20，未改工程，结束澄清并刷新49条不变。013已准备49字幕/6段配音/固定BGM，Agent明确无法完整波纹与关联同步且排除BGM；014独立受控语音及两句SRT，Agent明确不能保证跨界保留词同步，均未执行裁剪。失败后的播放/文件步骤未到达，不补算通过；014受控金标不冒称人工听审已完成。

每例结果/证据与脚本状态已逐条更新，五例均PLAN、脚本路径为空，按用户保持暂停集成。正式Agent4次、准备4次、UI012，无失败重发；全部任务已结束，云效写入0、Git提交推送0。当前134条9 Passed/6 Failed/119 Not Run，004仍是旧实测需求复核非新重跑。[本轮报告](cases/requirements/ERYE-196/results-011-015-chrome-prod-20261113.md)，证据reports/erye196-011-015-chrome-prod-20261113/。207f1460当前已含013准备的6段配音和BGM，不能沿用旧010两轨清单。

## 2026-11-13 ERYE237-011纯设置入口重跑Passed

本次在生产ego TaskSpace11/p1、yabinc18实际重跑011/Agent，Passed。两条原提示词分别通过无参考引用的普通Agent请求调用editor_image_view_update：8px红色与默认16均实际生效，两笔四截面实色均8/16。为隔离自动画笔引用，先撤销8标记至空并返回，再发16设置；重入画笔重做恢复旧8标记，原画布RGBA完全一致、默认仍16，再画新16笔，旧8区域仍不变。两个设置run done约50.086/59.596秒，无补槽/重发，无图片生成或历史新增；原1000×666源RGBA及3项完成历史保持。仅清理本例未发参考标记，最终无引用/正文/在途任务。当前011～015主分支最新5 Passed，仅011本次重跑；Technical未跑、脚本仍PLAN未接入，无云效/Git写入。[011本轮报告](cases/requirements/ERYE-237/results-011-ego-prod-20261113-r2.md)。证据reports/erye237-011-ego-prod-20261113-r2/。

## 2026-11-13 ERYE237-012真实返回入口复测Passed

用户指出012继续/放弃位于编辑中返回对话框后，本次在生产ego TaskSpace10/p1、yabinc18真正重跑012/UI，Passed。I1新建未发文字，点击返回图片工具两次均出现“放弃当前更改？”；第一次继续后来源/单引用/可编辑文字保留、草稿RGBA一致；第二次明确放弃后源RGBA恢复，退出可切I2，返回I1未恢复旧草稿，撤销/重做均禁用。I1/I2源图及3/2项历史集合保持。原012 Failed为入口选错已撤销，非产品修复；仅012新跑，无生成/Agent提交、云效或Git写入，脚本仍PLAN未接入。该阶段011尚待独立16px设置复测；随后011亦实际重跑Passed，当前最新5 Passed，见顶部。[012本轮报告](cases/requirements/ERYE-237/results-012-ego-prod-20261113-r2.md)。证据reports/erye237-012-ego-prod-20261113-r2/。

## 2026-11-13 ERYE237-011～015：按用户标记语义纠正

2026-11-13按用户最新纠正复核既有011证据，未新跑业务：图像修改可重新生成，红线只是参考标记，成品无需保留。撤销011原“生成/红线消失”Failed及本轮与FWXC-380的同类问题关联；8px红色设置已验证，但16px随标记进入图片修改通道，独立设置未覆盖，该阶段011记Blocked（验证路径待复测，非产品阻塞）；随后011独立8/16设置已真实重跑Passed，见顶部。该阶段原汇总曾为3 Passed/1 Failed/1 Blocked；随后012按正确返回入口真实重跑Passed，当前为4 Passed/1 Blocked，见顶部最新记录。用例011、技术边界和执行规则已同步，原图/回执/产物等真实证据保留；无新的浏览器、生成、云效或Git写入，脚本仍PLAN未接入。[本批报告](cases/requirements/ERYE-237/results-011-015-ego-prod-20261113.md)。证据reports/erye237-011-015-ego-prod-20261113/。

## 2026-11-13 ERYE196-010已提交云效

官方OpenAPI新建[FWXC-490](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=10186b9549ac07a36b3890ddd6)：【ERYE196-010】视频片段第5秒分割未执行，提示工具参数校验失败。3张本轮生产原始截图及1份脱敏审计JSON均已上传；正文、图片引用、附件ID/名称/字节数及业务字段回读一致。状态🤔AI提缺陷，负责人牛诗晴，迭代重构10-29，生产环境标签。未重跑业务、未修改旧项或继续脚本接入；未Git提交推送。

[本地记录](defects/ERYE196-010-split-schema-prod-20261113.md)。检查点reports/yunxiao/ERYE196-010-PROD-20261113-SPLIT-SCHEMA/。本批仍4 Passed/1 Failed；现行134条7 Passed/3 Failed/124 Not Run。脚本接入保持用户要求的暂停。

## 2026-11-13 ERYE196-006～010 Chrome生产完成

本批Chrome生产006～010结束：4 Passed（006～009）/1 Failed（010）。006独立会话目标不明时不改文，补充law.后仅目标修改并恢复143条；007删除末条后旧目标被拒绝，改有效首条后142条匹配，结果保留；008A改文仅落A，B前台/142条保持，A刷新143条正确且结果标注工程A；009捕获真实GET，合法200/无效工程ID404，PA143/PB142均不变。010独立20秒30fps600帧/49条素材，补充起点后Editor video clip split报invalid additionalProperties，刷新仍单段20秒，后续跨切点检查未到达。最终稳定49条匹配，刷新瞬间末词结束19.98→19.82的暂态另记。当前134条7 Passed/3 Failed/124 Not Run，004仍是旧实测需求复核非新重跑。

用户最新要求“脚本先不接”，已停止集成；tools/erye196/既有草稿保留，正式登记保持PLAN，006临时AUTO映射撤回，不以草稿或部分断言算完成自动化。每例结束已更新正文/登记表/报告。010仅[本地缺陷](defects/ERYE196-010-split-schema-prod-20261113.md)，未云效写入。详细[本轮报告](cases/requirements/ERYE-196/results-006-010-chrome-prod-20261113.md)，证据reports/erye196-006-010-chrome-prod-20261113/。无待处理任务、Git提交或推送；用例格式检查543条、0问题。

## 2026-11-13 ERYE237-006～010有头R2，暂停脚本接入

用户最新暂停脚本接入后，生产ego有头完成006～010续核：4 Passed（006/Agent、008/UI、009/UI、010/UI）/1 Blocked（007运行中完成历史查看导出未覆盖，非确认产品失败）。006本次相同交付文件与原工程已有对应版本UI导出RGBA一致，V2/V3保留；撤销草稿脚本“每次必须新增一项”的额外失败判据。008三对象两次重开及“ 已恢复”保留、引用1条；009六档实际尺寸匹配；010 Q跨缩放及实际左拖均源(750,333)，正文保留、灰区不增点，009/010源导出RGBA一致。已受理任务不重发，暂停后新增业务提交0；默认npm入口恢复、全部仍PLAN，新脚本仅未接入草稿。无云效或Git写入。[本轮报告](cases/requirements/ERYE-237/results-006-010-ego-prod-20261113-r2.md)。

## ERYE237-006～010生产ego主分支（2026-11-13）

生产ego-browser TaskSpace8/p1、yabinc18，复用39f4248c群鸟工程：4 Passed（006/Agent、008/UI、009/UI、010/UI）/1 Blocked（007运行中查看并导出完成历史未覆盖）；007实际占位、导出禁用及终态透明PNG均已验证，无已确认新失败。006原V1左上加白字，实际1000×666产物仅左上变化、V2/V3保留；008三对象两次收起展开仍可选，原T1为“草稿 T1 已恢复”、待发送引用1条；009六档实际倍率匹配；010 Q始终源(750,333)，普通左拖已发生，灰区不增点，源视图导出RGBA一致。串行、一次正式Agent请求+一次补槽+一次UI处理、零业务重发。保留008未发送草稿页面；无云效或Git写入，固定自动化仍PLAN。当前001～010主分支6 Passed/3 Failed/1 Blocked，其他分支不补算。[本批报告](cases/requirements/ERYE-237/results-006-010-ego-prod-20261113.md)，证据reports/erye237-006-010-ego-prod-20261113/。

## 2026-11-13 ERYE196-002新版生产执行Passed

复用Chrome生产yabinc92原会话c247b9a9-a996-4980-a143-5b8321e9ad74，7MB.mp4、005改文后143条基线。首到末逐屏滚动、返回顶部、刷新重开后再次完整遍历均完成；文字/顺序/时间、143条总数匹配，遗漏/额外/窗口内重复/重叠冲突均0。字符数60、视频/原声0～60.50秒、音量100%、撤销可用/重做禁用保持；最终列表回开头。无上传/编辑/Agent/导出/云效写入；未验内部revision或旧分页专项。当前3 Passed/2 Failed/129 Not Run，004仍是旧实测需求复核非新重跑。[002本轮报告](cases/requirements/ERYE-196/results-002-chrome-prod-20261113.md)，证据reports/erye196-002-chrome-prod-20261113/。格式检查543条0问题，无Git提交推送。

## 2026-11-13 ERYE196-004已提交云效

2026-11-13用户授权后，官方OpenAPI新建[FWXC-481](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e2ce0344457542d499e78529b)，标题含ERYE196-004。1张2026-11-05预发原始截图及1份脱敏审计JSON已上传，正文嵌图、附件名称/ID/字节数及业务字段回读一致。原图从FWXC-315取回，SHA256与历史登记一致；本次无新的业务测试，未声称当前生产复现。标签沿用截图实际环境“测试环境win-chrome”，负责人简利强，迭代重构10-29，状态🤔AI提缺陷。旧FWXC-315未修改。

[本地缺陷](defects/ERYE196-004-object-reference-missing-20261113.md)。检查点reports/yunxiao/ERYE196-004-REQUIREMENT-GAP-20261113/。004保持Failed，原批次历史不改；无Git提交推送。

## 2026-11-13缺陷标题必须带用例编号

用户要求标题加入用例编号，规范已写AGENTS.md、云效工具README及计划模板。FWXC-478官方API仅更新subject为“【ERYE196-003】视频编辑器跨标签保存字幕后，原标签仍显示旧文且无刷新提示”，回读验证成功，正文/状态/负责人/迭代及4附件保持；原同步计划不修改、不重放。检查点reports/yunxiao/erye196-003-prod-20261113/title-update/result.json。其他历史缺陷未批量改名。

## 2026-11-13 ERYE196-004需求明确缺失改Failed

用户要求“如果需求中有那就标记用例失败”，覆盖旧设计稿排除。官方OpenAPI已回读ERYE-196（2964b60c6978e79239f9db90b8）及评论23563211，§03仍明确对象引用、名称/时间及逐项移除。004依据2026-11-05既有页面观察重新判定Failed；本次未新开浏览器或完整重跑，BGM/范围引用及Agent改文后续仍未执行。原批次报告原NA结论保留，当前状态以[复核记录](cases/requirements/ERYE-196/acceptance-004-review-20261113.md)为准。用例取消“已提供入口才适用”条件，保留原业务目标；总计2 Passed/2 Failed/130 Not Run。004未新建或修改云效，历史315差异单不冒充新缺陷；003已提交FWXC-478。

## 2026-11-13 ERYE196-003已提交云效

用户授权后官方OpenAPI新建[FWXC-478](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cf4fd59af9de900c67ec3a9057)（cf4fd59af9de900c67ec3a9057），跨标签保存后A旧文无刷新提示；3张原图JPEG及1份脱敏审计JSON、正文和业务字段全部回读一致。状态🤔AI提缺陷/牛诗晴/重构10-29/生产环境，中/3-一般。未重跑业务，未改其他缺陷或Git提交。检查点reports/yunxiao/ERYE196-003-PROD-20261113-CROSS-TAB/；004正在按用户最新“需求明确存在则失败”核对，未将004混入本条同步。

## ERYE237-001～005生产ego主分支（2026-11-13）

本轮失败云效已同步：ERYE237-002→FWXC-459（补证，保持已关闭），003→FWXC-360（补证，保持❌AI未通过），005保存链→新增FWXC-480（🤔AI提缺陷）；005纯色观测补充FWXC-460（保持已关闭）。4个云效标题均含对应用例编号，3条补充评论及15附件/图片引用回读确认。同步不重跑业务，不改既有正文/状态或Git提交；完整对应表见本批报告。

2026-11-13按用户要求执行ERYE237-001～005当前主分支，生产ego-browser有头：2 Passed（001/UI、004/UI）、3 Failed（002/Agent、003/Agent、005/Agent）。002目标图正确但保存版本不符；003填写真实工程ID后editor_open报authenticated conversation限制；005蓝图已生成而原工程仍原2历史，刷新后保持，绿色依赖步骤未发送；原图前后实际导出RGBA一致。正式3请求+1准备消息+1填槽，零业务重发；没有新建项目/准备生成，无云效/Git写入。其他分支未重跑。见[本批报告](cases/requirements/ERYE-237/results-001-005-ego-prod-20261113.md)。

## 2026-11-13 ERYE196-002页面用例优化

用户要求优化002，已原条目改为字幕列表滚动浏览、完整性及刷新一致性检查：核准当前清单，逐屏重叠滚动至末尾，回顶部、刷新重开，逐条比文字/顺序/时间及可观察历史；无范围分页入口不再是不适用条件。数据规则补到test-data.md，组数与逐词条目数区分，合法重文和窗口重叠不误计；当前005后首条为欢迎使用 CinLink，不能沿用Efforts旧期望。仅改文档，修订后002 Not Run，不将历史补充核验算新版通过。134条当前2 Passed/1 Failed/1 Not Applicable/130 Not Run；历史批次报告原结论不改，无浏览器/业务重跑或云效写入。

## 2026-11-13 ERYE196-001～005 Chrome生产完成

用户暂停其他Chrome操作后，原生有头界面在yabinc92独立未分组会话c247b9a9-a996-4980-a143-5b8321e9ad74完成：001/005 Passed、003 Failed、002/004 Not Applicable。003 B保存后A旧文无提示，手动刷新后正确；撤销并刷新143条恢复。005一次Agent指令将Efforts 0.16～0.50秒改为欢迎使用 CinLink，预览及刷新后143条仅目标改文，所有时间保持。页面视频/原声轨保持；未导出/独立全片听审或读内部revision。最终保留005结果。报告[本轮结果](cases/requirements/ERYE-196/results-001-005-chrome-prod-20261113.md)，本地缺陷[003跨标签旧文](defects/ERYE196-003-cross-tab-stale-prod-20261113.md)；本批未云效写入或Git提交推送。需求累计2 Passed/1 Failed/2 Not Applicable/129 Not Run，历史报告保留。

## 2026-11-13 缺陷前置精简规范

用户要求优化精简提缺陷前置并写入文档。已写入AGENTS.md“云效缺陷格式”、tools/yunxiao/README.md及examples/description.md：通常2～3条，仅环境/测试账号、素材关键属性、必要历史状态；上传/输入/审核等动作放复现步骤，完整指令放提示词，ID放实际结果，长SHA/file_id放补充或脱敏附件。必要来源/版本/历史失败状态不能删。FWXC-471～474前置已同步精简为3条，官方OpenAPI回读一致，其他章节/截图引用完全保持，状态/负责人/迭代未改；FWXC-464既有补充评论保持，不重复追加。无业务重跑或Git提交推送。

## 2026-11-13 SSO-023～027失败已同步云效

官方OpenAPI新建4条：FWXC-471（29.42秒方案审核后渲染失败）、472（20/30秒选片超过目标时长）、473（主题标题校验失败）、474（无字幕高光新增中文说明条）。SSO024R3分辨率不符与FWXC-464相同，补充评论24257706及2图；既有正文/状态/负责人/迭代保持，未重建。总计11张真实截图和5份脱敏证据附件均回读确认。7个失败轮按现象关联，13个依赖Blocked不建单，SSO024R4继承偏差不另立新单。四新单均待确认；未重跑业务、未Git提交推送。286条Bug完整分页并比对描述，35条相关详情另读；前批001～022的464～468已存在，本次未重建。报告[本批执行记录](design-cases/multi-workflow/sso023-027-ego-prod-results-20261113.md)，检查点reports/yunxiao/sso023-027-prod-20261113/sync-summary.json。

## 2026-11-13 SSO-023～027生产ego执行结束

使用原TaskSpace6/p6接回生产yabinc18账号，有头串行、零业务重试；5个独立非项目会话、原片各上传登记一次、不@。25轮计划：12轮真实正式提交、13轮依赖阻塞未提交，5 Passed / 7 Failed / 13 Blocked；SSO026五轮通过，023/024/025/027 Failed。高光选片超目标时长、主题标题缺失及29.420秒时间轴被30–30秒渲染约束拒绝导致无交付；024R3实际20秒1080p且新增中文说明条，R4源正确但继承该结果，不能称本轮新增尺寸变化。026母版、INTERNAL/CLIENT分支和两份1440p正式版源正确，字幕/水印隔离已核验。7份实际MP4均下载完整解码，原声三段对照，026每秒抽帧、母版18条字幕与独立ASR复核；验证范围非所有帧/人工全片逐字听审。独立检查点审计5会话/7文件issues0。报告[本批执行记录](design-cases/multi-workflow/sso023-027-ego-prod-results-20261113.md)，证据reports/sso023-027-ego-prod-20261113/。本轮云效写入0，无Git提交推送。前批同步状态见其最新独立记录；本次云效回读已确认FWXC-464～468存在，不重复创建。

## 2026-11-13 原缺陷与新业务偏差分开

2026-11-13按用户要求区分原缺陷与新业务偏差：原359顺序打开错误、362计费输入校验错误、373已完成历史入口disabled均执行通过，官方API改✅AI通过并回读；新业务偏差另单459（保存版本选错）、460（纯色RGB不符）、461（点击可用历史仍处理占位）、462（擦除手包仍保留）、463（文字合成位置偏移），5单附7张真实截图并回读。369源尺寸1254²→1264²仍属原验收失败，保持AI未通过；318/352/360原失败保留。本次未重跑任务，历史未执行扩散不补算。7条原失败详情评论及4条最新分开判定评论均已回读；359/362/373旧完整业务Failed记录保留并加最新结论。R2按原问题口径15通过/4失败/4阻塞；三批已尝试40条原问题口径28通过/4失败/8阻塞，新建5项偏差单独统计。详见[拆分报告](defects/regression-split-20261113.md)。

## 2026-11-12 七项确认失败同步AI未通过

用户要求将确定回归失败的7项同步为AI未通过。23:30～23:31官方OpenAPI逐条读取当前项及工作流，仅修改状态，并回读验证FWXC-318、352、359、360、362、369、373均由已修复→❌AI未通过，其他业务字段不变；未重跑、未追加评论/附件、无Git提交推送。8项阻塞/未覆盖298、332、346、407、399、403、414、416未修改。本地R2执行账本及7项原报告已补最新状态，历史失败证据保留；完整写入/回读记录reports/regression-ai-failed-status-20261112/summary.json。

## 2026-11-12 R3最新回归检查点

本轮5项已实际尝试原场景及各2条扩散，共18场景（原8、扩散10）；1项Passed、4项Blocked，4场景Passed/14场景Blocked，无Not Run场景，但仍有原目标及文件核验未覆盖，不能称全部回归完成。FWXC415两个原分支及两扩散均执行通过，官方API设✅AI通过并回读；399/403待确认时UI只有停止、无发送，重复链接未受理；414五场景自动导入、416三场景显示3840×2160，原页面问题未复现，但本轮完整文件未取得，不能代替实际分辨率/时长/解码核验。5条原缺陷评论共18图均官方回读确认，编号399=24249368、403=24248603、414=24249480、415=24249580、416=24248039。无已确认新增扩散业务失败，不新建/关联缺陷。22:24官方全量269条、25条已修复，陈亚宾15条；与此前16条相比仅415移出，无新增候选，其他状态变化不归因本批。报告[续轮R3](defects/fixed-regression-20261112-r3.md)，执行账本reports/fixed-regression-20261112-r3/progress.json。原缺陷预发、按用户改生产，未认证预发；旧11条7失败/4阻塞范围保留，不重算历史扩散。原生控制接回后用macOS辅助功能和截图，mcp__cua_repl仍未提供，前台反复切换，文件核验需稳定窗口继续；已受理24条任务无额外业务重试，无Git提交推送。

## 2026-11-12 后续回归默认规则

用户要求今后回归默认包含严格原步骤验证及每问题2条实际扩散测试，详见[回归规范](regression-policy.md)。首次原提示词/快捷入口按原步骤或截图，不自行替换；原回归和扩散分别判定，步骤、完整提示词、实际结果和证据通过官方OpenAPI写对应缺陷评论，通过写“执行通过”。扩散失败先记录，本批结束统一查重，已有项关联，无相同项再提交新缺陷；优先于旧不去重、不评论、不新建约束。历史未执行扩散不补算通过。当前R3五项均已尝试原场景和两扩散，最新为1通过/4覆盖阻塞，详见顶部检查点，未覆盖不补算通过。无Git提交推送。

## 2026-11-13 SSO生产ego批次可执行部分结束（听审已确认）

生产app.cinlink.ai，ego-browser有头串行，零业务自动重试。SSO-001～022可执行部分已结束：22例8 Passed/14 Failed；计划104轮，100轮实际受理、4轮依赖阻塞未提交，逐轮80 Passed/20 Failed/4 Blocked；91份实际交付文件已下载检查。001～018按用户严格口径不得直接以前轮SRT作为新轮输入。主要问题为高光尺寸不符、组合增强输出4K、复用旧SRT、日/韩配音字幕错位，以及后段高光工具定义缺失导致无交付。015完成后刷新5/5、016运行中刷新5/5、017真实关闭后历史重开5/5已覆盖；018已有R1/3/4真实播放，R2/R5缺成片使全量历史播放保留缺口。原TaskSpace4消失后，经用户明确授权在TaskSpace6恢复原会话，无任务重发。以[本批完整记录](design-cases/multi-workflow/sso001-022-ego-prod-results-20261112.md)及reports/sso-ego-prod-20261112/progress.json为准。用户2026-11-13确认SSO014R5所提供听审片段“全程法语”，该轮改Passed；SSO014仍因第1轮日语同步失败保持Failed。2026-11-13按用户要求通过官方OpenAPI新增FWXC-464～468共5单，覆盖20个失败轮次；25张真实截图和全部43份附件、正文均回读一致。云效279条Bug完整分页、77份候选详情核对，正常提交高光未交付与旧236取消重提路径的差异已注明；既有项未修改。4个依赖Blocked轮次不独立报缺陷，法语听审通过不纳入。未重跑生成任务或提交推送Git；其他修复回归批次独立保留。

## 2026-11-12已修复缺陷续轮R2

用户要求继续已修复缺陷回归，R2新快照23项（238条Bug完整分页、41条已修复、陈亚宾精确筛选），Blocked 4、Failed 7、Passed 12，可执行部分结束，覆盖缺口见表。上轮剩余7项加新修复16项，已AI通过12项不重跑。以[续轮报告](defects/fixed-regression-20261112-r2.md)及reports/fixed-regression-20261112-r2/progress.json为准。16:50账号切为用户确认的yabinc92后，坐标输入已恢复，先前3项暂阻塞已撤销待补测；已完成目标不重发。后续使用当日新项目d15de3bc-fa92-431b-8e8f-dbed3d151a22，账号及源版隔离。通过才改AI通过并回读，其余保持，不写评论/新缺陷或Git提交推送。

## 2026-11-12白天批量回归可执行部分结束，仍有覆盖阻塞

本轮可执行部分已结束，Passed 12、Blocked 6、Failed 1；19项均有本轮处置，单独未执行项0，但6项仍有阻塞/未覆盖范围，不能视作全量通过。以 [批量回归报告](defects/fixed-regression-20261112.md) 和 `reports/fixed-regression-20261112-current/progress.json` 为准。12项实际通过均官方API改✅AI通过并回读，另7项只读回读仍已修复，未写评论/新缺陷或Git提交推送。318继续流程只交JSON、未呈现描述，Failed；298原场景待确认；407原文列未覆盖；368/373/364画布控制受阻；327六份文本通过、三条快捷参数未覆盖。解除阻塞后只补缺口，不自动重提已完成任务。

## 2026-11-12凌晨定时回归前置阻塞，六条待解锁续跑

01:00定时批次已触发，官方OpenAPI完整分页235条Bug、22条已修复；按陈亚宾创建者ID精确筛选6条：FWXC-327/292/255/249/246/236，详情/附件/评论与候选快照已保存。有头Chrome原生控制报Mac锁屏且自动解锁失败；扩展可列标签但getTab报timeoutMs错误，未取得可操作页面或截图。本轮业务测试执行0、提交/上传/云效写入0；0 Passed/0 Failed/6 Blocked，尚未完成回归，不用11月11日历史结果替代。292正文空模板、附件列表空，评论有格式转换描述和嵌图，原环境/输入仍需核实。等待人工解锁后按原快照续跑六项，尚不改AI通过、不另建周期重试。报告docs/defects/nightly-fixed-regression-20261112.md，进度reports/nightly-fixed-regression-20261112/progress.json；原始云效数据cloud/。原缺陷/用例历史状态保留，无Git提交推送。

## 2026-11-11 FWXC-236预发取消后重提回归未通过

预发yabinc18在默认未分组空间新建会话4be81b52-4f27-4f65-bd9d-ed3af41137ce，原F/7MB.mp4两次挂载并通过UI @菜单引用，同一原指令首次提交后有效停止一次，确认已取消并刷新后保留；18:45:36同会话重提一次。原片7815126字节、SHA256 9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96一致，无额外登记消息或业务重试。第二条生成0.160～19.000秒/18.84秒高光方案，18:48:02审核一次后渲染失败，报Generation requires its frozen plan node ID，无MP4交付；18:49:11刷新后已取消和该失败均保留。审核前另见HTTP414媒体格式提示，画面/时间轴/原声已显示；未重新加载或重生成，不归因两错误同根因。原工具定义缺失及假完成表现未复现，但MW05成片业务Failed，自动化FIXME保持；内部runID、后端状态枚举/产物数、取消计费未从UI可靠取得，18.84秒仅方案非成片实测。18:49官方OpenAPI只读回读FWXC236仍已修复/陈圣融，云效写入0，不改AI通过。报告docs/defects/FWXC-236-retest-staging-20261111.md，原缺陷最新指针、用例执行记录及统一入口已更新；证据reports/fwxc236-staging-retest-20261111/。无Git提交推送。

## 2026-11-11 FWXC-242预发原凭证缺失专项通过并同步AI通过

预发yabinc18在默认未分组空间新建三个独立会话，分别原F/7MB.mp4上传一次并用@菜单选入引用，云效原MW24/25/26指令各提交一次，无登记消息/业务重试。原片7815126字节、SHA256 9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96一致。MW24会话a7a98683-120d-4ee0-838d-4f2fa8875315，检测0口水词/5停顿、默认0.8秒阈值，移除并审核后308秒交付57.26秒中文字幕视频；MW25会话9489fd65-0c6d-457d-8ad0-d693ff43a550，23.54～52.82秒方案审核后232秒交付29.29秒中文字幕高光；MW26会话bc5cb8aa-e971-427c-8efb-184ad3414434，水印位置澄清补选右上角一次，238秒交付60.49秒E2E-P0+英文字幕视频。三份均1280×720、有音轨、实际下载/全解码0、首中末画面正常，原Missing CinLink access token or API key未复现；R3原声Pearson约0.999755。三份SHA256见报告及各rN-audit.json。MW26期间窗口切到运营后台，仅切回原任务回读，无重发/后台操作。Passed限原凭证缺失专项，不替代真口水词识别、字幕内部中文→英文文件链路、逐字/逐帧质量、过期登录恢复或账本验收；MW23对照未重跑。18:36官方OpenAPI将FWXC242/eb0c12526cebd6614f7735a894由已修复改✅AI通过并回读，其他业务字段保持、评论/附件0。报告docs/defects/FWXC-242-retest-staging-20261111.md；原缺陷状态/最新指针、统一入口更新，历史保留。证据reports/fwxc242-staging-retest-20261111/及reports/yunxiao/fwxc242-ai-pass-20261111/。无Git提交推送。

## 2026-11-11 FWXC-278预发法文成片混语专项通过并同步AI通过

预发yabinc18新未分组会话d23e393c-0e8b-4ef3-813f-c6a6e6fc6c14，原F/7MB.mp4为7815126字节、SHA256 9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96一致；当前会话仅一次附件登记23秒，原中/日/韩/法四轮122/124/109/93秒完成，无@/补槽/业务重试。四份实际MP4已下载、完整解码0，均60.49秒1280×720，原声全段967808点Pearson均1.0。法文24934028字节、SHA256 0dc2e646f7ffbeae94171b713bb8d96892fd4685946482090aa9078994fb470f；原27.54～32.24秒取样及30.244秒无ոստիկան，31.5/32.24秒pédiatre后为逗号；121帧2fps法/英OCR无亚美尼亚字符命中，18个字幕画面代表帧人工复核无同类异常。Passed限成片混语专项：独立SRT未取得（翻译工具仅说明、默认工程暂无字幕、聊天素材只有原片及4份MP4），R5未执行，不重判SSO005整例或内部根因。准备时新会话AX点击未跳转，附件曾加入旧279未发送草稿，发送前发现并进入确认空白新页；结束回查旧会话无附件、无新指令，正式测试始终为新会话，偏差和清理证据保留。18:04官方OpenAPI将FWXC278/381366768cf968880d087e2735由已修复改✅AI通过并回读，其他业务字段保持、评论/附件0。报告docs/defects/FWXC-278-retest-staging-20261111.md，原缺陷最新指针/统一入口及历史状态说明更新；证据reports/fwxc278-staging-retest-20261111/及reports/yunxiao/fwxc278-ai-pass-20261111/。无Git提交推送。

## 2026-11-11 FWXC-279预发计费预冻结失败专项通过并同步AI通过

预发yabinc18在默认未分组空间新建会话18c0a0e5-3d51-412a-906b-0584d455447c，仅上传原F/7MB.mp4一次，7815126字节、9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96哈希一致。登记21秒，同会话原五轮指令各1次，170/496/165/579/346秒完成，五份MP4均实际下载、完整解码0，四种字幕组合均未复现translate missing_usage。R1/R3/R4为60.49秒，尺寸720p/720p/1440p、对应英文REC-R1/中文REC-R3/无水印英文字幕；全段原声Pearson约0.999755。R2高光19.60秒1440p，R5高光29.29秒720p英文字幕，首中末无历史效果残留；未完整听审/逐字质量或账本验收。R2首次确认并烧录报Cannot read properties of null (reading 'text')，刷新一次恢复6.92～26.52秒原方案后审核继续，保留独立异常现场；R5的23.54～52.82秒方案确认正常。R4转码等待较长，刷新原任务回读后确认579秒完成。无业务重试/重新生成或其他云效缺陷提交。原计费专项Passed；17:38官方OpenAPI将FWXC279/49b6b410843766dee777c4f8a6从已修复改✅AI通过并回读，其他业务字段保持，评论/附件0。不批量改SSO015～017完整恢复用例历史状态。报告docs/defects/FWXC-279-retest-staging-20261111.md，原缺陷最新指针及统一入口已更新；证据reports/fwxc279-staging-retest-20261111/及reports/yunxiao/fwxc279-ai-pass-20261111/。无Git提交推送。

## 2026-11-11 FWXC-281预发法文混语专项通过并同步AI通过

预发G56项目新会话30f227af-07e6-4302-aded-ba3342bb87d6，原F/7MB.mp4哈希一致，上传登记一次；同会话完成中/日/韩三个前置及法文第4轮（136/130/121/237秒），无@、补槽或业务重试。四份MP4均已下载，约60.49秒1280×720、全解码0，原声波形Pearson约0.999755。法文成片24895765字节，SHA256 628ced43a5726fe0c465eafe4393257857d21dd3d616911e77073585611b9975；原32.96～39.16秒及36.06秒原始PNG未见սիր，38.5秒为正常pour son proche,。121帧辅助扫描和18个字幕画面代表帧人工复核未见同类异常。Passed限成片混语专项，独立SRT未取得、第5轮未执行，不重判SSO010整例通过。16:52官方OpenAPI将FWXC281由已修复改✅AI通过并回读，其他业务字段保持，评论/附件0。报告docs/defects/FWXC-281-retest-staging-20261111.md；统一入口和原缺陷最新指针已更新，历史失败保留。证据reports/fwxc281-staging-retest-20261111/及reports/yunxiao/fwxc281-ai-pass-20261111/。无Git提交推送。

## 2026-11-11 FWXC-282预发专项回归通过并同步AI通过

原缺陷为预发SSO014 R1日文SRT及20.5秒烧录多余】【，本轮按原环境而非此前生产结果判定。yabinc18预发复用G56项目3a1225cf，新建会话7e792498-111e-443c-a5e7-76df18227a40，仅原F/7MB.mp4一次附件（7815126字节，9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96哈希一致），原登记34秒、原R1完整指令1次186秒完成，无@/补槽/重试。实际C6-JA.mp4下载24791726字节，SHA256 5769b00f7def273d2c2cedf14ce27c027fe1898f1bc6697d731798077aa1630b，60.44秒1280×720 H264/AAC、完整解码0。19.4/20.5/21.5秒PNG无原多余括号，121帧2fps日文OCR无目标括号样本，18个不同字幕画面代表帧人工复核正常，用户本轮确认“日语配音及字幕同步正常”。Passed限定成片异常字符专项：独立SRT未交付，工具仅说明、编辑器无可编辑字幕轨道，不用OCR冒充SRT；不是逐帧穷举/根因证明，不重判SSO014全部5轮。按用户既定通过状态规则，16:23官方OpenAPI将FWXC282工作项8f4587beeafd93082783651e90由已修复改✅AI通过，回读成功，其他业务字段保持，评论/附件0。报告docs/defects/FWXC-282-retest-staging-20261111.md；原缺陷正文保留历史加最新指针、统一入口更新。证据reports/fwxc282-staging-retest-20261111/及reports/yunxiao/fwxc282-ai-pass-20261111/。无Git提交推送。

## 2026-11-11 FWXC-327正式环境9分支回归，8份文本通过/1条SRT路径未覆盖

按原云效9条步骤，使用本机同名American+Vs+Asian+Culture.mp4（31001109字节，SHA256 2d9cb7a00357b4d61092566491031f17ed9e217210cf54e2774b48b242b62801），今日项目9ccba5a7下9个新会话，串行各1次、重试0。总结P01/02/03为64/65/76秒，下载434/416/404字节中文MD均可读；转写P02/P04为123/87秒，翻译P01/02/P04为209/84/118秒，5份SRT实际下载1282/1317/1302/1330/2148字节，共65条，严格UTF8、序号/时间/非空正文、输出语言检查通过，双语13条均含中英文，未复现下载失败或乱码。翻译P01出现交付形式澄清，补选独立英语字幕一次后完成。转写P01原快捷指令159秒只输出subtitled-video.mp4，无原SRT卡，原乱码分支未覆盖，不把MP4当文本通过，不将整项改AI通过。未完整听审逐字准确率/音画同步或旧文件，原素材哈希无旧值不冒称逐字节同一。人工切换另任务后暂停，用户确认独占继续，人工任务不计本轮9条。云效工作项1ba3ef8e1d160938e926dcc018，前读已修复、结束读再次打开，负责人陈圣融，本轮云效写入0、不归因状态变化于本轮操作。报告docs/defects/FWXC-327-retest-prod-20261111.md，证据reports/fwxc327-prod-retest-20261111/；统一入口同步，无Git提交/推送。

## 2026-11-11 FWXC-356云效AI通过状态核验

用户要求修复且AI回归通过的对应缺陷设为“AI通过”，已登记后续执行规则。官方OpenAPI读取FWXC356时已为✅AI通过（0937b1d9e486323590880e5450），因此没有重复PUT；15:22（Asia/Shanghai）再次回读一致，其他业务字段前后保持，评论/附件写入0。保留9秒新工程UI回归范围，未批量更改失败/未测缺陷。报告及统一入口同步，证据reports/yunxiao/fwxc356-ai-pass-20261111/result.json。无CinLink重跑或Git推送。

## 2026-11-11 FWXC-356正式环境新会话回归通过（9秒工程UI范围）

按用户最新要求复用今天项目9ccba5a7-6b36-4630-9923-15e60a10b0c6，新建独立会话00e45ed5-e6d9-4886-8f6e-a296007b0fdc；F6/9s.mp4哈希核实，通过添加字幕卡片126秒准备完整视频/原声及3条英文字幕。干净基线撤销/重做均禁用，第一条完整块0.52～4.14秒。15:17:54（Asia/Shanghai）正式UI右端点向左40px仅1次，结束变3.64秒，起始/文本及其余轨道不变；等待5秒刷新页面、重开同一工程后仍保留，无Manual layout does not cover parent，Passed（该新工程UI拖动/保存/刷新范围）。原30秒历史工程和内部排版字段/revision未覆盖，不冒称全部布局或旧数据修复。早前111秒SRT-only准备会话在正式操作前出现未归因改动，现场保留、不计失败；用户确认停止Chrome后独立新会话准备，合计2次准备、1次正式拖动、零业务重试。官方OpenAPI只读云效仍已修复/余航，0云效写入，无Git提交/推送。报告docs/defects/FWXC-356-retest-prod-20261111.md，证据reports/fwxc356-prod-retest-20261111/。正式ERYE196-052其他参数/撤销条件不批量改判。

## 2026-11-11 FWXC-351第二轮正式回归，28秒/26秒仍未通过

按用户再次验证要求，复用原生产yabinc18会话39f4248c-0462-4978-912e-b714ad69a992和原图片，独立r2证据不覆盖前轮。UI重新核验纸船cb48原历史与水彩3434画布，A收起后1次受理28秒已完成但拒绝缺实时会话/修订/源版；B从纸船对照1次受理26秒已完成但拒绝按fileID打开生成原版，画布仍纸船。两分支业务Failed，无新工具列表/原schema错误，不推断同根因或已修复。两次按钮中断草稿未发送，A随后Enter仅受理一次；无业务重试/上传/生成/处理/导出。刷新后28/26答复保留；进一步重开被Chrome控制中断，本轮刷新后两工程历史未复核，原file到历史后台绑定/哈希、runID及费用未覆盖。云效官方只读仍已修复/余航，0云效写入，无Git提交/推送。不批量改正式用例结论。报告docs/defects/FWXC-351-retest-prod-20261111-r2.md，证据reports/fwxc351-prod-retest-20261111-r2/。

## 2026-11-11 FWXC-351正式环境回归完成，2分支未通过

用户切回后原生CUA控制恢复，复用yabinc18原会话39f4248c-0462-4978-912e-b714ad69a992和原素材，无重新生图。UI核实11.png纸船原历史cb48…及标注开关可用，收起后原A仅1次；40秒已完成但答复缺实时编辑器会话/修订/源版本、无法自动打开，编辑区仍收起。UI查看已有水彩历史3434…后切回纸船，原B仅1次；42秒已完成但称接口不能按fileID打开原始生成版，仍纸船。两分支业务Failed、原schema缺session_id/conversation_id本轮未见、无本轮工具调用列表，不判同因或内部缺参已修复。刷新后两轮保留；纸船1项、群鸟3项原历史，无新增。I2文件到历史项后台绑定/哈希、runID及费用未覆盖；不把历史错误或UI手动重开算本轮Agent结果。无重试/处理/生成/导出/云效写入/Git提交。报告docs/defects/FWXC-351-retest-prod-20261111.md，证据reports/fwxc351-prod-retest-20261111/。云效回读仍已修复/余航，未自动变更；本次不批量覆盖正式用例结论。

## 2026-11-11 FWXC-351回归前置受浏览器控制阻塞

已通过官方OpenAPI读取FWXC351（2887f4e45628699108c470bf84）为已修复/余航，核对原两分支步骤及导入图须处理建工程的后续纠正。生产yabinc18原会话39f4248c-0462-4978-912e-b714ad69a992可访问，原纸船附件与真实水彩群鸟生成记录存在；尚未可靠核验当前工程/画布。Chrome标签接口异常，原生AX与截图不一致、随后白屏/noWindowsAvailable/AXError.invalidUIElement；重置/重绑未恢复，已向用户请求切回并确认网页正常。当前0次正式提交/0次生图处理/0次云效写入，不以历史错误判本轮失败；待用户确认后继续基线和两分支各一次Agent打开。报告docs/defects/FWXC-351-retest-prod-20261111.md，计划reports/fwxc351-prod-retest-20261111/plan.json。旧用例状态不改。

## 2026-11-11 FWXC-350回归评论同步并再次打开

按用户授权，通过官方OpenAPI将最新生产回归Failed追加至[FWXC-350](https://devops.aliyun.com/projex/bug/FWXC-350)评论，评论ID `24195894`，状态从已修复（29）改为再次打开（30），11:47（Asia/Shanghai）回读验证成功。上传2张本轮原始截图（分割失败、刷新重开后仍单段）及结构化结果JSON，新增3附件、合计5附件；评论全文、MARKDOWN格式、2个图片引用和附件名称/ID/字节数已核对。原描述、标题、负责人余航、优先级/严重程度、标签及迭代保持。明确独立F6/9s工程的等效业务回归范围，本轮错误为当前run读取/未来修订检查，原base_revision模板问题未判同因或已修复。无新建缺陷或产品任务，无Git提交/推送。检查点与回读记录：`reports/yunxiao/fwxc350-retest-comment-20261111/`。

评论权限最初403；用户要求直接进入云效处理后，经现有专用令牌编辑页仅补充工作项评论读写（10→11项），保存成功，原有效期2027-02-04及其他权限保持；未新建/读取/替换令牌。评论和状态写入均使用官方OpenAPI。

## 2026-11-11 FWXC-350正式环境回归未通过

官方OpenAPI读取FWXC350（96fde22e756e50026ec43649fa）当前已修复/余航，仅GET无云效写入。原1020817070账号会话在当前yabinc18返回Conversation SSE HTTP404，原英文30S素材未在已提供目录找到；新建正式专用项目9ccba5a7-6b36-4630-9923-15e60a10b0c6仅F6/9s.mp4，通过编辑器选择媒体建立单视频工程，会话783e56bb-a375-4685-9a5f-2f64e0f7dff8。准备Agent未创建，UI导入后基线1视频+1原声0～9.43秒；另只读轮26秒列Editor project get但未交付具体revision。正式原始5秒分割指令仅1次，Editor video clip split失败：Read this editor project in the current run before using a future revision；失败后及刷新重开均1视频/1原声同范围、音量100。功能Failed；原base_revision invalid type文案未出现，未获实参，不判同因复现或已修复。无重试/导出/云效写入；原字幕/静音/旁白组合及帧级切点未覆盖。CUA窗口异常重置后已恢复最终核验。报告docs/defects/FWXC-350-retest-prod-20261111.md，证据reports/fwxc350-prod-retest-20261111/。正式需求旧用例状态不批量改判，未自动提交或推送Git。

## 2026-11-10 LF18～35预发执行完成

按用户授权执行11条当前活动用例，7 Passed（LF18/20/21/30/31/32/34）/4 Failed（LF22/28/33/35），0阻塞。G56专用项目3a1225cf-106d-4b61-86e8-e98158a18507仅F5/F6，分析批次34a588ac-be06-460c-a579-3510da7b22fa、2/2就绪，预计2400积分非实际扣费。8个会话、12次正式查询+1次LF20有历史上下文额外探测；该初次点击未切会话的偏差保留，随后确认空会话执行32秒正式通过。LF18两原片下载哈希一致；LF32/33前置由用户完整观看两片并确认目标不存在。LF22/28不存在名称43秒终态仅承诺核对、无实际无匹配结论；LF33同框52秒误返两独立原片；LF35补选男子60秒新结果仍混女士、未明确完成选择。无并行/重分析/自动重试/生成/删除或云效写入，根因未确认。报告docs/design-cases/multi-workflow/local-footage-results-staging-18-35-20261110.md，证据reports/lf18-35-staging-20261110/。正文、统一入口、状态MD/JSON、自动化登记及素材准备说明已更新：全部28条已执行，15 Failed/13 Passed（各例限定范围）/0 Not Run；AUTO3/PLAN25不变，7退役编号排除。

## 2026-11-10 最新执行状态及新增测试素材同步

按用户要求核对并同步LF最新逐例状态：当前28条，LF01～17已执行，11 Failed/6 Passed（各例注明UI或客户端覆盖），新增11条Not Run；AUTO3/PLAN25。LF08/12/13采用优化版最新58秒/39秒/44与35秒结果，LF16客户端恢复、LF17听审后漏检均保留实际边界。正文末列明确为最新执行状态，统一入口分类索引修正旧17条/14PLAN描述；历史日志单列，不以旧源ID/时间缺失判业务失败。新增F5 7MB.mp4、F6 9s.mp4路径、规格、内容参照、哈希及关联用例在原正文登记并加入入口链接，本次再次核对原文件大小和SHA-256一致；仅本地准备，未创建G56或上传/分析/执行新用例。现有云效缺陷链接同步，无云端状态修改。

## 2026-11-10 文件名查找收敛为5条核心P0

用户要求名称查找仅主要几条：保留LF18完整名称（合并原LF19的9s参数组，覆盖F5/F6）、LF20唯一部分名称、LF21双文件、LF22不存在、LF28正→反→正串联，全部P0。LF28执行7MB→不存在→9s三轮，同时复用LF18两组/LF22证据，不重复发查询。移出原LF23～27、LF29，旧LF19合并，7个未执行编号退役不复用；取消新Q5额外项目。非名称LF30～35六条正反向保留。当前28条设计（P0 25/P1 3）、17已执行，11Failed/6Passed（UI/客户端）/11NotRun，AUTO3/PLAN25。仅整理，无线上或云效写入；正文/入口/状态表JSON同步，退役原文备份在reports/lf-real-media-design-20261110/retired-name-cases.json。

## 2026-11-10 名称用例全部P0，补充非名称正反向LF30～35

按用户最新要求，LF18～29名称/串联相关12条全部调P0；另新增LF30/31真实女士/男子视觉命中（P0）、LF32目标不存在（P0）、LF33同框组合不满足、LF34排除前轮对象再查女士、LF35宽泛描述澄清选择（后3项P1）。LF32/33执行前需完整预览确认反向金标，抽样不能自证全片无目标。新增合计18条15P0/3P1，全部PLAN/NotRun；无线上执行或云效写入。现35条设计、17已执行，11Failed/6Passed（UI/客户端）/18NotRun，AUTO3/PLAN32，P0 32/P1 3。名称基础、两片串联及非名称质量路径均在原正文续号，不复制历史用例。

## 2026-11-10 新增真实素材名称检索用例LF-18～29（仅整理）

用户指定先整理用例，不执行。目录素材查找新增7MB.mp4/F5（60.50秒1280×720，7815126字节，哈希9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96；女士旗帜前讲话）及9s.mp4/F6（9.45秒1920×1080，9259791字节，哈希897b9ef16ac9fd2c255067478f179143f1d998b4e962f391e9ede635a4bfe022；黑框眼镜男子桌前讲话/笔记本）；均完整解码0、首中尾画面核验，未听审语音。原LF01～17夹具F1～4不随目录6片污染。新增12条8P0/4P1：全名、部分名、双名、不存在、扩展名错误、名称描述冲突、排除、歧义、跨项目、正→反→正链、真实画面→名称链；统一在原LF正文，不另复制用例。未来G56只含两新片分析2/2并多会话复用，隔离例Q5仅F5；LF18/22/19同S-name证据可复用验LF28，不重复查询。未创建线上项目/上传/分析/执行/云效写入。最新29设计、17已执行，11Failed/6Passed（UI/客户端）/12NotRun，AUTO3/PLAN26，P0 25/P1 4。元数据/帧reports/lf-real-media-design-20261110/；正文、入口、状态JSON已同步。

## 2026-11-10 LF-17缺陷同步云效

按用户授权新建[FWXC-398](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f5f458852040ec3afba11cac2b)：人工确认旁白存在、单F2项目1/1就绪但语音查询98秒无匹配。3张原始截图正文嵌图、原片0～20秒听审WAV、evidence.json共5附件，官方OpenAPI回读字段/正文/附件/3图片引用验证通过。负责人占晶、测试环境MAC-chrome、重构10-29、中/3一般；正式PRD未提供、能力边界及根因待产品研发确认，不将源ID/时间缺失算缺陷。LF17保持Failed，最新11 Failed/6 Passed/0 Not Run不变。本机docs/defects/lf17-voice-target-missing-staging-20261110.md；检查点reports/yunxiao/CINLINK-LF17-STAGING-20261110-VOICE-MISS/。无CinLink重跑，旧项未修改。

## 2026-11-10 LF-17预发执行

Failed：原F2哈希一致，用户通过0～20秒原音确认“戴帽子的深肤色访客保持平稳步伐”原句存在后，单F2项目055b5131-5f11-4e5b-80c6-9d6a40ab3834（缓存分析1/1，预算1200非实际）空会话ef638000-1d99-43c9-ae55-aaef79a279d2正式查询1次，98秒完成却明确未找到匹配、0候选。助手声称无仅语音转写筛选项，不据此推断内部根因或系统整体无语音能力；正式PRD未提供，失败/能力范围待产品研发确认，无云效写入。精确时间/源ID未核不计失败。准备阶段分析确认CUA超时后回读已有就绪，无重复分析；旧LF03项目已变为0/4故未用。最新17/17实测，11 Failed/6 Passed（UI/客户端范围）/0 Not Run，AUTO3/PLAN14。报告docs/design-cases/multi-workflow/local-footage-results-staging-17-20261110.md；证据reports/lf17-staging-20261110/。

## 2026-11-10 LF-17准备完成，待人工听审

用户要求执行LF17。原F2哈希78001c5c4eeb24fbe3eb15f4e0510a95eea924af8a5458c71dde14ca6f445234已核验，提取原片0～20秒WAV供用户听审，不能ASR自证；用户问在哪里试听，已提供本机可点击链接并询问11～15秒目标原句确认，目前未收到确认。旧LF03预发项目d70f98ad-ab9f-4207-ba4c-e561944a459f当前0/4，不复用；新建LF17-F2-staging-20261110项目055b5131-5f11-4e5b-80c6-9d6a40ab3834仅F2、1/1分析就绪，批次b87faffb-c429-4e52-96ac-d01d03ba0f32复用缓存；预算1200非实际费用。确认分析时控制超时后回读已有就绪状态，无重复分析。正式LF17提示词尚未发送，仍Not Run，统计10 Failed/6 Passed/1 Not Run不变。证据reports/lf17-staging-20261110/。CUA已重置，当前lf17App/lf17FS/lf17Out有效；旧lf8App不存在。待原句确认后提交一次查询，并要求用户听审实际返回音频再定结论。

## 2026-11-10 LF-16预发执行

Passed（客户端网络错误/恢复）：P4分析4/4，正常对照会话7d00f206-1b4c-4db9-a304-85614bf4378b 47秒完成；新会话e330f8f4-47cd-4b61-8a84-7d8f88fb38b7用DevTools临时阻断预发POST conversations/*/turns，实际blocked:devtools/1 affected，UI明确失败Failed to fetch、非done/无匹配。删除规则并关闭开关后一次显式重试HTTP200/43秒完成，机器人预览正确；最终规则为空、关闭DevTools。正常1/阻断1/恢复重试1，无已受理重复查询；后端内部检索工具故障不在覆盖内。无重传/重分析/云效写入。最新16/17已执行，10 Failed/6 Passed（UI/客户端范围）/1 Not Run，AUTO3/PLAN14。报告docs/design-cases/multi-workflow/local-footage-results-staging-16-20261110.md；证据reports/lf16-staging-20261110/。

## 2026-11-10 LF-08缺陷同步云效

按用户授权新建[FWXC-395](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bea27b77acf70304e5b948f1b8)：优化版LF08查询漏F2/误入F4，负责人占晶、MAC预发标签、重构10-29、高/2严重。上传2张本轮UI原截图+1张标明参照的F2目标帧+1JSON；3个正文图片引用、字段及附件官方OpenAPI回读通过。源ID/时间缺失不作缺陷理由，根因未确认，状态仍Failed；其他旧项未修改，无CinLink重跑。检查点reports/yunxiao/CINLINK-LF08-STAGING-20261110-MISSING-F2-FALSE-F4/，本地docs/defects/lf08-missing-f2-false-f4-staging-20261110.md；最新用例统计10 Failed/5 Passed（UI范围）/2未执行不变。

## 2026-11-10 LF优化版重跑及全部状态同步

用户确认重跑LF08/12/13，4次查询均完成：LF08 58秒漏F2/误入F4，下载F4哈希精确匹配，最新Failed；LF12 39秒火车正确但长颈鹿混入，A历史保留，Failed；LF13 44/35秒机器人→瀑布内容切换/历史保留Passed（UI范围）。均预发同P4独立会话，无重传/重分析/重发/生成/云效写入。源ID/时间未覆盖不计失败。统一同步LF01～17逐例当前状态、报告索引和正文锚点，清理入口旧未执行统计。最新10 Failed/5 Passed（UI范围）/2 Not Run，已执行15/17；LF01～03生产，其余已执行预发，AUTO3/PLAN14不变。最新表docs/design-cases/multi-workflow/local-footage-execution-status.md及.json；本批报告docs/design-cases/multi-workflow/local-footage-results-optimized-staging-20261110.md，证据reports/lf-optimized-staging-20261110/。历史报告及证据不覆盖。

## 2026-11-10 LF-15预发执行

Passed（UI刷新恢复/预览）：复用P4的LF13会话0600b30c-8563-4c6f-8807-765bf0439aa4，刷新一次后原机器人/瀑布两查询、四候选、40/32秒完成状态及同会话URL保留，首机器人候选实际播放正常，未见新增任务/结果或跨会话混入。前后结构比对一致。本轮新查询0，无重传/重分析/生成，网络层零请求及初始手动暂存恢复未覆盖，不冒称全技术通过。无云效写入，LF15仍PLAN；最新9 Failed/6 Passed（UI范围）/2未执行，AUTO3不变。报告docs/design-cases/multi-workflow/local-footage-results-staging-15-20261110.md；证据reports/lf15-staging-20261110/。

## 2026-11-10 LF-14预发执行

同P4项目4/4就绪，新会话3cfa7b21-5e19-4ec6-bd82-78ecdcefa13b一次火车查询39秒完成，首候选实际播放火车通过，但第二卡长颈鹿无关，Failed（与FWXC390现象一致，未新建）。未自动暂存；@按match-1-3搜索暂无相关内容，列表多个内部名未可靠映射到本轮候选，后续引用未完成，不报未确认新版功能缺失。添加素材打开本地选择框后取消，未上传/生成，最终清草稿。源ID/时间不计失败，无云效写入。最新9 Failed/5 Passed（UI范围）/3未执行，AUTO3、其余PLAN不变。报告docs/design-cases/multi-workflow/local-footage-results-staging-14-20261110.md；证据reports/lf14-staging-20261110/。

## 2026-11-10 全部LF源ID/时间条件统一校正

用户要求更新此前使用这两点的用例：LF01～17通用前置/验收及相关条目统一以实际画面/声音、可识别来源、项目隔离和历史保留为业务条件；源ID/起止时间可取得时技术核验，不强制UI展示、不因证据缺失单独判失败。原片场景时间仅测试参照。LF08三原片哈希内容均正确，Failed改Passed（来源/内容）；LF12R2仍因长颈鹿误入Failed，LF13保持Passed（连续查询），其他实际失败不变。最新8 Failed/5 Passed（UI范围）/4未执行，AUTO3/PLAN14不变。旧执行提示词和截图保留，报告修正判定；自动化LF01～03不再用新短片ID冒充源ID，缺源ID/时间记null不触发失败，显式错误及实际内容断言保留。无线上重跑、无云效状态修改。

## 2026-11-10 LF-13验收口径校正（用户确认）

用户询问时间/源ID是否为需求后核查：无正式PRD，来自旧本地实现及QA设计，不应强制UI展示或以取证缺口判产品失败。LF13改Passed（UI连续查询和历史保留），机器人→瀑布内容已核验、未见残留；源ID/精确时间区间技术核验未覆盖。撤销上一条LF13定位缺失Failed，不提交相关产品缺陷。本次只修正LF13及通用解释，其他用例未批量改判；最新9 Failed/4 Passed（UI范围）/4未执行，AUTO3不变。报告docs/design-cases/multi-workflow/local-footage-results-staging-13-20261110.md。本次文档修正，无线上重跑/云效写入。

## 2026-11-10 LF-13预发执行

同P4项目4/4就绪，新会话0600b30c-8563-4c6f-8807-765bf0439aa4连续机器人/瀑布两轮40/32秒完成，2查询零重发，未重传/重分析/@。首轮首候选机器人、次轮唯一候选瀑布均本轮下载解码0/1秒抽帧核验，首轮历史仍在，未见旧画面残留。匹配时间未交付、内部源ID/区间未核，完整Failed（定位交付缺失）、UI连续切换及历史保留子项通过；首轮其他两个候选未核，不冒称全部相关性通过。无云效写入，PLAN/AUTO不变，最新10 Failed/3 Passed（UI范围）/4未执行。报告docs/design-cases/multi-workflow/local-footage-results-staging-13-20261110.md；证据reports/lf13-staging-20261110/。

## 2026-11-10 LF-12预发复测R2

同P4项目4/4就绪，复用A dc658e37-b6d4-4306-a426-f5b1f6e917b3，新B b18de910-b29f-4391-9a97-3907acb19dee一次火车查询37秒完成，上轮API版本错误未复现；返回match-1-3火车正确、match-2-14长颈鹿无关，两份本轮下载解码0/1秒抽帧确认。无重传/重分析/@，回A提示词、49秒完成及三卡保留。源ID/起止未取得，UI复用/历史保留部分通过，相关性/定位整例仍Failed；不宣称跨源泄漏或API永久修复。零重发，无云效写入，PLAN/AUTO数量不变，最新9 Failed/3 Passed（UI范围）/5未执行。报告docs/design-cases/multi-workflow/local-footage-results-staging-12-20261110-r2.md；证据reports/lf12-staging-20261110-r2/；R1历史不覆盖。

## 2026-11-10 LF-12预发执行

同P4项目d8fdc734-ddec-4f2d-ac55-e99ff25aab08、4/4就绪，无重传/重分析/@；复用A机器人会话dc658e37-b6d4-4306-a426-f5b1f6e917b3，B新会话af864aba-5960-455f-83a5-c307f101eedc一次火车查询终态Failed：model HTTP 400/BadRequest/API version not supported，request_id 01a1c4b3-47c1-7344-8027-4efd3b437fe0。无候选，不解释为无匹配或库复用失败根因；回A原提示词/49秒完成/三卡未覆盖。无重试、零已受理重发，LF12仍PLAN未接脚本；累计9 Failed/3 Passed（UI范围）/5未执行，AUTO3不变，无云效写入。报告docs/design-cases/multi-workflow/local-footage-results-staging-12-20261110.md；证据reports/lf12-staging-20261110/。

## 2026-11-10 LF-11预发执行

跨项目隔离Passed（UI业务范围）：新建Q仅F4，项目0fd85c52-a147-480a-9d64-4f2e0287559f、1/1就绪，43秒命中机器人，首候选下载解码0/抽帧确认；新建P123仅F1～F3，项目6593d6c2-6c19-4998-bcac-2c2e7b3e095b、3/3就绪，同句38秒明确无匹配、0新候选，无F4结果泄漏。共2查询零重发，Q部分准备人工协助/动作未记录后读回分析集合；P123预算3600非实际费。内部源ID和请求项目范围未取回，技术权限不判通过，Q其他两候选本例未核验。LF11仍PLAN，专项最新8 Failed/3 Passed（UI范围）/6未执行、AUTO3不变，无云效写入。报告docs/design-cases/multi-workflow/local-footage-results-staging-11-20261110.md；证据reports/lf11-staging-20261110/。

## 2026-11-10 LF-08～10预发执行

复用四素材项目d8fdc734-ddec-4f2d-ac55-e99ff25aab08、4/4就绪，未重传/重分析。原生CUA有头：LF08一次77秒返回F2/F1/F3三个原片，下载哈希精确匹配、完整解码0、10秒帧目标正确，无F4；但无匹配时间/源区间，按通用E2/E3记Failed，不能报告错误去重，内部源ID未获取。LF09独立会话一次47秒明确无匹配、无新增候选，Passed（UI业务）。LF10新空会话空值及三个空格均禁用发送，点击/Return无新消息/任务/结果，Passed（UI校验），未抓取网络不冒称零HTTP请求。批次1 Failed/2 Passed，专项最新8 Failed/2 Passed（UI范围）/7未执行，AUTO3、其余PLAN不变；无云效写入。报告docs/design-cases/multi-workflow/local-footage-results-staging-08-10-20261110.md；证据reports/lf08-10-staging-20261110/。

## 2026-11-10 LF-04～07缺陷已同步云效

2026-11-10已按用户授权同步云效（不去重）：[FWXC-389](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ef24914cd54923896d77ba80c2)（LF-04目标漏检，3图+1JSON）；[FWXC-390](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=673e49a905e5a52e8ebff0e073)（LF-05～07混入无关片段，5图+1JSON）。两项新建，旧项修改0；8张图片均嵌入正文，字段/附件/图片引用回读验证通过，4条用例保持Failed，根因未确认。

本机记录docs/defects/lf04-missing-target-staging-20261110.md、docs/defects/lf05-07-unrelated-results-staging-20261110.md；对应同步检查点保留，未重跑CinLink用例。

## 2026-11-10 LF-04～07预发执行

用户在本批线上变更前指定staging-app.cinlink.ai，LF04单F3项目78d7264d-0fc5-4ff5-b6be-59990d83946d分析1/1就绪；LF05～07共用四素材项目d8fdc734-ddec-4f2d-ac55-e99ff25aab08、4/4就绪，分会话执行，LF06同会话两轮。4条5次查询均终态、0 Passed/4 Failed：LF04有目标却无匹配，LF05机器人混入留声机/飞机，LF06飞机混入机器人/自行车、卫星混入宇航员/望远镜，LF07火车混入长颈鹿。11份候选下载完整解码0；未取得raw源ID/起止/run_id，不推断跨源泄漏或首尾越界。F3同哈希实测30秒女孩乌龟同框、59.5秒空背景，已修正LF04参照；预算1200/9600非实际费用。浏览器控制中断后读原状态、零查询重发，未写云效。LF04～07仍PLAN未接脚本，专项已有7条实测Failed、10条未执行，自动化3条不变。报告docs/design-cases/multi-workflow/local-footage-results-staging-04-07-20261110.md；证据reports/lf04-07-staging-20261110/。

## 2026-11-10 SSO-014生产复测

同会话c8baa441-7dc8-43a3-94cc-130cdfbedc6a，仅原片7MB.mp4上传登记一次，五轮纯文本无@、零重发，5/5完成，耗时172/117/173/130/173秒。5份MP4均1280×720、60.44/60.49秒、完整解码0，2/30/58秒水印及字幕语言抽样正常；R2/R4音频与F波形高度一致，R1/R3/R5均获用户听审正常。五轮后R1～R4远端重新下载哈希不变。原始文件ID/run_id/工具输入链路未取得，整例部分验证不判全通过；不迁移旧FWXC-282结论，无云效写入。报告docs/design-cases/multi-workflow/sso014-results-prod-20261110.md；证据reports/sso014-prod-20261110/。第四轮浏览器控制中断后读回原任务，无重发。

## 2026-11-10 LF-01～03生产复测

按用户指定在生产app.cinlink.ai新建LF-01/02/03隔离项目，原片哈希匹配，分析分别4/4、1/1、1/1缓存复用就绪；各查询一次共3次、无重发，原生CUA人工播放验收（非Playwright CLI）。0 Passed/3 Failed：LF01机器人正确但混入留声机/飞机，LF02/03返回2秒兔子片段缺目标。LF01加载会话详情卡住后刷新同会话读回，未重复查询。没有取得原始响应/run_id/源ID/源区间/远端hash，不冒用旧预发字段；LF02/03预算各1200，实际费用未核，未下载/未写云效。报告docs/design-cases/multi-workflow/local-footage-results-prod-20261110.md；本机证据reports/lf01-03-headed-20261110/。

## 2026-11-09 005带背景原图复测R2

005/Agent已按用户纠正以11.png原始带背景历史项7cffcedd67bc40e0915021594dbb3ad7重新执行；实际画布有浅色背景及投影，非去背景图。正式蓝底请求1次，计费输入校验失败：Cannot verify editor generation inputs for billing; no task was started。无蓝底新版本，绿底未发送；原两项历史保持，无在途任务。与上一轮能力说明不同，不冒称同根因。用例前置/test-data及005新版分支报告已更新，旧报告保留。仍2 Passed/3 Failed/258 Not Run，费用未核、无云效写入。报告docs/cases/requirements/ERYE-237/results-005-original-prod-20261109-r2.md。

## 2026-11-09 分层版237的001～005生产执行

2026-11-09在生产有头执行分层版001～005主入口：001/UI、004/UI Passed；002/Agent、003/Agent、005/Agent Failed，2通过/3失败。002报Open the conversation page before opening its editor、停留第三张；003空计划未打开；005缺确定性蓝底合成解释且未执行，绿底依赖未发送。Agent3次均终态，零已受理重发、无准备生成/导出/云效写入，费用未核。新版其余258分支Not Run（139其他主入口）；旧整例历史不改。报告docs/cases/requirements/ERYE-237/results-001-005-layered-prod-20261109.md。

## 2026-11-09 ERYE237分层重整（当前版本）

已按用户授权直接重整旧144条用例：47 UI主入口、25 Agent主入口、72 Technical主入口；UI的47条Agent配对及72个业务编号的技术补充分开。新版版本2026-11-09-layered-execution，registry新增分支全部Not Run；旧execution_*明确历史，旧报告/缺陷不改、不继承通过。执行默认先主入口，完整验收需全部分支和参数。入口docs/cases/requirements/ERYE-237/execution-guide.md。本次仅文档，无生产执行或云效写入。

## 2026-11-09 正式014～032三组缺陷已同步云效

官方OpenAPI按用户三组分别直接新建：[FWXC-379](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=208c359a4550c1e3d299e5dc5a)（014/018/032，Agent身份参数绑定/操作未执行）、[FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)（017/029，画笔引用误生成、内容丢失和缩图）、[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)（030，圈外源红线误删）。未做去重，旧项修改0；共8份真实图片+3份evidence.json附件上传，8个正文图片引用及全部字段/附件回读通过。三组根因均保留未确认边界，029与FWXC-369现象关联但不冒称同根，030不把内部guide角色未核实升级根因。对应6条保持Failed，正式统计1 Passed/12 Failed/12 Blocked/119 Not Run，144 PLAN不变；本次无生产重跑。 本地记录docs/defects/erye237-agent-binding-prod-20261109.md、erye237-draw-submission-prod-20261109.md、erye237-edit-scope-prod-20261109.md。

## 2026-11-09 ERYE237-014～032正式执行

生产同会话39cdf63c-d593-4538-816a-5d1c29973e36，本批1 Passed（025 UI业务）/6 Failed（014、017、018、029、030、032）/12 Blocked。014缺会话/源版本参数；018/032明确无法绑定身份、未执行；017仅本地改对象却受理生成；029源1254²→1024²且红线/文字丢失；030新增文字/圈内改蓝/不烘焙红圈可见，但误删圈外源底图红线。阻塞分别为未完成Agent配对、精确BG/内部对象/非法参数、工作头/费用/保留草稿前置，不假报全部通过；021实际RGB仍24/24/24，输入焦点未核实，不是产品颜色失败。普通Agent4次，图片提交3次均完成（a408be41cc4a41359a04b6d9eec3ac7d/e1fdc0f3f51d44c692efbd7b2c9ff72d/4ef8ea7c45a34e30ba55d9daf347f7f5），PNG下载2份，受理零重试、无准备生成/云效写入，费用未核。结束源V1/主工具栏、14项历史保留、无未发草稿或在途。registry/meta/cases/统一入口同步，正式累计1 Passed/12 Failed/12 Blocked/119 Not Run，仍144 PLAN。报告docs/cases/requirements/ERYE-237/results-014-032-prod-20261109.md；证据reports/erye237-014-032-prod-20261109/。

## 2026-11-09 ERYE-237正式用例纳入两组UI实测优化

已更新正式cases.md中33条前置/步骤/验收（打开保存、画笔对象、批注引用、AI mask、比例、导出及busy），新增optimization-20261109.md专项证据映射并更新test-data/analysis/meta和统一入口。版本2026-11-09-ui-evidence-baseline；144条ID、优先级P0 95/P1 48/P2 1、来源/锚点/全PLAN及正式6 Failed/138 Not Run保持，registry执行状态不改。专项通过不代Agent/严格几何/账务/故障；确认垃圾桶入口，取消未证实快捷键推断；mask逐笔撤销/平移手势待确认；保留纯绘制尺寸、比例意图流程、真实alpha/接缝和busy历史可用要求。未新执行生产、未写云效。详见docs/cases/requirements/ERYE-237/optimization-20261109.md。

## 2026-11-09 020缺陷已同步云效

2026-11-09通过云效官方OpenAPI直接新建[FWXC-373](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=680b9622f88e0dbbd8a9741a3d)，未做去重、旧项修改0。本轮真实运行态JPEG已上传并嵌入正文，另附同期AX快照；正文、字段、附件ID/名称/字节数及图片引用回读通过。020保持Failed，工具栏累计13 Passed/6 Failed/1 Blocked；本次未重跑生产任务。 本地记录docs/defects/img-tb-ui-020-prod-20261109.md。

## 2026-11-09 IMG-TB-UI-020复测失败

同一生产共享会话、源V1，区域保存成功后完整提示词仅提交一次，真实擦除任务完成，新版本0f970d8aeb69454fbeadcdabc3cf2883，11项历史保留。运行态03快照确认内容工具/发送/导出disabled符合限制，但10项已完成历史也全部disabled，违反ERYE237§3.5查看历史仍可用，020由Blocked改Failed。尝试禁用历史后的快照已终态，不冒充运行中点击拦截；缩放菜单及收起重开实际发生于终态，运行态实操和切换后不抢占未覆盖，无重发采样。终态工具/历史/导出恢复，最终源版无待发意图。费用未核、无导出、无云效写入；累计13 Passed/6 Failed/1 Blocked/0 Not Run。报告docs/design-cases/img-tb-ui-020-results-20261109-r2.md，证据reports/img-tb-ui-020-r2-20261109/。

## 2026-11-09 IMG-TB-UI-018复测通过

同一生产共享会话、源V1重新准备红线/文字/蓝矩形。已保存后收起重开三对象恢复可选，单一画笔引用不重复；文字菜单进入编辑后直接在已聚焦输入末尾追加“ 已恢复”，AX回读完整新文字，Return确认后画布显示；再次收起重开仍保留“草稿保存 2026 已恢复”、红线和蓝框。补齐上轮焦点操作未核实缺口，018由Blocked改Passed，累计13 Passed/5 Failed/2 Blocked/0 Not Run。未提交生成/导出/云效，历史10项保留；结束放弃本轮草稿。报告docs/design-cases/img-tb-ui-018-results-20261109-r2.md，证据reports/img-tb-ui-018-r2-20261109/。

## 2026-11-09 016和017缺陷已同步云效

官方OpenAPI分别直接新建016 [FWXC-371](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c0b830eb50e111cb243f475b69)（比例选择即执行，草稿流程差异）及017 [FWXC-372](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f08ed4417846c25c3a8e038a4b)（16:9扩图左右背景明显接缝），未做去重。各2份原始图片附件上传并嵌图，正文/字段/附件及引用回读通过；共4附件、旧项修改0、无生产重跑。016正文注明交互需求确认边界，菜单JPEG是完成后回看；017使用真实结果PNG及源版PNG，未使用错对应的回看JPEG。用例状态仍Failed，详见docs/defects/img-tb-ui-016-prod-20261109.md及017对应记录。

## 2026-11-09 IMG-TB-UI-016～020生产有头执行

同一共享会话执行，1 Passed/2 Failed/2 Blocked。016首次9:16选择即直接执行，停止额外比例切换，1260×2240；017直接16:9扩图2240×1260，主体完整但左右背景明显竖向接缝，Failed。018保存重开三对象恢复、可选并进入文字编辑，但实际改写未确认，Blocked；019一次准备合成完成7900edb5adaf4e419b5fad695963a7ef，导出1024²保留红线及准确文字且排除未发批注/mask，源版1254²导出哈希一致，Passed；准备合成缩图问题另记。020两次区域保存前置均提示“当前草稿来源已变化，未应用擦除区域。”，无任务受理，运行态未覆盖，Blocked。共3个完成任务、4份PNG，未重发已受理任务；结束源版/主工具栏、测试草稿和未发正文清理、10项历史保留。累计12 Passed/5 Failed/3 Blocked/0 Not Run。早期截图助手未落盘，报告区分实际下载、回看补存和缺失现场，不补造。费用未核，未写云效。报告docs/design-cases/img-tb-ui-016-020-results-20261109.md；证据reports/img-tb-ui-016-020-20261109/。

## 2026-11-09 013和014阻塞排查

014通过：单笔mask右键保存区域→进入画笔点击撤销→返回，AI擦除意图移除、发送禁用，补齐原A空提交拒绝。013仍Blocked：未保存mask切到画笔时撤销禁用，且只切工具不撤销、再进擦除也清空选区；保存区域后作为整体意图可一次撤回。ERYE237§3.4只明确支持撤销，未明确逐笔粒度，不能用013只撤M2保留M1硬要求报产品失败。早期误把光标/遮罩混淆，在未确认空时点发送，额外受理1次无正文擦除并完成，版本9cf60e7a79714bc79dc30ea442cbaa4c已保留，已向用户说明；不是空mask门禁缺陷，费用未核，无重发、无云效写入。结束源V1/主工具栏无待发意图，历史7项。累计11 Passed/3 Failed/1 Blocked/5 Not Run。报告docs/design-cases/img-tb-ui-013-014-investigation-20261109.md，证据reports/img-tb-ui-013-014-investigation-20261109/。

## 2026-11-09 IMG-TB-UI-011～015生产有头执行

同一共享会话39cdf63c-d593-4538-816a-5d1c29973e36执行，2 Passed/1 Failed/2 Blocked。011三模式隔离通过；012直接去背景一次，新版本fd2adbbcd8f94d0baaff81b0ee3d0ec4，导出1254²真实alpha通过，PRD先引用后发送差异单记。013补涂/直径隔离可用但逐笔撤销未确认，跨画笔撤销再进擦除后空mask无法归因；014空mask点击发送明确拒绝，单笔撤销至空仍未验证，均Blocked。015细化手包20/8px遮罩，保存区域后完整正文仅发送一次，任务完成新版本1d9321ba2b5d433fbdc7e2b810527019，但手包及提手仍在/包面纹理变花，导出1254²及重开一致，Failed。正式处理2次、PNG导出2份、区域保存2次，无生成重试，费用未核，未写云效。累计10 Passed/3 Failed/2 Blocked/5 Not Run，016～020未执行。结束干净源V1/主工具栏、六项历史保留。报告docs/design-cases/img-tb-ui-011-015-results-20261109.md；证据reports/img-tb-ui-011-015-20261109/。

## 2026-11-09 IMG-TB-UI-006～010生产有头执行

在同一共享会话39cdf63c-d593-4538-816a-5d1c29973e36、源V1 editor_image_28de342515fc438aa5a0893c504fc20d执行，5 Passed（UI业务范围）：006选择/移动/缩边/菜单删除，007色板/RGB/吸管及默认色隔离，008局部笔迹/文字/形状擦除与底图保护，009三步共享撤销/重做及新分支，010继续编辑/关闭提示/放弃均符合。007空心矩形取H2实色描边内部，精确回读0/128/255，避开透明中心。每例放弃自己草稿，结束干净源版/主工具栏、四项历史保持，无新增生成或导出请求，费用/内部调用未核，未写云效。工具栏累计8 Passed/2 Failed/10 Not Run；既有002/005尺寸失败保持。报告docs/design-cases/img-tb-ui-006-010-results-20261109.md，证据reports/img-tb-ui-006-010-20261109/。

## 2026-11-09 工具栏纯绘制尺寸缺陷已同步云效

2026-11-09通过云效官方OpenAPI直接新建[FWXC-369](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e6d492be908d55a9d0b86124e6)，未做历史去重、旧项修改0。关联IMG-TB-UI-002与IMG-TB-UI-005的同一可观察现象：纯绘制合成结果导出由1254×1254缩为1024×1024；不推断共同根因、模型调用或费用。两张原始完成态JPEG、三份实际导出PNG已上传并嵌入正文，另附evidence.json，共6附件；正文、字段、附件ID/文件名/字节数和5个图片引用回读通过。002/005保持Failed，本专项3 Passed/2 Failed/15 Not Run；本次未重跑生产任务。 本地缺陷记录docs/defects/img-tb-ui-compose-size-prod-20261109.md；检查点reports/yunxiao/IMG-TB-UI-COMPOSE-SIZE-PROD-20261109/。

## 2026-11-09 IMG-TB-UI-001～005生产有头执行

最新3 Passed/2 Failed，006～020 Not Run。001空草稿明确拦截且撤销至空/退出成功；003红8px/蓝16px默认值隔离、200%返回成功；004六形状6/6保存重开可重新选择；002/005内容合成及导出/重开可用，但1254²源图均变1024²，按纯绘制同尺寸基线Failed，内部模型路径/费用未核。用户中途要求本专项一个会话执行，已更新AGENTS/用例；002～005共享39cdf63c-d593-4538-816a-5d1c29973e36，001最后在同会话补跑。旧001会话保留；准备去背景共2次，正式合成2次，零受理任务重试。结束共享会话源版/主工具栏，结果历史保留，无未发绘制草稿；空提交错误提示保留。报告docs/design-cases/img-tb-ui-001-005-results-20261109.md；证据reports/img-tb-ui-001-005-20261109/。未同步云效，既有图片批注专项/正式ERYE237状态不变。

## 2026-11-09 新增图片工具栏专项20条

按用户“针对工具栏功能新增测试用例”，新增docs/design-cases/18-image-toolbar-ui.md：IMG-TB-UI-001～020，P0 13/P1 7，全部Not Run/未接自动化。沿用授权生成人像，同项目各例独立会话/图片工程；覆盖画笔、六形状、文字/颜色、选择/橡皮擦/撤销/放弃、模式隔离、去背景、AI mask和擦除、五比例及16:9扩图、保存/导出和busy恢复。依据已取得的ERYE237原文快照，明确UI直执行去背景与PRD草稿流程差异；不把未确认快捷键当需求。现有批注用例关联复用；未运行生产操作/生成/云效写入，不改变既有专项8 Passed/1 Failed/1 Blocked或正式144条状态。统一入口与设计总览已链接。

## 2026-11-09 010平移问题已提交云效

按用户指令通过官方OpenAPI新建[FWXC-368](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7676dafe333fa5832e64c3441e)：图片放大200%后拖动和滚动未观察到画布平移（操作方式待确认）。未做去重、未重跑产品任务；3张原始JPEG上传嵌入、正文/字段/附件ID名称字节数及引用回读通过。正文明确需求§3.1/§5.2/A15支持平移，但尝试手势未被需求指定，不能断言所有方式均不支持；010保持Blocked，专项8 Passed/1 Failed/1 Blocked。记录docs/defects/img-ann-ui-010-prod-20261109.md，检查点reports/yunxiao/IMG-ANN-UI-010-PROD-20261109/。

## 2026-11-09 009缺陷已同步云效

IMG-ANN-UI-009已整理并通过官方OpenAPI新建[FWXC-367](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8c5a17dabe849b6a8a6a56ee71)：图片批注显示已保存，收起重开后正文和自定义对象名丢失。不做去重，未重跑产品任务。两张原始JPEG已上传、正文嵌入并回读核验ID/名称/字节数及字段；上传响应name与列表fileName差异已兼容，按同一检查点恢复，无重复创建或上传。同步工具22项离线检查通过。009保持Failed，专项8 Passed/1 Failed/1 Blocked。记录docs/defects/img-ann-ui-009-prod-20261109.md。

## 2026-11-09 007垃圾桶入口复测R3通过

按用户纠正入口，在007-R2已准备会话续测：关闭新增标注模式后打开批注1，确认完整正文及待发引用，点击浮层右上角删除批注；目标点/浮层/待发引用同步移除，已保存，批注3、4及两项版本保留。007 Passed，专项累计8 Passed/1 Failed/1 Blocked（009/010不变）。未新增生成、未写云效。报告：docs/design-cases/img-ann-ui-007-results-20261109-r3.md；证据：reports/img-ann-ui-007-20261109-r3/。下方待确认和原失败仅为历史。

更新：2026-11-06，Asia/Shanghai。本文整理自迁入代码、最新验证记录和 DeepSeek 历史对话。历史对话是背景资料；当前任务以用户在 Codex 中的新指令为准。

## 2026-11-09 007入口与需求口径纠正

2026-11-09用户截图指出批注移除入口是批注浮层正文输入区域右上角垃圾桶（AX删除批注）。撤销007两轮Failed，改待确认：退格不是需求，“仅取消待发引用且保留批注”没有已确认依据，不能据未找到该入口报缺陷。更新007步骤使用用户指出入口，但本次仅修正文档，未点击验证删除后的点/正文/引用联动，不标Passed。专项最新7 Passed/1 Failed/1 Blocked/1待确认；009失败、010阻塞保持。

## 项目与当前目录

- 当前根目录：`C:\Users\chen\Documents\ChatGPT\cinlink`。

- 产品源码目录：用户于2026-11-04确认，后续需要核对CinLink实现时，到 `E:\proj\cinlink` 读取。当前包含 `cinlink-web-studio`、`cinlink-cloud-tool-executor`、`cinlink-media-hub` 三个仓库；按问题涉及的模块选择源码，引用结论时核对实际分支与提交。

- 来源：`E:\proj\deepseek-cinlink`，保留来源目录；更早来源为 `cinlink-web-tests` → `test-cinlink-web`。

- 用途：CinLink Web 自动化测试、G1–G7 工作流验收、设计/需求用例与缺陷证据管理；不是产品业务代码仓库。

- 技术：TypeScript ESM、Playwright、Node.js >= 20；媒体验证依赖 ffmpeg/ffprobe。

- 迁入包含源目录未提交修改。Git 基线为 `729d9622af4a02a6b318b20fff42d25991dcd498`；当前分支 `codex/deepseek-migration`。

- 长期执行规则见根目录 `AGENTS.md`；历史对话入口见 [会话索引](deepseek-context-index.md)。

## 已接受的需求与维护习惯

- 2026-11-09按用户指令独立会话复测IMG-ANN-UI-007，复用007项目，新会话59c0a2da-3354-4179-8e1b-3397a11c04ac。准备去背景1次并返回带背景V1；批注/正文/自定义名及待发引用均真实建立，空输入框退格及引用顶部检查仍不能单独移除引用，浮层仅删除批注/添加，007仍Failed；正式编辑发送0、未写云效，累计7 Passed/2 Failed/1 Blocked保持。报告docs/design-cases/img-ann-ui-007-results-20261109-r2.md，证据reports/img-ann-ui-007-20261109-r2/。

- 2026-11-09生产有头执行人像UI专项006～010：006重复添加仍单引用/单狗通过；007无仅移除引用入口、删除操作不生效Failed；008删白狗批注联动删除未发引用、仅生成红球通过；009已保存正文/自定义名重开丢失，实际粘贴输入复核仍丢失Failed；010适应窗口→200%→返回→批注编辑成功，但拖动/滚动/空格拖动未确认平移，整例Blocked。2 Passed/2 Failed/1 Blocked，本专项累计7 Passed/2 Failed/1 Blocked。准备处理5次、正式生成3次，费用未核。用户中途纠正可一个项目多会话，008～010复用007项目独立会话。报告docs/design-cases/img-ann-ui-006-010-results-20261109.md，证据reports/img-ann-ui-006-010-20261109/。未写云效，ERYE237正式统计保持。

- 2026-11-09执行006～010期间用户纠正：不需要每例新建项目，可在一个项目创建多个独立会话。此规则覆盖此前每例新项目偏好；独立图片基线与会话仍须核对。006/007已创建的项目保留，008～010将复用007项目的新会话。

- 2026-11-09按用户“同步更新测试用例”，已将IMG-ANN-UI-001～010正文统一为生成人像，001～005写入实测完整提示词、对象候选/自定义命名、全局说明发送核验及5 Passed；006～010保持Not Run。记录源1254²/输出1024²、005额外提交及费用未核边界，不再以纸船正文挂人像通过状态。入口docs/design-cases/17-image-annotation-ui.md。

- 2026-11-09使用用户生成的人像在生产有头新建5个IMG-ANN-UI-001～005专用项目，优先UI批注浮层执行，5 Passed（人像适配业务验收），006～010 Not Run。新增棕白狗、修改为白狗、T恤改蓝、移除狗、双批注左白狗右红球均真实生成并导出重开。准备去背景5次；完整编辑5次及005额外仅双批注成功编辑1次；005最终全局说明与两引用已确认发送。费用/内部事务未核，输出1024²而源1254²，不宣称像素尺寸保持。报告docs/design-cases/img-ann-ui-001-005-results-20261109.md，证据reports/img-ann-ui-20261109/。未写云效，不改变ERYE237正式144条统计及既有6 Failed。

- 2026-11-09用户要求优先使用批注内工具测试：点击批注、填写区域编辑提示词（例如添加小狗），先整理10条。已保存docs/design-cases/17-image-annotation-ui.md，全部Not Run，暂未执行；后续优先UI批注闭环，不用聊天创建批注替代此入口。

- 用户2026-11-09要求：执行测试前先新建专用项目并准备本例工程，不默认复用历史项目。

- 2026-11-09按用户要求先新建ERYE237-033-prod-20261109项目，再执行033。UI图内创建/灰区不新增符合预期；恢复空批注后Agent图内请求失败commands.0 invalid oneOf、缺session_id/source_version_id；图外请求21s拒绝负坐标。033仍Failed，6 Failed/138 Not Run。后续页面出现蓝船新增版本、已发送标注及画笔草稿，来源未确认，保留不清理，最终隔离验证有限；BG精度/独立双图片工程未覆盖。中间截图未落盘，仅最终截图/AX和提交JSON已核验，不冒充完整证据链。未写云效。报告docs/cases/requirements/ERYE-237/results-033-prod-20261109-r2.md。

- 2026-11-09执行ERYE237-033，生产有头复用已处理1024²纸船，图内Q创建1条批注/浮层，图外G不新增；清理自身UI批注恢复空基线后Agent合法Q失败base_revision invalid type/commands.0 invalid oneOf，实际0条；Agent图外x<0明确拒绝且无副作用。033 Failed（业务分支）；原BG1001×1000精度与独立双工程未覆盖，不冒充完整通过。最终标注关闭、无批注、历史两项保持；2次Agent请求零重试，未写云效。6 Failed/138 Not Run。完整报告docs/cases/requirements/ERYE-237/results-033-prod-20261109.md。

- 2026-11-06按用户“不去重”通过云效OpenAPI新建5条：[FWXC-358](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f1c9be96026403c5d311c5638f)（ERYE237-001）、[FWXC-359](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=270700d41580b5ed54616b0946)（ERYE237-002）、[FWXC-360](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9c6900f0ecb8225f5219b10b66)（ERYE237-003）、[FWXC-361](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=12425c9d5df84a7481b5772de9)（ERYE237-004）、[FWXC-362](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ecf3e918eb4784dbd653d967e8)（ERYE237-005）。旧项修改0，负责人/验证人牛诗晴，生产环境标签及🤔AI提缺陷状态。12张本批原始截图作为附件上传并以永久引用嵌入正文，正文/附件回读通过，重新下载SHA与原图一致。未重跑任务；5 Failed/139 Not Run保持。

- 2026-11-06用户提供Downloads/yunxiao并要求配置，随后授权打开内置浏览器登录及获取PAT。已新建cinlink-openapi-mac-20261106专用令牌（2027-02-04到期），仅项目协作相关权限，保存忽略的local.env并限制0600；不输出密钥，原令牌保留。导入tools/yunxiao并适配Mac curl/local.env，微软官方ARM64 PowerShell 7.6.9安装在用户目录、归档SHA256核对通过；入口run.sh。config.local.json从FWXC-357取生产环境/牛诗晴/重构10-29/中/3-一般，后续按批次覆盖。项目/字段/FWXC-357/2附件只读API核验HTTP200，22项离线检查通过；未创建或修改缺陷、未执行产品任务。下次同步继续OpenAPI、不去重、真实截图上传嵌入及回读；云效实际写入链路尚待下一次授权同步验证。记录reports/yunxiao/setup-20261106/及docs/verification.md。

- 2026-11-06按优化版在生产有头串行复测001～005：先UI各一次去背景补齐纸船/JPEG工程，刷新重开及批注可用，复用水彩生成图。001两Agent打开及002报Open the conversation page before opening its editor；003目标已确认工程但Agent缺上下文未打开；004 UI三版可看而Agent历史工具缺session_id/source_version_id；005蓝底首步计费输入校验失败，无V2所以绿底未发送。6次正式请求均终态、零重试；5 Failed/139 Not Run。账务/远端hash未核，准备任务2次单记。原始证据reports/erye237-001-005-prod-20261106-r2/，未写云效，PLAN保持。完整报告docs/cases/requirements/ERYE-237/results-001-005-prod-20261106-r2.md。

- 2026-11-06按用户授权优化ERYE-237全部144条，保留编号/优先级/来源；新版本2026-11-06-project-baseline，补B-IMG/B-MULTI/B-EMPTY/P-API、区分S0/P1/G1与V1，重写001～005并修正工具时机/样本矛盾。历史复核001生成图分支Failed保留，002目标JPEG未处理建工程改Blocked，003仍Blocked；1 Failed/2 Blocked/141 Not Run。未重跑或修改云效；部分脚本尚需适配新前置。

- 2026-11-06用户补充：上传图片需处理一次才创建图片工程，提示词生成图自动建工程。003只确认无打开文档，未确认11.png目标工程/版本已建立，撤销Failed改Blocked（目标前置不足）；2 Failed/1 Blocked/141 Not Run。后续先准备并核实真实工程及版本，再完整执行；不将本次未打开报产品缺陷，未新增处理或重发。

- 2026-11-06用户人工确认003无打开图片文档后继续正式目标一次、零重试；项目名称补槽字段误开文件框，取消后聊天补充ERYE237-001-prod-20261106。Agent仍称缺少真实目标绑定，未打开11.png，画布保持空白工程；后置查询26s完成但无实际身份回执。003由前置Blocked更新Failed；3 Failed/141 Not Run；未写云效。

- 2026-11-06用户指定后续云效同步使用OpenAPI，不打开页面；用户将在本机配置key。官方创建工作项接口使用个人访问令牌PAT（x-yunxiao-token）。本机local.env已准备ALIBABA_CLOUD_YUNXIAO_ACCESS_TOKEN等配置位，组织与cinlink-WEB项目默认值由已确认页面信息填入；凭据不输出、不提交。后续同步在用户指令范围内直接API创建、上传截图并回读，继续不去重；接口受阻不自行改用浏览器，已创建FWXC-351/352/357不重复提交。尚未取得令牌或完成API连通性验证。

- 2026-11-06生成并执行003部分CUA脚本，独立生产会话128d917b-443d-484d-8c83-6d5df0c17a9b只读检查39s完成但无实际context回执，补充只读澄清21s明确无法确认文档绑定/ID/版本。空上下文前置未证明，003 Blocked；正式打开目标未发送、零重试。2 Failed/1 Blocked/141 Not Run。详见docs/cases/requirements/ERYE-237/results-003-prod-20261106.md；未写云效。

- 2026-11-06用户要求同步002缺陷，沿用“不做去重”新建[FWXC-357](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=94f54105c3405d30c9df57b56e)，旧项修改0；2张原始截图同时保存正文图片与附件区，正文显示/持久引用及2个附件文件名回读通过。本地docs/defects/CINLINK-ERYE237-002-001.md及reports/erye237-002-yunxiao-20261106/；未重跑任务，002 Failed和2 Failed/142 Not Run保持。

- 2026-11-06用户要求生成并执行002。已生成tools/erye237/erye237-002.cua.mjs并通过CUA执行核心步骤，独立会话三图固定顺序，第二张为用户群鸟JPEG，第三张停留基线；正式目标一次、零重试，Editor open缺session_id/conversation_id失败仍显示I3。回读三图单历史项保持；002 Failed、001 Failed，共2 Failed/142 Not Run。脚本为部分CUA自动化（PLAN），不是Playwright fixme执行；完整报告docs/cases/requirements/ERYE-237/results-002-prod-20261106.md。未新增生图或云效写入。

- 2026-11-06用户要求当前编辑页先验证工具，再明确直接点击、先不用对话。已完成UI工具冒烟与一次直接去背景，恢复查看原水彩版，导出前后SHA和像素一致；擦除仅mask预览，宽高比仅菜单。记录docs/cases/requirements/ERYE-237/tool-ui-smoke-20261106.md；不得据此把001～005整例记通过或关闭原Agent/卡片缺陷。

- 2026-11-06用户指定生产app.cinlink.ai复测ERYE237-001，已按正式导入图/真实生成图双入口执行，001 Failed；两次Agent打开均缺session_id/conversation_id，卡片进入blob原图页。已建立独立项目并生成1张水彩群鸟作为I2，完整报告docs/cases/requirements/ERYE-237/results-001-prod-20261106.md，证据仅本机reports/erye237-001-prod-20261106/；未自动重试，其余143条未执行。随后按用户“不做去重”新建FWXC-351/FWXC-352，旧项修改0；4张原始截图上传嵌入并回读显示通过，本地docs/defects/CINLINK-ERYE237-OPEN-001.md和CINLINK-ERYE237-CARD-001.md。历史“打开第二张图片”属于002，不能作为001结果；自动化fixme只是占位。

- 2026-11-05用户明确ERYE-196/206/210按页面业务或真实接口结果验收，不再根据需求中的接口设计验收。已逐条优化255条（134/67/54），保留编号/优先级/来源，去除拟定路由/字段/错误码/数据库/事件/锁及算法硬断言，改核对实际业务、刷新保存、文件/声音与独立基线；不等待内部契约/完整无关B0、不强制引用标签。统一口径docs/cases/editor-business-acceptance.md；前置/分析/联合页/入口及进度同步。001/003既有Passed、002/004本轮NA保持；005取消旧引用前置由Blocked改Not Run，未重跑，196现2 Passed/2 NA/130 Not Run，206/210共121 Not Run。原始报告截图保留，历史Blocked不可沿用。未新增业务/通过，未改云端代码/云效；真实业务缺失仍须记录，不能一律NA。

- 2026-11-05用户要求将001～004内‘需求中有、设计稿中没有’同步云效，已新建[FWXC-315](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=9a1f2aebb4f446ec323afa0493)（CINLINK-DESIGN-ERYE196-004-001）：对象引用标签/时间范围/移除交互的需求与设计表达差异，待评审，不按页面实现回归定性。001实现细节、002接口分页不另报，003通过。2张原始Figma导出＋1张004版本9实测截图上传嵌入并回读通过，另附脱敏JSON共4附件；本地记录docs/defects/CINLINK-DESIGN-ERYE196-004-001.md。004继续NotApplicable，原目标提示词未发送；134条仍2 Passed/2 NA/1 Blocked/129 Not Run。无新增业务任务、产品源码或Figma修改。

- 2026-11-05用户明确“以最新设计稿为准，把004改为本轮不适用，并同步更新测试进度”。已将004改为Not Applicable，撤销原Blocked，不再将云效评论§03原对象引用标签/移除流程作为本轮页面阻塞或设计缺陷；未执行的引用后改文不计通过。原用例/来源、版本7和9两批截图及多选/反选观察保留，状态/报告/联合规则/进度同步。最新134条2 Passed/2 Not Applicable/1 Blocked/129 Not Run：001/003通过、002/004不适用、005受阻；其他状态不自动调整。没有新增执行或AI/云效/产品代码变更。

- 2026-11-05用户要求重启调试浏览器并重新执行004，已真实关闭原受控Chrome/启动新有头Chrome并恢复同工程，独立基线版本9。复测选择3项/反选音频剩2项正常，输入框无对象引用；@文件候选/时间尺定位不能替代对象及范围引用，原引用后改文未执行，按云效评论原流程仍Blocked，内容/148字幕/版本9保持。用户追问来源，已明确来自云效ERYE-196评论§03页面用户流程，最新Figma主页面未展示完整引用交互，不认定设计稿缺陷、不提缺陷。最新7张截图及底稿reports/erye196-004-rerun-20261105-after-restart/，报告docs/cases/requirements/ERYE-196/results-004-ui-20261105.md顶部；原7版本批次保留。总2 Passed/1 NA/2 Blocked/129 Not Run，005未执行，无AI/云效/产品源码变更。

- 2026-11-05 ERYE196-004按用户页面业务口径有头核验：当前工程版本7，视频/原声/字幕三项多选、反选原声剩两项可操作；输入框未形成编辑器对象引用，@仅文件候选、尺上拖动只定位播放头。004仍Blocked，原因是原§03引用/移除引用页面流程未完成，不是API字段/内部实现；原BGM及独立范围引用未完整执行，目标改文指令未发。内容/148条字幕及版本7保持，已恢复输入/选区/缩放；7张真实截图保存docs/cases/requirements/ERYE-196/results-004-ui-20261105.md及reports/erye196-004-ui-20261105-1947/。不据未展示交互直接定产品缺陷；001/003 Passed、002 NA、005状态保持，总2 Passed/1 NA/2 Blocked/129 Not Run；无AI/云效/产品源码修改。

- 2026-11-05用户明确执行003按页面业务结果验收、不验证实现；已将原条目改为跨标签页改文后的列表更新/刷新一致性并实测Passed。当前用户工程3bc78d71-8cf6-4caf-b347-a2f19962f471：B将solution.(6.64～7.12秒)暂改新版C2，A自动更新，刷新前后各148/148列表一致，只目标一条变、其余147及时间不变；B撤销后原文/完整内容恢复，版本5→6→7，测试B页已关闭。原游标接口未执行，不作为本次通过结论。10张真实截图及底稿reports/erye196-003-ui-20261105-1935/，正文docs/cases/requirements/ERYE-196/results-003-ui-20261105.md；最新2 Passed/1 Not Applicable/2 Blocked/129 Not Run，004～005未执行，无AI/云效/产品源码变更。

- 2026-11-05用户确认更正002状态：范围分页来自196评论§11接口约定，非最新设计稿页面交互，撤销“缺少UI入口”的Blocked判定；002为本轮页面验收Not Applicable，原接口专项未执行，原定义保留，不算分页通过。148/148字幕列表完整性等补充核验Passed、六张证据保留。当前1 Passed/1 Not Applicable/3 Blocked/129 Not Run；003～005不变。正文/registry/meta/统一入口/报告与进度均同步，无新增运行。后续不要沿用002旧页面阻塞结论。

- 2026-11-05 ERYE196-002当前用户工程版本5有头核验：4滚动窗口与完整字幕读取148/148逐ID/文字一致，0～10秒12条参考匹配，版本/content/updated_at不变；002仍Blocked，原因是范围分页功能无可执行入口，原pageSize=1/游标及三cue基线未执行，不是实现字段或服务端历史待确认。六张真实截图保存，详见docs/cases/requirements/ERYE-196/results-002-20261105.md；001 Passed保持，003～005未执行，总1 Passed/4 Blocked/129 Not Run。无工程内容写入、AI任务、云效写入或产品源码变更。

- 2026-11-05用户明确“开发怎么实现的具体可以不验证”；001按可观察业务结果验收，同批当前工程实测已满足，更新Passed。工程/选区/轨道匹配，视图及上下文正常，revision3/内容/可观察本地历史不变；字段等价映射和服务端历史实现不再作为001阻塞，不再追问这些实现确认。134条最新1 Passed/4 Blocked/129 Not Run；001人工执行无固定脚本（PLAN），002～005未重跑，其他用例不自动通过。用例正文/registry/进度/复测报告同步，原七张截图及证据保留，无新增业务任务。

- 2026-11-05 ERYE196-001再次按用户当前工程张雅婷(Tin)分享的视频.mp4（3bc78d71-8cf6-4caf-b347-a2f19962f471）实测：revision 3→3、内容/updated_at一致，本地历史past1/future0保持；实际MCP目录109项及工程/页面读取已成功，不能沿用“能力/上下文入口不存在”的旧判断。显式页面会话与UI变化同步；原timelineId/revisionToken等价映射、服务端历史证据尚待确认，001仍Blocked，其他用例未重跑。最新记录docs/cases/requirements/ERYE-196/results-001-rerun-20261105.md；七张原始截图及正式MCP响应保存本机，无AI/云效/产品代码变更。

- 2026-11-05 ERYE196-001～005按用户要求在本机有头Chrome核验：0整例通过/0确认产品失败/5 Blocked；001视图子项revision 4→4、内容一致、0保存请求。独立PA 95bac85e-de3f-43d1-adfa-7e1f1e87054c已绑定两条原文/译文，完整B0仍缺配音/BGM/水印/PB；实际为完整快照协议，旧能力/分页契约K未冻结，004/005未找到对象引用入口，目标指令未发送。其他129条未运行。详见docs/cases/requirements/ERYE-196/results-001-005-20261105.md及reports/erye196-001-005-headed-20261105/；先确认部署/等价接口与引用交互、补齐基线再续跑，不手动改文替代Agent或按缺失引用盲发“这条”。本轮无AI目标任务、云效写入或产品代码变更。

- 2026-11-05 用户要求按ERYE-237与指定Figma分析测试点、给详细用例，并明确“不保留旧用例”；已全量重写144条（P0 95/P1 48/P2 1），全部PLAN/Not Run、0脚本/0执行。正文docs/cases/requirements/ERYE-237/cases.md，analysis.md含新Figma D01～D12/A01～A24追踪、11项资料/语义边界，test-data.md含独立基线与故障前置。需求v1.1＋v1.2，最后修改2026-10-19 10:42:09，云效评论/附件0；新Figma SqGzwtxqNjFZa9QIvUPAlc/1816:50610，不把PRD旧链接节点或未读取的Figma评论当结论。用户确认批注最多10条，独立于会话生成图片20张；期限/字体回退/候选策略拟定门禁保留。旧16/06页清为导航，旧用例表和旧ID映射不保留；统一入口/registry/覆盖地图及状态同步。其他需求与MW/SSO不变，未改云端代码/云效/设计。

- 2026-11-05 用户要求分析ERYE-206/210正文与评论并关联196；已只读取得206四评论含旧图、210一评论与v1.1正文。用户补最新Figma SqGzwtxqNjFZa9QIvUPAlc/1501:27245并明确以最新已确认主页面为准，五入口Media/Scripts/Captions/Voiceover/Watermark覆盖旧六TAB导航；待定Properties/效果包装/剪辑偏好不纳本轮，v1.1拟定业务规则仍需评审。新增206 67条/210 54条，全部PLAN/Not Run；正文各自docs/cases/requirements/ERYE-206、ERYE-210/，含analysis/test-data；联合规则及复用docs/cases/editor-linked-196-206-210.md。196原134条保持，三需求255条，正式总488条；旧DC-05仅历史追溯。评论两字幕轨原文关译文开及11labs解析已覆盖，真实样本/操作表/字段/清理映射等门禁明确。未执行业务、未写云效、未改产品代码。

- 2026-11-05 用户授权分析ERYE-196《编辑器能力接入(web)》，并明确包含评论需求。已读取正文、唯一完整详版评论23563211（WFR01～20/WAC01～32）、0附件及引用的ERYE-206边界；编写134条正式需求用例，M1 121/M2 13，全部PLAN/Not Run；正文docs/cases/requirements/ERYE-196/cases.md，analysis.md含评论差异与覆盖、test-data.md含独立基线与故障前置。10项技术冻结问题单列；M2按阶段独立，不把M3路线当M1验收。统一入口/registry已关联，正式需求总367；未执行业务/未写云效/未改产品代码。历史MW/SSO结果不替代本需求验收。

- 2026-11-05 用户确认新增同步用例，已编写[SYNC-001～006](design-cases/multi-workflow/editing-dubbing-sync-cases.md)：6条P0、0 AUTO/6 PLAN，三类各2条（剪辑→配音字幕 / 配音字幕→剪辑 / 去口癖或拼接→配音字幕），全部未执行；每例两轮显式接P1，不依赖编辑页。统一入口、矩阵、设计状态与进度已同步；SSO仍22条，既有定义/脚本/结果保留。固定种子cinlink-sync-20261105-v1分层抽样，8个原始文件SHA复核一致，记录reports/editing-sync-design-20261105/selection.json。005需用受控口癖WAV及静态图制备视频并验证时序，当前未生成；日语源配音能力执行前核对。用户确认“先按可观察问题验收，暂不设毫秒阈值”；逐句/首尾/全部实际切点复核，无声画截断、字声漂移或已删内容回流。本轮未接脚本、未提交CinLink业务任务。

- 2026-11-05 素材盘点：26文件、15视频按SHA去重为14份；自动补充7MB为重复。周董歌曲.mov实际双音轨且HEVC Main10/HDR，首apac轨本机不可解码、次AAC可读；日文与英+中原画面已有字幕；x约2.68秒有画面切换；9s实际9.45秒。七语与中英混说已抽样确认，未逐句标注。受控口癖WAV有3处金标但无配套视频，两份测试SRT不是原视频转写金标。分析报告见reports/media-inventory-20261105/素材分类分析.md；不把歌曲/无音轨混作普通人声正例。

- 2026-11-05 SSO-020第2轮字幕首句“or a family”转写为“Our family”已提交[FWXC-284](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=5d97cd56033b5f4caee04d8a6c)，优先级中、严重程度3-一般。新建1、旧项更新/评论/重开0、失败0、验证1；1张本次真实成片失败帧上传并嵌入，另附2份SRT、2份音频核验样本和脱敏JSON，共6附件，正文/字段/附件及图片引用回读通过。全状态初查102条，写前复查，最终103条且当前键唯一；截图首次上传超时，经回读确认为未上传后恢复，未重复创建。测试结论保持4例20轮、3例通过/1例未通过，19轮通过/1轮未通过；SSO-019网络取证异常已补证，不提交产品缺陷。

- 2026-11-05 SSO-019～022：用户已授权新增4条五轮原片/产物穿插、不@，SSO总22 AUTO/0 PLAN；001～018的每轮F规则仅限原18条，定义/历史结果不变。本批执行结束，受理20/20，done 20/failed 0；指定检查19通过/1未通过/0依赖阻塞/0待复核；019/021/022通过，020 R2转写SRT及烧录首句Our family与原片or a family有偏差，20/20根输入匹配；019 R3网络取证错误已只读补齐，保留原JUnit。缺依赖不替代来源、不重发已受理任务。[执行记录](design-cases/multi-workflow/sso019-022-source-artifact-results-20261105.md)。正文same-session-source-artifact-cases.md，数据tests/sso/cases/source-artifact.ts，命令npm run test:sso:mixed。未改云端代码/云效。

- 2026-11-05 按用户指令“不用去重”，已新建并回读验证[FWXC-281](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=924be6ade88ed3f7bac77b4f7d)（SSO-010 R4）、[FWXC-282](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=8f4587beeafd93082783651e90)（SSO-014 R1）。共2张本轮原始失败PNG上传并嵌入正文，实际SRT与脱敏定位JSON各2份，共6附件；正文包含详细前置操作、登记/前置/触发完整提示词、复现步骤、实际与预期。新建2、已有项更新/评论/重开0、失败0、验证2，缺陷查询0。014第3轮用户人工审核通过，不提缺陷；本批仍28轮通过/2轮未通过/0待复核，整例4通过/2未通过。

- 2026-11-05 用户本次授权的SSO-015～017云效同步已完成：[FWXC-279](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=49b6b410843766dee777c4f8a6)合并9个计费预冻结失败run；[FWXC-280](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=2a054eeafdcc228eb453d2c94a)单独记录017 R2重开及首次R3未受理的认证恢复/连续重试限流，未将重新登录后成功的R3 run标为失败。与FWXC-242执行链缺凭证边界不同，未强行合并或更改旧项。全状态初查97条、写前复查、最终100条中两个键均唯一；新建2、旧项更新/评论/重开0、失败0、验证2。11张本次原始PNG均上传并嵌入，另附2份脱敏定位JSON共13附件，正文/字段/附件/图片引用回读通过。脚本误提交、原片音频缓存时序误报及已补齐的ECONNRESET不提交产品缺陷。测试仍1通过/3未通过；底稿reports/sso015-017-yunxiao-20261105/，本次云效动作已结束，不作为未来批次授权。

- 2026-11-05 SSO-014第3轮由用户人工审核并回复“通过了”，已从待复核改为通过，原ASR同步疑点关闭；保留此前估计及原始音视频证据，不作为缺陷。SSO-009～014本批统计更新为28轮通过、2轮未通过、0轮待复核，整例仍4通过/2未通过；014第1轮日文多余字符、010第4轮法文混语结论保留。

- 2026-11-05 最新SSO-015～018执行结果：实际受理20/20轮，11轮产出MP4、9轮任务失败、0轮前置受阻未执行；整例1通过/3未通过/0受阻；逐轮10轮指定检查通过、1轮原UI恢复受阻。18 AUTO/0 PLAN，001～014定义及既有结果不变。015/016早期字幕组合计费预冻结failed（translate missing_usage，工具未启动）保持原run；017 R2媒体/API下载恢复但关闭重开后UI播放/发送认证受阻，018最初登记Missing CinLink access token or API key，原截图保留。09:08用户人工重新登录，回读确认017 R3未受理后从R3续跑，再恢复018；已受理任务不重发，不因重新登录将017原保持登录态恢复判通过。目标任务均已确认终态，前置受阻轮不借其他会话产物/额外AI补齐。017自动化误发到其他S的一条run已取消并回读cancelled、排除目标20轮且原始审计保留；已补历史分页/虚拟行选择、恢复失败停止和非原CID拦截。登录窗口现支持CINLINK_AUTH_WAIT_MS=0持续等待、Try another way入口，实际登录成功后保存会话并关闭窗口；不再有待登录窗口。未改云端代码/云效。[本批记录](design-cases/multi-workflow/sso015-018-recovery-results-20261105.md)；底稿reports/sso015-018-five-rounds-20261105/。

- 2026-11-05 最新SSO-009～014实际状态：SSO-009～014各5轮已全部执行，共6例30轮；业务4例通过/2例未通过（28轮指定核验通过/2轮未通过/0轮待复核）。30/30轮原片F来源可追溯，未发现前轮视频/SRT/配音串用，历史文件哈希保持。SSO-010第4轮法文混入亚美尼亚文、SSO-014第1轮日文多余字符】【均由实际SRT及成片帧确认，失败截图已保存；014第3轮已由用户人工审核确认通过，原ASR同步疑点关闭，不作为缺陷或待复核项。009的401历史回读误报已正常刷新后只读补证，未重复生成。专项18条/14 AUTO/4 PLAN，015～018未执行；001～008既有结果保留，未修改云效。 [记录](design-cases/multi-workflow/sso009-014-five-round-results-20261104.md)。

- 2026-11-04 用户新授权后，已将SSO-005第4轮法文字幕混入亚美尼亚文同步云效：[FWXC-278](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=381366768cf968880d087e2735)（本地`CINLINK-SUBTITLE-FR-001`）。全状态96条查重无重复，新建1、旧项更新/评论/重开0；2张真实PNG上传并嵌入，实际法文SRT＋脱敏定位JSON共4附件，正文/字段/附件和图片引用回读通过。优先级中、严重程度3-一般。007来源采样缺口及008的401续接已恢复，不另提产品缺陷；本批仍3例通过/1例未通过。底稿`reports/sso005-yunxiao-20261104/`。

- 2026-11-04 最新实测：按用户指令有头执行SSO-005～008各5轮，共20轮；4例20轮已执行，业务3例通过/1例未通过（19轮通过/1轮未通过）。005第4轮法文实际SRT及烧录视频混入亚美尼亚文，记录为业务失败；006五语配音及同语字幕完成独立ASR/画面抽查，007/008结论见[本批记录](design-cases/multi-workflow/sso005-008-five-round-results-20261104.md)。脚本已覆盖001～008，专项18条/8 AUTO/10 PLAN；001～004既有14轮结果保持。原片F、无@正文、无统一前缀规则保持；不把Playwright结构通过等同完整内容通过。证据`reports/sso005-008-five-rounds-20261104/`，本地缺陷`CINLINK-SUBTITLE-FR-001`。

- 2026-11-04 用户已确认替换原SSO-015～018，分别为五轮完成后刷新、执行中刷新、关闭重开、查看历史后处理原片，共20轮。四例采用相同5轮组合（英文字幕＋REC-R1；20秒高光＋1440p；中文字幕＋REC-R3；完整英文字幕＋1440p；30秒高光＋英文字幕）对照恢复/交互方式；每例独立S、只登记一次F，逐轮不@、只发完整正文、不拼统一前缀。保存来源分支/当前交付/全部效果/历史哈希及触发前后证据，排除前轮视频/SRT/配音作为输入，允许本轮内部临时文件及有依据缓存。016必须受理且仍running时刷新，接回原任务，错过窗口记未覆盖，不重提凑覆盖；合法补槽/确认不计新业务轮。015/017每轮包括第5轮后均核验恢复，018查看历史不得带引用/继续加工。四条仍PLAN/未接脚本/未执行；001～014原条目保持，专项18条/5 AUTO/13 PLAN。此前009～014维护记录中“保留015～018”是当时范围，现以本次替换为准。

- 2026-11-04 用户已确认把原SSO-009～014替换为上一版六条五轮组合，共30轮；009不同组合交替，010组合字幕五语切换，011高光/完整原片组合交替，012组合扩增缩减，013连续及间隔重复恢复，014译制/原英语组合交替。每轮只发完整正文、不@、不拼统一前缀；各分支追溯同会话最初F，不串用前轮视频/SRT/配音，当前交付一个组合MP4，历史文件哈希不变。允许本轮内部中间产物/有来源依据的缓存，不以文件ID相同判串用。014译制组合本次已获设计授权，执行前核对日语/中文普通话/法语＋水印支持；不支持记录前置阻塞，不换语种。按用户要求本次只改文档，30轮均PLAN/未执行，未接脚本、不启动任务。001～008及015～018原条目保留，专项仍18条/5 AUTO/13 PLAN。

- 2026-11-04 用户最新修改SSO-005～008：每例5轮同工作流、共20轮业务对话。005为添加字幕（简体中文→日文→韩文→法文→西班牙文，烧录到F，保留原英语音轨）；006为翻译配音（中文普通话→日语→韩语→法语→西班牙语，替换原英语人声并烧录对应同语字幕，采用产品默认目标语音色、不验口型同步）；007为文字水印R1右上/R2左上/R3右下/R4左下/R5右上；008为高光20/30/15/25/20秒。各例固定同一会话和原片F，每轮不@、只发正文，不恢复已删除的统一提示词前缀。005～008均已接脚本并执行，专项18条/8 AUTO/10 PLAN；结论以上方最新实测为准。005字幕翻译/烧录、006语音及字幕译制均按用户指定的单一业务工作流计；006属于用户对原暂停范围的本次明确新增，只影响本例，执行前核对实际服务/5种目标语支持。001～004的定义、2/3/4/5轮穿插及已完成结果均不改变；旧005穿插定义及本次中间拟稿“005增强/006去口癖”已被替代。

- 2026-11-04 用户已手动删除统一提示词前缀，后续只发送各轮step.prompt正文；不得恢复或重新拼接该前缀。当前已发送任务保留实际文字和run，继续原任务，不伪写为新提示词执行记录。

- 2026-11-04 先前确认（005定义已被最新要求替代）：SSO-001～005轮次2/3/4/5/5（004“无轮”为“五轮”笔误），每例内不同工作流穿插，各轮不@、纯文本明确处理源视频。001～005已接脚本，006～018共13条PLAN；本轮按先前范围执行001～004共14轮，005仅设计/接入未执行。旧两轮版本结果不代表新版通过；实际执行中，底稿`reports/sso-interleaved-variable-rounds-20261104/`。

- 2026-11-04 用户最新确认：同一会话、单个原始视频SSO专项全部不@视频；每轮完整纯文本明确处理最初上传的源视频7MB.mp4，不使用先前成片/字幕，实际输入须核验F。已更新原18条及001～004脚本，4 AUTO已完成本次来源/流程/结构及指定抽样核验、14 PLAN未执行；旧@前置阻塞只保留历史。此规则限定SSO，不批量改动既有MW/CHAIN。

- 2026-11-04 本地素材查找P0共17条。用户最终限定执行LF-01～03，已接独立 `tests/local-footage/local-footage.spec.ts` / `playwright.footage.config.ts`，命令 `npm run test:footage`，有头单窗口、单worker、零重试，不并入默认预发/卡片套件。实测0通过/3未通过，其他14条PLAN。LF-01四原片4/4分析成功（含无音轨F3），机器人90～92秒正确，但混入105～107秒留声机及0～2秒飞机；LF-02/03为独立单素材项目，仅关联本轮真实F1/F2原片，均1/1分析就绪，却返回0～2秒缺仙人掌/蓝衣男孩。4原片云端回读SHA-256一致；3个真实查询任务均done、共3次turn提交，后续只回读相同run，播放/下载并用固定素材正负对照核验画面，未重复提交AI任务。原生目录首次由用户选取，分析续接现有请求；旧bootstrap/字段解析报错不作为产品失败。真实失败截图、JSON、trace和短片在 `reports/lf01-03-headed-20261104/checked/`，汇总根目录 `summary.json`；正文/执行记录从统一入口查找。当前预发走Agent的search_materials（segment/project），返回新短片，按facts.source_file_id/source_file_name/start_ms/end_ms追溯原片/位置，不能将新短片ID等同原片ID或强制旧专用检索接口。旧done＋0结果未复现，但旧workflow工具定义仍有降级提示，不标历史缺陷已验证修复；未修改云端代码或云效。Excel未同步专项，SSO停跑安排不变。

- 2026-11-04 按用户要求清理已移除的旧快捷入口：删除矩阵中的“字幕与翻译下的快捷卡片”整节、分类表3行、CS-07～09及旧前置/no-op规则；对应编号退役、不复用。工作簿同步清理“卡片清单”3项和“卡片用例”3条，总览相应更新为12项/22条，其他工作表与原样式保留。现有transcribe/translate及Find Local Footage功能入口保留，原7条卡片自动化脚本未变；历史验证/迁移记录不改写。

- 2026-11-04 用户要求补全AI生图的不同分辨率/比例用例，只要P0并放统一入口。已沿用IG-01～05、补IG-06～08，共8条P0，正文 `docs/design-cases/multi-workflow/ai-image-p0-cases.md`；入口 `docs/cases/README.md` 逐条列分辨率、比例与状态。覆盖1K/2K/4K，1:1/9:16/16:9/3:4/4:3，默认与同会话切换比例/分辨率。当前模型精确像素映射尚未登记，必须先取得生效规格，不能假定K档代表长边/短边，也不能用产物尺寸自证期望。默认IG-05仅有原脚本部分覆盖，其余7条未接脚本；本轮未执行生图，卡片脚本仍7条、AI生图仍1条。SSO的@缺陷停跑安排不变。

- 2026-11-04 最新安排：用户确认“@不出视频”已提缺陷、正在修复，要求先统一入口。全工程用例导航现为 `docs/cases/README.md`，汇集正式需求、工作流、SSO、卡片、链路、批注、离线校验的正文/脚本/命令/状态，保留原分类目录，不把专项混入requirements。历史SSO-001旧@调试在候选检查受阻、两轮目标指令未提交，002～004未执行。现用户已改为无@、纯文本明确处理源视频，001～004脚本已适配并执行，8轮来源核验通过，005～018未执行；旧@缺陷及调试仅保留历史，不重复提交或据此判新版阻塞。未修改云端代码。

- 2026-11-04 用户明确MW-01/02都一次提交全部要求。MW-01单条指令内先生成中文字幕SRT，再以上一步SRT翻译英文SRT，分别交付两份字幕；MW-02单条指令内处理同一原片，交付中文字幕SRT与2倍增强MP4。运行中只有停止按钮是正常交互；旧人工重叠发送MW-02的失败判定撤销，旧MW-01两轮续接也不能代替当前单次字幕链。两条新提示词均按实际英文源视频填写。

- 2026-11-04 补充：SSO中的“单工作流”按每轮指令判断，第一轮和第二轮明确处理源视频F时，工作流/提示词允许不同。已在原8条中调整为4条同工作流改参/重复、4条不同工作流切换（SSO-004字幕→剪短、006去口癖→字幕、007字幕→水印、008剪短→增强），两轮都指向原片F；编号及专项总数18不变，全部仍未执行。

- 2026-11-04 同会话单原片专项：用户最后明确“多工作流对原片处理，不是分别处理”。按**每轮以同一原片F为输入，多工作流组合处理，最终成片包含本轮全部效果；下一轮仍从F开始**编写，不能理解为多个工作流各输出一份单效果视频。用户最新调整：本专项18条均不@，每轮用完整纯文本明确处理本会话最初上传的源视频7MB.mp4，不使用先前产物；通过实际计划/工具输入核验F。只有未指定来源的“继续处理这个视频”沿用既有产物续加工口径。详见 `docs/design-cases/multi-workflow/same-session-original-cases.md`，SSO-001～018共18条设计；现001～004已适配无@脚本并执行，8轮来源/流程/结构及指定抽样核验通过，其余14条PLAN未执行。7MB.mp4实际为英文语音，新提示词已按英文源填写；SSO-006口癖前置需预听核实。既有WF/MW/CTX/CHAIN只引用映射，不将旧通过记录迁移为SSO通过。Excel尚未收录此专项，原脚本及真实执行计数不变。

- 使用中文，给出可核验的结果、失败原因和证据位置；离线通过、真实链路通过、跳过/未覆盖分别报告。

- 云效缺陷采用用户给定模板，顺序固定为 **现象 → 前置步骤 → 提示词 → 复现步骤 → 实际结果 → 预期结果 → 影响 → 补充 → 失败截图**；各标签单独加粗，末尾直接嵌入对应原始截图。用户最新要求去掉“排查信息”一节，后续不再添加；MW-15/FWXC-249 已从云效正文和本地报告移除并回读通过。“前置步骤”单列账号/会话范围、素材上传和引用、必要登记等准备；“提示词”单列可复制的完整指令，有准备/目标指令时分别标明，未执行的目标指令须注明。实际结果保留已知 run_id、会话 ID、状态及关键错误原文。删除重复历史、提交流水、脚本调试过程和无关说明；影响结论的未验证条件放“补充”，不把推测写成根因。

- 用户最新要求：单条预发复测不要每次重复整套离线校验；按改动影响做必要定向检查，并复用已通过的校验结果。人工登录复用一个窗口，必须等工作台就绪才保存登录态。

- 用户要求：同步云效缺陷时必须上传对应失败截图，并在描述中嵌入、回读验证；日志/JSON 不能替代截图。本轮 FWXC-244/245/246 各补 1 张，FWXC-247 补 2 张，共 5 张；均已验证附件和图片引用。

- 更新已有用例时完善原条目，避免复制相同场景；前置条件、操作步骤、预期结果必须具体，包含参数和可观察的断言。

- 需求用例按 `docs/cases/requirements/<REQ>/` 组织，九列固定为 ID / 优先级 / 前置条件 / 操作步骤 / 预期结果 / 来源 / 自动化 / 脚本 / 锚点提示；ID 保持稳定。

- `requirements/` 仅放正式需求用例；多工作流专项用例与状态映射放在 `docs/design-cases/multi-workflow/`。

- 普通执行用例预先写全素材、顺序、语言、时长、倍率、水印及交付物，减少补槽，并明确前置操作、步骤与具体预期。MW-13 专测参数冲突澄清，作为例外；执行计划确认不等同缺参补槽。

- 最新执行要求：遇补槽要填写并继续跑通流程，记录问题、答案、确认与截图；仅用户明确要求“无补槽严格探测”时才在澄清处停止。MW-20 的素材歧义也要明确选择具体视频后继续。

- 用户明确：`requirements/` 只放正式需求用例。MW 工作流用例与状态映射位于 `docs/design-cases/multi-workflow/`，不混入需求目录和需求登记表。

- 设计与 PRD 冲突时，此工程历史上采用设计稿优先，保留来源与待确认项。新任务出现冲突时明确指出。

- 当前默认套件仍优先单视频、多工作流；用户现明确指定执行 MW-15/16/17/19/20/22，已恢复为独立按需多素材专项（`npm run test:multi:materials`），不自动并入默认20条/预发46条。基础多工作流保留一种 M3·S1 路径（上传后 @ 引用 + 提示词）。

- 用户明确 MW-21 是**同一项目 P 内会话 A/B 复用原始素材**，不测试两个非项目会话；使用 `E:\图片视频素材\talecast测试素材\不同的内容\单音频轨道` 的素材，本例选 `7MB.mp4`。同项目夹具已接入；A 上传后通过项目文件接口关联并回读相同 F，B 不重新上传。最新实测在 B 的 @ 候选检查失败，页面 0/1 素材已分析，额外就绪条件待定位，目标字幕未提交；按用户要求已更新原云效 FWXC-247，补 3 份附件及嵌图并回读通过；非项目会话历史结果不代替本场景证据。详细准备见多工作流用例的 MW-21 专节。

- 翻译配音曾因编辑页未完成而撤回；用户已明确在SSO-006加入5轮目标语配音及对应字幕，并于本次确认在SSO-014加入译制/原英语＋水印组合交替设计；其余既有入口不批量恢复，部署及组合能力待执行前核对。本次未执行。

- 生成解说目前标注功能暂不可用；不要把 FIXME 当作通过。

- 工作流提示词写清动作、交付物、参数，历史上要求去掉“不要询问参数”等规避产品澄清的措辞。

## 两套用例资料

| 资料 | 维护方式 |

|---|---|

| `docs/design-cases/14-workflow-material-paths.md` | 工作流 × 素材 × 发送方式、卡片、上下文与链路设计 |

| `docs/design-cases/15-automation-registry.md` | 脚本映射、自动化状态与执行层级 |

| `docs/design-cases/workflow-material-matrix.xlsx` | 上述工作流资料的同步汇总；现有构建脚本不自动生成此表 |

| `docs/cases/requirements/*/cases.md` | 需求用例正文，需求独立目录 |

| `reports/design-cases.xlsx` | `python tools/design-cases/build-xlsx.py` 从设计/需求 Markdown 生成，先执行用例质量校验 |

设计稿 03 专业编辑器已并入 ERYE-199，06 图片编辑已并入 ERYE-237；旧文件保留映射以追溯，生成时避免重复计数。ERYE-160 为计费需求。编辑需求用例后运行 `npm run cases:check`。矩阵改为自动生成只是历史建议，尚未作为本次迁移任务实施。

## 最新实际状态

2026-11-05 SSO-009～014各5轮已全部执行，共6例30轮；业务4例通过/2例未通过（28轮指定核验通过/2轮未通过/0轮待复核）。30/30轮原片F来源可追溯，未发现前轮视频/SRT/配音串用，历史文件哈希保持。SSO-010第4轮法文混入亚美尼亚文、SSO-014第1轮日文多余字符】【均由实际SRT及成片帧确认，失败截图已保存；014第3轮已由用户人工审核确认通过，原ASR同步疑点关闭，不作为缺陷或待复核项。009的401历史回读误报已正常刷新后只读补证，未重复生成。专项18条/14 AUTO/4 PLAN，015～018未执行；001～008既有结果保留，未修改云效。 [记录](design-cases/multi-workflow/sso009-014-five-round-results-20261104.md)。

2026-11-04 SSO-009已完成5轮来源/媒体/内容抽样及历史哈希核验；SSO-010五轮已完成，业务第4轮法文混入亚美尼亚文，其他4轮完成指定核验，整例未通过。当前SSO-011运行中，012～014尚未开始；按原任务继续串行执行，015～018不执行。

2026-11-04 SSO-010第4轮法文组合业务未通过：实际译文SRT第8条32.96～39.16秒含亚美尼亚文սիր，36.06秒原始成片帧确认烧录同样异常。首中末三帧未覆盖该条，已用实际全文检查发现并补原始失败帧；水印C2-FR、原片来源/原英语音轨/结构正常，未发现前三轮产物串用输入。此为本批实际复现的字幕内容问题，与既有FWXC-278同类，未同步或修改云效。继续第5轮，011～014待执行，不因单轮内容失败重发任务。底稿reports/sso009-014-five-rounds-20261104/failure-details.json。

2026-11-04 SSO-009五轮已完成指定范围核验：5轮来源F、5份MP4结构及15帧字幕/水印/残留抽样通过，6份内部SRT结构/语言特征及语义抽样无异常。R5历史回读原断言失败前实际为HTTP401，已按产品正常cookie刷新恢复为200，原5份交付归属与首次SHA-256逐一一致，未重复生成；保留原失败JUnit/trace及真实截图，不作为历史产物丢失缺陷。当前开始010五语字幕＋水印；011～014待执行，015～018不执行。本批尚未全部完成。

2026-11-04 用户回复“继续”后已核对原检查点：中断时SSO-009第3轮事实上已done并下载，现已补做首中末画面及音轨/结构复核，前三轮均完成指定抽样。第3轮60.488005秒、1280×720、简体中文字幕＋左上C1-R3，未继承第2轮28.97秒/1440p或第1轮字幕水印。先接原S及原run，只从第4轮续跑009，之后再串行执行010～014；不重提前三轮，015～018不执行。本批尚未全部完成，原401/窗口检查中断记录保留历史，不作为工作流产品失败。

2026-11-04 SSO-009～014本批执行因会话回读持续401中断：SSO-009前3轮已完成来源/媒体检查及首中末画面抽样，第3轮已受理（原run保留），终态尚未核实；第4～5轮及010～014尚未执行。第2轮1次计划确认、当前无缺参补槽。Windows窗口检查被自动安全检查终止，理由是无法可靠识别当前浏览器URL，未绕过。已停止本地执行器，不调用后端取消或重复提交；须恢复测试登录态后接原会话/run继续。此次登录中断未取得失败现场PNG，已有逐轮提交/终态截图、原始帧和trace记录保留，不能用提交前截图冒充失败现场。底稿reports/sso009-014-five-rounds-20261104/，本批仍未完成，不计六条通过；14 AUTO只表示接入，015～018仍4 PLAN。

2026-11-04 SSO-009～014执行中：已接入文档原文6例30轮，专用有头串行、workers1/retries0；遇补槽填写继续，逐轮核验F来源、组合结果、历史文件，并保存失败截图。14 AUTO仅表示脚本接入；015～018仍4 PLAN，本批业务通过数待完整来源/内容复核，不迁移旧结果。脚本变更后类型检查＋123条离线通过。底稿reports/sso009-014-five-rounds-20261104/。

2026-11-04 SSO-015～018已按用户确认在原编号替换为每例5轮，共20轮；四类分别为完成后刷新、执行中刷新、关闭重开、查看历史后处理原片。四例使用同一组5轮组合要求对照恢复/交互方式，每例独立S、只登记一个F；每轮核验来源分支、本轮全部效果、当前交付及历史文件哈希，排除前轮成片/SRT/配音作为输入。正文20段完整指令及R前置/逐轮预期、导航和相关状态文档已同步；016实际运行中刷新才算触发，错过记未覆盖；本次不接脚本、不执行20轮。001～014原条目及001～004既有14轮通过范围保持，专项仍5 AUTO/13 PLAN；005～018未执行，不增加真实通过数。

2026-11-04 SSO-009～014已按用户确认在原编号替换为每例5轮多工作流组合，共30轮；每轮处理同一会话最初登记的原片F，排除前轮视频/SRT/配音，所有效果集中在一个最终MP4。5轮逐轮保存来源分支、当前交付、内容/音轨/语言及历史哈希证据，缺证据不得判通过。正文30段提示词及前置/预期、用例入口、矩阵说明、自动化登记、进度及验证记录已同步；仍6条PLAN/未执行，不增加通过数或脚本数。014配音组合按本次确认写入设计，能力待执行前核对。本次未启动真实任务或修改001～008、015～018条目；001～004既有14轮通过范围保持原样，005及006～018未执行。

2026-11-04 SSO-001～004新版14轮已完成，来源/流程/产物结构及指定抽样核验4通过、0当前阻塞；0补槽、3次计划确认。删除前已发4轮保留真实旧提示词，后续10轮仅发送正文。SSO-005及其他未执行用例不计通过。001/002/003/004分别2/3/4/5轮，9视频＋5SRT交付对应与下载核验通过；9视频首中末27帧未见历史新增效果残留，历史文件哈希不变。4登记run＋14业务run，没有重复AI提交。导航/会话及只读下载连接中断已接原run恢复；阶段原始失败证据保留，不标作工作流产品缺陷。脚本只读GET对ECONNRESET最多2次网络重试，workers1/retries0不变；123条离线＋类型检查通过。005～008最新五轮同工作流定义保持原样，均未执行；专项5 AUTO/13 PLAN。字幕逐字、高光语义、全片质量和费用未完整验收。详见[本次执行记录](design-cases/multi-workflow/same-session-original-interleaved-results-20261104.md)及`reports/sso-interleaved-variable-rounds-20261104/summary.json`。下方同日“执行中”文字是已结束阶段的原始记录。

SSO执行中用户移除统一前缀，脚本已改为直接使用step.prompt，后续新提交不加前缀。已发的SSO-001两轮及SSO-002前两轮保留真实原提示词；已接回SSO-002原增强run，未重提。后续批次在`reports/sso-interleaved-variable-rounds-20261104/without-prefix/`，不能把这些已发任务声称为无前缀新提示词验证。

当前SSO已按用户最终2/3/4/5/5轮、不同工作流穿插改版；001～004新版14轮执行中，005未执行，旧两轮结果仅作历史。详见测试进度最新章节及`reports/sso-interleaved-variable-rounds-20261104/`。

2026-11-04 SSO-001～004无@实测完成：4例8轮来源/流程/结构及指定抽样核验通过，0补槽、3计划确认，运行中输入证据均指向原F，未使用上一轮交付物。001高光19.066341/29.077秒；002旧/新水印均60.488005秒、首中末帧无旧水印残留；003中/日SRT各15条；004英文SRT15条→19.866341秒高光，无新增字幕残留。首批JUnit3通过/1失败是002终态来源字段被输出替换导致脚本误判；已保存运行中输入快照、接原run回读第一轮并仅补第二轮，续接1通过，无重复生成。2张原始失败PNG及trace保留，123条离线＋类型检查通过。正文`docs/design-cases/multi-workflow/same-session-original-results-20261104.md`，底稿`reports/sso001-004-plain-source-20261104/`及summary.json。005～018仍14条PLAN；字幕逐字/全片质量及费用未完整验收，未改产品源码或云效。

2026-11-04 本地素材查找LF-01～03缺陷已同步云效：[FWXC-274](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=b2f6cc9e5a742bb970e0ef9a5a)（机器人结果混入无关片段）、[FWXC-275](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=1da412ffc6cc76e16f86c97c16)（LF-02/03返回0～2秒缺目标）。新建2、旧项更新/评论/重开0，3张原始失败PNG上传并嵌入，2份脱敏JSON，字段/正文/附件全部回读通过；查重初始92条、每次写入前重新全量核对。旧FWXC-237未改，LF-01～03仍0通过/3未通过，其余14条未执行；没有新增CinLink任务或修改云端代码。底稿`reports/lf01-03-yunxiao-20261104/`。

2026-11-04 SSO-001～018已改为无@、纯文本明确处理本会话最初上传的源视频；001～004脚本已适配。新版18条均待执行，旧@阻塞不作新版结论。类型检查＋123条离线通过，SSO表格/提示词一致性和90个链接校验通过；只列出4条脚本定义，未执行预发任务。详见`docs/testing-progress.md`最新SSO条目。

2026-11-04 MW-01当前单次字幕链缺陷已同步云效[FWXC-255](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=9abeb86a98cba72e7158bc3d60)：缺英文SRT，`intent_fully_satisfied=false`但`done/Completed`。新建1、旧项更新0；2张原始PNG上传并嵌入、脱敏JSON及字段/正文/附件全部回读通过。没有重跑CinLink；旧两轮或Stop判定不作为缺陷依据；MW-01仍待修复、MW-02仍通过，总数14通过证据/9未通过/3前置阻塞不变。底稿`reports/mw01-yunxiao-20261104/`。

2026-11-04 已将MW-01/02都改为一条完整提示词一次提交并完成补跑：**MW-01未通过、MW-02通过，均0补槽/0计划确认**。MW-01 run done但只交付中文SRT，缺英文SRT（196.973秒）；页面明示只先安排中文SRT、英文仍待后续规划，没有自动完成要求的字幕链。新失败是交付不完整，与旧错误的“Stop”判定不同。报告`reports/mw01-single-prompt-20261104/`含本次原始失败PNG、trace及中文SRT。

MW-02单次字幕+增强通过（658.485秒）：SRT与增强MP4均下载，中文字幕15条、结束60.46秒；ffprobe为2560×1440、60.495778秒、1条音轨。报告`reports/mw02-single-prompt-20261104/`。合并结果`reports/mw01-mw02-single-prompt-20261104/summary.json`。两个任务分别串行、单worker零重试，执行脚本快照及哈希保留；类型检查通过，未重复全套离线或向云效写入。逐字翻译质量未完整验收。

12:30初批MW-01是旧两轮续接场景（182.022秒、原始JUnit passed），已被用户要求的单次字幕链替代，不计当前MW-01通过。旧MW-02人工重叠发送也不适用，其产品失败判定已撤销。两条原始JUnit/截图/trace保留，合并摘要已标注纠正和各自替代报告。

初批报告`reports/mw01-02-20261104/`原始JUnit/审计不改写，业务摘要中两条均标记旧执行方式不适用。新提示词均按实际英文源填写。最新MW账本14有通过证据/9未通过/3前置阻塞/0待复测；失败中MW-01替换原错误MW-02，默认配置不变。SSO专项状态以独立执行与阻塞记录为准，不由本次MW结果替代。

2026-11-04 已将MW-06、MW-10同步云效：[FWXC-253](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=2fad2ef9c90b10b44c456b0bf4)、[FWXC-254](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=31ee059fefbd6acaa43a3e8dad)。新建2、旧项更新0，4张原始PNG上传并嵌入，另附2份脱敏JSON，字段/正文/附件全部回读通过。两条仍未通过，测试统计8通过/2未通过和默认配置不变；本次未新增CinLink任务。同步底稿`reports/mw06-mw10-yunxiao-20261104/`。

2026-11-04 十条补跑已完成：MW-03/07/08/09/23/24/25/26共8条流程/产物检查通过；MW-06缺单独英文SRT、MW-10在高光Extract audio报`'NoneType' object has no attribute 'source_duration_sec'`且0产物，共2条未通过；0阻塞、0未运行。本批0次补槽、8次计划确认。MW-06为前一日已提交原run的读回结果，无重复提交；续跑9条JUnit为8 passed/1 failed，09:40–10:43，auth 1 passed。失败PNG/trace、所有审计和合并`summary.json`保存在 `reports/mw03-06-07-08-09-10-23-24-25-26-20261103/`，续跑输出在`remaining-after-auth/`。旧MW-07 Unauthorized和两次工具中断资料保留，不作为本轮产品失败。执行阶段未新增FIXME；后续两条缺陷云效同步见上文。

边界：仅任务终态与产物数量/类型通过，未做完整内容验收。两份源视频SHA-256已与MW-16独立ASR证据匹配，实际均英文语音，现有提示词仍描述中文语音；本批不证明严格中文源语音前置满足，需匹配素材补测。十条批次结束时账本为13条有通过证据、8条明确失败、3条前置阻塞、2条旧异常待复核；原10条缺复测证据清单已清空。其后MW-01/02已完成上述复核，最新总数见本节首段及`docs/testing-progress.md`。

本次补槽/续跑/恢复绑定改动已做类型检查及3条定向单测，通过；离线当前可发现123条，未重复全量校验。

以下来自 `docs/verification.md` 的 2026-11-03 记录，属于来源工程实测；本次迁移验证单独记录在 [迁移记录](codex-migration.md)。旧摘要中的“预发全坏”“mix 仍阻塞”“G2 两条 fixme”均已过期。

- MW-15/16/17/19/20/22 专项更新：2流程/结构通过、2未通过、2前置阻塞、0待核验。MW-16已用原片与独立离线ASR交叉核验：A英文对应A，B日文也对应A，确认B串用A，非两份互换；B后60.46秒仍有语音但无对应字幕。原文件级JUnit passed保留，业务内容层failed，FIXME保留。证据见 `docs/defects/CINLINK-MW16-001.md` 和 `reports/mw16-content-verification-20261103/`。MW-20补槽后done，MW-17/22阻塞未变，核验阶段未增加CinLink任务；后续已同步云效FWXC-250并回读通过。

- 离线可发现123条（新增补槽参数填写、原run恢复绑定回归）；本次类型检查与3条定向单测通过；前序离线基线119条通过，当前123条未全量重跑。

- 历史离线基线：119 条（新增同项目夹具隔离回归）；预发共 46 条（36 默认启用、10 默认跳过）；多工作流 20 条（15 启用、5 fixme），其中基础 5 条（4+1）、复合 15 条（11 启用、4 fixme）。本地批注与批注预发是独立 project。持续进度见 `docs/testing-progress.md`。

- G1 4 条通过，G2 3 条通过；字幕、图片水印、translation、text-watermark、enhance、clean-cut、long-to-short、mix 已有新版实测通过记录。

- MW-04 混剪已验证；MW-09 完成澄清/计划确认后产出最终视频；MW-13 参数冲突先澄清最终时长再确认计划，已通过。

- MW-23 中文字幕 → 英文 → 烧录，已通过。MW-24/25/26 在 Codex 2026-11-03 17:10–17:21 复测 **3 passed**（230.125 / 231.181 / 182.280 秒），未复现原凭据错误；现已移除三条 `fixme`、恢复默认执行。无需设置 `CINLINK_INCLUDE_BLOCKED=1`，也不要为运行这三条而启用其余被阻塞场景。

- 上述 MW-24/25/26 通过记录对应旧指令。其余选定五条优化指令已于本日严格复测：MW-18 通过且无补槽；MW-11/12 无补槽但交付不完整；MW-14 无补槽但仍超时；MW-21 因新会话素材候选未命中，目标指令未提交，补槽结论未验证。详见 `docs/testing-progress.md`。

- MW-14 长链路在规划模型等待超过 60 秒后失败；保持 fixme，不应放宽断言。

- MW-05 取消端点可用，但同会话取消后重提 done 且 0 产物，工具定义缺失；仍 fixme。

- MW-18 已补齐视频+水印图双附件并实测通过；现已移除 FIXME、恢复默认执行；内容层核验仍待补。MW-21 已增加源会话登记、服务端 file_id/保存名和目标会话引用核验，但目标素材候选未命中。MW-12 仍缺服务端故障注入，本轮只测正常路径；客户端断网不能替代中间步骤故障注入。

- `Find Local Footage` 有低费用/零费用入口冒烟通过记录，不能等同于完整检索任务通过。

- G2 的替代证据是一次提交、会话内 job 唯一、计费请求观测；缺少账户级 Job 列表和按 Job 关联的预扣流水，因此不能宣称证明了服务端扣费次数。

## 已知缺陷与恢复位置

MW-22 最新范围：用户明确不修改云端代码，已批准改做前端响应模拟，仅验证 A/B 结果展示，不计为服务端部分失败通过。新增 `npm run test:multi:materials:ui`，2026-11-03 21:05 **1 passed（7.035秒）**：A done / B running → 浏览器内 SSE 更新 B failed，A 卡片保留并可下载，合成文件 SHA-256 一致，页面错误0；空登录态，业务接口全拦截，真实AI提交0。证据 `reports/mw22-ui-mock-20261103-210517/`。类型检查通过；未重复全量离线。真实 MW-22 仍前置阻塞 / FIXME，不改默认套件统计；模拟汇总文本和媒体均由夹具提供，不证明服务端隔离或真实产物生成。

MW-22：B 翻译断点已静态定位到同仓库新工作区 `C:/Users/chen/.codex/worktrees/7f90/cinlink-cloud-tool-executor`（feat/postgres-langgraph-runtime）的 `app/server_tools.py:682`，以本轮 run_id+B 翻译 tool_call_id 限定。worker 按单 task_id 记录失败。E: 目录 master 为旧 Orchestrator，不能混用断点。详见 `docs/design-cases/multi-workflow/mw22-breakpoints.md`；本轮未注入、未部署、未复测，Runtime 是否继续 A 仍待实测。

| 本地记录 | 迁移时文档状态 |

|---|---|

| `docs/defects/CINLINK-MIX-001.md` | Fixed / Verified，MW-04 已复测 |

| `docs/defects/CINLINK-ANNOTATION-001.md` | 测试定位与重渲染冲突，已撤回；云效实际状态需另查 |

| `docs/defects/CINLINK-CANCEL-RESUBMIT-001.md` | 已提交云效，工作项 `b6b809cfd596d4f47862fc68ed` |

| `docs/defects/CINLINK-FINDFOOTAGE-001.md` | 已提交云效，工作项 `12b8dd2e9cc5c1e0dd5851799a` |

| `docs/defects/CINLINK-TOKEN-001.md` | MW-24/25/26 本地复测 3/3 通过，本轮未复现；云效提交状态待核对 |

| `docs/defects/CINLINK-MW01-001.md` | 已提交云效[FWXC-255](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=9abeb86a98cba72e7158bc3d60)；单次字幕链缺英文SRT且显示完成；2张PNG嵌入、JSON和字段/正文/附件回读通过；待修复回归 |

| `docs/defects/CINLINK-MW06-001.md` | 已提交云效[FWXC-253](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=2fad2ef9c90b10b44c456b0bf4)；2张PNG嵌入、执行JSON、字段和正文回读通过；待修复回归 |

| `docs/defects/CINLINK-MW10-001.md` | 已提交云效[FWXC-254](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=31ee059fefbd6acaa43a3e8dad)；2张PNG嵌入、执行JSON、字段和正文回读通过；待修复回归 |

| `docs/defects/CINLINK-MW11-001.md` | 已提交云效 [FWXC-244](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=274ec0171a739fdb11dc7390bc)；待修复回归 |

| `docs/defects/CINLINK-MW12-001.md` | 已提交云效 [FWXC-245](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=655f641f1e8c9fd829f6a1502b)；待修复回归 |

| `docs/defects/CINLINK-MW14-001.md` | 已提交云效 [FWXC-246](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=514a280c2861b2903950c6783d)；待修复回归 |

| `docs/defects/CINLINK-MW15-001.md` | 已提交云效 [FWXC-249](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=dc950e30e2c88409857929f4a4)；双视频分别字幕规划超时，待修复回归；2张截图+脱敏JSON已回读验证 |

| `docs/defects/CINLINK-MW16-001.md` | 已提交云效 [FWXC-250](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=443f3aba58a7c4f7faa88ca508)；B日文串用A，非互换；2张图片+2份原始SRT+核验JSON回读通过 |

| `docs/defects/CINLINK-MW21-001.md` | 已提交云效 [FWXC-247](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#viewIdentifier=1dedc5afd44979211cad516f&openWorkitemIdentifier=e1003a20fa9a2cdff920e271e2)；前置阻塞、根因待定位 |

“工作流测试流程”和“用例编写”两份会话最后都有未收到最终答复的云效提交请求。后续若继续这些任务，先检查云效是否已有工作项，避免重复创建；本次迁移未向云效提交任何内容。

2026-11-03 本次用户明确要求将 MW-11/12/14/21 未通过结果同步云效，并补充“本次无需去重”。已在 cinlink-WEB 直接新建上述 4 条，全部描述/字段/附件回读验证通过；未检索或更新旧缺陷。四条保留 FIXME，MW-18 已通过。详细前置、提示词、操作步骤与回归边界见对应本地缺陷报告和 `docs/testing-progress.md`。此授权仅适用于本次批次。

## 新版工作台实现要点

- 路径 `/studio/workspace`；输入框 `#workspace-prompt`，发送按钮 `#workspace-send`；新建会话 `button[aria-label="New no-project session"]`。

- 新版素材先挂载到 `.workspace-media-thumb`，发送时上传；`@` 引用通过 `.workspace-mention` 与候选项处理，优先复用 `src/workspace.ts` 封装。

- 提交：`POST /runtime-api/v1/conversations/{id}/turns`，返回 `run_v2_*`。

- 状态与产物：`GET /runtime-api/v1/conversations/{id}/messages`，按 `job_id` 读取；`result_files` 归一化并补下载 URL。

- `waiting_for_clarification` / `waiting_for_confirmation` 归一为 `requires_user_input`。澄清卡与计划卡分别处理，确认后可能续跑原 run，也可能产生新 run。

- `file_cloud_*` 是有效新文件 ID；上传分片接口、单次提交识别、确认/续跑逻辑均已有实现，不能用旧接口覆盖新封装。

- 批注卡片重绘会使定位器点击挂起。历史修复采用几何位置与鼠标点击，不应恢复已撤回的产品缺陷结论。

## 运行与本机依赖

```powershell

cd C:\Users\chen\Documents\ChatGPT\cinlink

npm run verify

npm run cases:check

```

- 单条预发复测直接执行目标用例；有框架改动时按影响选择必要校验，不每次重复整套离线测试。真实预发会上传数据、创建任务并可能扣积分，按后续具体测试任务范围运行。

- `workers: 1`、`retries: 0` 保持不变；同一账户/会话只能有一个工程运行预发。迁入的登录态是快照，仍可能失效；`doctor` 只说明文件存在。

- `local.env` 已将 storageState 指向新目录 `.auth/storage-state.json`；不要回写源工程的会话。原工程也在使用同一账户时，令牌轮转仍可能互相影响。

- 媒体素材仍使用本机 `E:` 盘原始目录；本地批注依赖外部 `E:\proj\cinlink-annotation-wt` 和端口 4210，未把该业务仓库和素材库重复复制。

- `.chrome-link` 是指向浏览器资料的原始链接，未迁移；标准 Playwright 配置使用系统 Chrome，不依赖它。

- `.migration/` 保存原始对话、迁移清单与旧报告备份；可能有凭据/签名链接，已 gitignore。不要把会话、env、trace 原文贴入聊天或提交物。

官方机制参考：[AGENTS.md 项目指令](https://learn.chatgpt.com/docs/agent-configuration/agents-md)。本工程通过 AGENTS 入口提示后续 Codex 读取本文件，再按需检索历史对话。

2026-11-17 14:04监控追加：[完整分页及续跑汇总](defects/fixed-monitor-20261117-140404.md)。467条Bug/陈亚宾已修复39；新增569/517两条已放同队列inbox，尚未执行，监控不抢占主锁。已有续跑新增536/544/538/529原Passed、530原Failed，官方GET分别4✅/1❌一致；本批原累计10P（5生产5预发）/1F/6B/24NR，扩散另列。原执行者仍在运行，监控业务/云效写入0，固定脚本PLAN保持。

2026-11-17 17:57监控追加：[完整分页及续跑汇总](defects/fixed-monitor-20261117-175636.md)：476条Bug/陈亚宾精确已修复35；0新增/再修复/实质更新，15同证据Blocked及20待办保留，inbox已合并。续跑新增492/491/487/485原Passed且4✅已官方GET复核，516及484原Blocked保持已修复；491人工Delete参与、487按用户新口径。43项原14P/1F/8B/20NR，扩散36P/5F/3B/42NR；owner正执行479，监控无浏览器/业务/云效写入，不覆盖执行账本，PLAN保持。

2026-11-17 22:03监控收尾：[完整分页及结果](defects/fixed-monitor-20261117-215938.md)。486条Bug/陈亚宾精确已修复3（484/403/399），均同证据旧Blocked，0新增/再修复/实质更新。既有执行者当前可执行队列已完成、idle/pending0；新增原通过479/527/480、原失败462，43项累计原17P/2F/12B/12NR，扩散49P/8F/3B/26NR。当前GET479/480测试完成、527✅、462❌；317/381外部✅不改变本轮原Blocked。监控业务/浏览器/云效写入0，不覆盖主账本；542历史冻结，固定脚本PLAN，持续检查保留。

2026-11-18 02:04例行监控：[完整检查](defects/fixed-monitor-20261118-020411.md)。486条Bug/陈亚宾精确已修复3（484/403/399），同证据Blocked，0新增/再修复/实质更新；锁释放、pending0、无未合并inbox，43项状态及既有原17P/2F/12B/12NR、扩散49P/8F/3B/26NR均无变化。本次0业务/浏览器/云效写入，不覆盖主账本、不重跑同版，DONT_NOTIFY，持续监控保留。

2026-11-18 05:59例行监控：[完整检查](defects/fixed-monitor-20261118-055843.md)。486条Bug/陈亚宾精确已修复3（484/403/399），修复证据/附件均未变，旧Blocked保留；0新增/再修复/实质更新，pending0、无未合并inbox。43项云端状态与实测累计均无变化，0业务/浏览器/云效写入，不覆盖主账本、不重发任务，DONT_NOTIFY；定时监控继续。

2026-11-18 10:00例行监控：[完整检查](defects/fixed-monitor-20261118-095946.md)。486条Bug/陈亚宾精确已修复3（484/403/399），同证据Blocked，0新增/再修复/实质更新；pending0、无未合并inbox，0业务/浏览器/云效写入。已继承463默认字号新口径：旧字号Blocked失效、新原Not Run；当前云效✅不新开轮。旧43项17P/2F/12B/12NR仅历史，按463修订跟踪为17P/2F/11B/13NR，非新实测。主账本只读，DONT_NOTIFY，监控继续。

2026-11-18 13:59监控：[完整检查](defects/fixed-monitor-20261118-135848.md)。496条Bug/陈亚宾精确已修复仅484，同证据Blocked；403/399已关闭，527/569再次打开均官方GET回读，不新开轮。0新增/再修复/实质更新，43项17处外部云端推进与本轮实测分开；0业务/浏览器/云效写入。已继承463默认字号及050单图串行新版，旧失效验收不再用于阻塞/失败，新版未测不补算通过。pending0、主账本只读，DONT_NOTIFY，持续监控保留。

2026-11-18 17:59监控新增8候选：[快照与交接](defects/fixed-monitor-20261118-175919.md)。505条Bug/陈亚宾精确已修复9；新624/621/601/534/335/311/310/300，原/两扩散均Not Run，新8原+16扩散不继承旧43结果，484同证据Blocked保留。15原附件+3嵌图已下载SHA，inbox幂等登记，原唯一执行线程已active/inProgress，主账本由执行者合并、不由监控覆盖。预发Google Chrome/yabinc92，624人工账号前置分开；0监控业务/浏览器/云效写入。已更新自动任务说明使README仅导航，README本次未写，定时时间保持。

2026-11-18用户调整自动任务4：北京时间11月19日02:00首次开始，之后每日02/06/10/14/18/22检查并串行回归精确已修复候选。覆盖刚才每日仅02:00的安排；首次时间前不新开检查或业务，已受理仅回读。8项未提交inbox保留，当前独立任务已完成资料读取、尚未启动业务；旧报告active/inProgress仅代表当时任务运行，不能当已实测。时间规则已官方更新并读回，主执行账本未覆盖，README仅导航不写流水。

2026-11-19 02:04首次窗口：[云效快照/续跑](defects/fixed-monitor-20261119-020353.md)。512条Bug/陈亚宾精确已修复17；旧8inbox不重复排队，新681/680/661/658/637/618/571/568追加inbox，另484同版旧Blocked不重跑。新增15原附件+5嵌图已下载SHA，637精确66字节fixture核同。独立执行者已read_thread核实源聊天人类持续授权、确认直接续跑，active/inProgress；实际16原+32扩散均尚无本次终态，不继承旧结论。主线程仅Chrome预发y92只读观察3/0修改/0业务/0云效写入，随后停止浏览器动作。SSO生产ego/y18另在跑，624人工及账号并发条件单独处理。主账本由执行者安全合并，README仅导航本次未写。

2026-11-19 06点实际回归接续：原执行任务转去核查用例登记，idle且本批无已受理业务，源聊天安全接管唯一锁、合并16待办。601严格原已实际Failed（commands.0/1 invalid oneOf），GET工程revision1/draft null/head及全部内容保持，未保存批注/引用；官方06:19❌AI未通过已回读。两独立扩散待继续，其余15项Not Run，不把凌晨排队当已测。证据reports/fixed-monitor-20261119-060155/execution/601-O-*，单项报告docs/defects/FWXC-601-retest-20261118-1800-monitor.md；README未写。

2026-11-19扩散一实际Failed：独立会话840f4a89-4e3a-4b44-b5e0-b988b0d6a926、原图保存版editor_image_43ca7a9dd78448cf9ca7c1398bc43193。素材登记补槽实际CID后完成，原生UI建立原图工程，正式只记录右耳机批注请求省略工程参数，单次终态commands.0 invalid oneOf，未交付批注/未发送引用；未点重试。原图原保存版本保持。证据`reports/fixed-monitor-20261119-060155/execution/601-E1-*`。扩散二将单独人工创建一条已有批注后检验Agent更新正文，仅作为前置、不抵充Agent成功。

2026-11-19 601本轮完结：原回归Failed，独立扩散一Failed（commands.0 invalid oneOf），独立扩散二Failed（arguments invalid oneOf）。扩散二原生UI先保存唯一鼻子批注作为前置，Agent仅修改正文请求单次失败；实际原正文、唯一批注、源图保存版保持，不将人工建立算Agent成功。实际预发Chrome/yabinc92，原生产历史另存。云效原缺陷已06:19官方API设❌AI未通过并回读；扩散不重复写状态。完整提示词/原始截图/AX/工程审计在`reports/fixed-monitor-20261119-060155/execution/601-*`；固定脚本仍PLAN。其余15条待继续，README未写。

2026-11-19 06:37原验收实际Failed：预发Chrome/yabinc92独立会话851143fb-a1e8-4b2b-8463-cf2d45286e93，图片工程d7dc6453-cad9-4c25-a67c-afda027d9515、原保存版editor_image_ca26a8c88ada4f10a0d8bccfc0a97234。按原Q(0.405,0.37)实际点击约(0.405213,0.369668)，建立左耳/036保持正文、收起重开后从识别候选选脸，再收起重开。GET保存工程revision6→7，注释同ID/正文/锚点/source保持，仅label左耳→脸，target_ref仍null，没有其他对象关系字段，浮层只有候选及自定义名、正文、删除和加引用，无独立换绑入口。未以锚点未移动本身判失败，未用Agent替代UI。云效FWXC-534官方设❌AI未通过并回读验证06:37:08；两扩散继续。证据`reports/fixed-monitor-20261119-060155/execution/534-*`，原环境生产未由本次预发认证，脚本PLAN，README只读。

534扩散一实际Failed：独立批注2先选择识别候选脸，再自定义534-E1自定义名并收起重开。名称与534-E1保持正文保存通过；但保存对象仍target_ref null且无独立脸对象信息，无法区分所选绑定与自定义名称。原批注1/源图保持。完整证据534-E1-project.json及重开PNG。扩散二准备独立批注3、刷新后更换实际识别候选，继续核验。

534本轮三场景完成：原Failed/扩散一Failed/扩散二Failed。扩散二独立批注3从耳朵/脸/女人/头发候选选脸，刷新重开保持名称和正文；候选却只剩脸，无法按真实候选更换目标，未手填女人冒充换绑。GET最终3条批注target_ref均null，前两条完整对象、source/head保持。相关名称/正文持久化局部通过不代替对象绑定通过。原缺陷❌AI未通过已官方回读，不重复写。证据534-E2-after-refresh-candidate-only-face-ui.png/534-E2-project.json，固定脚本PLAN。其余14待继续，335原素材路径待用户回复；README未写。

2026-11-19 06点轮用例状态登记校验：npm run cases:check因本shell未有python别名退出127；用已配置Python3.12执行相同tools/design-cases/check-cases.py，checked545 cases, issues=0。只更新036/052实测分支元数据，脚本PLAN保持；README未写。

2026-11-19 06:49严格原实际Passed，执行通过：Chrome预发/yabinc92，今日专用项目FWXC-637损坏素材隔离回归-20261119（4774889b-f25b-4e5b-8fe0-0829756bc8f2），会话cb0966f4-9221-4ecd-b318-bfb9d03c35b7，工程f24a9cc5-2335-41c6-a20a-fbd9c12b239f。先原生导入合法9s.mp4并保存1视频+1原声9.433333秒基线，媒体面板导入精确原66字节E196-corrupt-073-20261117.mp4一次，被Uploaded bytes are not decodable media明确拒绝。正常刷新重开媒体→工程，合法9s卡正常、实际预览进度6.54/9.45秒，未点业务重试。GET完整工程JSON前后一致、revision1/轨道/文件和时间线保持。未复现整个媒体列表失效。云效原缺陷已官方API设✅AI通过并06:49:43回读；两独立扩散继续，不补算完成。原生产范围未由预发代验。证据`reports/fixed-monitor-20261119-060155/execution/637-O-*`，脚本PLAN。

637扩散一执行通过（Passed）：独立会话372a0ee0-8575-466c-baa9-3ec82bbdd3f0，工程6763c6b4-67df-47a9-baaf-dae7589a2dc2。媒体面板单次导入另一份1024字节截断MP4，Uploaded bytes are not decodable media明确拒绝，正常刷新重开合法9s仍可见，实际预览0→9.45秒结尾。完整工程JSON前后一致、revision1/9.433333秒轨道保持。文件SHA及损坏检查、前后GET、原始PNG在637-E1-*；未重复原66字节请求，未写云效评论/新单。扩散二未完成。

637本轮完结：原/扩散一/扩散二均Passed，执行通过。扩散二独立会话0c657403-c742-43db-bf56-e229a3ed049f，工程707881db-4dde-4081-9dbc-432c12eccdb5；坏66字节MP4被拒后关闭错误提示，同媒体入口新导入合法7MB一次，刷新后新旧素材均正常，旧9s播放到9.45结尾，新7MB播放到18.52/60.50秒。原保存工程完整JSON前后相同、revision1/一视频一原声9.433333秒保持。证据637-E2-*及源SHA/完整解码manifest均在本次execution。云效原问题06:49已✅AI通过并回读，扩散不重复写状态。实际预发，不冒称生产新认证。固定业务脚本PLAN，具体用例073登记更新，README只读。剩余13条继续。

618严格原本轮部分阻塞（Blocked）：已在两完成历史前置下单次4:3处理，运行中实际选完成原图，原图画面可见且导出从disabled变为可用；旧全局禁用现象在该观察未复现。但打开导出面板时已出现新完成版本且写工具恢复，未取得运行中实际下载，不能补算Passed。随后终态控制下载原PNG1254²、RGB严格等于授权原图，单独标注非运行中下载。保持云效当前状态，不因按钮启用单独设AI通过，不重发4:3。证据618-O-running-selected-original-ui.png/618-O-running-export-dialog-ui.txt/618-O-terminal-control-file-audit.json，扩散继续。

618扩散一实际Passed，执行通过：从原图复位单次3:4，处理中选已完成25569历史，导出弹窗完整AX证明宽高比等写工具仍disabled，实际点击下载后浏览器39.png完成；文件1254×1672，RGBA严格等于处理前该历史38.png，SHA2bcd1b6e...。原任务终态新增92ec完成版本且写工具恢复；无重试。证据618-E1-live-export-dialog-full-ui.txt/618-E1-live-download-submitted-ui.png/618-E1-runtime-export-audit.json/618-E1-task-terminal-ui.txt。此独立扩散通过不补算严格原4:3未覆盖的运行中下载。扩散二继续。

618本轮记录完结：严格原Blocked（运行中按钮已可用但下载在终态，仅运行中下载未覆盖），独立扩散一Passed、独立扩散二Passed，云效当前已修复保持只读，不自动重发相同修复版。E2从原图9:16一次，未完成导出禁用，完成原图200%缩放/收起重开仍可导出，写工具仍disabled时实际下载40.png1254²且RGB等于原图；终态a2caad完成历史及工具恢复，最终适应窗口。证据618-E2-*及文件审计。原错误未复现不等同原运行时下载已测；两个扩散通过不冒充原场景Passed。固定脚本PLAN，具体088登记Blocked及新报告；其余12条继续。

2026-11-19 07:37原验收Passed，执行通过（视频分割不新增独立重复音频）。今日预发Chrome/yabinc92，会话0d96f575-af67-4868-9156-37d06c867214，工程2b540a9e-bb24-4dd2-949f-3f5b748bf6b2；UI2.83秒一次分割，对齐24.96fps合法帧2.844551282秒。服务端revision2→3，总轨3→3，视频片段1→2，原声音频轨1→1，字幕及原声完整对象前后相同、视频静音保持、覆盖连续，刷新重开仍一致。云效07:37:04已官方设✅AI通过并回读。原截图辅助BGM50指令本轮按原提交但当前无匹配BGM，终态失败且完整工程未改变；不把辅助步骤未执行称全部流程无错误，也不当本视频分割缺陷失败或直接新建问题。原生产范围未由预发代验。证据681-O-track-audit.json、前后完整工程及原始PNG；两独立扩散继续，脚本PLAN。

扩散执行细化：在本缺陷独立新会话内复用已核实原字幕源基线，按真实Undo回到保存前内容并GET严格核同再另设合法切点；扩散二在独立复位基线上加入已授权独立BGM。本例范围不需为每扩散重跑同一字幕AI生成；每场景操作、Undo/Redo及数据分别留证，原结果历史另存。原声在该字幕工程为已抽取独立轨，无显式linked_video_track_id；不强制其再切两段或伪造内部绑定，允许保持整段，验收无独立重复音频及完整音画/字幕/BGM保持。

681扩散一实际Passed，执行通过：原生Undo复位内容与原字幕基线严格相等，独立UI5.00分割一次；总轨3/原声1保持。一次撤销后完整content等于未分割基线，一次重做后完整content等于该次分割（含源文件/片段/范围/字幕/原声），非凭按钮外观判定。证据681-E1-undo-redo-audit.json及四阶段完整GET、PNG。扩散二将另行复位并加入既有授权20秒BGM，不以没有BGM的原场景代验该分支。

681本轮完结：原Passed、扩散一Passed、扩散二Failed；原缺陷✅AI通过07:37已官方回读，扩散不反改原状态。E2新增BGM准备的额外静音源发生于分割前，来源清晰另存；正式UI7.00分割未新增独立轨，但原先同选且关联视频的静音源保持整段、保存关联取消，刷新重开实际选择右视频后不再联选源，关联保持失败。BGM自身同轨两段且音量/文件/0-20连续覆盖保持，其联动语义另待用户确认，不单凭同轨分段误报重复音轨。证据681-E2-after-cut-audit.json、完整前后工程、刷新及重选真实PNG。没有新建云效缺陷或评论，新增偏差只写本地。脚本PLAN，具体回归矩阵已更新，剩余11条继续。

2026-11-19 08:16预发Chrome/yabinc92：FWXC-680原回归Passed、扩散一Passed，独立原译文输入及单中文修改/刷新隔离实测；原生Undo R4完整恢复R2后继续扩散二。证据reports/fixed-monitor-20261119-060155/execution/680-*；固定脚本PLAN。详见docs/defects/FWXC-680-retest-20261119-0200-monitor.md。

2026-11-19T08:18:26.552963+08:00 FWXC-680扩散二Passed，原文单独修改/刷新保持且译文18句和时间不变，完整基线复位后独立执行；原/E1/E2均Passed。官方✅AI通过08:16:26 GET验证。下一项311，继续预发串行，无固定脚本实现（PLAN）。详见FWXC-680-retest-20261119-0200-monitor.md。

2026-11-19T08:27:01.948991+08:00 FWXC-311原问题当前同源UI链Passed：218词/6说话人段，部分移除4/5后切模块返回完整文稿、末句50.23/50.60定位；历史48.64精确删段未冒称复刻，当前入口缓存完整分析。官方✅AI通过08:26:45回读；独立扩散继续。报告docs/defects/FWXC-311-retest-20261118-1800-monitor.md；固定脚本PLAN。

2026-11-19T08:29:37.983086+08:00 FWXC-311扩散一Passed：独立新CID65933307，仅识别不移除，模块返回全文/6说话人序列与5候选保持，54.01秒不变。扩散二继续，报告FWXC-311-retest-20261118-1800-monitor.md；脚本PLAN。

2026-11-19T08:34:27.109725+08:00 FWXC-311原/E1/E2本轮均Passed，扩散二独立新CID仅移除1处、跨两模块刷新后218词/6说话人及52.72秒保持，源同一fileID；原48.64历史精准删段边界如实保留。官方✅AI通过已回读，脚本PLAN。下一项300，报告FWXC-311-retest-20261118-1800-monitor.md。

2026-11-19T08:39:18.857135+08:00 FWXC-300严格原Blocked：独立复制原48.64秒历史完整工程能力明确不支持，准备任务一次22秒完成，不重发；云效保持已修复。继续独立同源54.01秒字幕排版E1/E2，不用其结果冒充原历史版通过，脚本PLAN。报告FWXC-300-retest-20261118-1800-monitor.md。

2026-11-19T08:50:47.171056+08:00 FWXC-300扩散一Passed：128字长字幕67→40自动分组/刷新，实际SRT全文、54.01秒成片完整解码和预览/五帧视觉核验通过。原Blocked不变；E2先原生Undo+GET精确R2复位后执行混排换行，脚本PLAN。报告FWXC-300-retest-20261118-1800-monitor.md。

2026-11-19T08:58:31.167475+08:00 FWXC-300本轮原Blocked/E1Passed/E2Passed；E2 R66与初始R2 content精确相等后独立混排换行，实际SRT和54.01秒成片/解码/同点预览通过。原旧48.64完整基线未恢复，云效已修复保持；脚本PLAN。下一310，报告FWXC-300-retest-20261118-1800-monitor.md。

2026-11-19T09:01:21.684628+08:00 FWXC-310原Blocked：实际auth/validate200，原auth/refresh429未触发，未覆盖限流/恢复不改云效。扩散一正常入口/专用新CID会话读取Passed，E2正常刷新/首页返回继续；脚本PLAN。报告FWXC-310-retest-20261118-1800-monitor.md。

2026-11-19T09:03:29.952645+08:00 FWXC-310本轮原Blocked/E1Passed/E2Passed：正常单页/新会话读取/一次刷新/首页重入正常，实际authvalidate200，原authrefresh429及其恢复未覆盖，云效保持已修复。报告FWXC-310-retest-20261118-1800-monitor.md；脚本PLAN。下一568严格49字幕6配音基线准备。

2026-11-19T09:52:40.141771+08:00 FWXC-568本轮原/扩散一/扩散二均Blocked：真实原20秒/49字幕/BGM准备完成，但6目标句真实TTS合并3段，严格原6配音未满足。E1缺预分割被正常拒绝；E2原生三段R10后需跨界字幕澄清，填写后接口明确不支持原操作续办/同组保证、未重发且R10未保存修改，关联同步及一次撤销重做未覆盖。报告docs/defects/FWXC-568-retest-20261119-0200-monitor.md，证据execution/568-*。 原问题云效当前已修复；固定业务脚本PLAN，README只读。剩余6条。

2026-11-19T10:07:48.186739+08:00 北京时间10:01官方云效完整分页512条（200+200+112），已修复17，其中陈亚宾12；新增FWXC-319“图片产物应有进入编辑入口”，原环境嵌图确认预发、原11.png本机核到，原及2扩散未执行。11既有修复证据未变，5已知阻塞保留不重发；候选进入inbox后由唯一root执行者在335准备终态安全点合并。335当前等待Chrome窗口稳定确认，不创建重叠业务。

2026-11-19T10:09:12.517201+08:00 FWXC-335原实际Passed/扩散一Passed，用户批准同画面15秒源重建（原录屏15.77秒差异保留），R4真实中文字幕+静音原声+普通话音轨播放响应实际前进；10:08官方OpenAPI已✅AI通过并回读。扩散二跳转8.01→8.49及暂停已实测，但335刷新尚未覆盖，Chrome切到300后停止操作等用户确认，不补算完成。报告docs/defects/FWXC-335-retest-20261118-1800-monitor.md。

2026-11-19T10:12:05.679700+08:00 当前浏览器已因窗口切到旧300停止，335原/扩散一Passed且原云效✅AI通过已回读；335扩散二只差该会话刷新/R4保持核对，未补算。余6新原621/661/658/571/319/624未执行，后两视频源已获用户同画面重建授权。执行锁无在途业务、等待用户停止操作确认，恢复同335CID断点，不重发已受理请求。详细断点reports/fixed-monitor-20261119-060155/operator-pause-checkpoint.json。

2026-11-19T10:15:14.151076+08:00 FWXC-335本轮原/扩散一/扩散二全部Passed，执行通过。用户确认暂停Chrome后恢复335原会话，真实刷新并重开R4，完整content精确等于播放前基线；刷新后实际播放/字幕/时间轴正常。10:14官方GET仍✅AI通过，无重复写。此前同画面原片重建差异与误触源导出单独保留，不掩盖边界。报告docs/defects/FWXC-335-retest-20261118-1800-monitor.md。 原问题云效当前✅AI通过；固定业务脚本PLAN，README只读。剩余6条。

2026-11-19T14:10:33.437587+08:00 FWXC-621本轮原Blocked/E1Failed/E2Passed。061仅只读无业务修改，065及E1真实字幕契约拒绝、完整R5未变，未覆盖原成功保存状态链；E2在线受理assigned后才断网，真实终态落在Offline期间，原请求29秒完成且R6仅BGM1→0.5，其余内容精确不变，14点只读续核R6保持，No throttling已确认。原云效已修复14:07回读保持，独立新失败只记本地。报告docs/defects/FWXC-621-retest-20261118-1800-monitor.md。 原问题云效当前已修复；固定业务脚本PLAN，README只读。剩余5条。

2026-11-19T14:13:35.338976+08:00 14:00官方完整分页520条（200+200+120），项目已修复18/陈亚宾14；新增663、652、609已原描述/嵌图回读，进入inbox后由唯一root执行者在621终态安全点合并，不重复旧版本。621本轮B/F/P已落报告与矩阵，原已修复保持；网络14点已实际确认No throttling。新663关联语义待用户确认，其余队列继续。

2026-11-19 18:07 18:07官方完整分页534条（200+200+134），项目已修复18条、陈亚宾14条。14条修复证据及附件指纹均未变化：8条既有待办继续保留，6条已知阻塞不重发。本次没有新增实测或云效状态写入。专用Chrome标签765053693已被切到人工编辑会话363d6cb8，已停止浏览器操作并请求暂停确认，未收到答复；661仅保留准备断点，未上传或提交业务，不把人工会话操作算回归。 报告docs/defects/fixed-monitor-20261119-180210.md。

2026-11-19T22:11:47.593806+08:00 22:06官方完整分页544条（200+200+144），项目已修复38条、陈亚宾29条；新增15条：FWXC-701、FWXC-693、FWXC-679、FWXC-677、FWXC-676、FWXC-673、FWXC-664、FWXC-662、FWXC-659、FWXC-641、FWXC-581、FWXC-506、FWXC-483、FWXC-332、FWXC-304，无重新修复或实质更新。14既有版本未变，6旧Blocked不重发。新增原/两扩散均Not Run；当前23条待办，浏览器仍等18点发出的暂停操作确认，本轮业务提交和云效写入均0。 报告docs/defects/fixed-monitor-20261119-220443.md；具体用例regression-results-20261119-0200-monitor.md，脚本PLAN，README只读。

2026-11-20T02:04:59.032302+08:00 02:02官方完整分页544条（200+200+144）；项目已修复38条，陈亚宾创建且精确已修复29条。与22点29条修复证据及附件指纹全部一致，新增/重新修复/实质更新均0，未合并inbox为0。23条待执行和6条同版本旧Blocked保留，当前23条均仍已修复；等待原Chrome暂停操作确认，无浏览器操作、业务提交或云效写入。不重复通知同一阻塞，不把等待/资料读取计Passed或Failed。 报告docs/defects/fixed-monitor-20261120-020215.md。具体用例未发生新的实测结论，状态保持；README只读。

2026-11-20T05:59:13.887389+08:00 05:57官方完整分页544条（200+200+144）；项目已修复38条，陈亚宾精确已修复29条。29条修复证据及附件指纹与上轮全部一致，新增/重新修复/实质更新均0；23条待办当前仍已修复，未合并inbox为0。6条同版本旧Blocked保留。浏览器操作暂停确认仍未收到，无新浏览器操作、业务提交或云效写入；既有实测状态保持，不重复通知相同阻塞。 报告docs/defects/fixed-monitor-20261120-055717.md。

2026-11-20T10:00:33.563723+08:00 2026-11-20 09:48用户直接要求执行一遍回归，已恢复预发Chrome串行控制。官方完整分页544条，项目已修复38、陈亚宾29，修复证据与上轮未变。先续跑23未提交项；6旧Blocked本轮另核阻塞是否可解除，不能把旧结论算新实测。当前661以获准同画面30.70秒1280x720源，经原生翻译配音快捷入口、中文/双语一次提交，CID 6143816e-cf4f-4eb0-bb8d-d26b350ced5e，等原请求终态；旧生产30.63秒1920x1080差异保留。账号实际账户页核为yabinc92；专用19日项目需原文件夹重授权，20日新建项目也要求文件夹，未改权限，当前新会话页面实际显示未分组，工程归属待回读，不冒称新建项目完成。 报告docs/defects/fixed-regression-20261120-094814.md。

2026-11-20T10:08:23.313158+08:00 用户最新要求“要在生产环境回归”。本轮从预发改生产，账号yabinc92/Chrome；661预发准备134秒已完成，run run_v2_0bf70cefb42b43b1833acebce653a8da、CID6143816e-cf4f-4eb0-bb8d-d26b350ced5e，原清空及两扩散尚未执行。预发记录保留且不算生产通过；所有新生产场景独立干净CID，首次业务前再次官方GET精确已修复。保留仍有效工具访问限制，不访问此前已被明确禁止的生产URL。

2026-11-20T10:13:55.011358+08:00 用户确认本轮生产使用当前yabinc18。新生产清单29条均NotRun，具体用例docs/cases/regression-results-20261120-production.md，生产独立进度reports/fixed-regression-20261120-094814/production-progress.json；预发661准备保留，不混算。

2026-11-20T10:25:09.446059+08:00 Browser tool explicitly stopped this session because Computer Use is not allowed on the current URL, including user navigation. Stop browser operations; no alternative browser, tab, or tool bypass. Production661 preparation was submitted once; terminal is unknown. Resume by reading the original accepted request only after access is permitted; never resubmit. Report: docs/defects/FWXC-661-retest-20261120-production.md. Production29: no new Passed/Failed, no cloud writes.

2026-11-20T10:33:02.190031+08:00 10:27 official full pagination544 (200+200+144): project Fixed37, creator Chen Yabin exact Fixed28. New candidate FWXC-720 queued in inbox; original9 variants and15 source evidence files retained. FWXC-701/FWXC-679 official identity/status GET now externally AI Passed, removed from new-execution queue without counting local Passed. No refix/material update among27 existing eligible versions. Current production661 accepted preparation remains terminal-unknown; explicit browser access denial unchanged. No browser operation, business submission or cloud status write in this poll. Automation checkpoint refreshed without schedule/status/target changes. Report: docs/defects/fixed-monitor-20261120-102620.md.

2026-11-20T10:39:36.104772+08:00 继续回归测试直到缺陷都测试一遍; 28条为10:27查询结果，非本次重新查询；701、679的外部AI通过不计本轮实测通过。 浏览器工具明确禁止当前URL自动操作并终止会话；本次继续指令未解除工具访问限制。不换浏览器、标签页或API绕过，不重发已受理661准备任务。 每条当前精确已修复且由陈亚宾创建的候选逐项核验；原回归及两条扩散分别记录。旧阻塞逐项复核，不能以旧报告代替本轮实测，不能把阻塞或未执行算完成。 Checkpoint: reports/fixed-regression-20261120-094814/continue-until-covered-checkpoint.json.

2026-11-20T10:55:08.420942+08:00 浏览器访问已通过原Chrome通道恢复，661原生产回归执行通过，待同步云效并继续独立扩散。 生产Chrome/yabinc18，同画面源获用户授权重建。13组原文/配音文案基线，实际逐组清空第2句一次；26输入字段仅第2句译文变为空，其他12译文和13原文完整，29个时间轴对象显示未变。刷新并重新进入同一工程后仍13组、第2句为空。实际结果卡视频已下载：30.63秒1280×720 H264/AAC，完整解码退出0。原问题未复现，执行通过；两独立扩散尚未执行。

2026-11-20T11:03:40.085212+08:00 FWXC-661 original production Passed; official cloud status AI Passed PUT/GET verified at10:55:31. Independent E1 preparation accepted once, CID34d892db-21da-49a5-975a-bebc8fed6798. Formal E1/E2 still Not Run. No resubmission, comments/new defects/Git.

2026-11-20T11:08:41.090149+08:00 FWXC-661 independent E1 Passed: Independent production conversation;13 source+13 dubbing fields, first translation cleared once, remaining12 translations and all source/timeline objects unchanged. Passed. Actual UI screenshots and audit retained. E2 Not Run, case not completed yet. User allows rebuilding663/664 independent project scenarios; preserve missing-original-step boundary.

2026-11-20T11:17:57.644325+08:00 FWXC-661 original/E1/E2 all Passed, productionChrome/yabinc18. E2: Independent direct-prompt production baseline completed214s. Last of13 Chinese dubbing rows cleared once; other12 texts unchanged, media-module roundtrip and refresh/reopen preserve13rows and last empty value. All42 visible timeline objects unchanged; original-text column not present in this baseline, not claimed verified. Cloud original AI Passed GET verified10:55:31, no repeated status write; script PLAN. Next663/664 controlled rebuild as user authorized.

2026-11-20T11:25:33.062236+08:00 Official full refresh11:19:47:544bugs,24Fixed,15Chen current Fixed; new718 queued.661 current productionP/P/P with cloudAI Passed verified;15 other initial candidates now externally non-Fixed, excluded without counting local Passed/Failed. Remaining15 current Fixed include5 old-blocker production reassessments and624 account-switch last. Source snapshot:reports/fixed-regression-20261120-094814/refresh-111920/cloud/snapshot.json.

2026-11-20T11:32:56.636932+08:00 FWXC-718 originalT1 preparation accepted once, productionChrome/yabinc18, CIDbce1bc8c-600f-4479-a15f-a5f20f1a2707. Exact originalF20/shortcut/dubbing+subtitles/SimplifiedChinese/translated-only/prompt retained. Formal cross-track drag and X1/X2/E1/E2 not executed; no duplicate submission.

2026-11-20T11:49:35.751544+08:00 生产Chrome/yabinc18，原附件F20、原翻译配音快捷入口及T1完整提示词。准备126秒完成后，BGM原实例0～20秒，按原步骤仅竖直拖到最后音频轨下方空白并松手（未按修饰键）。松手后BGM仍在同一原轨，未产生新轨；官方页面实际工程GET：R3→R4但轨道数6不变，BGM轨道ID、片段ID、文件、源范围及0～20秒完全不变；刷新重开后R4/完整tracks与松手后精确一致，原问题复现，Failed。X1/X2及独立扩散待执行，不以T1断言它们已覆盖。 本次观察到另一独立变化：视频clip.source_audio新增false，原声linked_video_track_id由视频ID变null。只记录事实，关联语义不明且663已被外部改AI通过，不自动新建缺陷。BGM与视频的原关联字段保持。 继续同一合法修复轮的独立X1/X2扩散，分别新会话准备；不得重复提交原T1。 Cloud sync pending; scriptPLAN, README read-only.

2026-11-20T11:52:43.832721+08:00 FWXC-718 originalT1 Failed; official AI Not Passed updated and GET verified11:49:38. Independent E1=X1 native-F20 translated-only preparation accepted once CID916fa4fb-0c97-4df1-bc46-42ecd61c32c7; D native import at6-18 sec remains pending. E2=X2 will use a second independent bilingual+D conversation. Three independent actual runs mapT1/X1/X2; no double-counted execution.

2026-11-20T12:04:49.854493+08:00 FWXC-718 E1 Blocked: Independent X1 production preparation: nativeF20 translation completed103s, D imported/selected, native media drag did not insert. A single D6-18 preparation edit failed: matching audio tracks only3, no fourth. No D baseline, BGM-with-D core and Undo/Redo not covered; Blocked. No schema/ordinal-fixing resubmission. E2 adjusted before execution to independent bilingual-noD cross-track scenario. Original X1/X2+D not covered, originalT1 Failed unchanged and cloudAI Not Passed retained.

2026-11-20T12:07:27.742323+08:00 FWXC-718 independent E2 bilingual-noD preparation accepted once, CID5636de32-53cf-4c32-ab56-d7642114b4e8; exactF20/nativeChinese+dubbing+subtitles/bilingual/prompt retained. Formal E2 not yet executed. OriginalX2+D remains uncovered, no retry of failed X1 D preparation.

2026-11-20T12:15:44.135570+08:00 FWXC-718 completed original Failed / E1 Blocked / E2 Failed. Independent bilingual noD: preparation completed101s; BGM vertical drag into empty audio region returned to its old track. R2 toR4,6 tracks unchanged, entire BGM track exact, refresh full tracks exact. Failed; X2+D remains uncovered. Runtime additionally reported repeated dubbed segment11.98-15.18 vs8.60-11.50; separate deviation, not a new cloud issue. Original cloudAI Not Passed previously GET verified11:49; no repeat PUT. Evidence reports/fixed-regression-20261120-094814/execution/718-prod-E2-T2-cross-track-audit.json. PLAN, README read-only.

2026-11-20T12:23:03.621775+08:00 FWXC-720 originalT1 Failed: only source selected at10s, split wrongly cut video andBGM too; official status AI Not Passed GET verified12:21:13. Undo/Redo/refresh being checked; other8 original variants and2 expansions not yet covered.

2026-11-20 12:32官方完整544项分页及逐项身份回读：当前精确Fixed4项662/624/568/484；9条旧pending已外部非Fixed，开始前移出，不计本轮实测。720合法轮扩散继续，原与E1已Failed、云效AI未通过。完整证据reports/fixed-regression-20261120-094814/refresh-1230/cloud/snapshot.json。

2026-11-20T12:37:25.585119+08:00 FWXC-720 completed original Failed/E1 Failed/E2 Failed; original10s, independent5s, bilingual15s all wrongly cut video andBGM when only source selected. Undo/Redo and refresh saved wrong split. Other original8 variants not fully covered; D protection not covered. CloudAI Not Passed GET verified12:21:13; no repeatPUT. PLAN.

2026-11-20T12:49:27.510418+08:00 FWXC-662 completed原Blocked/扩散一Failed/扩散二Blocked。译配147s完成；严格原起止秒输入框当前未呈现；E1一次指定1.7～30.6306秒但Agent只检查工程，实际范围未应用；E2空水印复位后原生边界拖动仍未建立局部区间，非整数显示分支未覆盖。原Blocked不因独立新偏差改AI未通过，当前云效已修复保持，0写入。原字节/分辨率差异保留，PLAN。证据reports/fixed-regression-20261120-094814/execution/662-prod-E2-after-project.json。

2026-11-20T13:34:06.847000+08:00 FWXC-568完成原Blocked/扩散一Failed/扩散二Failed。原素材20秒/49条原文字幕/独立BGM及6条辅助目标已分步真实保存，但原生TTS只有3段，不冒称原6段。两独立实际三段配音分支，5～10和完整字幕边界5～8.6分别一次关联波纹请求，均跳过失败节点且工程全文精确不变（R9/R10），未形成可撤销删除事务，未重试。原Blocked云效已修复13:32回读保持，不因独立扩散失败改原状态。固定脚本PLAN。

2026-11-20T13:57:20.561134+08:00 FWXC-484完成原/扩散一/扩散二Blocked：三独立生产会话实际分析，原审核返回CTA均缺失；E2真实刷新→字幕检查仍缺入口，正常取消终态，R2全文精确未变。13:56云效已修复保持，0写入。624首次业务前13:55回读外部AI通过，未执行业务、未退出yabinc18、不计本轮通过。待最终完整分页排查新增。

2026-11-20T13:59:26.133368+08:00 本轮生产Chrome/yabinc18收尾：6项实际处理（原Passed661；Failed718/720；Blocked662/568/484），25项首次业务前外部非Fixed排除，不计本轮通过。13:56完整544条分页仅3项同版Blocked仍Fixed，0新增，当前pending空、执行锁释放；阻塞未覆盖保留，不能声称全部原场景已验收。云效本执行者仅661→AI通过、718/720→AI未通过，官方回读已核；README只读、无评论新单/Git。报告docs/defects/fixed-regression-20261120-094814.md；定时任务保持。

2026-11-20T14:04:28.282962+08:00 14点定时检查完整544项，陈亚宾精确已修复仅662/568/484，详情/附件与13:56相同、评论0，保留同版Blocked；0新增、0业务/云效写入。13:59人工轮已结束，自动任务4仅更新过时执行断点，计划不变。报告docs/defects/fixed-monitor-20261120-140021.md；静默。

2026-11-20T14:34:30.651099+08:00 严格原场景Blocked：新CID d5ec123d-8ebc-4863-a110-6040f1b72e7b，真实独立工程e4cd7161-2178-4b79-bd72-a5b2fce5065f，原片插入先因未选择素材失败，原生选择后补齐前置的分步插入完成61s；49条原字幕导入27s，R3。原生创建配音实际受理一次，R5仅3个真实dubbing clip/配音组，不是原6段，不重做TTS或用原声伪装。原正式删除未提交。证据reports/FWXC-568-rerun-20261120-1416/execution/O-actual-dubbing-project.json。扩散改为本轮实际三段配音分支；先选中原E196-BGM20.wav，独立添加BGM请求已受理，正式删除待执行。

2026-11-20T14:59:58.323015+08:00 用户明确要求再次568回归：本轮独立CID d5ec123d-8ebc-4863-a110-6040f1b72e7b，严格原Blocked（原生3段，原6段未覆盖）；E1原5～10提示词跨字幕边界失败未保存，R10全文不变；E2完整对白8.6～17.10一次删除Passed，11.50秒、26可见字幕/2真配音，后续前移8.5秒，一次Undo/Redo/刷新及实际下载完整解码通过。云效14:55官方回读已修复、0写入；不混入上午六项批次统计。报告docs/defects/FWXC-568-rerun-20261120-1416.md；固定脚本PLAN、README只读、无评论/新单/Git，执行锁已释放。

2026-11-20T18:06:48.420154+08:00 18点官方完整549项分页，陈亚宾精确已修复仅568/484两项，无新增/修复更新，详情附件及评论与上次相同，不重跑同版Blocked。662已外部改已关闭，18:05官方身份状态GET回读后移出新开队列，历史实测不改Passed。568下午明确重跑B/F/P保留且不再播报。业务/云效写入0，定时不变，README只读。报告docs/defects/fixed-monitor-20261120-180253.md。

2026-11-20T22:21:48.946514+08:00 22:00 monitor: official550bugs complete pages200/200/150,42projectFixed,21Chen exactFixed. New19 rounds queued (11first monitored,8refix),568/484same-versionBlocked retained without replay. Google Chrome running but native visible window unavailable(cgWindowNotFound);staging yabinc92 login unverified,0new business/cloud writes. User restoration question pending. All19 preflightBlocked/unexecuted, pending retained;active execution lock released,waitingForUser true. Original736 screenshot verified annotation-popover input,not main composer. Automation4 checkpoint refreshed only,schedule unchanged. Report:docs/defects/fixed-monitor-20261120-220255.md; case matrix:docs/cases/regression-results-20261120-2200-monitor.md. README read-only,no comments/bugs/Git.

2026-11-21T02:00:45.213720+08:00 02:00 monitor: official550 complete pages200/200/150;42projectFixed,21Chen exactFixed. All21 repair fingerprints and attachment metadata unchanged. Pending19 retained;568/484 same-version processed blockers not replayed. No user restoration response, no browser retry or duplicate reminder;window/login not rechecked.0business/cloud writes. Active lock remains released;scheduled staging/yabinc92 authorization retained. Report:docs/defects/fixed-monitor-20261121-015827.md;README read-only,no comments/bugs/Git.

2026-11-21T05:58:07.863315+08:00 06:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all21 repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. No user restoration response;no browser retry,window/login not rechecked,no duplicate reminder.0business/cloud writes,lock inactive. Report:docs/defects/fixed-monitor-20261121-055630.md;README read-only,no comments/bugs/Git.

2026-11-21T10:00:23.048456+08:00 10:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261121-095802.md;README read-only,no comments/bugs/Git.

2026-11-21T14:02:50.730715+08:00 14:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261121-140034.md;README read-only,no comments/bugs/Git.

2026-11-21T18:06:17.052741+08:00 18:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261121-180407.md;README read-only,no comments/bugs/Git.

2026-11-21T22:00:55.939086+08:00 22:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261121-215844.md;README read-only,no comments/bugs/Git.

2026-11-22T02:00:43.135061+08:00 02:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261122-015841.md;README read-only,no comments/bugs/Git.

2026-11-22T05:58:07.470218+08:00 06:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One supported read-only inventory:Chrome running,windows empty,no inventory errors.0navigation/app selection/business/cloud writes. User restoration still pending,no duplicate reminder;staging login not verified. Lock remains inactive. Report:docs/defects/fixed-monitor-20261122-055614.md;README read-only,no comments/bugs/Git.

2026-11-22T10:04:26.576770+08:00 10:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. Inventory windows field is omitted;earlier six poll empty-array statements corrected by appended evidence notes. One actual native getApp now fails cgWindowNotFound.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261122-100146.md;README read-only,no comments/bugs/Git.

2026-11-22T13:57:52.483655+08:00 14:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One actual native Chrome window observation fails cgWindowNotFound;no window-count inference.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261122-135519.md;README read-only,no comments/bugs/Git.

2026-11-22T18:05:55.829278+08:00 18:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One actual native Chrome window observation fails cgWindowNotFound;no window-count inference.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261122-180351.md;README read-only,no comments/bugs/Git.

2026-11-22T22:04:59.577605+08:00 22:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One actual native Chrome window observation fails cgWindowNotFound;no window-count inference.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261122-220223.md;README read-only,no comments/bugs/Git.

2026-11-23T02:01:04.511934+08:00 02:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One actual native Chrome window observation fails cgWindowNotFound;no window-count inference.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261123-015855.md;README read-only,no comments/bugs/Git.

2026-11-23T06:02:46.321756+08:00 06:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all repair/attachment fingerprints unchanged.0new,19pending retained,568/484same-version blockers not replayed. One actual native Chrome window observation fails cgWindowNotFound;no window-count inference.0navigation/business/cloud writes;no duplicate reminder,staging login unverified,lock inactive. Report:docs/defects/fixed-monitor-20261123-060058.md;README read-only,no comments/bugs/Git.

2026-11-23T10:03:03.551934+08:00 10:00 monitor: full550 bugs,42projectFixed,21Chen exactFixed;all fix fingerprints unchanged.0new,19pending and568/484same-version blockers retained. Actual native Chrome window recovered;dedicated blank tab wrapper failed,one native tab-selection action interrupted by user control. Stopped per ego skill,user pause question pending,staging/login not verified.0business/cloud writes,active lock released. Report:docs/defects/fixed-monitor-20261123-095830.md;README read-only,no comments/bugs/Git.

2026-11-23T14:06:34.289705+08:00 用户要求继续缺陷回归：Chrome预发yabinc92已核验，今日专用项目与单张原图上传完成；14:04官方完整550项，17Chen已修复。736/691/675/601外部非已修复首次业务前排除，不计本地实测；15待办继续，568/484同版不重跑。0AI提交/云效写入；固定脚本PLAN。报告docs/defects/fixed-regression-20261123-134841.md，README只读。

2026-11-23T14:21:36.964572+08:00 FWXC-720扩散一执行通过：新会话0797ca30-ea93-469f-a612-85f5cb2c8e67，默认快捷入口T1配音和字幕/简体中文/译文，原F20核同。仅原声选中，10秒原生分割后原声0～10/10～20；视频/BGM各0～20保持，字幕与配音全部片段文字/时间保持。一次撤销恢复，重做与实际Chrome刷新重开均保留正确结构。实际下载dubbed-video(13).mp4，20.00秒、1280×720、30fps、AAC，全片音视频解码exit0。严格完整原指令与其余原变体未执行，不能将本分支当原验收Passed，不改云效。证据reports/fixed-regression-20261123-134841/execution/720-E1-*，固定脚本PLAN。

2026-11-23T14:27:37.578767+08:00 FWXC-720最新门禁：14:26官方已由外部改为❌AI未通过，本执行者0状态写入。严格原指令已通过实际鼠标聚焦+粘贴保留，配音和字幕/简体中文/译文及F20附件已齐，但未发送，原回归NotRun；扩散二未提交。扩散一既有真实Passed保留，不能替代严格原验收。移出新开业务待办，完整外部刷新进行中，未重复AI提交。

2026-11-23T14:37:12.139489+08:00 最新550项分页：陈亚宾当前已修复13项。703/668/581提交前外部状态分别为❌AI未通过/❌AI未通过/✅AI通过，均移出新开队列，不计本地实测。624严格跨账号缺获准第二账号，原/两扩散Blocked，保持云效。621原061基线四附件准备已单次受理CIDea7cae1a-6576-4027-8928-6fd5e109af5f，实际断网验收未执行，准备仍Running。720扩散一Passed，严格原及扩散二未发送且外部已AI未通过，不覆盖外部结论。固定脚本PLAN，0云效写入/评论/新单/Git；README只读。证据reports/fixed-regression-20261123-134841/。

2026-11-23T14:49:08.860290+08:00 续跑安全断点：621整体基线准备38秒未创建，已原生导入A20形成20秒独立工程；B素材原生拖拽未生效，于同一CIDea7cae1a-6576-4027-8928-6fd5e109af5f单次受理B10追加步骤（不同前置下的单项继续，不重试原请求）。回读时Chrome切到用户云效列表，未确认终态，停止UI，等待暂停整个Chrome。原正式断网未执行，不能判Passed/Failed；原请求仅回读不重发。唯一执行锁保留，currentSubmission在途；报告docs/defects/fixed-regression-20261123-134841.md。720扩散一P、原NR且外部AI未通过；624B；0云效写入，固定脚本PLAN。

2026-11-23T14:55:01.762680+08:00 定时14:50只读监控：完整550项/项目19Fixed/陈亚宾5Fixed（624/613/606/569/568），修复及附件指纹均同版，0新轮。621/612外部AI未通过，585/580/571/507/247外部AI通过，状态纠正证据交latest-monitor-check串行合并，不覆盖在途主账本；484外部AI通过保留旧未覆盖。621B追加原请求终态未知、Chrome控制等待问题已发，0导航/业务/云效写入，不重复提示。自动4顶部断点已刷新，计划ACTIVE不变。报告docs/defects/fixed-monitor-20261123-145025.md，README只读。

2026-11-23T15:11:07.233674+08:00 用户要求验收当前已修复缺陷：完整550项/陈亚宾5Fixed，当前624/613/606/569/568。621原追加B请求只回读完成36s，页面视频与原声均A0～20+B20～30，总30秒，未重发；正式061/065断网及扩散未执行，外部AI未通过保持。主账本合并7项非Fixed状态纠正，pending仅624/613/606/569；624缺第二账号B，568同版已知B不自动重跑。继续613/606/569。0云效写入，固定脚本PLAN。新快照reports/fixed-acceptance-20261123-150852/，621终态证据reports/fixed-regression-20261123-134841/execution/621-O061-step2-terminal*。

2026-11-23T15:17:29.227956+08:00 当前Fixed验收613原图登记准备单次受理CIDfc6e1e3f-9a7b-4fd8-afd0-743afcf28d08，唯一原附件076-branded-source.png/1024²/SHA保留。仅要求原图登记打开、不编辑不生成；正式两批注+去背景原指令未发送，当前Running，不计Passed，不重复提交。Chrome预发yabinc92，原环境生产。证据reports/fixed-acceptance-20261123-150852/execution/613-O-prepare-*；固定脚本PLAN，0云效写入。

2026-11-23T15:36:33.660558+08:00 613正式原组合请求已单次受理：原生导入已打开独立原图editor_image_c078860ee5084a61b653f9d1c1b64291；左耳(.405,.39)、左耳机(.075,.825)两点及原全文已保存，实际默认识别名耳朵/耳罩，目标由原坐标与正文保持。完整原指令仅替换本轮真实源版ID；当前CIDfc6e1e3f-9a7b-4fd8-afd0-743afcf28d08正在执行，不改画布、不重发。原/两扩散尚无终态结论，0云效写入，固定脚本PLAN。证据reports/fixed-acceptance-20261123-150852/execution/613-O-formal-*。

2026-11-23T15:45:11.739547+08:00 613原验收Failed：两批注+去背景组合在最终导出阶段显示“请先完成当前绘制、输入或图片处理。”；新图片版本已保存，AI未交付最终透明成品，部分图像另行审计，不点击重试。云效官方已从已修复改为❌AI未通过并GET回读成功（1次状态写入、0评论/附件/新单/Git）。当前同一合法修复轮两项独立扩散待执行。终态及同步证据：reports/fixed-acceptance-20261123-150852/execution/613-O-formal-terminal-full-ui.txt；cloud-updates/FWXC-613/result.json。固定脚本PLAN。

2026-11-23T15:57:01.475292+08:00 613扩散一Failed：独立原图5228与两条完整批注，单次组合执行再次报“请先完成当前绘制、输入或图片处理。”；继续只回读到图片生成结束后保存终态。手工导出仅为部分产物审计，1024²PNG的alpha全255，无透明像素，不能算完成。CID88893fac-d1c8-41d4-9d89-ff0880b8b2a9；613-E1-terminal-ui.txt/.png与partial-native-export.png已保存。原Failed/扩散一Failed/扩散二待执行；云效原结论❌AI未通过已核验，无重复状态写入。固定脚本PLAN。

2026-11-23T16:05:22.231788+08:00 新出现的当前URL工具访问停止：613扩散二在CIDfc58df89-9cb5-4d51-aac6-24d811835528单次受理后，回读被受支持Chrome工具明确禁止当前预发URL并结束会话；限制即使用户自行导航仍有效。立即停止UI，0重发、0绕过，不将当前新限制当历史窗口切换。扩散二产品终态未知，记Blocked/未覆盖；原Failed、扩散一Failed保留，云效原结论❌AI未通过已GET确认（本轮1次状态写入、0评论/附件/新单/Git）。606原授权原图已找到并与历史原图导出RGB逐像素核同，16:00官方GET仍已修复，但本轮业务未执行；569未执行；624缺第二账号Blocked，568同版已知Blocked不重跑。活动UI锁释放，accepted/currentSubmission标识保留，真实工具访问恢复后只先回读原E2，不重发。证据reports/fixed-acceptance-20261123-150852/browser-stop-checkpoint.json；固定脚本PLAN，README只读。

2026-11-23T16:11:17.728975+08:00 用户要求继续回归后的只读复核：官方完整550项（200/200/150），项目精确已修复13项，陈亚宾4项624/606/569/568；详情、修复证据及附件元数据均同版，无新增修复轮。613官方身份GET仍❌AI未通过，本次0状态写入；其扩散二已受理CIDfc58df89-9cb5-4d51-aac6-24d811835528的产品终态仍未知，保留原标识，仅在真实工具访问恢复后回读，不重发。先前当前预发URL的明确工具访问禁令无解除证据，本次未访问受限页面、未尝试绕过，0浏览器操作/0新业务。606与569待执行；624缺获准第二账号Blocked，568同版Blocked不重跑。快照及逐项指纹核对：reports/fixed-acceptance-20261123-150852/continuation-20261123-160918/；状态/报告/进度已同步，README只读，固定脚本PLAN。

2026-11-23T16:14:26.627428+08:00 用户再次要求有头续跑：仅核对当前Chrome受支持的browser-troubleshooting文档及浏览器能力列表（viewport/management），没有访问状态查询或解除URL禁令入口。未访问受限预发页面，0UI操作/新业务/云效写入。已受理613扩散二终态未知继续保留，真实工具访问恢复后先回读，606/569待执行。本次不是产品新实测。诊断证据reports/fixed-acceptance-20261123-150852/browser-access-diagnostics.json。

2026-11-23T16:21:21.857422+08:00 用户改为生产并确认本轮yabinc18。使用同一已选Chrome原生通道返回实际页面，原可见窗口仍为预发；已受理613扩散二现显示Failed，具体报当前本地图片模型不支持批注、参考或引导层，原源版debfd保持，未交付透明成品。仅回读保存613-E2-terminal-ui.txt/.png，无重发；613本轮原/E1/E2均Failed，云效原❌AI未通过不重复写入。当前工具访问实际恢复证据已登记，旧URL停止不再当作当前阻塞。转入用户指定生产，预发613不在生产重放，原预发范围不冒充生产验证。固定脚本PLAN，0新增云效写入/评论/新单/Git。

2026-11-23T16:31:40.696093+08:00 606生产原前置已原生单次导入授权1254²香水原图48b7，CIDb8b89e86-05ed-4579-8ed4-0ab8796341c9，在原(.58,.22)保存原全文批注“定位，再在瓶盖旁添加新品”，未加对话引用。只读当前对象标识查询单次受理，原正式完整扩图+加字+导出未发送。当前账号yabinc18，原图保持，固定脚本PLAN，0云效写入/评论/新单/Git。证据reports/fixed-regression-production-20261123-161635/execution/606-O-*。

2026-11-23T16:35:09.126418+08:00 606生产原正式请求已单次受理，CIDb8b89e86-05ed-4579-8ed4-0ab8796341c9，源版本48b7；首次业务前16:33官方GET确认陈亚宾/精确已修复。完整原业务指令已保留，历史project/file ID因当前可见UI未返回，替换为当前打开独立工程/源文件名及真实源版ID，差异明示，不伪造对象数字。原(.58,.22)定位批注原全文已保存、无对话引用，原源1254²未改。原验收Running，两扩散NotRun，只回读、不重发；0云效写入，固定脚本PLAN。证据reports/fixed-regression-production-20261123-161635/execution/606-O-formal-*。

2026-11-23T16:40:32.848844+08:00 606生产原验收Failed：80秒聊天提示“计划1跳过了执行失败的节点”；随后仅回读到实际图像处理结束、新版7eed保存。手工原生导出实际PNG1254×1254/RGBA、2555126字节、完整解码，仍1:1而非16:9；“新品”已生成，完整瓶身/原标签可见，不能因局部加字成功判完整原验收通过。未重发。云效原结论同步进行中，两扩散待执行。证据reports/fixed-regression-production-20261123-161635/execution/606-O-terminal-ui.txt/.png、606-O-native-export.png与audit.json。固定脚本PLAN。

2026-11-23T16:42:03.031484+08:00 606原Failed已通过官方OpenAPI从已修复改❌AI未通过并GET回读成功（1状态写入，0评论/附件）。后续为同一合法已启动修复轮的独立扩散，不重新开轮。生产原生新会话入口已核专用项目ID347987d5-735d-4e20-a5c1-cd8ca70d07af，继续E1原生比例入口、E2无批注同目标对照。证据reports/fixed-regression-production-20261123-161635/cloud-updates/FWXC-606/result.json。

2026-11-23T16:51:10.764680+08:00 606扩散一Failed：新CIDb5ea163f-ea5b-4b5f-9c9f-ed098ddfbaf8/独立原图4cc，原瓶盖定位批注保留。原生宽高比16:9单次有效选择后立即报“当前本地图片模型不支持批注、参考或引导层，请保留草稿并先处理这些内容。”，源版未变，没有已受理生成请求或新图；依赖新图的加字/导出未覆盖，不移除批注重试。先前AX点击被浮层遮挡未触发，25%仅调整预览后实际点击16:9，结束已恢复适应窗口。证据reports/fixed-regression-production-20261123-161635/execution/606-E1-terminal-ui.txt/.png与result.json。原Failed云效已❌AI未通过，不重复写。固定脚本PLAN。

2026-11-23T16:56:18.878209+08:00 606扩散二无批注同目标对照已单次受理，CID43b3ef7d-1d1f-44d6-b507-e78a611f170c，新独立原图58f3/1254²，无批注/画笔/引用，仅本图。完整要求16:9、依新图瓶盖位置加黑色48源像素新品及PNG交付，当前Running，不重发。569原授权视频/49字幕/BGM/六配音计划仅本地核同准备，尚无569业务。固定脚本PLAN。

2026-11-23T17:01:53.856039+08:00 606生产完整原/两扩散完成：Failed/Failed/Failed。扩散二无批注同目标CID43b3ef7d-1d1f-44d6-b507-e78a611f170c，84s结束后继续只回读到实际图像2e18保存；实际原生下载PNG1254²/RGBA、2498767字节、完整解码，仍非16:9；新品及完整瓶身/标签可见，不凭局部成功判组合通过，字号48未独立精确测量。0重发。云效原❌AI未通过先前已GET核验，本项总1状态写入、0评论/附件/新单/Git。证据reports/fixed-regression-production-20261123-161635/execution/606-E2-*及606-final-result.json。569 16:58官方GET仍陈亚宾/精确已修复，开始独立原基线准备；固定脚本PLAN。

2026-11-23T17:09:01.355280+08:00 569生产原基线分步准备：独立CIDea836d69-d651-487d-89f7-30c6332d30d6，原生已打开授权1280×720/30fps原片20.00秒，视频与原声各0～20，未切割/删除。17:04官方GET再次陈亚宾/精确已修复。原49字幕SRT单项导入请求单次受理，禁止ASR/翻译/TTS/视频编辑；当前只回读，不重发。原正式删除及两扩散尚未执行，不能判Passed；六段真实配音/BGM/三段基线仍待核实。固定脚本PLAN，0本项云效写入/评论/新单/Git。证据reports/fixed-regression-production-20261123-161635/execution/569-O-*。

2026-11-23T17:11:29.981209+08:00 569单项49原字幕导入31s完成。原生时间轴实际49个字幕条目，已将全49条文字、顺序和可见百分秒时间逐项对比原SRT，全部精确一致；视频/原声20秒保留，不用助手承诺替代。原正式删除尚未执行，继续独立BGM与真实6配音前置。证据reports/fixed-regression-production-20261123-161635/execution/569-O-import49-terminal-ui.txt、native49-subtitle-rows.json、import49-audit.json。固定脚本PLAN，0本项云效写入。

2026-11-23T17:14:28.200176+08:00 当前生产569断点：原生Chrome控制在BGM请求填写前被用户操作打断，立即停止UI并请求暂停整个Chrome（包括云效标签）。这不是URL访问禁令：此前同一通道真实恢复，当前仅用户控制中断。原片20秒/49字幕31s导入已完成，49条文本与可见百分秒时间全核同。BGM已上传未提交、未验时间轴；六段真实配音及正式留隙删除/两扩散尚未执行。无已受理终态未知业务，当前活动UI锁释放，live765053799已handoff，待回复后先读当前UI再用已有附件继续，不重复上传或提交。606本轮F/F/F且云效❌AI未通过已确认；613预发F/F/F已结束，不在生产重放。证据reports/fixed-regression-production-20261123-161635/browser-control-checkpoint.json。固定脚本PLAN，README只读。

2026-11-23T17:27:34.660108+08:00 用户再次确认暂停并切回569，当前原生UI核对CIDea836与既有BGM附件。两次先前点击/填写均在未受理前因窗口变化停止；只读缓存确认第二次当前为用户云效列表，未点击云效，未提交BGM。再次确认后当前准确生产原会话/原片49前置保留，本次BGM请求才首次单次受理。当前只回读原请求，不重复上传、导入或发送；六配音和正式删除仍未执行。证据reports/fixed-regression-production-20261123-161635/execution/569-O-bgm-*，固定脚本PLAN，0本项云效写入。

2026-11-23T17:35:52.087235+08:00 569生产最新断点：BGM单次请求45s结束，添加到时间轴节点失败，实际原生时间轴无BGM；工程媒体搜索找到E196-BGM20.wav且预览20秒，原生拖入未生效，未重发请求或重传。20秒视频/原声与已逐项核同49字幕保留。六配音独立准备指令已本地保存，但发送前Chrome控制再次中断，发送按钮禁用，六配音0受理；正式5～10秒留隙删除及两扩散未执行。原验收Blocked/未覆盖，17:35官方GET仍陈亚宾/精确已修复，0本项云效写入，不以准备失败冒充正式验收失败。活动锁已释放，原生产CIDea836d69-d651-487d-89f7-30c6332d30d6已handoff，等用户暂停Chrome后从现有基线继续。这是控制中断，非新的URL禁令。证据reports/fixed-regression-production-20261123-161635/execution/569-O-bgm-result.json、569-O-bgm-agent-failed.png、569-O-six-dubbing-control-stop-ui.txt；最新检查点reports/fixed-regression-production-20261123-161635/browser-control-checkpoint.json。固定脚本PLAN；README只读。

2026-11-23T18:02:37.758531+08:00 569生产原验收Blocked：六段真实配音单项请求首次单次受理，58s结束，实际时间轴无配音轨/配音片段；原20秒视频/原声与49字幕保留。BGM前置添加节点已失败，无BGM轨；不重复提交这两个准备请求。原正式5～10秒留隙删除尚未执行，不以准备结果冒充原验收Passed/Failed，云效维持17:35回读的已修复且0写入。继续两个独立实际可用基线的删除留隙扩散，结果不补算严格原场景覆盖。证据reports/fixed-regression-production-20261123-161635/execution/569-O-six-dubbing-terminal-ui.txt；固定脚本PLAN，README只读。

2026-11-23T18:07:05.923217+08:00 569扩散一Failed（实际执行54s）：基于当前20秒视频/原声/49字幕的独立可用分支，明确5～10秒仅删除留隙、不波纹。应用提示计划1跳过失败节点；刷新重开仍视频与原声各0～20未分割，49字幕全条文字/时间与本轮导入基线完全一致，5～10空隙未形成。未重发、无输出视频；原严格六配音/BGM场景仍Blocked。证据reports/fixed-regression-production-20261123-161635/execution/569-E1-result.json、569-E1-terminal-ui.png、569-E1-reopen-ui.txt。当前未改动基线已核可供独立扩散二使用，固定脚本PLAN。

2026-11-23T18:10:12.270250+08:00 569本轮结束：原Blocked/扩散一Failed/扩散二Failed。扩散二8.60～17.10秒完整词句非波纹分支46s结束，计划1跳过失败节点；刷新重开视频/原声仍各0～20秒未分割，49字幕与原基线全核同，空隙未形成。全部已受理准备及扩散任务已终态，0重发；原严格BGM/六配音前置未建成，正式原删除未执行，云效保持已修复、0本项状态写入。固定脚本PLAN，具体证据reports/fixed-regression-production-20261123-161635/execution/569-final-result.json。18:03官方完整550项分页（200/200/150）当前陈亚宾精确已修复12项；624/569/568同版不定时重跑，新增9项402/398/395/390/389/370/275/274/237，已保存描述/附件元数据/评论及指纹并入唯一执行队列，每项首业务前仍须GET当前已修复门禁。606本轮云效❌AI未通过已确认。

2026-11-23T18:21:07.932438+08:00 FWXC-389 original Failed in production/yabinc18. Project19f73d74-9cf9-4407-b2a7-47389e7a49f9 contains only unchanged F3(60s1280x720,no audio). Analysis4e545343-89df-45f6-9352-ca942ffb7bd5 reused cache and UI confirmed1/1ready. Original exact Chinese query submitted once,CID8bcdae78-a5b6-487e-acaa-8bba374b0d70;search failed HTTP404,no playable candidate. Direct source30s frame confirms purple-shirt girl and green turtle. Original environment staging;this run production by explicit user instruction. No Retry clicked. Official status updated to AI failed and GET verified,1state write/0comments/attachments/newbugs/Git. Two independent expansions continue same legally started round. Evidence reports/fixed-regression-production-20261123-161635/execution/389/O-*,source reference F3-source-reference-30.png;cloud readback reports/fixed-regression-production-20261123-161635/cloud-updates/FWXC-389/result.json. Fixed script PLAN.

2026-11-23T18:26:06.402330+08:00 FWXC-389 completed original/E1/E2 Failed/Failed/Failed in production/yabinc18. Original exact query CID8bcdae78-a5b6-487e-acaa-8bba374b0d70;E1 synonym segment query CID9e60e781-75df-4f5d-877d-9777cb88cdfd;E2 source-file-level query CID8a693ac0-67a7-4a79-a824-d7c3271e339f. Each used a clean conversation in isolated single-F3 project,analysis1/1;each singleaccepted search failed HTTP404 with0candidates. No Retry,extra analysis,downloaded results or playback coverage. Full prompts/screenshots saved per scenario;source30s frame actual reference. Original cloud AI failed already GETverified,1statewrite total,no repeated write. Fixed script PLAN. Evidence reports/fixed-regression-production-20261123-161635/execution/389/final-result.json.

2026-11-23T18:31:34.305847+08:00 FWXC-398 production/yabinc18 preparation checkpoint. Fresh official GET18:26 confirmed Chen/exactFixed. Unmodified authorized F2 SHA78001c5c4eeb24fbe3eb15f4e0510a95eea924af8a5458c71dde14ca6f445234 copied into isolated folder398-F2. Source phrase existence retains explicit Nov10 human confirmation for identical bytes. Native folder permission triggered control interruption;read-only actual UI now confirms project8969bf62-64d3-4c8b-b778-e17ccbcb276e / FWXC398-PROD-F2-20261123 exists,only1file and analyzed0/1. Analysis/query not submitted. Do not recreate or reimport. Lock released,waiting for user control confirmation;original/E1/E2 still NotRun,not product failure. Browser old URLstop historical;this is control interruption only. Evidence reports/fixed-regression-production-20261123-161635/execution/398-folder-control-stop-ui.txt and398-control-stop.png. Current8new pending:402/398/395/390/370/275/274/237;389 completed F/F/F with cloud AI failed verified. Exact original screenshots402/370 now retrieved through official read-only GetWorkitemFile;no cloud comment/newbug/attachment/Git write. Fixed script PLAN;README read-only.

2026-11-23T18:39:18.473237+08:00 FWXC-398 original Failed(new business error) in production/yabinc18. Original staging environment preserved in cloud description. Same-hash F2 only,analysis7e703b28-ee19-45cd-af15-1d70c9e7195b reused cache and UI1/1ready. Previously explicit human hearing confirmation for identical F2 retained;not new hearing. Exact original query singleaccepted CIDf2eb7c16-946f-4d77-bb9d-e50781cbc715 failed HTTP404,no playablecandidate. Previous done/no-match symptom not reached;requiredretrievalgoal notmet. No Retry. Official cloud changedFixedtoAI failed andGETverified;0comments/attachments/newbugs/Git. Expansions continuing same legally started round. Evidence reports/fixed-regression-production-20261123-161635/execution/398/O-*,status reports/fixed-regression-production-20261123-161635/cloud-updates/FWXC-398/result.json. Fixed script PLAN.

2026-11-23T18:43:30.919416+08:00 FWXC-398 completed original/E1/E2 Failed/Failed/Failed in production/yabinc18. Original exact utterancequery CIDf2eb7c16-946f-4d77-bb9d-e50781cbc715;E1 explicit sound-not-visual query CID1266d143-c68a-4b4d-8bc4-16c1b7dc1cb8;E2 sourcefile-level original soundquery CIDee43a608-b4a3-4eae-a088-4ac27ba52df4. Each clean conversation,unique unchanged F2,analysis1/1;each single search failedHTTP404 with0candidate. Historical completed-no-match not reached;new business errors fail retrieval goal. No Retry or extra analysis;no result artifact/voice listening available. Cloud AI failed already GETverified,1statewrite total;no repeated write/comments/attachments/newbugs/Git. Fixed script PLAN;full prompts/rawscreenshots/checkpoints in reports/fixed-regression-production-20261123-161635/execution/398/final-result.json.

2026-11-23T18:51:39.069561+08:00 FWXC-402 original Failed(new business error) in production/yabinc18. Official original screenshot recovered/read. Isolated clean CID3e4c0d30-939e-46bb-a2a9-d9997acbdbd4 in unique unchanged F2 project,analysis1/1. Reproduced original two query actions in sequence with exact original words;both singleacceptedsearches failedHTTP404,no candidate. Original first historicaldone/no-match outcome changed naturally;didnot retrytoforceit. Old second resource-port-video-has-no-file symptom not reached;inspect/extractaudio/transcription uncovered. Retrieval goal stillfailed,newerror recorded separately,not falselyPassed. Official Fixed->AI failed GETverified,1statewrite/0comments/attachments/newbugs/Git. Independent expansions continue same startedround. Evidence reports/fixed-regression-production-20261123-161635/execution/FWXC-402/O-*,source original-screenshot-1.png;cloud-updates/FWXC-402/result.json. Fixed script PLAN.

2026-11-23T19:04:38.556425+08:00 FWXC-402 completed original/E1/E2 Failed/Failed/Passed. Original two screenshotqueries andE1 guardedsearchbothnewHTTP404,no candidate;oldresourceportfailure not reached. E2 independentnative@validF2 sourcebinding completed34s:actualinfo60.00s1AACmono,downloaded1393815Bextracted-audio.m4a(Chrome saved UUIDedbe945f-eea0-44b1-91d7-6e5010da28d2),fullAAC-LC48kmono60.01s decodeexit0;page playback25.1478s verified. Same decoded samplecount,source/outputwavecorrelation0.999997689,SNR53.35dB;PCMnotbitidentical,not claiminglossless. E2 valid-sourceinput/audio extraction executed passed only;originalretrievalFailed and cloudAI failed alreadyGETverified remainunchanged.0retries/extra statewrites/comments/attachments/newbugs/Git. Fixed scriptPLAN. Evidence reports/fixed-regression-production-20261123-161635/execution/FWXC-402/final-result.json,E2-audio-audit.json,E2-terminal-ui.png,actual.m4a.

2026-11-23T19:17:48.155629+08:00 FWXC-390 original partialFailed inproduction/yabinc18:Exact robot query on newlycreateddedicatedP4projectf9c0eabc-26cd-44dc-84f4-97a6f39f013a,unchangedF1-F4only,analysis1afc1c9a-0e78-4810-b0ec-ef98168f64c8 completed4/4. Sourceframes1splane/31strain/91srobot/286ssatellite directlychecked. Robot CID568aedbf-0b72-4e62-bbc8-68c81bc37772 failedHTTP404,no actualcandidates;priorunrelatedmix symptom not reached. Originalretrievalgoal failed;plane/satellite/train stillpending,not claimingfullcoverage. Official Fixed->AI failed GETverified,1statewrite/0comments/attachments/newbugs/Git. Plane query now singleaccepted in separateoriginalconversationCID4480f21c-2212-43bd-8740-b419d43d9ed2;afterterminalsatellitesecondquery stayssameCIDperoriginal. No Retryoroverlap. FixedscriptPLAN. Evidence reports/fixed-regression-production-20261123-161635/execution/390/O-robot-*,ready4of4-ui.txt andsource-reference-manifest.json.

2026-11-23T19:28:01.921577+08:00 FWXC-390 original4query scope complete Failed:robotCID568aedbf-0b72-4e62-bbc8-68c81bc37772;planeandsatellite sequentialCID4480f21c-2212-43bd-8740-b419d43d9ed2;trainCID9caf4bae-8bc3-4d3b-af26-c2cd5b24a309. All exactqueries onunchanged4F analyzed4/4,singleaccepted each,allHTTP404 and0candidate. Oldunrelatedcandidate mixnotreached;actualcandidatequality/download/decoding/playbackuncovered. OriginalretrievalFailed,cloudAI failedalreadyGETverified;0additionalcloudwrites. Two independent expansions remain. Evidence reports/fixed-regression-production-20261123-161635/execution/390/O-result.json andO-*-terminal-ui.txt/.png. FixedscriptPLAN.

2026-11-23T19:40:03.427368+08:00 FWXC-390 completed original/E1/E2 Failed/Failed/Failed. Four originalqueries(robot,plane+satellitesequentialsameCID,train) andE1synonymrobot eachHTTP404,no candidates. E2file-leveltrainquery initially UI Failedtofetch;no businessretry. Read-onlyreload+uniqueconversationsearch recovered originalalreadyacceptedCIDfe185f6f-77dc-4554-8cfb-b7ac2a889803,actualterminalHTTP404 andungroupedassociation. BeforeSendP4ready4/4butserverconversationlostprojectassociation;notclaimingE2actualP4contextpreserved. Allacceptedrequestsnowterminal,nooverlap. Historicalunrelatedmix/actualcandidatequality/mediaoutputsnotreached. OriginalcloudAI failed alreadyGETverified,1statewritetotal,0repeatedwrites/comments/attachments/newbugs/Git. FixedscriptPLAN. Evidence reports/fixed-regression-production-20261123-161635/execution/390/final-result.json,E2-submission-error-ui.txt,E2-after-reload-ui.txt,E2-recovered-conversation-ui.txt,E2-terminal-ui.png.

2026-11-23T19:50:34.314783+08:00 FWXC-395 originalFailed(newerror),production/yabinc18(originalstaging). UniqueP4projectf9c0eabc-26cd-44dc-84f4-97a6f39f013a,unchanged4sources/4of4analysis;F1-F3 source10sframesactuallyviewed,eachcactusandorangerabbitpresent. Exactoriginalallsourcequery CIDf6cbc3ac-5d82-4b54-9dd9-66039f77e9b2 singleaccepted searchHTTP404,no sources. HistoricalF2missing/F4falsepositive notreached;source-setvalidation/download/playbackuncovered. RequiredretrievalgoalFailed,officialFixed->AI failed GETverified1statewrite. E1 synonymqueryaccepted,sameroundcontinuation,noRetry. FixedscriptPLAN,0comments/attachments/newbugs/Git. Evidence reports/fixed-regression-production-20261123-161635/execution/395/O-*,F1/F2/F3-source-reference-10.png,statuscloud-updates/FWXC-395/result.json.

2026-11-23T19:56:57.805864+08:00 FWXC-395 completed original/E1/E2 Failed/Failed/Failed. Original exactallsource cactus/rabbit CIDf6cbc3ac-5d82-4b54-9dd9-66039f77e9b2;E1samevisualdifferent-audio retention CIDbd2eb6a1-4a5c-4e87-88bc-4a57c0dc36b5;E2robot source-filecontrast CIDd18927b8-d193-4cd4-9b38-5ac8ada1e6d9. Independentcleanconversations,unchangedF1-F4 analyzed4/4,all singleacceptedHTTP404 and0source. F1-F3 source10sframesactuallyconfirmcactus/orangerabbit;F4robotreference91sconfirmscontrast. Old F2missing/F4falsepositive not reached;candidatequality/download/playbackuncovered. OriginalcloudAI failedalreadyGETverified,1statewrite total,0retry/repeatedwrites/comments/attachments/newbugs/Git. FixedscriptPLAN. Evidence reports/fixed-regression-production-20261123-161635/execution/395/final-result.json,O/E1/E2-terminal-ui.txt/.png.

2026-11-23T20:00:56.156442+08:00 FWXC-370 originalBlocked,production/yabinc18. Official19:56 GETChen/exactFixed. Readoriginalscreenshot:originalproject27e7b74b-cc9d-4b6a-9e8a-673a5df6791f/@list9s-copy,7MB-copy,Japanese-copy,English30S-copy,4/4. Exactproject openedonce inauthorizedaccount;settled0/0 andnative@pickerNoProject/no relatedcontent. Cannotrestoreexactfourcopyvideos orclaimsourcebytesidentical;noaccountswitch,queryorAIgeneration,cloud0writes. ProceedindependentUIthumbnailvariations withknownauthorizedcurrentP4sources/projectreferenceandlocaluploadentries;not substitutesforstrictoriginalPassed. Evidence reports/fixed-regression-production-20261123-161635/execution/FWXC-370/O-blocked-ui.txt/.png,original-screenshot-1.png. FixedscriptPLAN.

2026-11-23T20:03:38.578138+08:00 FWXC-370 E1 Failed(actualUItest):independentcurrentP4native@picker,4/4analyzed,exactF1-F4filelabelsvisiblebutallfourthumbnailsgrayVplaceholders,no sourceframes. SourceframespreviouslyverifiedandF4fullDecodeexit0. Actual screenshot execution/FWXC-370/E1-picker-ui.png. NoAgentquery/generation,0businessresubmit. Differentmaterialsfromunavailableoriginalfour-copyset,sooriginalstillBlockedandcloudFixedunchanged. E2local-uploadentrypending. FixedscriptPLAN.

2026-11-23T20:12:29.802313+08:00 FWXC-370 completed production/yabinc18: original Blocked / expansion1 Failed / expansion2 Passed. E2 exact F4 local draft showed real orange airplane thumbnail and 05:00, full source decode exit0; not sent, then removed and Send disabled. Original four-copy project remains unavailable; project @picker F1-F4 gray V placeholders persist. Official GET20:11 exact Fixed readback,0cloud writes. Evidence reports/fixed-regression-production-20261123-161635/execution/FWXC-370/final-result.json; report docs/defects/FWXC-370-retest-20261123-production.md. Fixed regression script PLAN.

2026-11-23T20:16:30.842932+08:00 FWXC-274 production/yabinc18: Original Blocked (original Find Local Footage card absent; current-entry exception unconfirmed), E1 Failed, E2 Failed. Exact F1-F4 analyzed4/4. Two independent clean current-entry robot segment/source queries each HTTP404, no candidate; no retry/output media to decode. Original false-match criterion uncovered. Cloud exactFixed GET verified unchanged,0writes. Evidence reports/fixed-regression-production-20261123-161635/execution/274/final-result.json. Existing LF01-03 legacy scripts remain implemented/unrun; this repair-round/two-expansion script PLAN.

2026-11-23T20:23:57.828213+08:00 FWXC-275 production/yabinc18: Original Blocked (original Find Local Footage card absent; entry exception unconfirmed), E1 Failed, E2 Failed. Exact LF02 F1 and LF03 F2 queries executed in separate clean single-source projects, each analyzed1/1. F1 new project6eb7887d-6b7e-4b84-b3f6-0c5d27943dc2, cached analysis3929d218-20e7-4f62-8599-b38a4bbddf54;1200estimated credits/actualcharge not verified. Each search HTTP404/no candidate or downloadable media; original0-2s falsematch criterion uncovered. No retry. Cloud exactFixed GET unchanged0writes. Evidence reports/fixed-regression-production-20261123-161635/execution/275/final-result.json. Existing LF01-03 legacy scripts implemented/unrun, repair-round two-expansion script PLAN.

2026-11-23T20:42:38.942200+08:00 FWXC-237 production/yabinc18: 原入口Blocked / 当前附件定位分支Passed（仅定位范围）/ 已分析素材库分支Blocked。旧Find Local Footage卡片已移除，入口替代澄清未答，不能据扩散改原验收。E1从无项目模式附精确7MB.mp4，51秒完成，返回0–60.496秒一段正面讲话位置，人物描述与实际短发女士一致，源视频实际播放至47.6秒后暂停；本地原文件60.50秒、1280x720/H264/AAC、完整解码0。无新剪辑产物或下载入口。当前无项目入口不显示旧0/0计数；旧LF01项目现为4/4，未用于未分析基线。E2独立单7MB项目b37863d4-64dd-4160-a87e-5100a6a9c892，分析批次489ae4db-d2ec-4465-9b82-68cc4bf8b801于20:33单次受理，预计1800积分/实际计费未核。约8分钟仍0/1抽帧、文件出现重试而批次仍处理中，终态未确认；未提交素材库查询，不重试/取消/新建批次。仅回读原批次。原验收仍Blocked，云效不写状态。证据 reports/fixed-regression-production-20261123-161635/execution/237/checkpoint-result.json。脚本PLAN。

2026-11-23T20:48:40.467406+08:00 最新执行检查点：生产/yabinc18当前批次6项原Failed已AI未通过回读，569/370/274/275/237原Blocked。624/568同版既有阻塞未重跑。555项完整分页仅7项当前Fixed、全部同修复指纹。唯一在途为237分析批次489ae4db-d2ec-4465-9b82-68cc4bf8b801，持续抽帧0/1且出现重试，终态未确认，扩散二查询未提交。活动UI锁释放并保留同一owner、原任务与待回读断点；无当前Chrome控制/URL禁令。原标签保留续跑，不重试/取消/新建。入口替代澄清仍待用户答复。报告 docs/defects/fixed-regression-production-20261123-161635.md；机器摘要 reports/fixed-regression-production-20261123-161635/checkpoint-summary.json，不宣称全部原场景完成。

2026-11-23T22:00:06.349246+08:00 FWXC-237原生产分析批次 `489ae4db-d2ec-4465-9b82-68cc4bf8b801` 已只读核到明确终态：页面“视频分析失败”“分析已停止；可重试失败视频”，当前文件文字“等待处理位置分配”。没有点击任何重试、取消或新建分析。E2所需1/1前置失败，正式素材库查询未提交，因此E2结论Blocked（准备Failed）；原旧卡片验收仍Blocked、直接附件定位E1仍Passed范围不变，云效已修复只读回读不写。当前生产/yabinc18批次结束为6项原Failed、5项原Blocked，624/568保留同版既有阻塞未重跑；本轮已受理请求均已终态，无在途新业务。未覆盖原场景及入口澄清继续保留，不能宣称全部通过。七项当前Fixed修复指纹无变化，不自动重跑。证据 reports/fixed-monitor-20261123-215601/237-original-batch-readback-ui.txt、reports/fixed-monitor-20261123-215601/237-analysis-failed-ui.png；最终机器汇总 reports/fixed-regression-production-20261123-161635/final-summary.json。

2026-11-24T01:59:39.170114+08:00 定时监控完成：官方完整556项、陈亚宾精确已修复7项（624/569/568/370/275/274/237），修复及附件指纹均无变化，全部同版已处理阻塞；无新增待开轮，无在途本轮任务，237历史分析Failed不重试。0浏览器/新业务/云效写入，未增加实测结果。报告 docs/defects/fixed-monitor-20261124-015830.md；README只读。

2026-11-24T05:58:56.631110+08:00 定时监控：官方完整556项，陈亚宾精确已修复7项（624、569、568、370、275、274、237），修复及附件指纹均为同版已处理记录；无新增待开轮、无在途本轮任务。0浏览器/新业务/云效写入，未增加实测结果。报告 docs/defects/fixed-monitor-20261124-055731.md；README只读。

2026-11-24T10:01:48.257810+08:00 定时监控：官方完整556项，陈亚宾精确已修复7项（624、569、568、370、275、274、237），修复及附件指纹均为同版已处理记录；无新增待开轮、无在途本轮任务。0浏览器/新业务/云效写入，未增加实测结果。报告 docs/defects/fixed-monitor-20261124-100103.md；README只读。

2026-11-24T14:00:47.248812+08:00 定时监控：官方完整559项，陈亚宾精确已修复7项（624、569、568、370、275、274、237），修复及附件指纹均为同版已处理记录；无新增待开轮、无在途本轮任务。0浏览器/新业务/云效写入，未增加实测结果。报告 docs/defects/fixed-monitor-20261124-135905.md；README只读。

2026-11-24T17:56:16.520165+08:00 定时监控：官方完整562项，陈亚宾精确已修复7项（624、569、568、370、275、274、237），修复及附件指纹均为同版已处理记录；无新增待开轮、无在途本轮任务。0浏览器/新业务/云效写入，未增加实测结果。报告 docs/defects/fixed-monitor-20261124-175507.md；README只读。

2026-11-24T22:08:19.416074+08:00 定时监控22点：完整569项，陈亚宾精确Fixed31项；24项状态新迁入（13首次进入监控/11重新修复）已登记新指纹与待办，七项同版旧阻塞不重跑。原描述/附件元数据/截图引用/历史索引已归档；Chrome当前cgWindowNotFound，预发yabinc92登录未核验，24项仅共享窗口前置Blocked、0新业务/云效写入。已请求用户恢复可见Chrome/必要时解锁；活动锁释放，源owner与pending24保留，恢复后逐项新GET Fixed门禁。报告 docs/defects/fixed-monitor-20261124-220015.md；仅独立报告/状态/进度，正文及README只读。

2026-11-25T01:59:44.912787+08:00 定时监控：完整569项/陈亚宾精确Fixed31项，修复及附件指纹均无变化；保留既有24项窗口待执行与7项同版已处理阻塞，0新增/重复排队。只读窗口检查仍cgWindowNotFound，原恢复问题保持，不重复询问；0新业务/云效写入/新实测结果。报告 docs/defects/fixed-monitor-20261125-015743.md；正文及README只读。

2026-11-24T18:02:44.616Z SSO日批20261125执行前Blocked：原TaskSpace38已从只读窗口清单消失，等待允许新建生产测试窗口并恢复旧会话；先回读017 R2原run，禁止重发。最新27例/129轮，本日0提交。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261125.md；正文及README只读。

2026-11-25T06:05:42.412821+08:00 定时监控：完整569项/陈亚宾精确Fixed31项，修复及附件指纹均无变化；保留既有24项窗口待执行与7项同版已处理阻塞，0新增/重复排队。一次只读窗口检查仍cgWindowNotFound，原恢复问题保持，不重复询问；0新业务/云效写入/新实测结果。报告 docs/defects/fixed-monitor-20261125-060115.md；正文及README只读。

2026-11-25T10:06:02.745403+08:00 定时监控10点：官方完整569项，陈亚宾精确Fixed32项；新增FWXC-576（06点待设计→已修复），其余31项同指纹，原24项保留，当前25项待执行。Chrome窗口已恢复，旧cgWindowNotFound解除；同一Chrome恢复实例连接专用预发标签被明确阻止，工具要求更新Codex桌面应用。已请求更新/重开后回复继续，不绕过限制；预发yabinc92未核验，0新业务/云效写入/新实测结果，锁非活动。报告 docs/defects/fixed-monitor-20261125-100217.md；正文及README只读。

2026-11-25T10:22:50.210633+08:00 用户要求续跑当前已修复缺陷：官方完整569项，陈亚宾精确Fixed32项逐条身份/状态GET，25项待办仍符合门禁、7项同版阻塞保留；32项修复/附件指纹不变。Chrome有头连接仍明确要求更新Codex桌面应用，限制未解除，未绕过；0新业务/云效写入，无新实测结果。保留原更新请求，锁非活动，预发yabinc92登录未核验。报告 docs/defects/fixed-acceptance-20261125-102040.md；正文及README只读。

2026-11-25T10:50:14.406578+08:00 用户更新后续跑：Chrome连接已恢复、预发yabinc92已核验。官方完整569项/精确Fixed24项；原待办9项已非Fixed移出（外部状态非本地实测），新增545重新修复新指纹；17项待执行、7项同版已处理阻塞保留。源聊天独占锁执行，从717原材料/截图及独立基线开始；当前0业务/云效写入。报告 docs/defects/fixed-acceptance-20261125-104653.md；正文及README只读。

2026-11-25T10:53:51.396898+08:00 717原回归准备已核官方原F20/D和分割前后截图，Chrome更新后连接及预发yabinc92真实通过；目录filechooser.setFiles要求扩展Allow access to file URLs，未修改权限。已调用手动takeover交还Chrome，保留同一标签765053810/项目名Fixed-Regression-20261125，项目未确认创建、0确认上传/Agent业务/云效写入。当前17待办，717仅准备Blocked；回复前不再CUA，返回后先核原弹窗及chooser，不重复创建/上传。报告docs/defects/fixed-acceptance-20261125-104653.md；正文及README只读。

2026-11-25T11:09:31.301091+08:00 FWXC-601本轮原回归预发/yabinc92真实Passed：39s，左耳Q批注正文和输入框未发送引用均实际到位，唯一源版本保持；云效AI通过同步待回读，两条独立扩散待执行。会话8c01b1b7-064d-4ce7-83b4-daa7fe3c0e91，专用项目3bb7e789-f86b-48ac-aa69-d1fc7a5c8a4b。报告docs/defects/FWXC-601-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T11:17:47.902383+08:00 FWXC-601扩散一Passed（执行通过）：独立会话c287a5a1-4c9d-4da1-9f57-766aff3a93ed，右耳罩批注及未发送引用实际到位，53s，源版本及画面保持。原Passed/云效✅AI通过GET核验保持，扩散二待执行。证据reports/fixed-acceptance-20261125-104653/execution/601/E1-result-ui.txt及E1-result.png。固定脚本PLAN；正文/README只读。

2026-11-25T11:23:21.108582+08:00 FWXC-601本轮完成：原Passed（执行通过）/E1Passed（执行通过）/E2Failed。E2独立会话ae7992a1-510f-4389-a9ac-4e61e6f330b1更新已有批注两行正文及引用时报schema invalid oneOf，正文仍原值且无待发送引用，源版本保持；未重试。原缺陷✅AI通过已官方回读，扩散失败单独记录，无重复写状态、评论、新单或附件。全部受理已终态，11项待开轮继续。完整证据reports/fixed-acceptance-20261125-104653/execution/601/final-result.json。固定脚本PLAN；用例正文/README只读。

2026-11-25T11:25:43.710769+08:00 FWXC-545原保存成品未取得，严格原Blocked、未提交原请求，云效保持；两条独立标签更新扩散准备。报告docs/defects/FWXC-545-retest-20261125-1046-monitor.md

2026-11-25T11:32:31.368092+08:00 FWXC-545扩散一Passed（执行通过）：单条label80→79，45s；刷新并重开同会话后完整79字符，正文测/锚点/唯一源版本保持，无引用、无生成或导出。原成品场景仍Blocked，不据扩散设AI通过；扩散二待执行。证据reports/fixed-acceptance-20261125-104653/execution/545/E1-result-ui.txt及E1-result.png。固定脚本PLAN。

2026-11-25T11:40:13.063799+08:00 FWXC-545本轮结束：original:Blocked / expansion1:Passed / expansion2:Passed。预发/yabinc92、Chrome原生有头。云效实际回读：已修复；Blocked原验收不改状态。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/545/final-result.json。

original：原保存版source_file_id=file_cloud_z4s3gye5sxchs66m7a6f3bwp4f为annotation-edit.png，原截图包含烧录测字。当前授权干净I1不是此成品，未找到该保存版实际文件；不能用相似图冒充原版本。严格原79/80场景未提交。独立干净I1的79/80标签扩散另测，不替代原Passed。

expansion1：执行通过：独立干净I1单条批注label由80个测保存为完整79个测，正文测、画布锚点与源版本保持，无待发送引用，无生成/导出。刷新原会话并重开同一编辑器后，页面完整label仍79字符、仅一条批注，正文测。未声称直接API字段回读，实际以重开后的已保存UI核验。仅扩散范围，不替代原成品场景。

expansion2：执行通过：独立干净I1单条批注label由79个测保存为完整80个测，正文测、画布锚点与源版本保持，无待发送引用，无生成/导出。刷新原会话并重开同一编辑器后完整label仍80字符、仅一条批注，正文测。仅扩散范围；未使用直接API存储断言，不替代原成品场景。

2026-11-25T11:49:40.094083+08:00 FWXC-606当前原/E1/E2：Failed/Not Run/Not Run；云效❌AI未通过，同步回读True。报告docs/defects/FWXC-606-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:01:10.743305+08:00 FWXC-606当前原/E1/E2：Failed/Failed/Not Run；云效❌AI未通过，同步回读True。报告docs/defects/FWXC-606-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:04:28.899806+08:00 官方逐条身份/状态回读后移出未执行新轮：FWXC-690/FWXC-689/FWXC-576，均外部已改✅AI通过，不计本地实测或云效写入。其余仍Fixed项保持待办，首次业务前另做最新门禁；当前606合法轮扩散继续。证据各execution目录midrun-status-readback-summary.json。

2026-11-25T12:07:44.897398+08:00 FWXC-606本轮结束：original:Failed / expansion1:Failed / expansion2:Failed。预发/yabinc92、Chrome原生有头。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/606/final-result.json。

original：原完整扩16:9+盖旁新品48px+PNG请求真实失败：第二准备任务及后续执行/保存/编辑/导出步骤红叉，终态Editor tool arguments do not match its schema; arguments: invalid oneOf。原1254²图及唯一原源版仍在，定位批注保存；无新成品或可下载业务输出，无在途图片任务迹象。历史不支持批注文案未再现，整体交付目标仍Failed，新schema错误单独记录。未重试或拿源图导出冒充成品。

expansion1：原生16:9扩图阶段真实完成，实际下载PNG2240×1260 RGBA、完整解码、精确16:9，原商品与标签保留，但两侧背景可见接缝。后续在本轮新图重新定位加黑色48像素新品并导出单次请求77s未完成：两项编辑图片红叉，回复文字编辑和文档操作失败、未确认保存、无可交付最终PNG。页面仍无新品文字、源保持f3f9扩图版，无新业务在途。完整扩散Failed；原生扩图分支成功独立保留，不重试或冒充完整通过。

expansion2：独立无批注/画笔/引用/引导的1254²原图组合目标也失败：准备任务后第二准备/执行/保存红叉，终态schema invalid oneOf。页面保持唯一原源版，无16:9新图、无新品文字、无业务交付PNG，无在途图片处理。未重试，不将源图原生导出冒充结果。与原有批注场景分开保留，未据错误相同推断根因。

2026-11-25T12:07:45.010203+08:00 FWXC-606当前原/E1/E2：Failed/Failed/Failed；云效❌AI未通过，同步回读True。报告docs/defects/FWXC-606-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:20:04.531435+08:00 FWXC-668当前原/E1/E2：Passed/Not Run/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-668-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:27:52.491938+08:00 FWXC-668当前原/E1/E2：Passed/Passed/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-668-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:35:06.784687+08:00 FWXC-668本轮结束：original:Passed / expansion1:Passed / expansion2:Passed。预发/yabinc92、Chrome原生有头。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/668/final-result.json。

original：执行通过：原P1删除后空时间线/源文件保留已核；原P2在30s以已停止终态明确说明原视频和关联原声已不在当前时间线，无法调音量或导出，可先撤销删除再操作。空工程保持，无新/恢复片段或替代输出，正确拒绝不当作失败。P3实际调用撤销29s恢复原视频及原声0-20，刷新前原生Redo可用；刷新重开仍单视频+原声0-20、20秒，实际1280x720预览播放至13.184秒后暂停。未做声音质量听审或声称新导出。

expansion1：执行通过：独立新会话/新视频工程0-20视频原声基线；删除70s后核空。条件表达仅目标仍存在才设25%并导出，41s明确说明原视频和关联原声已不在当前时间线上，无法调整或导出，可先撤销删除再操作。空时间线保持，无恢复/重建/新增片段或替代输出。后续真实撤销50s恢复视频及原声各0-20，原生Redo可用，拒绝未污染成功编辑历史。原Passed/云效AI通过保持，不以正确拒绝终态已停止判失败。

expansion2：执行通过：第二独立新会话/新工程原20秒视频及原声，删除49s后空时间线确认。已删除目标降低6dB并保存导出请求29s明确说明原视频和关联原声不在时间线上，无法调整或导出，提示先撤销删除；空工程保持，无重导素材、恢复/新增片段或替代成片。后续真实Undo28s恢复原视频及原声0-20，原生Redo可用，未污染编辑历史。正确拒绝终态已停止按预期Passed，不做无效业务重试。

2026-11-25T12:35:06.900176+08:00 FWXC-668当前原/E1/E2：Passed/Passed/Passed；云效✅AI通过，同步回读True。报告docs/defects/FWXC-668-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:49:43.826642+08:00 FWXC-641当前原/E1/E2：Passed/Not Run/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-641-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:51:50.812711+08:00 FWXC-641当前原/E1/E2：Passed/Passed/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-641-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:54:19.290020+08:00 FWXC-641当前原/E1/E2：Passed/Passed/Passed；云效✅AI通过，同步回读True。报告docs/defects/FWXC-641-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T12:54:31.237666+08:00 FWXC-641本轮结束：original:Passed / expansion1:Passed / expansion2:Passed。预发/yabinc92、Chrome原生有头。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/641/final-result.json。

original：原附件显式播放4秒但videoWidth/Height为0；同一严格4秒ProRes MOV导入独立编辑器，出现短暂准备预览后时间线视频/原声0–4秒，关闭再重开无旧“页面暂时无法显示”。重开后实际点击预览播放，0.50–0.55秒现场显示与原源解码帧一致的人物和美国旗帜，工程预览恢复，原问题Passed。片尾黑屏不作为失败。未触发旧页面错误后的补救指令，不虚构错误。原MOV本地SHA256及120视频/63音频帧全解码已核，UI保留MOV文件名及独立原源；浏览器blob下载能力不支持，未审计服务端文件完整哈希，不能声称服务端字节级一致。

expansion1：独立会话仅回复初始化3.3秒后，空编辑器选择同一4秒ProRes原MOV一次，真实时间线视频/原声0–4秒。完整页面刷新，回到原会话并重开保存工程，未出现页面错误，实际播放0.83秒现场显示同一人物/旗帜，片段和MOV源名保留。无重新登记/生成/代理替换，服务端完整源文件哈希未审计。

expansion2：独立同源云端代理请求40秒完成，UI明确区别原MOV与新MP4。实际一次点击下载后文件已保存（工具download事件超时未重复点击）；实际文件349292B、4.000秒、1280×720 H264/AAC，PyAV完整解码120视频/63音频帧无异常。Chrome显式播放代理currentTime0.257秒、1280×720、paused=false；原MOV附件仍单独存在且不能解码视频。原源与代理未混称，服务端原MOV完整字节哈希未审计。

2026-11-25T12:56:38.931628+08:00 FWXC-613当前原/E1/E2：Blocked/Not Run/Not Run；云效已修复，同步回读False。报告docs/defects/FWXC-613-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:01:01.498491+08:00 FWXC-613当前原/E1/E2：Blocked/Failed/Not Run；云效已修复，同步回读False。报告docs/defects/FWXC-613-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:04:01.087725+08:00 FWXC-613当前原/E1/E2：Blocked/Failed/Failed；云效已修复，同步回读False。报告docs/defects/FWXC-613-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:04:19.035473+08:00 FWXC-613本轮结束：original:Blocked / expansion1:Failed / expansion2:Failed。预发/yabinc92、Chrome原生有头。云效实际回读：已修复；Blocked原验收不改状态。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/613/final-result.json。

original：严格原图登记/打开前置37秒明确未完成，无法创建独立图片工程。点击已上传原图附件也未出现编辑器。原两批注未建立，原完整组合指令未发，不能判定STALE_REVISION已修复或复现；只保留准备失败证据，不重试。

expansion1：直接附件组合108秒仅部分完成，只有一次生成图片，无后续去背景。实际下载PNG1024×1024 RGB、1260299B，无Alpha/0透明像素，全解码；画面左耳蓝星和左耳机SYNC76均可见，ACME/TEST保持，但完整灰背景仍在，未交付要求的真实透明成品。不重发或补做去背景冒充本请求完成。

expansion2：逆序独立组合先出现读取编辑器/准备任务/任务执行/保存更改，随后编辑图片阶段终态失败：Read editor_view_get and provide session_id: there is no unique live editor at this revision。未交付最终透明PNG，无法把准备阶段成功当完整通过；未点重试，不补生成。内部实际去背景文件未作为最终附件交付，其透明度/品牌保持未覆盖。

2026-11-25T13:06:32.838792+08:00 FWXC-634当前原/E1/E2：Blocked/Not Run/Not Run；云效已修复，同步回读False。报告docs/defects/FWXC-634-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:09:50.140003+08:00 FWXC-634当前原/E1/E2：Blocked/Failed/Not Run；云效已修复，同步回读False。报告docs/defects/FWXC-634-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:14:20.979162+08:00 FWXC-634当前原/E1/E2：Blocked/Failed/Failed；云效已修复，同步回读False。报告docs/defects/FWXC-634-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:14:34.499944+08:00 FWXC-634本轮结束：original:Blocked / expansion1:Failed / expansion2:Failed。预发/yabinc92、Chrome原生有头。云效实际回读：已修复；Blocked原验收不改状态。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/634/final-result.json。

original：原图登记成功，但40秒准备终态未完成，明确没有打开原版图片编辑器的执行记录。点击已登记原附件后无图片编辑器；视频编辑器只提供空白视频工程，未用它冒充图片批注入口。三批注前置未建立，原完整组合指令未发；原后阶段内容丢失是否修复未覆盖。

expansion1：直接附件组合119秒部分完成，只交付一个实际PNG而无后续透明阶段。下载1024² RGB、1260571B，全解码、无alpha/0透明像素；左耳蓝星、左耳机SYNC76、ACME/TEST均可见，灰背景仍在。完整透明交付失败，未发生可供比较的后阶段文件，不能说已验证旧后阶段丢内容被修复。未补做或重试本组合。

expansion2：独立两处修改103秒完成，实际下载1024²RGB核对蓝星/SYNC76/ACME/TEST；进入真实图片编辑器当前新版本804后原生移除背景一次，保存新09c版本，实际导出1024²RGBA695691B、alpha0像素732006，全解码。蓝星/SYNC76及TEST仍在，未回退到未修改原图，但ACME1616黑字像素中1354个alpha0、仅262仍可见，品牌不完整，轮廓及耳机空隙有残留。扩散品牌保护目标Failed；原生入口没有单独品牌保护参数，不能把本对照冒称严格三批注原场景失败或通过。

2026-11-25T13:14:57.209781+08:00 FWXC-653当前原/E1/E2：Blocked/Not Run/Not Run；云效已修复，同步回读False。报告docs/defects/FWXC-653-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:15:19.248712+08:00 FWXC-653当前原/E1/E2：Not Run/Not Run/Not Run；云效❌AI未通过，同步回读False。报告docs/defects/FWXC-653-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:25:11.511883+08:00 FWXC-609当前原/E1/E2：Passed/Not Run/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-609-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:27:14.869305+08:00 FWXC-609当前原/E1/E2：Passed/Passed/Not Run；云效✅AI通过，同步回读True。报告docs/defects/FWXC-609-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:29:08.270688+08:00 FWXC-609当前原/E1/E2：Passed/Passed/Passed；云效✅AI通过，同步回读True。报告docs/defects/FWXC-609-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:29:19.539061+08:00 FWXC-609本轮结束：original:Passed / expansion1:Passed / expansion2:Passed。预发/yabinc92、Chrome原生有头。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/609/final-result.json。

original：严格1254²香水原源独立工程，准备白底81fd及后续透明9ff1完成版（实际导出全解码），查看原版8c27无草稿。实际渲染SVG核定20/8px及(188.1,627)→(313.5,627)/(188.1,752.4)→(313.5,752.4)精确原两笔；画布tabindex0焦点CmdZ一次只撤掉8px第二笔，20px第一笔保持，符合当前意图撤销。CmdShiftZ恢复两笔；关闭重开清理本轮预览后原/白底/透明三完成历史均在，实际重导9ff1与准备时SHA逐字节相同。原问题未复现且当前区域撤销实际通过。预览期间UI隐藏历史面板，未声称直接审计服务端head；已核复原后三历史与透明文件保持。正式UI步骤0模型提交。

expansion1：独立新会话/独立1254²原图，无生成或完成旧历史。主擦除32px/12px两笔，画布CmdZ实际只撤第二笔，CmdShiftZ恢复；渲染SVG路径2→1→2。关闭重开清理两笔与待发送引用后，唯一原源8311历史保持，无模型编辑/导出提交。覆盖不同宽度的当前意图作用域，非严格原两完成历史替代。

expansion2：独立新会话单1254²原图，主擦除16源像素单笔；画布CmdZ后实际SVG无polyline（仅光标circle），CmdShiftZ恢复同一笔，路径1→0→1。关闭重开编辑器清理mask和待发送引用，唯一原版8eb8保持。正式UI0生成/修改请求，不继承其他会话完成历史。

2026-11-25T13:35:20.407044+08:00 FWXC-613当前原/E1/E2：Failed/Failed/Failed；云效❌AI未通过，同步回读True。报告docs/defects/FWXC-613-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:35:27.900288+08:00 FWXC-613本轮结束：original:Failed / expansion1:Failed / expansion2:Failed。预发/yabinc92、Chrome有头受支持扩展控制。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/613/final-result.json。

original：同一合法修复轮补齐独立原图和严格两批注后首次原完整提示词一次。原组合明确终态失败“请先完成当前绘制、输入或图片处理”；后阶段准备与最终导出红叉，未交付要求的透明组合成品。实际已保存部分8387版经UI导出PNG1024²RGBA、1665188B，alpha255全不透明/0透明像素，全解码；蓝星与SYNC76落在画面右耳/右耳机，原左侧批注位置实际DOM核定正确；ACME/TEST可见。组合验收Failed，未从UI确认旧STALE_REVISION错误码，不推根因；失败后只导出既有部分图作证据，不补生成/重试。此前准备Blocked保留在preconditionRecoveryHistory。

expansion1：直接附件组合108秒仅部分完成，只有一次生成图片，无后续去背景。实际下载PNG1024×1024 RGB、1260299B，无Alpha/0透明像素，全解码；画面左耳蓝星和左耳机SYNC76均可见，ACME/TEST保持，但完整灰背景仍在，未交付要求的真实透明成品。不重发或补做去背景冒充本请求完成。

expansion2：逆序独立组合先出现读取编辑器/准备任务/任务执行/保存更改，随后编辑图片阶段终态失败：Read editor_view_get and provide session_id: there is no unique live editor at this revision。未交付最终透明PNG，无法把准备阶段成功当完整通过；未点重试，不补生成。内部实际去背景文件未作为最终附件交付，其透明度/品牌保持未覆盖。

2026-11-25T13:41:33.396482+08:00 FWXC-634当前原/E1/E2：Failed/Failed/Failed；云效❌AI未通过，同步回读True。报告docs/defects/FWXC-634-retest-20261124-2200-monitor.md；固定脚本PLAN，正文/README只读。

2026-11-25T13:41:44.695144+08:00 FWXC-634本轮结束：original:Failed / expansion1:Failed / expansion2:Failed。预发/yabinc92、Chrome有头受支持扩展控制。云效同步证据见本例状态记录。本轮受理全部终态，无重试、评论、新单、附件或Git；固定脚本PLAN。完整证据reports/fixed-acceptance-20261125-104653/execution/634/final-result.json。

original：补齐同一原会话独立1024²原版及画面左耳/左耳机/品牌保留区三批注，原名称正文锚点均与历史核验，13:37官方精确Fixed后首次原提示词一次。组合明确失败“请先完成当前绘制、输入或图片处理”，未交付最终透明成品。既有部分b29版仅UI导出审计PNG1024²RGBA1696184B、alpha全255/0透明像素，全解码；蓝星落画面右耳、SYNC76在左耳机，ACME/TEST可见。原完整交付验收Failed，旧“去背景后丢已修改内容”具体分支因没有最终去背景文件未覆盖，不声称复现旧RGB回退根因。此前准备Blocked与已完成扩散均保留，未重试/补生成。

expansion1：直接附件组合119秒部分完成，只交付一个实际PNG而无后续透明阶段。下载1024² RGB、1260571B，全解码、无alpha/0透明像素；左耳蓝星、左耳机SYNC76、ACME/TEST均可见，灰背景仍在。完整透明交付失败，未发生可供比较的后阶段文件，不能说已验证旧后阶段丢内容被修复。未补做或重试本组合。

expansion2：独立两处修改103秒完成，实际下载1024²RGB核对蓝星/SYNC76/ACME/TEST；进入真实图片编辑器当前新版本804后原生移除背景一次，保存新09c版本，实际导出1024²RGBA695691B、alpha0像素732006，全解码。蓝星/SYNC76及TEST仍在，未回退到未修改原图，但ACME1616黑字像素中1354个alpha0、仅262仍可见，品牌不完整，轮廓及耳机空隙有残留。扩散品牌保护目标Failed；原生入口没有单独品牌保护参数，不能把本对照冒称严格三批注原场景失败或通过。

2026-11-25T13:44:08.068011+08:00 本次预发/yabinc92有头续跑结束：原4P/3F/1B；601/668/641/609 AI通过，606/613/634 AI未通过均官方回读；545原Blocked。扩散9P/7F。653首次业务前外部AI未通过0业务移出。官方574完整分页，精确Fixed7同版阻塞，新增0/pending0/inbox0/无在途。613/634通过UI选择媒体PNG补齐此前缺失前置，同轮原正式各一次，旧Blocked保留。报告docs/defects/fixed-acceptance-20261125-104653.md；机器汇总reports/fixed-acceptance-20261125-104653/final-summary.json。正文/README只读，固定脚本PLAN，持续监控保留。

2026-11-25T13:54:44.370179+08:00 用户更新剩余Fixed回归口径：新建独立会话重建当前业务基线，不要求找回旧会话/旧保存产物；业务实际通过且原问题未复现则AI通过，前置未覆盖仍据实。7项新会话重测已由源聊天独占启动，第二预发账号yabinc18@gmail.com获准；旧批次已结束不改历史。报告docs/defects/fixed-fresh-session-20261125-135211.md。

2026-11-25T14:05:09.030373+08:00 FWXC-545新会话原/E1/E2：Passed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-545-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:07:55.670567+08:00 FWXC-545新会话原/E1/E2：Passed/Passed/Not Run；云效✅AI通过、回读True。报告docs/defects/FWXC-545-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:10:44.378834+08:00 FWXC-545新会话原/E1/E2：Passed/Passed/Passed；云效✅AI通过、回读True。报告docs/defects/FWXC-545-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:13:29.187820+08:00 FWXC-274新会话原/E1/E2：Passed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-274-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:17:13.808731+08:00 FWXC-274新会话原/E1/E2：Passed/Passed/Failed；云效✅AI通过、回读True。报告docs/defects/FWXC-274-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:22:55.612510+08:00 FWXC-275新会话原/E1/E2：Passed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-275-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:27:20.410099+08:00 FWXC-275新会话原/E1/E2：Passed/Passed/Passed；云效✅AI通过、回读True。报告docs/defects/FWXC-275-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:30:58.034393+08:00 FWXC-237新会话原/E1/E2：Passed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-237-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:37:26.882763+08:00 FWXC-237新会话原/E1/E2：Passed/Passed/Passed；云效✅AI通过、回读True。报告docs/defects/FWXC-237-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T14:57:32.156672+08:00 FWXC-568新会话原/E1/E2：Failed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-568-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:07:59.683377+08:00 FWXC-568新会话原/E1/E2：Failed/Failed/Not Run；云效❌AI未通过、回读True。报告docs/defects/FWXC-568-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:09:09.346411+08:00 FWXC-568新会话原/E1/E2：Failed/Failed/Failed；云效❌AI未通过、回读True。报告docs/defects/FWXC-568-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:24:21.910846+08:00 FWXC-569新会话原/E1/E2：Failed/Not Run/Not Run；云效已修复、回读False。报告docs/defects/FWXC-569-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:24:39.353543+08:00 FWXC-569新会话原/E1/E2：Failed/Not Run/Not Run；云效❌AI未通过、回读True。报告docs/defects/FWXC-569-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:36:57.574559+08:00 FWXC-569新会话原/E1/E2：Failed/Failed/Not Run；云效❌AI未通过、回读True。报告docs/defects/FWXC-569-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:40:45.156276+08:00 FWXC-569新会话原/E1/E2：Failed/Failed/Failed；云效❌AI未通过、回读True。报告docs/defects/FWXC-569-fresh-session-20261125-135211.md，固定脚本PLAN。

2026-11-25T15:50:28.889927+08:00 新会话7项本轮：545/274/275/237原Passed、568/569原Failed，6项官方目标AI状态均回读。624独立U1视频20秒+两字幕、图片及文字历史/草稿已保存；正常退出U1，向获准yabinc18@gmail.com发送一次验证码，等待用户提供验证码，尚未实际U2登录，不判双账号验收通过。无在途业务，安全释放活动锁，保留3旧页及控制页765053824；不重建/重发。15:48官方576项完整分页，仅624精确Fixed，原描述/进入Fixed时间/附件元数据与本轮起始快照一致，无新增。详情reports/fixed-fresh-session-20261125-135211/checkpoint-summary.json。

2026-11-25T16:11:06.899614+08:00 FWXC-674用户点名新会话手动原回归Passed；Welcome已13.20–13.36→14.20–14.36且刷新保持，保护字幕/视频/原声未变；旧6配音保护未覆盖。官方✅AI通过回读确认；扩散待执行。报告docs/defects/FWXC-674-regression-20261125-1606.md，固定PLAN。

FWXC-674扩散一Passed：独立会话050048b0-79e5-4cbe-b692-dede252bad03，500毫秒后移13.70–13.86且刷新保持，保护对象不变；证据reports/FWXC-674-regression-20261125-1606/E1-refreshed-ui.txt。

2026-11-25T16:22:01.330213+08:00 FWXC-674新会话预发ego回归：原Passed、E1Passed、E2Blocked（实际字幕工程绝对时间子项Passed，媒体基线准备偏差/保护未覆盖）。原目标13.20–13.36→14.20–14.36且刷新保持；官方✅AI通过已回读。报告docs/defects/FWXC-674-regression-20261125-1606.md，固定PLAN。FWXC-731首次业务前官方GET已为❌AI未通过，外部评论24547373为另轮生产Edge原/扩散失败；本轮0业务不重复，不借用外部结果作为本轮实测。

2026-11-25T16:34:14.185452+08:00 FWXC-674 production follow-up: user choseyabinc18; egoTaskSpace64/p1 normal login requested one productionOTP, waiting user reply.0uploads/0business; all3scenariosNotRun. Exact original20s source fullydecoded, plan requires actual processedoutput and savededitableproject before formal timing test. Prior stagingresult not production proof. Reportdocs/defects/FWXC-674-production-20261125-162557.md;624stagingwait retained.

2026-11-25T16:54:53.324111+08:00 Productionyabinc18 verified; user requested newego space65. Prior sameaccount batchexport2/2 terminal+downloaded, remainingofflineonly. Freshconversation https://app.cinlink.ai/c/8960f2e1-5326-4b78-a0e7-b1d9a85bf03e submitted exactly1 original20s interview translation/dubbing preparation (Chinese+bilingual); realoutput/savededitableengine notyetconfirmed. OriginalFWXC674 formal request notyetsent; no retry.

2026-11-25T17:13+08:00 FWXC-674生产ego/yabinc18原回归执行通过：真实翻译配音产物对应20秒独立可编辑工程；Welcome13.20～13.36→14.20～14.36，刷新后核实，其他原/译字幕及实际9段配音保护保持。完成后即时视图旧值造成过早Failed记录已按刷新DOM纠正；误发AI未通过PUT被官方400拒绝未改状态，现官方✅AI通过只读回核。扩散待执行。报告docs/defects/FWXC-674-production-20261125-162557.md，固定PLAN。

2026-11-25T17:16+08:00 FWXC-674生产扩散一执行通过：自然语言撤销本次成功后移，Welcome回13.20～13.36且刷新保持，原/译字幕及9段配音保护对象与源基线相同。报告docs/defects/FWXC-674-production-20261125-162557.md，固定PLAN。

2026-11-25T17:16:31.975469+08:00 FWXC-674生产ego lite/yabinc18本轮结束：原Passed、自然语言撤销E1Passed、绝对时间E2Passed，逐项刷新核保存稿；20秒精确原访谈、实际9段配音/原声/其他字幕保护保持，旧6段布局不计覆盖。1次真实翻译配音准备+3次正式请求共4业务、1上传、0重试，无在途、释放活动锁。云效✅AI通过官方回读；曾因即时视图旧值过早误记Failed，错误AI未通过PUT被400拒绝未改状态，已按刷新真实DOM纠正并保留审计。报告docs/defects/FWXC-674-production-20261125-162557.md，机器final-summary.json；固定PLAN。624预发第二账号等待独立保留，不将本生产登录冒充624验收。
<!-- CREATOR-FIXED-PROD-REGRESSION-20261125 -->

2026-11-25 生产回归，陈亚宾创建且初始状态为「已修复」。共 32 条，12 通过、6 失败、12 阻塞、0 待执行、2 跳过。云效状态写入并回读 18 条。 [逐条结果与截图](defect-regressions/creator-chenyabin-fixed-production-20261125.md)。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261125 -->

<!-- ERYE199-NATIVE-PROD-20261125 -->

2026-11-25 用户确认，后续创建 CinLink 测试项目时，由 Codex 自行选择与用例匹配的测试素材。本轮从创建弹窗的文件夹拖入区添加了专用测试素材目录。常规视频工程先执行原生处理任务，再核验返回产物所对应的可编辑工程。 [本轮逐条结果与证据](cases/requirements/ERYE-199/results-native-production-20261125.md)

<!-- /ERYE199-NATIVE-PROD-20261125 -->

<!-- CREATOR-FIXED-PROD-REGRESSION-20261126 -->

2026-11-26 云效已修复缺陷回归，筛选陈亚宾创建的条目，按原场景环境执行。共 19 条，2 通过、1 失败、16 阻塞、0 待执行。云效状态写入并回读 3 条。 [逐条结果与截图](defect-regressions/creator-chenyabin-fixed-production-20261126.md)。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261126 -->

<!-- CREATOR-FIXED-PROD-REGRESSION-20261130 -->

2026-11-30 云效已修复缺陷回归，筛选陈亚宾创建的条目，按原场景环境执行。共 33 条，19 通过、4 失败、9 阻塞、0 待执行、1 跳过。云效状态写入并回读 21 条。 [逐条结果与截图](defect-regressions/creator-chenyabin-fixed-production-20261130.md)。

4 条未通过结果已补充至对应云效工单正文并嵌入截图。补盖时抹除原图划痕已独立提交 [FWXC-839](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3d7d0e46aec51ac732cf9d3c77)。

<!-- /CREATOR-FIXED-PROD-REGRESSION-20261130 -->

2026-11-25T18:03:55.280423+08:00 定时只读监控：官方581项完整分页，陈亚宾精确Fixed仅624同版待人工登录，指纹不变；新增/重新修复0，未合并inbox0，业务/浏览器/云效写入0。624现有预发账号切换断点保留，不重复提醒；674生产点名轮已完成不重放。报告docs/defects/fixed-monitor-20261125-180305.md，正文/README只读。

2026-11-25T21:58:30.653293+08:00 定时监控官方完整582项（200/200/182），陈亚宾精确Fixed仅624同版人工登录等待，修复与附件指纹不变。新增/重新修复/实质更新0，未合并inbox0，无在途；0浏览器/新业务/云效写入，保留624旧页与验证码断点，674已完成不重放。报告docs/defects/fixed-monitor-20261125-215750.md，正文/README只读，DONT_NOTIFY。

2026-11-25T18:02:16.987Z SSO20261126执行前Blocked：恢复窗口60已不在清单，只有59/65用户窗口；0业务提交，27例/129轮未执行。新账号回归缺陷编号未确认；旧017R2不重发。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261126.md，正文/README只读。

2026-11-26T02:05:58.116942+08:00 定时只读检查：官方完整582项（200/200/182），陈亚宾精确Fixed仅624同版既有登录等待，修复/附件指纹无变化；0新增/重新修复/实质更新，inbox0，无在途，0浏览器/业务/云效写入。保留624断点，674完成不重放。报告docs/defects/fixed-monitor-20261126-020522.md，正文/README只读，DONT_NOTIFY。

2026-11-26T05:57:34.694680+08:00 定时只读监控：官方完整582项（200/200/182），陈亚宾精确Fixed仅624同版既有登录等待，修复/附件指纹不变；0新增/重新修复/实质更新、inbox0，无在途，0浏览器/业务/云效写入。保留624断点，674完成不重放。报告docs/defects/fixed-monitor-20261126-055646.md，正文/README只读，DONT_NOTIFY。

2026-11-26T09:57:06.136614+08:00 定时只读监控：官方完整582项（200/200/182），陈亚宾精确Fixed仅624同版既有登录等待，修复/附件指纹不变；0新增/重新修复/实质更新、inbox0，无在途，0浏览器/业务/云效写入。保留624断点，674完成不重放。报告docs/defects/fixed-monitor-20261126-095652.md，正文/README只读，DONT_NOTIFY。

2026-11-26T13:59:53.318825+08:00 定时监控官方624完整分页，陈亚宾精确Fixed19；新18=首次8/重新修复10，前轮均非Fixed，指纹/原文/附件元数据/评论和旧记录已归档排队。Chrome4预发765053810实际login页，等待yabinc92人工登录；0业务/上传/云效写入，共享前置不计新实测失败。624旧第二账号待办保留，pending19，锁非活动/无在途。报告docs/defects/fixed-monitor-20261126-135654.md；正文/README只读。

2026-11-26T18:05:24.939294+08:00 官方只读监控完整627项（200/200/200/27），陈亚宾精确Fixed19项，修复/附件指纹均为已登记待办，0新增/重新修复/实质更新；保留18新轮+624旧等待，inbox0、无在途。人工登录尚未回复，本轮0浏览器/业务/云效写入，不重复提醒。报告docs/defects/fixed-monitor-20261126-180401.md，正文/README只读，DONT_NOTIFY。

2026-11-26T19:29:07.945408+08:00 用户最新指定当前回归改生产。Chrome3（同物理e9574bf8映射）专用标签765053914实际已登录yabinc18；此前674单项生产授权已结束，正在确认本批账号。官方完整629项、陈亚宾精确Fixed19、全部同队列指纹；18新轮+624旧等待保留。本轮0上传/项目/业务/云效写入，无在途/锁非活动。报告docs/defects/fixed-regression-production-20261126-192709.md，正文/README只读。

2026-11-26T22:06:41.203249+08:00 官方629完整分页，陈亚宾精确Fixed16。639/527外部AI通过、496外部AI未通过已官方GET核身份并在首次业务前移出，非本源聊天实测；待办16=15新轮+624旧等待。642/638/606/379新增外部回归评论和截图，描述/进入Fixed时间未变，非新修复轮，修复指纹保留。0新业务/浏览器/云效写入，无在途，生产账号确认仍待答不重问。报告docs/defects/fixed-monitor-20261126-220210.md，正文/README只读。

2026-11-27T01:58:04.266138+08:00 官方只读完整629项，陈亚宾精确Fixed16，修复/附件观察指纹与有效队列一致，无新增/重新修复/实质更新，inbox0。保留15新轮+624旧等待，生产账号确认仍待答、不重复提醒。0浏览器/业务/云效写入，无在途。报告docs/defects/fixed-monitor-20261127-015704.md，正文/README只读，DONT_NOTIFY。

2026-11-27T01:48:31.782Z SSO20261127执行前Blocked：只读窗口59/65、恢复窗口60仍不存在，等待此前恢复/账号确认，阻塞未变不重复提醒。最新27例/129轮、0提交，不借历史结果。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261127.md；正文/README只读，0云效/Git写入。

2026-11-27T17:57:04.431Z SSO20261128执行前Blocked：只读窗口59/65，恢复窗口60仍不存在，等待此前恢复/账号确认，阻塞未变不重复提醒。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261128.md；正文/README只读，0云效/Git写入。

2026-11-28T17:59:48.305Z SSO20261129执行前Blocked：窗口清单59/65均用户控制，恢复窗口60仍缺失，既有恢复/账号确认待答。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261129.md；正文/README只读，0云效/Git写入，DONT_NOTIFY。

2026-11-29T17:57:01.796Z SSO20261130执行前Blocked：窗口59/65均用户控制，恢复窗口60仍缺失，既有恢复/账号确认待答。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261130.md；正文/README只读，0云效/Git写入，DONT_NOTIFY。

2026-11-30 FWXC-333：生产原回归/E1/E2均Failed；用户授权15秒等效素材，视频误带独立BGM，原UI拖动人声未跟随；Agent扩散仍不能固定BGM。状态❌AI未通过及评论24645835（7图）官方回读通过。[报告](defects/FWXC-333-regression-prod-20261130.md)。当前会话040d6ac7-a5b3-45e4-a733-828bb7780e1e，无在途任务，不重复提交。

2026-11-30续跑：用户要求暂跳素材缺失的电商项626/628/630；全用户目录（排除Library等）、/tmp、挂载卷共275885文件，113同大小候选SHA复核仍未补齐，证据preparation/material-availability-expanded.json。FWXC-590双视频实例已成但分离关联原声A/B准备失败，原目标及扩散尚未执行，保持已修复；证据FWXC-590/result.json。下一项579原入口、原20秒视频和完整原提示词已唯一受理，会话12d0be3f-f9a1-4cb6-958b-e50f13cf6a19，待原任务回读，不能重复提交。

2026-11-30 FWXC-579：生产原场景及E1/E2执行通过，原附件20秒视频、原入口和完整原提示词；WAV实际音量线50%刷新保持，首句原文重新生成后新声0.16–2.48，扩散首句同义3.11秒、第二句隔离2.46秒，刷新保持，未声称逐字人工听审blob。官方✅AI通过及评论24647892（8图）均回读通过。[报告](defects/FWXC-579-regression-prod-20261130.md)。无在途任务，下一项495已修复门禁通过。

2026-11-30 12:30续跑断点：579原回归/E1/E2已通过，✅AI通过及评论24647892(8图)回读。495的125最小分支及两扩散已验UI通过，原实际导出音画裁头核验通过；013原生基线7整句/7声与原49词/6声不同，目标指令未发，待用户确认，不判整单通过；023未执行。[阶段报告](defects/FWXC-495-regression-prod-20261130.md)。246预发登录页阻塞，未提交业务。12:28:27官方全分页查询，原33候选仍精确已修复6条：653/624/590/575/495/246；626/630此时已由外部改状态，非本轮通过。用户要求暂跳缺素材电商项。无在途任务；当前已完成本轮原场景4 Passed(735/602/670/579)、2 Failed(508/333)，另653/590前置阻塞、797仅两扩散通过且原正式轮未发即外部AI通过；未计外部验收为本轮实测。

2026-11-30 continuation checkpoint: latest official full pagination13:40:13 has6 exact Fixed creator bugs.495 supplemental original013 prompt on current7sentence fixture failed subtitle source mapping: cue2 expected1.91-5.68, actual2.84-5.68, voice starts1.91; persists after reload. Actual20s artifact full decode passed, video0-18/fixedBGM0-20 correct. Strict49word and023 untested, overall status held; comment24650285 with6images verified.575 original49word fixture and exact6script reconstructed,6real WAVs generated natively,49cues/strike4.64-4.94 and6timeline windows verified. Linked dubbing record consistency synchronization failed; formal original/E1/E2 not sent; status held; comment24649903 with2images verified.624 stillFixed gate passed; logged out18 only to prepare originalU1=92, Google button did not navigate; dedicated tab765054068 now production email login92, OTP not yet sent. Original624 actual switch not tested.246 staging login still blocked. No business in flight; no retries or Git writes.

2026-11-30 FWXC-246 production override: original exactprompt plus real@, blank nonproject,415s completed; onpageChinese summary+CN/EN SRT+actual31.49s2560x1440MP4/full decode0,33/33watermark sampledframes. OriginalPassed, official Fixed->AIpassed verified06:22:16Z. SourceactualEnglish and prior approximately30s acceptance retained; original staging notcertified. E1 currentlyrunning4807cb50-ad8a-4e80-a512-93d973e1fff9, E2notrun. [Report](defects/FWXC-246-regression-prod-20261130.md).

2026-11-30 FWXC-246 production regression completed: original415s/E1 synonymous631s/E2 native30s shortcut454s allPassed. Three actual31.49s2560x1440 MP4s independently full audio/video decode0;99/99 sampled frames watermark; sixUTF8 SRTs verified (original8cue/highlight time; E1/E2 each15cue/source time). Original exactprompt and actual@ preserved, sourceEnglish historical difference retained, userselected production notstaging. OfficialFixed->AIpassed verified; finalcomment24652590 with9raw evidence images andbodyrefs verified, statusstillAIpassed. Three initial requests/three review confirmations/one read-only reload/zero business retries, no businessinflight; no newconfirmed defect fromthiscase. [Final report](defects/FWXC-246-regression-prod-20261130.md). Other bulk candidates and prior findings remain independently pending; noGit writes.

2026-11-30 FWXC-784用户点名生产回归：官方原描述/截图已回读，状态🤔AI提缺陷。Chrome3/tab765054092项目创建因目录未登记而禁用，已交接人工；原/E1/E2未执行、0业务/0云效写入。断点 reports/FWXC-784-production-20261130/progress.json；报告 docs/defects/FWXC-784-regression-prod-20261130.md。

2026-11-30 FWXC-784生产原回归（译文/双语）及E1十秒碰撞/E2换轨后平移均执行通过，真实新音轨身份、保护对象、撤销重做及刷新保存已核；两准备成片20.03秒全解码通过。官方评论24653418及6原始截图回读成功；AI提缺陷→AI通过被工作流HTTP400拒绝，云效保持AI提缺陷。ERYE199-141独立状态登记更新Passed，固定脚本仍PLAN，正文/README不写结果。2准备请求/0业务重试，无在途、无Git写入。[报告](defects/FWXC-784-regression-prod-20261130.md)。

2026-11-30 FWXC-783生产点名回归完成：原UI六轨18/18选中Delete报“原声片段的关联视频已变化”，刷新仍18/20秒，Failed；Agent清空扩散终态失败余12；双语实际五轨17/17同错Failed，完整双语六轨未覆盖。原译文独立会话非项目容器差异已明示，E2从今天项目新建，未借旧工程。云效评论24655883及6图回读；AI提缺陷→AI未通过被工作流400拒绝，状态保持。ERYE199-137独立状态登记Failed，固定脚本PLAN，正文/README只读。2准备+1扩散业务/0业务重试，无在途、无新缺陷/Git写入。[报告](defects/FWXC-783-regression-prod-20261130.md)。

2026-11-30 FWXC-781生产点名本轮结束：原Blocked（V/B/D的快捷键与Chrome原生剪切菜单均未建立剪切移除，原因未确认，半组/30秒粘贴候选及撤销重做未覆盖）；E1自然语言视频组30秒明确Failed；E2 BGM40秒要求联动其他轨，按原保护条件保持不变Cancelled/Blocked。独立项目会话T1六轨18、T2实际五轨17，完整双语六轨未覆盖；均刷新原位保持。官方评论24656686及6图回读，原验收Blocked保持AI提缺陷，0状态写入/新缺陷/Git；2准备+2扩散初始请求/1合法澄清/0业务重试，无在途。ERYE199-121独立状态Blocked，固定PLAN，正文/README只读。[报告](defects/FWXC-781-regression-prod-20261130.md)。

2026-11-30用户确认ERYE199-121移除当前剪切/粘贴步骤，改为拖动移动→撤销按钮→重做→刷新保持；v2定义/旧定义归档及registry已更新。生产复用今天本单工程，6已执行轮次+2扩散，40检查点通过；T1完整六轨Passed，T2已有五轨范围Passed但独立译声保护未覆盖，整例Blocked，不把缺范围算完整通过。官方评论24658366及6图回读，FWXC-781旧剪切历史/AI提缺陷保持；0模型请求/0业务重试/0Git，双语初始D缺失重建及两处加载态补核均留审计。报告 docs/cases/requirements/ERYE-199/results-121-v2-drag-undo-production-20261130.md；证据reports/ERYE199-121-v2-production-20261130。

2026-11-30 Chrome诊断：用户要求重新打开页面分析。Chrome3新中立页example.com（765054111）DOM、Tab原生AX及截图成功；同刻全局Chrome App AX也成功，但实际指向CinLink项目页/?project_id=a9443d38-2684-4a16-ae5c-175842b8ca88，与诊断Tab不是同页，确认目标错位现象。不能把过去单次原生URL拒绝泛化为整个Chrome永久不可用；旧拒绝的具体URL/规则仍未知，不重试被拒workspace页或绕过策略。后续仅使用明确目标标签页且遵守实时权限检查，不能混用全局原生窗口猜坐标。0配音业务/0权限改动，最新新配音工程补测尚未执行。诊断reports/chrome-control-diagnostic-20261130/result.json。

2026-11-30 ERYE199-121 v2新配音项目补测完成：项目a9443d38-2684-4a16-ae5c-175842b8ca88，会话fffd5ab5-29eb-4f8e-a4c6-c741af405fb7，原双语完整提示词200秒真实生成；五段中文配音/英文原声均独立，补D后六轨18。三方向移动/按钮撤销重做/刷新+两扩散25检查点全通过，五中文配音每节点保持。独立译声保护缺口已补齐，结合此前完整译文范围，现行v2状态Passed；旧五轨和Blocked历史保留。官方评论24658719及6图回读，FWXC-781旧剪切缺陷仍AI提缺陷，0状态写入。1新准备请求/0重试/0Agent移动，无在途，无Git。固定单一Chrome3标签页，未再出现原生窗口URL错位。报告 docs/cases/requirements/ERYE-199/results-121-v2-fresh-dubbing-production-20261130.md。

2026-11-30 FWXC-774生产有头Chrome回归完成：原画质增强/去口水词成品卡下载均Passed，两条无快捷入口的同义提示词扩散均Passed，4份H264/AAC MP4实际下载并完整解码0。F20原件20秒2560×1440；F60原件缺失经用户明确允许重建替代，Samantha代Zira，审核3口水词+3停顿对原3+6，两个清理成品44.76秒1280×720。4个初始请求/0业务重试，无在途。仅下载缺陷验收，不重判073/074全部功能与原声逐句质量，原状态和现行用例定义保留，新增专项结果指针。官方评论24659446及9图回读通过；AI提缺陷→AI通过仅1次PUT被HTTP400工作流限制，GET仍AI提缺陷，不伪造中间状态。无新缺陷/Git提交推送。报告docs/defects/FWXC-774-regression-prod-20261130.md，证据reports/FWXC-774-production-20261130。

2026-11-30 FWXC-772生产回归进行中：新会话a9995551-8b17-4927-aed4-bec2be138e35，10秒A1-3/B6-8基线完成。原拖放未确认触发，待人工拖放，不能判修复；扩散E1点击broken.srt的+明确错误Passed，E2零字节点+无提示新增空轨Failed（疑似既有591，待验收后查重）；恢复编辑RECOVER053保存刷新Passed，已恢复A与干净轨道。1准备请求/0业务重试/0云效写入，无在途。报告docs/defects/FWXC-772-regression-prod-20261130.md。

2026-11-30 FWXC-772最终本轮记录：用户要求Agent继续，第三次原生拖放仍无可确认解析触发，原路径Blocked，非产品确定失败/通过，不再等待人工。扩散broken卡+明确报错Passed；empty卡+无提示新增空轨Failed，官方回读既有FWXC-591（待设计）确认相同现象，不重复新建；RECOVER053保存刷新Passed，已恢复A/B干净工程。官方评论24661832及5原图回读，原缺陷AI提缺陷保持，0状态写入/新缺陷/Git，无在途。报告docs/defects/FWXC-772-regression-prod-20261130.md，证据reports/FWXC-772-production-20261130。

追加：用户再次要求Agent执行拖拽，已将broken.srt文件名区域拖至字幕轨中部，并用合法V10_original_subtitles.srt同目标拖拽对照。两者均无绑定表单、导入、错误或轨道变化；原A/B和10秒V保持。该对照不能确认工具已触发HTML拖放，也不能确定是产品问题，原路径仍Blocked。保存original-user-requested-drag及legal-srt-drag-control两组原图/DOM，0新增业务请求/状态写入。

2026-11-30 FWXC-771生产回归完成已执行范围：今天项目新会话7451165c-6e71-4608-93e5-2fb4388459df，工程V10双实例。基线准备分离无音视频和原声、4片段就绪，但明确未建立音画联动关联；严格原前置仍Blocked。3次实际裁剪（无确认选中原词71s、原生确认选中原词36s、选中同义38s）均A/原声0-3、B/原声5-10，2s源2/4s黑场/7s B源2及刷新保持，原音轨类型错误未复现；均在未关联前置下的已覆盖范围Passed，不判完整修复。首轮选择证据不足仅计无选中扩散，后续Undo恢复基线并原生AX确认A1/B0。官方评论24662531及9图回读，原AI提缺陷保持，0状态写入/新缺陷/Git；1准备+3不同条件请求，无业务重试/在途。报告docs/defects/FWXC-771-regression-prod-20261130.md，证据reports/FWXC-771-production-20261130。

2026-11-30 18:26已修复回归批次 FWXC-830：Failed；原添加字幕、不翻译/原文、原完整提示词执行55秒。仅字幕和内嵌原声的视频共2轨，无独立原声轨；刷新加载完全后保持。。官方评论24665173及7图回读，云效❌AI未通过。报告docs/defects/fixed-regression-20261130-182645-FWXC-830.md；总进度reports/fixed-regression-20261130-182645/progress.json。

2026-11-30 18:26已修复回归批次 FWXC-782：Passed；译文/双语原删除8变体40检查点Passed，原声误删及单边删除未复现；扩散D独立删除5检查Passed，Agent自然语言删除拒绝Failed，独立新偏差待全批查重。。官方评论24665283及9图回读，云效✅AI通过。报告docs/defects/fixed-regression-20261130-182645-FWXC-782.md；总进度reports/fixed-regression-20261130-182645/progress.json。

2026-11-30 18:26已修复回归批次 FWXC-694：Blocked；双语T2及两扩散无额外英文轨；原S1仅交付正确中文SRT，缺少本轮工程映射，严格轨道验收Blocked，保持已修复。。官方评论24666174及9图回读，云效已修复。报告docs/defects/fixed-regression-20261130-182645-FWXC-694.md；总进度reports/fixed-regression-20261130-182645/progress.json。

2026-11-30 18:26已修复回归批次 FWXC-653：Blocked；原跨文档问答正确，1000×666尺寸检查阻断编辑绑定；支持尺寸两扩散交付冷蓝群鸟通过，严格原路径Blocked。。官方评论24666565及11图回读，云效❌AI未通过。报告docs/defects/fixed-regression-20261130-182645-FWXC-653.md；总进度reports/fixed-regression-20261130-182645/progress.json。

2026-11-30 18:26批次收尾：7候选，实际4项1P/1F/2B；590、575、495执行前外部已改状态，3项NotCovered。19:35完整4页656条复查，陈亚宾已修复只余694（本轮原S1编辑轨道验收阻塞）。本轮只写830→AI未通过、782→AI通过。653外部已改AI未通过，本轮未写。4条原评论/36图回读；782E1查重后新提FWXC-844/4图并关联原单。无在途、无Git。报告docs/defects/fixed-regression-20261130-182645.md。

最终状态并发补充：782本轮AI通过后被外部更新为测试完成，最终七条官方GET已保存final-statuses；830未通过、782测试完成、694已修复、653未通过、590通过、575未通过、495通过。本轮不覆盖外部状态。

2026-11-30T18:01:02.733Z SSO20261201执行前Blocked：只读窗口59/114均用户控制，恢复窗口60仍缺失，既有恢复/账号确认待答。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261201.md；正文/README只读，0云效/Git写入，DONT_NOTIFY。

2026-12-01T17:57:13.087Z SSO20261202执行前Blocked：只读窗口59/114/116均用户控制，恢复窗口60仍缺失，既有恢复/账号确认待答。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261202.md；正文/README只读，0云效/Git写入，DONT_NOTIFY。

2026-12-02T17:56:29.774Z SSO20261203执行前Blocked：只读窗口59/114/116/126均用户控制，恢复窗口60仍缺失，既有恢复/账号确认待答。最新27例/129轮、0提交，原片完整解码0。报告docs/design-cases/multi-workflow/sso-nightly-prod-results-20261203.md；正文/README只读，0云效/Git写入，DONT_NOTIFY。

2026-12-03 用户确认SSO按工程状态续编，修订001～027基线口径及脚本误报判据。FWXC-842历史5轮原来源失败撤销，云效不是问题/修正正文及评论24742847已回读；非新执行、不补算完整Passed，020R4历史分支未覆盖保持。报告docs/defects/FWXC-842-project-baseline-reassessment-20261203.md。typecheck通过，cases491/0问题；README只读，无业务/Git写入。

2026-12-03T17:57:14.339Z SSO20261204：窗口恢复阻塞未变。计划27例/129轮，本日0业务提交，原片完整解码退出0。已同步2-sso计划的工程状态验收口径。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261204.md。

2026-12-04T18:00:31.298Z SSO20261205窗口阻塞未变，27例/129轮未执行，0业务提交，原片完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261205.md。

2026-12-05T18:04:48.828Z SSO20261206：窗口阻塞未变，27例/129轮未执行，0提交。原片1280×720，完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261206.md。

2026-12-06T18:05:35.403Z SSO20261207 窗口阻塞未变，27例/129轮未执行，0提交。原片1280×720，完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261207.md。

2026-12-07T18:04:06.772Z SSO20261208 窗口阻塞未变，27例/129轮未执行，0提交，原片完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261208.md。

2026-12-08T17:57:27.251Z SSO20261209 窗口阻塞未变，27例/129轮未执行，0提交，原片完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261209.md。

2026-12-09T18:04:42.072Z SSO20261210 窗口阻塞未变，27例/129轮未执行，0提交，原片完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261210.md。


2026-12-11T01:50:01.152Z SSO20261211 窗口阻塞未变，27例/129轮未执行，0提交，原片完整解码退出0。报告 docs/design-cases/multi-workflow/sso-nightly-prod-results-20261211.md。


2026-12-11 手动已修复回归批次184155：原/E1/E2全部完成FWXC-969，口播角色保留和缺参考提示均通过；云效状态/评论回执详见docs/defects/fixed-regression-20261211-184155-FWXC-969.md。当前继续979，无重复旧已受理业务，统一入口/用例正文只读。


2026-12-11 手动回归184155 FWXC-969：Passed；仅选口播时沿用角色并明确补参考，原/E1/E2通过。。官方评论24988605及6原图回读，状态✅AI通过。报告docs/defects/fixed-regression-20261211-184155-FWXC-969.md，总进度reports/fixed-regression-20261211-184155/progress.json。


2026-12-11 手动回归184155 FWXC-979：Passed；移除参考后保留口播角色，只要求补参考；选取顺序与反向移除两扩散通过。。官方评论24988406及9原图回读，状态✅AI通过。报告docs/defects/fixed-regression-20261211-184155-FWXC-979.md，总进度reports/fixed-regression-20261211-184155/progress.json。


2026-12-11 手动回归184155 FWXC-977：Failed；已明确拒绝并点名截断文件，发送待确认未复现；仅英文解码错误+重试，缺少原要求的重新上传/替换指引，三组均同。。官方评论24988995及7原图回读，状态❌AI未通过。报告docs/defects/fixed-regression-20261211-184155-FWXC-977.md，总进度reports/fixed-regression-20261211-184155/progress.json。


2026-12-11 手动回归184155 FWXC-604：Not Applicable；12月2日用户已取消补盖分支的单独推断说明要求，本缺陷验收点不再适用；无新业务提交，保持已修复。。官方评论24989098及0原图回读，状态已修复。报告docs/defects/fixed-regression-20261211-184155-FWXC-604.md，总进度reports/fixed-regression-20261211-184155/progress.json。


2026-12-14 regression continuation: current exact-fixed 6; 575/998 AI passed and 1016 AI failed verified from completed continuation evidence. No task in flight. User authorized equivalent materials for missing sources; 965/950 substitutes staged. CUA transport closed after initial read; 0 new business submissions / 0 cloud writes today. See docs/defects/fixed-regression-resume-20261214.md.
