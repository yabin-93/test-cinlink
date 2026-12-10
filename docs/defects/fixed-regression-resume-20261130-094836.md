# 回归续跑检查点 · 2026-11-30

已按用户“执行回归测试”通过官方OpenAPI完整分页核对636条缺陷（200/200/200/36）。项目已修复93条，创建者陈亚宾且状态精确已修复33条。与05:55候选集合相比新增0、移出0，逐项详情、附件和评论快照已保存。

原生Chrome支持工具现已可连接，原生产/预发页面均显示登录页。生产原批次沿用yabinc18等待用户登录；没有新建项目、上传或业务提交，没有云效状态/评论写入。不是本轮回归通过或失败，历史结果及各独立预发前置保持。首次业务前需再次读取当前云效状态；已非已修复的不新开轮，已受理历史任务不重发。后续按原场景及各两条扩散（既有明确范围例外除外）、原问题与新偏差分开判定和同步。

候选总数33不代表33条均未做过历史回归；当前每项为新轮资格快照，复用已有断点前需核对修复证据和历史。

[官方快照](../../reports/fixed-regression-resume-20261130-094836/cloud/snapshot.json) · [断点](../../reports/fixed-regression-resume-20261130-094836/progress.json)

## 登录恢复后的项目目录前置

用户已登录，Chrome工作台实际为生产yabinc18 Free，已核验。FWXC-653首次提交前官方GET仍已修复。填写新项目名后，页面必须绑定本地目录；支持的filechooser先后选择空测试目录和复制两份已授权图片的隔离目录，界面仍提示未添加文件夹、创建禁用。尚未创建项目/图片工程，0正式业务、0新云效写入。仅创建本地授权素材副本；原图未修改。此为目录选择/自动控制前置，不能算FWXC653复测失败；保留截图和DOM，等待用户手动选择目录、创建项目。

## Chrome重新连接后：目录已恢复，项目创建失败

用户回复已经打开后，旧Chrome4连接不可用，重新发现同一用户Chrome为5并恢复原tab765053933。支持的目录选择现已生效，项目弹窗显示project-folder及2文件，创建按钮启用。仅主动点击创建一次，页面终态提示“无法创建项目，请重试”。随后点击当时可见“关闭”未退出，而显示“正在读取文件夹／正在创建”，来源未核实，不据此宣称发生第二次有效创建，也不再次点击创建。本轮尚无图片准备/Agent请求受理，不改原缺陷状态；截图已保存。

## 现有项目检查及浏览器控制停止

仅一次读取已知旧专用项目URL，页面仍无项目，显示素材分析失败；切换项目菜单只有无项目，没有可复用工程。未点击分析重试或创建第二个项目。随后浏览器工具明确要求更新Google Chrome中的ChatGPT扩展；尝试交接原标签提示不属于当前session，手动接管没有成功。当前阻塞为项目工作台不可用及扩展连接恢复，原缺陷653/其他32项没有新业务验收，不套用通过或失败。33项资格快照保持，无云效写入。

## FWXC-653原场景及扩散执行结束

2026-11-30生产yabinc18在用户准备的test项目完成FWXC-653原场景及两条独立扩散：原场景D2问答和冷蓝PNG成功，D1 Failed to fetch致完整并行前置未认证，整体Blocked；E1/E2执行通过。5份实际PNG均下载/查看并完整校验。官方API评论24642980含6原始截图已回读，状态仍已修复，不伪报AI通过。新D1失败先记录待批次末查重。首轮33候选后复核有4项已非Fixed（821/820/817 AI通过、614 AI未通过），未开新业务，不计本聊天实测；原快照保留。现原快照仍Fixed29项，其中本项Blocked，其他28项继续逐项门禁。无在途任务、无业务重试、无Git提交推送。

[逐项报告](FWXC-653-regression-prod-20261130.md)。

## FWXC-735完成

FWXC-735原场景及两条独立扩散均执行通过，3份实际PNG已下载、查看和完整校验；官方API状态改✅AI通过并回读，评论24642911及6张原始截图已核对。FWXC-653仍Blocked（两扩散通过），保持已修复。初始33项中4项外部变更已跳过，当前本聊天完成2项：1通过、1阻塞；27项未开始，逐项重新核验状态。下一项FWXC-508门禁已确认已修复。无在途任务、业务重试或Git推送。

## FWXC-508完成

FWXC-508六类已选中形状改色仍未应用；原场景Failed，色域点击及新建粗矩形两扩散Failed。官方状态已改❌AI未通过并回读，评论24643021含7张现场截图已核对。FWXC-735原场景/两扩散通过，FWXC-653整体阻塞/两扩散通过。本聊天已结束3项：1通过、1失败、1阻塞；初始快照4项因外部状态变化跳过，26项未开始，继续逐项门禁。无在途任务和业务重试，无Git提交。

## 2026-11-30 10:51最新官方状态复核

原始33项中，当前精确已修复22项；本聊天已结束FWXC-735通过、FWXC-508失败、FWXC-653阻塞。9项开测前已由外部改变状态，跳过且不计本聊天实测：FWXC-821 已关闭, FWXC-820 已关闭, FWXC-817 ✅AI通过, FWXC-811 已关闭, FWXC-798 ❌AI未通过, FWXC-700 ✅AI通过, FWXC-685 ✅AI通过, FWXC-614 ❌AI未通过, FWXC-592 ✅AI通过。

剩余22项中653已测阻塞；602已受理原请求在途，其他20项尚未开始，状态仍需各项业务提交前再次核验。完整复核快照：`/Users/edy/Documents/cinlink-test/test-cinlink/reports/fixed-regression-resume-20261130-094836/eligibility-refresh-20261130-105052`。508本轮草稿已通过页面放弃，原图和历史仍在。

## FWXC-602结束

FWXC-602原场景429秒、同义扩散311秒完成，均实际交图且最终答复准确，原单✅AI通过；批注扩散实际交正确译图并显示图片生成完成，但遗漏要求的识读回答，独立扩散Failed待批次末查重。3份PNG下载、查看及完整解码/CRC通过，评论24644718与5图回读通过。本聊天结束4项：原验收2通过、1失败、1阻塞；8条扩散明细：653两通过、735两通过、508两失败、602一通过一失败，共5通过3失败。另9项外部状态已变跳过；20项尚未开测，继续逐项门禁。FWXC-333关联规则已获用户明确并写入规范。

## FWXC-670完成

FWXC-670原10批注/119字原指令、同义10批注、敏感5锚点子集均执行通过；3份实际PNG下载、查看与完整校验，10/10/5圆点完整，原截边未复现。原单✅AI通过，评论24645604含8图回读通过。当前本聊天原验收结束5项：3通过、1失败、1阻塞；797两扩散通过但正式原场景未执行，确认范围后已由外部改AI通过，避免重开不合范围新业务。333已获用户同意使用15秒等效素材及明确关联口径，最新门禁仍已修复，准备执行。


2026-11-30 FWXC-333：生产原回归/E1/E2均Failed；用户授权15秒等效素材，视频误带独立BGM，原UI拖动人声未跟随；Agent扩散仍不能固定BGM。状态❌AI未通过及评论24645835（7图）官方回读通过。[报告](defects/FWXC-333-regression-prod-20261130.md)。当前会话040d6ac7-a5b3-45e4-a733-828bb7780e1e，无在途任务，不重复提交。


2026-11-30续跑：用户要求暂跳素材缺失的电商项626/628/630；全用户目录（排除Library等）、/tmp、挂载卷共275885文件，113同大小候选SHA复核仍未补齐，证据preparation/material-availability-expanded.json。FWXC-590双视频实例已成但分离关联原声A/B准备失败，原目标及扩散尚未执行，保持已修复；证据FWXC-590/result.json。下一项579原入口、原20秒视频和完整原提示词已唯一受理，会话12d0be3f-f9a1-4cb6-958b-e50f13cf6a19，待原任务回读，不能重复提交。


2026-11-30 FWXC-579：生产原场景及E1/E2执行通过，原附件20秒视频、原入口和完整原提示词；WAV实际音量线50%刷新保持，首句原文重新生成后新声0.16–2.48，扩散首句同义3.11秒、第二句隔离2.46秒，刷新保持，未声称逐字人工听审blob。官方✅AI通过及评论24647892（8图）均回读通过。[报告](defects/FWXC-579-regression-prod-20261130.md)。无在途任务，下一项495已修复门禁通过。


2026-11-30 12:30续跑断点：579原回归/E1/E2已通过，✅AI通过及评论24647892(8图)回读。495的125最小分支及两扩散已验UI通过，原实际导出音画裁头核验通过；013原生基线7整句/7声与原49词/6声不同，目标指令未发，待用户确认，不判整单通过；023未执行。[阶段报告](defects/FWXC-495-regression-prod-20261130.md)。246预发登录页阻塞，未提交业务。12:28:27官方全分页查询，原33候选仍精确已修复6条：653/624/590/575/495/246；626/630此时已由外部改状态，非本轮通过。用户要求暂跳缺素材电商项。无在途任务；当前已完成本轮原场景4 Passed(735/602/670/579)、2 Failed(508/333)，另653/590前置阻塞、797仅两扩散通过且原正式轮未发即外部AI通过；未计外部验收为本轮实测。


2026-11-30 continuation checkpoint: latest official full pagination13:40:13 has6 exact Fixed creator bugs.495 supplemental original013 prompt on current7sentence fixture failed subtitle source mapping: cue2 expected1.91-5.68, actual2.84-5.68, voice starts1.91; persists after reload. Actual20s artifact full decode passed, video0-18/fixedBGM0-20 correct. Strict49word and023 untested, overall status held; comment24650285 with6images verified.575 original49word fixture and exact6script reconstructed,6real WAVs generated natively,49cues/strike4.64-4.94 and6timeline windows verified. Linked dubbing record consistency synchronization failed; formal original/E1/E2 not sent; status held; comment24649903 with2images verified.624 stillFixed gate passed; logged out18 only to prepare originalU1=92, Google button did not navigate; dedicated tab765054068 now production email login92, OTP not yet sent. Original624 actual switch not tested.246 staging login still blocked. No business in flight; no retries or Git writes.


2026-11-30 FWXC-246 production regression completed: original415s/E1 synonymous631s/E2 native30s shortcut454s allPassed. Three actual31.49s2560x1440 MP4s independently full audio/video decode0;99/99 sampled frames watermark; sixUTF8 SRTs verified (original8cue/highlight time; E1/E2 each15cue/source time). Original exactprompt and actual@ preserved, sourceEnglish historical difference retained, userselected production notstaging. OfficialFixed->AIpassed verified; finalcomment24652590 with9raw evidence images andbodyrefs verified, statusstillAIpassed. Three initial requests/three review confirmations/one read-only reload/zero business retries, no businessinflight; no newconfirmed defect fromthiscase. [Final report](defects/FWXC-246-regression-prod-20261130.md). Other bulk candidates and prior findings remain independently pending; noGit writes.
