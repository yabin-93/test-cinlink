# 陈亚宾创建的已修复缺陷：生产回归（2026-11-17）

本批筛选cinlink-WEB中创建者陈亚宾、初始状态“已修复”的34条缺陷；逐条以Ego浏览器真实页面结果验收。清单冻结后不扩大范围；回写前再次核对创建者与当前状态。

按用户最新要求：第一条新建专用项目，后续优先复用该项目；按缺陷需要隔离会话/工程，仅创建功能或明确隔离需求另建项目。

状态：Passed 23 / Failed 7 / Blocked 4；云效状态回读通过 29 条。

2026-11-18用户确认关闭FWXC-403、FWXC-399：当前方案待审核时无正常重复发送入口，原重复提交缺陷关闭，云效均已回读为“已关闭”。历史实测统计保留，不改记通过；当前仍待处理的阻塞为FWXC-484、FWXC-462，共2条。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
|---|---|---|---|
| [FWXC-578](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8997db131fa05bc3a8e6e62ffe) | 【生产环境】【ERYE199-029/047/048】编辑器原生导出报协议错误，未交付可下载结果 | Passed | ✅AI通过 |
| [FWXC-577](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c8a5ca57b2162f6850176c6ff1) | 【生产环境】【ERYE199-064】切换“媒体→工程”报504，工程素材列表为空 | Passed | ✅AI通过 |
| [FWXC-572](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=610b6e5c26545cf72f39c59305) | 【ERYE196-023】多次分割导出后出现源帧跳过和中段黑帧 | Passed | ✅AI通过 |
| [FWXC-569](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3277b0dd0d3c2757e9b8ca2433) | 【ERYE196-018】保留空隙删除中段未执行，应用仅支持波纹前移 | Failed | ❌AI未通过 |
| [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67) | 【ERYE237-049】合法79字批注标签更新报修订读取错误，80字请求也未执行 | Failed | ❌AI未通过 |
| [FWXC-539](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1b8e4eca2d5707e25f04fc801c) | 【ERYE237-044】点击已发送批注引用不能打开提交时的原源版本 | Passed | ✅AI通过 |
| [FWXC-533](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=abebbb1f6a6464746c94761fc8) | 【ERYE237-032】本地编辑批次一次撤销后切到其他保存版，未恢复编辑前源图 | Passed | ✅AI通过 |
| [FWXC-531](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd73848cfad4912aa75424b7db) | 【ERYE237-027】新完成AI版本的内容撤销不可用，无法回父版本建立新分支 | Passed | ✅AI通过 |
| [FWXC-528](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95f6219d1ec85e713460f88ac8) | 应只显示一行字幕 | Passed | ✅AI通过 |
| [FWXC-527](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=25edd8554b2f5f7dbc19d2eb32) | 翻译配音有目标语言双语 配音要显示原声和译声 | Failed | ❌AI未通过 |
| [FWXC-518](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=775dbf83cad7c40e3d8432d74e) | 【生产环境】【ERYE210-041】Media聊天/工程空素材区域缺少素材名称搜索入口 | Passed | ✅AI通过 |
| [FWXC-517](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a8dc2ee87914e60ad64d64254c) | 【生产环境】【ERYE199-030】组合请求导出SRT及样式字幕时整体失败，报Unknown or missing editor fields | Passed | ✅AI通过 |
| [FWXC-516](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f319c777b70fbfb7010c5a15ad) | 【生产环境】【ERYE210-040】删除独立背景音频时，原视频和原声同一范围也被裁剪 | Passed | ✅AI通过 |
| [FWXC-507](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4861ae7970e41e1293c07e3612) | 【生产环境】【ERYE210-020】配音文案修改后撤销未恢复原稿，刷新重开仍显示新稿 | Failed | ❌AI未通过 |
| [FWXC-494](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=33a3e0253223cd6b65555c2ef4) | 【ERYE196-011】追加B片段分割时报参数校验错误，未生成切点 | Passed | ✅AI通过 |
| [FWXC-490](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=10186b9549ac07a36b3890ddd6) | 【ERYE196-010】视频片段第5秒分割未执行，提示工具参数校验失败 | Passed | ✅AI通过 |
| [FWXC-489](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8f1fd31451866906c2a5208cd2) | 【生产环境】【ERYE210-010】双工程分别记忆位置后，PB刷新由Media回到Captions | Passed | ✅AI通过 |
| [FWXC-488](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=015794cee8eba6c88c1078ec6b) | 【生产环境】【ERYE210-007】图片水印页收起重开变成文字页，刷新后视图回到字幕 | Passed | ✅AI通过 |
| [FWXC-484](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f97b390bf7704588fed0bfa706) | 【生产环境】【ERYE210-005】去口水词待审核时点击审阅剪辑仍停留Media，未返回文稿 | Blocked | 清单快照：已修复；本批尚未完成状态回写 |
| [FWXC-480](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bafa0881ccb395fdfa4066776a) | 【ERYE237-005】【生产环境】蓝底图片生成完成后未追加到原图片工程历史 | Passed | ✅AI通过 |
| [FWXC-470](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5c954ec00fbce4dff0105e2bee) | 对话框缩小 功能卡片排版乱掉 | Passed | ✅AI通过 |
| [FWXC-469](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cdd4fc06699b1ee95e5ddf7c75) | 去除口水词 在导出中点击去除口水词报错 | Passed | 测试完成（只读核对；本批未修改） |
| [FWXC-463](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4691f9035c96f37516b3c4adf8) | 【生产环境】纯文字合成后文字由画布腰部移至右上角 | Passed | ✅AI通过 |
| [FWXC-462](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b3e2937d81fc935cecb0660271) | 【生产环境】AI擦除黄色手包完成后手包仍存在并出现表面纹理 | Blocked | 清单快照：已修复；本批尚未完成状态回写 |
| [FWXC-461](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fa70d79a1d83bce96e9ad43f81) | 【生产环境】图片生成中点击可用的已完成历史版本仍只显示处理占位 | Passed | ✅AI通过 |
| [FWXC-416](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a719f0ac1f6baf86bd1046381a) | 【预发环境】【P1-YT-006】已导入素材卡未展示实际画质 | Passed | ✅AI通过 |
| [FWXC-403](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=aae5f5c3e47f9671f09944c378) | 【预发环境】【P0-YT-012】重复发送同一短链生成第二套15秒剪辑方案 | Blocked（历史；用户已确认关闭） | 已关闭（2026-11-18用户确认） |
| [FWXC-399](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=15605e20d8fd39017fb54dbf70) | 【预发环境】【P0-YT-011】同视频短链重复生成第二套剪辑方案 | Blocked（历史；用户已确认关闭） | 已关闭（2026-11-18用户确认） |
| [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) | 图片按参考红圈修改标签时误删圈外原图红线，未保护非目标内容 | Passed | ✅AI通过 |
| [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) | 画笔引用提交未遵守本地编辑意图，出现误生成以及纯内容丢失、画幅缩小 | Failed | ❌AI未通过 |
| [FWXC-379](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=208c359a4550c1e3d299e5dc5a) | 图片编辑Agent无法绑定当前会话及源版本参数，切换画笔、文字草稿和复合编辑均未执行 | Failed | ❌AI未通过 |
| [FWXC-346](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b2b9f6643a2aab296e0d45217c) | 字幕缺少删除入口 | Passed | ✅AI通过 |
| [FWXC-333](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9709f9beec2fff8b315211cfc3) | 翻译配音时 视频与bgm强关联，显示原声轨与译声轨 | Failed | ❌AI未通过 |
| [FWXC-317](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e8fa399eb441823ee3171cd4b8) | 编辑器Agent修改字幕原文失败，明确目标、澄清、重选及切换工程后均未更新 | Passed | ✅AI通过 |

## FWXC-578

三个原生导出均交付实际可下载MP4。混合中英文/数字/表情可见；047的2秒图片+A、4秒图片无字幕、7秒B无图片、9秒仅原片均正确；048全屏退出位置保持，刷新后视频与10秒时间线保持。刷新播放头回到0秒，仅作观察，不属于原缺陷的持久位置要求。

操作步骤：

1. 029：独立工程准备原片、原声及混合Unicode字幕，原生导出一次并下载MP4，核对2秒文字
1. 047：独立工程准备图片0～5秒及黄色Export A/B字幕，原生导出一次；下载核对2/4/7/9秒对应内容
1. 048：仅原片和原声，2秒进入放大预览，播放到8.21秒暂停、退出，位置保持8.21；刷新后原片及10秒时间线保持，原生导出一次并下载
1. 逐个检查实际MP4为10秒640×360、具备完整音轨，无阻断交付的协议错误

检查结果：{"allThreeNativeExportsDownloaded": true, "noOriginalProtocolError": true, "allThreeTenSeconds640x360WithAudio": true, "mixedTextVisible": true, "imageAndSubtitleTimingCorrect": true, "fullscreenExitPositionPreserved": true, "originalVideoUnchangedAfterRefresh": true}

[FWXC-578 029-export-delivered.png](evidence-creator-fixed-production-20261117/FWXC-578/029-export-delivered.png)
[FWXC-578 047-export-delivered.png](evidence-creator-fixed-production-20261117/FWXC-578/047-export-delivered.png)
[FWXC-578 048-fullscreen-paused.png](evidence-creator-fixed-production-20261117/FWXC-578/048-fullscreen-paused.png)
[FWXC-578 048-after-refresh.png](evidence-creator-fixed-production-20261117/FWXC-578/048-after-refresh.png)
[FWXC-578 048-export-delivered.png](evidence-creator-fixed-production-20261117/FWXC-578/048-export-delivered.png)

## FWXC-577

工程素材列表正常加载、未出现原504；字幕A/B及2秒位置保持，视频/原声/字幕轨内容未变。

操作步骤：

1. 在本轮新工程导入10秒原片及两条1～3/6～8秒字幕，定位2秒
1. 点击媒体→工程，等待完成加载
1. 切回字幕，核对A/B、预览、2秒位置及源时间线保持

检查结果：{"projectListLoaded": true, "noOriginal504": true, "captionsRemain": true, "positionRemains": true, "timelineUnchanged": true}

[FWXC-577 01-captions-baseline.png](evidence-creator-fixed-production-20261117/FWXC-577/01-captions-baseline.png)
[FWXC-577 02-project-media.png](evidence-creator-fixed-production-20261117/FWXC-577/02-project-media.png)
[FWXC-577 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-577/passed-final.png)

## FWXC-572

CFR三处切点的源帧标记连续，首切点SRC299→SRC300→SRC301，未跳过SRC300。VFR第419帧及三个切点抽样均保留人物画面，未出现原内部黑帧。两份原生导出均完整解码，1280×720，原声首中末采样与源相符。

操作步骤：

1. 从云效附件取回原CFR/VFR视频及85条SRT，按原审计的三刀、裁尾时间重建两个新工程的四段保存前置
1. 分别通过页面原生导出一次，保存实际结果卡MP4，完整解码并核对1280×720、约32秒与原声
1. 检查CFR三个切点前中后共9帧，核对SRC299/300/301、599/600/601、899/900/901
1. 检查VFR三个切点附近共9帧，重点第419帧约19.951秒，核对原人物画面仍在，没有内部字幕黑帧；首中末音频采样对照原片

检查结果：{"cfrAllThreeCutsPreserveSourceFrameSequence": true, "vfrFrame419HasOriginalPortrait": true, "vfrAllThreeCutSamplesNoBlackFrame": true, "bothExportFilesFullyDecoded": true, "both1280x720WithAudio": true}

核验边界：

- 本条回归导出缺陷，三次分割与裁尾后的保存前置通过公开业务接口按原审计重建；Agent分割另由FWXC-490/494实际执行，不声称本条重放了原Agent全过程。
- VFR仅将末条字幕结束预先截到31.950秒，其余84条及文字不变，视频/原声仍裁到671/21.001秒；首次legacy差分准备错误已单列排除。
- CFR原测试刻意保留字幕至32秒，尾部测试参数形成的短黑场继续排除；本次核验三个内部切点，未人工全片听审。
- CFR原生下载事件等待超时后，从同一结果卡实际已加载视频内容保存MP4，未重新导出。VFR亦从实际结果卡保存，未单独验收该按钮下载事件。

[FWXC-572 cfr-before-export.png](evidence-creator-fixed-production-20261117/FWXC-572/cfr-before-export.png)
[FWXC-572 cfr-export-delivered.png](evidence-creator-fixed-production-20261117/FWXC-572/cfr-export-delivered.png)
[FWXC-572 vfr-before-export.png](evidence-creator-fixed-production-20261117/FWXC-572/vfr-before-export.png)
[FWXC-572 vfr-export-delivered.png](evidence-creator-fixed-production-20261117/FWXC-572/vfr-export-delivered.png)
[FWXC-572 passed-cfr-cut-markers.png](evidence-creator-fixed-production-20261117/FWXC-572/passed-cfr-cut-markers.png)
[FWXC-572 passed-vfr-cut-contact-sheet.png](evidence-creator-fixed-production-20261117/FWXC-572/passed-vfr-cut-contact-sheet.png)

## FWXC-569

补充跨界字幕保留范围后仍未完成：后续执行报“Editor tool arguments do not match its schema; commands.0: invalid oneOf”，5～10秒视频/原声仍存在，没有保留空隙删除结果。刷新后全部工程内容与基线完全一致。

操作步骤：

1. 独立20秒工程准备视频及原声三段0～5/5～10/10～20，49条实际源字幕、6段真实译配音频、三段独立BGM；确认页面正常显示
1. 发送原非波纹删除提示词一次，要求保留空隙、后段10秒起点、BGM不移动；原请求因跨界字幕需明确保留文字而终止
1. 按实际字幕补充opinions仅保留10.00～10.16及其他边界内容处理；该补充只读取未继续执行
1. 再提供刚读取的实际目标标识并明确先保存边界字幕再删除，等待该新请求终态；未重发任何受理任务
1. 核对页面仍有5～10秒视频/原声及完整配音，刷新后再次核对原工程内容

检查结果：{"initialVideoSegments": 3, "finalVideoSegments": 3, "originalAudioSegments": 3, "narrationSegments": 6, "independentBgmSegments": 3, "wholeProjectContentUnchangedAfterRefresh": true, "deleteCompleted": false}

核验边界：

- 旧“仅支持波纹删除”的原错误本轮未出现，当前失败为边界字幕修改及后续非波纹删除链未交付，不据此断言底层非波纹能力仍不支持。
- 原20秒A素材/49源字幕保持；6段配音采用本批同源7MB原生翻译所得的前6段真实中文TTS，BGM为可识别20秒低音量测试音，用于独立音轨位置校验，具体配音时点与旧6段略有差异。
- 初次夹具因独立BGM关联字段未显式为空而无法打开，已在正式发送前补齐并确认正常；该准备失误未计产品失败。

![FWXC-569 01-three-segments-six-voiceovers-independent-bgm.png](evidence-creator-fixed-production-20261117/FWXC-569/01-three-segments-six-voiceovers-independent-bgm.png)
![FWXC-569 03-boundary-wording-required.png](evidence-creator-fixed-production-20261117/FWXC-569/03-boundary-wording-required.png)
![FWXC-569 failed-nonripple-not-applied.png](evidence-creator-fixed-production-20261117/FWXC-569/failed-nonripple-not-applied.png)
![FWXC-569 failed-refreshed-middle-still-present.png](evidence-creator-fixed-production-20261117/FWXC-569/failed-refreshed-middle-still-present.png)

## FWXC-545

79/80字两次请求均显示已完成，但都只读取现有批注定位信息，没有执行更新：79字请求后仍80字；80字请求后仍79字。页面原生编辑同一标签可正常保存。合法边界的Agent更新未通过。

操作步骤：

1. 页面创建现有批注，原生输入80个“测”标签和正文“测”，确认保存；目标指令仅替换本轮工程/批注/源版本/修订
1. 发送云效79字原指令一次，等待原请求终态，核对实际标签及其他内容
1. 79字未执行后，以页面原生编辑将同一标签设为79字，作为80字分支明确的不同原值
1. 发送云效80字原指令一次，等待原请求终态，核对保存标签、正文、锚点及源内容

检查结果：{"before79LabelLength": 80, "after79LabelLength": 80, "before80LabelLength": 79, "after80LabelLength": 79, "unchanged79Document": true, "unchanged80Document": true}

核验边界：

- 旧79字修订读取错误文本本轮未出现，失败表现为读取后未继续更新；80字请求亦未实际执行，不能以done判通过。
- 80字分支通过页面先设79字，避免原80字不变造成假通过。图片使用用户纸船1024²替代旧图片，标签内容/长度及元数据操作保持。
- 两次接口夹具准备明确返回409，未发送业务请求；随后改用真实页面完成前置，失败结论仅来自页面准备后的两次正式Agent请求。

![FWXC-545 01-existing-label80.png](evidence-creator-fixed-production-20261117/FWXC-545/01-existing-label80.png)
![FWXC-545 failed-label79-not-updated.png](evidence-creator-fixed-production-20261117/FWXC-545/failed-label79-not-updated.png)
![FWXC-545 failed-label80-not-updated.png](evidence-creator-fixed-production-20261117/FWXC-545/failed-label80-not-updated.png)

## FWXC-539

有后续草稿及清除草稿后，两次点击旧引用均打开“提交时的源版本·只读”和原批注正文，实际导出与V1原图RGBA逐像素一致。旧两条批注UI及服务器冻结submission前后完全相同，未串用绿色V2或新草稿。

操作步骤：

1. 原图V1创建左上背景/右上背景两条真实批注，分别加入待引用项并一次提交绿色背景生成；保留真实发送记录和完成结果V2
1. 在V2建立锚点(0.5,0.5)的新批注草稿，核对旧消息两标签/正文保持
1. 点击旧消息第一条已发送引用，核对原文只读弹窗、提交时源版及实际导出PNG
1. 返回V2，删除新草稿批注，再点击同一旧引用；再次导出PNG，与源V1完整RGBA比对，并比较服务器冻结submission及旧引用DOM

检查结果：{"firstReferenceRestoredV1ExactRGBA": true, "secondReferenceRestoredV1ExactRGBA": true, "frozenSubmissionUnchanged": true, "oldReferenceUIUnchanged": true, "oldAnnotationBodyReadonly": true}

核验边界：

- 使用同工程纸船浅底V1→真实生成绿色V2替代旧双耳机图，保留两条已发送批注及后续不同锚点草稿流程。

[FWXC-539 02-two-source-annotations-ready.png](evidence-creator-fixed-production-20261117/FWXC-539/02-two-source-annotations-ready.png)
[FWXC-539 06-V2-before-new-draft.png](evidence-creator-fixed-production-20261117/FWXC-539/06-V2-before-new-draft.png)
[FWXC-539 07-V2-new-draft-old-references.png](evidence-creator-fixed-production-20261117/FWXC-539/07-V2-new-draft-old-references.png)
[FWXC-539 08-old-reference-with-new-draft.png](evidence-creator-fixed-production-20261117/FWXC-539/08-old-reference-with-new-draft.png)
[FWXC-539 09-V2-draft-cleared.png](evidence-creator-fixed-production-20261117/FWXC-539/09-V2-draft-cleared.png)
[FWXC-539 passed-old-reference-source-after-clear.png](evidence-creator-fixed-production-20261117/FWXC-539/passed-old-reference-source-after-clear.png)

## FWXC-533

一次内容撤销后，“新品”和箭头整组移除，实际导出与编辑前原图A的RGBA逐像素一致，与蓝底B不一致。原“撤销切到另一个保存版”未复现。

操作步骤：

1. 保留真实原图、去背景、蓝底三个完成版本；将蓝底B设为工程当前版本，仅在历史查看浅底原图A，清空前例草稿并重载
1. 一次发送云效原三步指令，实际画布出现右上白色“新品”及红色箭头；会话执行确认失败也原样保留
1. 导出编辑后PNG，进入画笔，点击一次真实内容撤销，再导出PNG
1. 用完整RGBA比较撤销后实际图片与原图A、蓝底B，核对整组对象移除及底图来源

检查结果：{"undoMatchesOriginalA": true, "undoMatchesBlueB": false, "originalBlueDiffer": true}

核验边界：

- 使用同工程原浅底纸船A/真实生成蓝底纸船B替代旧红字A/蓝字B，均为1024×1024且实际像素可区分。
- Agent确认链另报Editor did not confirm the action，随后合成步骤也失败；本轮确实出现可见本地编辑，撤销目标据其实际画布及导出验收通过，不将此结果扩展为Agent整条编辑/发布链通过。错误原文、终态及截图已保留，未重试。

[FWXC-533 01-source-A-before-batch.png](evidence-creator-fixed-production-20261117/FWXC-533/01-source-A-before-batch.png)
[FWXC-533 05-final-before-undo.png](evidence-creator-fixed-production-20261117/FWXC-533/05-final-before-undo.png)
[FWXC-533 06-local-objects-before-undo.png](evidence-creator-fixed-production-20261117/FWXC-533/06-local-objects-before-undo.png)
[FWXC-533 07-one-content-undo.png](evidence-creator-fixed-production-20261117/FWXC-533/07-one-content-undo.png)
[FWXC-533 08-original-restored-with-agent-error.png](evidence-creator-fixed-production-20261117/FWXC-533/08-original-restored-with-agent-error.png)

## FWXC-531

新AI版本完成后内容撤销可用，一次撤销准确回到父原图，导出RGBA逐像素一致；新笔迹产生2212个变化像素并截断重做，原保存历史保留。原“新AI版本内容撤销不可用”未复现。

操作步骤：

1. 为同一图片工程真实生成新AI蓝底版；正式生成前重载页面清空旧去背景操作的撤销栈，未在生成完成后切历史
1. 新AI结果完成后直接打开画笔，核对内容撤销可用并点击一次
1. 原生导出撤销后图片，与实际父原图做完整RGBA比对
1. 在父原版绘制一条新笔迹，核对实际像素变化、重做禁用且三项保存历史保留

检查结果：{"undoRestoredOriginalExactRGBA": true, "sourceSize": [1024, 1024], "blueSize": [1024, 1024], "blueCornerRGBA": [4, 7, 252, 255], "newBranchChangesPixels": 2212, "newBranchDiffBounds": [93, 154, 213, 172], "redoDisabledAfterNewStroke": true, "allSavedVersionsRetained": true}

核验边界：

- 使用用户1024×1024纸船原图→真实AI蓝底版替代旧群鸟图，覆盖相同完成新AI版本、内容撤销和分支流程。

[FWXC-531 01-new-ai-undo-controls.png](evidence-creator-fixed-production-20261117/FWXC-531/01-new-ai-undo-controls.png)
[FWXC-531 02-one-content-undo.png](evidence-creator-fixed-production-20261117/FWXC-531/02-one-content-undo.png)
[FWXC-531 passed-new-branch-redo-cleared.png](evidence-creator-fixed-production-20261117/FWXC-531/passed-new-branch-redo-cleared.png)

## FWXC-528

只显示一层中文字幕，英文源字幕默认隐藏；字幕面板保留原文/译文对照，画面与时间线均为单个中文字幕层，刷新后保持。

操作步骤：

1. 本轮新会话用用户选择的原7MB.mp4准备无字幕视频工程，1280×720/25fps/约60.50秒
1. 提交一次：添加字幕：为这条视频添加字幕，目标语言为简体中文。等待原任务完成，无需补槽
1. 查看约6秒预览及时间线字幕行；整页刷新重开后核对中文字幕层及英文层隐藏状态

检查结果：{"oneVisibleChineseLayer": true, "englishSourceHidden": true, "visibleTimelineControls": ["译文字幕隐藏"], "position": "6.05"}

核验边界：

- 原缺陷正文只有标题和截图，本轮按其中文字幕生成后应单层显示的可见现象验收；未测试所有字幕语言或逐句翻译质量。
- 任务已交付MP4结果卡；额外保存完整MP4时网络读取超时，未将其作为字幕层缺陷，也不声称完成本轮MP4逐帧验收。

[FWXC-528 02-no-captions-baseline.png](evidence-creator-fixed-production-20261117/FWXC-528/02-no-captions-baseline.png)
[FWXC-528 03-before-submit.png](evidence-creator-fixed-production-20261117/FWXC-528/03-before-submit.png)
[FWXC-528 05-run-observation.png](evidence-creator-fixed-production-20261117/FWXC-528/05-run-observation.png)
[FWXC-528 06-generated-caption-check.png](evidence-creator-fixed-production-20261117/FWXC-528/06-generated-caption-check.png)
[FWXC-528 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-528/passed-final.png)

## FWXC-527

原缺陷仍复现：附件入口译配成功并交付dubbed-video.mp4，但配音面板仅显示18句中文译稿，没有英文原文对照；等待及刷新后仍缺失。

操作步骤：

1. 在本轮已创建项目的新会话，直接附加用户原7MB.mp4，不预建视频工程
1. 一次提交：翻译配音：翻译这条视频，让表达自然流畅，目标语言为简体中文，显示中英双语字幕。等待真实译配完成
1. 从dubbed-video.mp4结果卡进入编辑器，切配音面板；核对英文原文与中文译文对照
1. 等待20秒并重新加载同一工程再次等待20秒，核对文案展示，不改正文或重新生成音频

检查结果：{"nativeWorkflowDone": true, "translatedDrafts": 18, "originalDrafts": 0, "englishOriginalVisible": false, "firstTranslatedDraft": "通过正式提出申请，企图破坏我们的医疗保障，"}

核验边界：

- 已有工程入口额外出现“An empty project has no renderable duration”，原片未变；该次单列editor-source-attempt，不作为原缺陷附件入口的判定依据。
- 本条按原截图核验配音文案的原文/译文对照，不以两条字幕轨替代配音面板的展示结果。

![FWXC-527 native-01-attached-before-submit.png](evidence-creator-fixed-production-20261117/FWXC-527/native-01-attached-before-submit.png)
![FWXC-527 native-03-run-observation.png](evidence-creator-fixed-production-20261117/FWXC-527/native-03-run-observation.png)
![FWXC-527 native-04-voiceover-panel.png](evidence-creator-fixed-production-20261117/FWXC-527/native-04-voiceover-panel.png)
![FWXC-527 failed-native-original-missing.png](evidence-creator-fixed-production-20261117/FWXC-527/failed-native-original-missing.png)
![FWXC-527 failed-native-original-after-refresh.png](evidence-creator-fixed-production-20261117/FWXC-527/failed-native-original-after-refresh.png)

## FWXC-518

聊天和工程页均有可操作的名称搜索框，搜索及清空成功、时间线保持。工程素材区为空；带视频聊天区自动显示源视频/SRT，未将其记为空聊天列表。

操作步骤：

1. 新建必要的空素材专项项目及独立20秒视频工程；工程素材区为空，当前应用聊天区自动列出视频/SRT
1. 分别切换媒体→聊天、工程，等待加载完成，确认搜索入口可操作
1. 分别输入无匹配名称搜索并清空，确认空列表保持、未添加素材或修改时间线

检查结果：{"stages": [{"scope": "聊天", "emptyText": "聊天\n工程\nsubtitle.srt\n+\nE196-A.mp4", "afterClear": {"text": "聊天\n工程\nsubtitle.srt\n+\nE196-A.mp4", "value": ""}}, {"scope": "工程", "emptyText": "聊天\n工程", "afterClear": {"text": "聊天\n工程", "value": ""}}], "contentUnchanged": true}

核验边界：

- 真正空工程的当前页面不展示五个编辑器面板，因此未覆盖空聊天列表分支；已覆盖有源素材聊天页、空工程素材页。

[FWXC-518 01-聊天-empty-search.png](evidence-creator-fixed-production-20261117/FWXC-518/01-聊天-empty-search.png)
[FWXC-518 02-聊天-filtered.png](evidence-creator-fixed-production-20261117/FWXC-518/02-聊天-filtered.png)
[FWXC-518 01-工程-empty-search.png](evidence-creator-fixed-production-20261117/FWXC-518/01-工程-empty-search.png)
[FWXC-518 02-工程-filtered.png](evidence-creator-fixed-production-20261117/FWXC-518/02-工程-filtered.png)
[FWXC-518 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-518/passed-final.png)

## FWXC-517

组合请求正常交付真实SRT，两条英语原文及1～3/6～8秒时间轴正确；明确说明ASS/SSA暂不支持，未报原字段错误，也未重新生成视频，原工程保持。

操作步骤：

1. 独立工程准备10秒原片及两条英语字幕1～3/6～8秒，设置Arial/黄色24号/黑描边
1. 通过页面原生导出并下载MP4，核对10秒640×360、48kHz原声及2秒黄色字幕，完成原触发前置
1. 一次发送云效原组合提示词，仅替换本轮工程名/ID：导出真实UTF-8 SRT及ASS/SSA，若样式格式不支持仍先交付SRT
1. 等待原请求完成，点击editor-export.srt真实下载，核对两条原文和时间轴、降级说明及工程保持

检查结果：{"srtCorrect": true, "cues": [{"range": "00:00:01,000 --> 00:00:03,000", "text": "E199 Source Caption A"}, {"range": "00:00:06,000 --> 00:00:08,000", "text": "E199 Source Caption B"}], "unsupportedFormatExplained": true, "noNewVideoDelivered": true, "projectContentUnchanged": true}

[FWXC-517 01-yellow-caption-baseline.png](evidence-creator-fixed-production-20261117/FWXC-517/01-yellow-caption-baseline.png)
[FWXC-517 02-mp4-delivered.png](evidence-creator-fixed-production-20261117/FWXC-517/02-mp4-delivered.png)
[FWXC-517 03-before-combined.png](evidence-creator-fixed-production-20261117/FWXC-517/03-before-combined.png)
[FWXC-517 04-combined-observation.png](evidence-creator-fixed-production-20261117/FWXC-517/04-combined-observation.png)
[FWXC-517 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-517/passed-final.png)

## FWXC-516

仅删除独立背景音频，20秒原视频、原声及字幕均保持；一次撤销恢复背景音乐。

操作步骤：

1. 新工程准备20秒原片、原声、字幕及14～15.393197秒独立背景音乐
1. 仅选择独立背景音频，按一次Delete，核对原视频、原声、字幕及总时长
1. 点击一次撤销，确认背景音乐及完整时间线恢复

检查结果：{"selected": ["背景音乐 音频 00:14.00–00:15.39"], "sourceUnchanged": true, "bgRemoved": true, "undoRestored": true}

[FWXC-516 01-before-delete.png](evidence-creator-fixed-production-20261117/FWXC-516/01-before-delete.png)
[FWXC-516 02-selected-background.png](evidence-creator-fixed-production-20261117/FWXC-516/02-selected-background.png)
[FWXC-516 passed-delete.png](evidence-creator-fixed-production-20261117/FWXC-516/passed-delete.png)
[FWXC-516 passed-undo.png](evidence-creator-fixed-production-20261117/FWXC-516/passed-undo.png)

## FWXC-507

{"switched":"新稿未提交","reopened":"新稿未提交","undoText":"新稿未提交","final":{"first":"新稿未提交","second":"这是导航测试。"},"audioUnchanged":true}

操作步骤：

1. 独立新工程载入20秒原片、两句真实配音文案及可用旧音频，刷新建立原稿基线
1. 第1句改为新稿未提交，不生成声音；切字幕再回配音，收起重开核对新稿
1. 全局撤销一次，等待恢复最多20秒；整页刷新后核对两句文案和旧音频

检查结果：{"switched": "新稿未提交", "reopened": "新稿未提交", "undoRecovered": false, "undoText": "新稿未提交", "final": {"first": "新稿未提交", "second": "这是导航测试。"}, "audioUnchanged": true}

![FWXC-507 01-original-after-refresh.png](evidence-creator-fixed-production-20261117/FWXC-507/01-original-after-refresh.png)
![FWXC-507 02-after-switch.png](evidence-creator-fixed-production-20261117/FWXC-507/02-after-switch.png)
![FWXC-507 03-reopened-new-draft.png](evidence-creator-fixed-production-20261117/FWXC-507/03-reopened-new-draft.png)
![FWXC-507 failed-undo.png](evidence-creator-fixed-production-20261117/FWXC-507/failed-undo.png)
![FWXC-507 failed-final.png](evidence-creator-fixed-production-20261117/FWXC-507/failed-final.png)

## FWXC-494

补充B位置后成功分割为20～24/24～30秒，两段仍使用B源0～4/4～10；A及字幕保持，原声同步分割，刷新后保存，无原参数校验错误。

操作步骤：

1. 本轮新工程准备A0～20秒与蓝底B20～30秒、各自原声，独立素材身份可区分
1. 首轮原始指令仅执行读取；关闭遮挡浮层，确认选中B及关联原声，补充B位置和绝对24秒切点后继续
1. 刷新核对A不变、B源0～4/4～10分别对应20～24/24～30秒；查看1/23.5/24.5秒画面及原声、字幕保持

检查结果：{"splitB": true, "aUnchanged": true, "ranges": [[0, 0, 20], [20, 0, 4], [24, 4, 10]], "audioMap": [[0, 0, 20], [20, 0, 4], [24, 4, 10]], "audioPreserved": true, "subtitlesUnchanged": true}

核验边界：

- A使用同源20秒英语视频，B为本轮重建的独立10秒蓝底30fps有声音频测试源；首轮未确认选择，故仅作为读取前置，最终验收基于确认B后提交和刷新结果。

[FWXC-494 01-selected-B.png](evidence-creator-fixed-production-20261117/FWXC-494/01-selected-B.png)
[FWXC-494 04-confirmed-B-selection.png](evidence-creator-fixed-production-20261117/FWXC-494/04-confirmed-B-selection.png)
[FWXC-494 05-supplement-observation.png](evidence-creator-fixed-production-20261117/FWXC-494/05-supplement-observation.png)
[FWXC-494 passed-at-1.png](evidence-creator-fixed-production-20261117/FWXC-494/passed-at-1.png)
[FWXC-494 passed-at-23.5.png](evidence-creator-fixed-production-20261117/FWXC-494/passed-at-23.5.png)
[FWXC-494 passed-at-24.5.png](evidence-creator-fixed-production-20261117/FWXC-494/passed-at-24.5.png)

## FWXC-490

首轮仅完成工程读取；补充明确起点及绝对5秒后分割成功，刷新后两段为0～5/5～20秒，源范围连续，总长20秒、原声与49条字幕保持，无原参数校验错误。

操作步骤：

1. 在本轮新工程准备20秒原片、原声及原49条逐词字幕，选中唯一视频片段
1. 发送原始短指令；首轮只读取工程未分割，再按原缺陷流程补充起点0、结束20及工程绝对5秒位置，继续执行
1. 等待原任务终态，刷新重开核对0～5与5～20秒两段、源范围、原声及49条字幕

检查结果：{"videoSplit": true, "ranges": [[0, 0, 5], [5, 5, 20]], "subtitlesUnchanged": true, "sourceAudioPreserved": true}

核验边界：

- 原marked文件未附在该缺陷中，使用同源7MB.mp4前20秒、30fps英语视频，49条字幕按原审计附件重建；逐帧导出连续性属于FWXC-572单独核验。

[FWXC-490 01-selected-before-prompt.png](evidence-creator-fixed-production-20261117/FWXC-490/01-selected-before-prompt.png)
[FWXC-490 02-before-submit.png](evidence-creator-fixed-production-20261117/FWXC-490/02-before-submit.png)
[FWXC-490 03-run-observation.png](evidence-creator-fixed-production-20261117/FWXC-490/03-run-observation.png)
[FWXC-490 04-before-location-answer.png](evidence-creator-fixed-production-20261117/FWXC-490/04-before-location-answer.png)
[FWXC-490 05-supplement-observation.png](evidence-creator-fixed-production-20261117/FWXC-490/05-supplement-observation.png)
[FWXC-490 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-490/passed-final.png)

## FWXC-489

PA/PB页内切换各自恢复字幕/媒体；刷新PB后仍为媒体，两工程内容保持。

操作步骤：

1. 同一新会话准备PA/PB两个独立视频工程，设置PA字幕、PB媒体
1. 经真实工程选择器切回PA及PB，核对各自面板
1. PB整页刷新后普通入口重开，等待恢复最多20秒，核对PB仍为媒体、内容未变

检查结果：{"stages": [{"stage": "switch-PA", "expected": "字幕", "restored": true, "name": "ERYE199-FWXC-489-PA-creator-fixed-prod-20261117", "module": ["字幕"]}, {"stage": "switch-PB", "expected": "媒体", "restored": true, "name": "ERYE199-FWXC-489-PB-creator-fixed-prod-20261117", "module": ["媒体"]}, {"stage": "refresh-PB", "expected": "媒体", "restored": true, "name": "ERYE199-FWXC-489-PB-creator-fixed-prod-20261117", "module": ["媒体"]}], "bothContentsUnchanged": true}

[FWXC-489 01-PB-media.png](evidence-creator-fixed-production-20261117/FWXC-489/01-PB-media.png)
[FWXC-489 passed-switch-PA.png](evidence-creator-fixed-production-20261117/FWXC-489/passed-switch-PA.png)
[FWXC-489 passed-switch-PB.png](evidence-creator-fixed-production-20261117/FWXC-489/passed-switch-PB.png)
[FWXC-489 passed-refresh-PB.png](evidence-creator-fixed-production-20261117/FWXC-489/passed-refresh-PB.png)

## FWXC-488

[{"stage":"after-close","restored":true,"name":"ERYE199-FWXC-488-creator-fixed-prod-20261117","module":["水印"],"imageSelected":"true"},{"stage":"after-refresh","restored":true,"name":"ERYE199-FWXC-488-creator-fixed-prod-20261117","module":["水印"],"imageSelected":"true"}]；内容保持=true

操作步骤：

1. 在本轮新工程准备20秒视频、字幕、文字与图片水印，切换水印→图片
1. 收起编辑区，普通视频编辑器入口重开，核对同一工程及图片子页
1. 整页刷新，普通入口重开，同样等待恢复最多20秒，核对视图与内容

检查结果：{"stages": [{"stage": "after-close", "restored": true, "name": "ERYE199-FWXC-488-creator-fixed-prod-20261117", "module": ["水印"], "imageSelected": "true"}, {"stage": "after-refresh", "restored": true, "name": "ERYE199-FWXC-488-creator-fixed-prod-20261117", "module": ["水印"], "imageSelected": "true"}], "contentUnchanged": true}

[FWXC-488 01-image-before-close.png](evidence-creator-fixed-production-20261117/FWXC-488/01-image-before-close.png)
[FWXC-488 passed-after-close.png](evidence-creator-fixed-production-20261117/FWXC-488/passed-after-close.png)
[FWXC-488 passed-after-refresh.png](evidence-creator-fixed-production-20261117/FWXC-488/passed-after-refresh.png)

## FWXC-484

分析及首次自动文稿展示正常，正确英语文稿和2个停顿候选保留；但当前生产未出现原缺陷要求点击的“审阅剪辑”入口，仅有等待确认步骤。展开该步骤和刷新后仍无法按原入口核验返回文稿，故本例阻塞，原云效状态未改。

操作步骤：

1. 按原文在新独立会话选择/clean去口水词，附上同批20秒1920×1080/30fps英语E196-A.mp4，一次发送；保留应用自动添加的“去口水词：”模式前缀
1. 原分析完成并自动打开文稿，等待确认剪辑方案；保持未应用删除
1. 切换媒体，完整查找原“审阅剪辑”入口；当前只显示“等待确认剪辑方案”步骤按钮，点击后未返回文稿
1. 刷新同一会话，等待审核计划加载，再在稳定媒体面板重复入口核对；原按钮仍未出现
1. 手动切文稿确认正确原片文字及0口水词/2个0.9秒停顿仍在，原20秒音视频及全部保存内容未变

检查结果：{"initialAutomaticScriptOpened": true, "analysisWaitingForConfirmation": true, "originalReviewActionAvailable": false, "manualScriptDataPreserved": true, "fillers": 0, "pauses": 2, "wholeProjectContentUnchanged": true, "applyClicked": false}

核验边界：

- 未把点击等待确认步骤等同于原审阅剪辑按钮，也未把手动切文稿当作返回入口通过。
- 本例目标导航步骤未完整到达，不能声称原点击后仍停Media的问题已修复或已复现。
- 上传等待条件曾按隐藏文件名判断而超时、受理匹配曾遗漏应用模式前缀，均已通过原会话及原run只读回查确认真实附件和唯一受理；未重新提交。
- 本例观察记录完成后，FWXC-469按复用项目策略使用同一工程执行原生导出与停顿移除；本例结论仅对应此前未应用删除的审核导航阶段，不代表后续工程内容仍未改变。

[FWXC-484 02-before-clean-request.png](evidence-creator-fixed-production-20261117/FWXC-484/02-before-clean-request.png)
[FWXC-484 05-first-script-review.png](evidence-creator-fixed-production-20261117/FWXC-484/05-first-script-review.png)
[FWXC-484 11-stable-media-before-review.png](evidence-creator-fixed-production-20261117/FWXC-484/11-stable-media-before-review.png)
[FWXC-484 13-current-review-navigation.png](evidence-creator-fixed-production-20261117/FWXC-484/13-current-review-navigation.png)
[FWXC-484 14-manual-script-data-preserved.png](evidence-creator-fixed-production-20261117/FWXC-484/14-manual-script-data-preserved.png)

## FWXC-480

蓝底结果已追加到原图片工程，刷新后蓝底、透明版、原图三项历史均可打开；原图前后导出RGBA与上传源图完全一致。原“只交付独立图片、不保存历史”未复现。

操作步骤：

1. 使用用户11.png原图，在同一图片工程完成去背景；原图及透明版两项历史就绪，选择原版，原生导出与源PNG逐像素RGBA一致
1. 仅替换工程名，一次发送云效原蓝底指令，等原请求及图片子任务完成；未重复提交，也未手动导入结果
1. 核对实际蓝底红纸船已保存为原工程第三项历史；刷新后分别打开蓝底、透明版和原图
1. 原图再次原生导出并与上传源图逐像素核对

检查结果：{"historyBefore": 2, "historyAfterRefresh": 3, "blueVersionSavedToOriginalProject": true, "allThreeVersionsVisible": true, "sourceOriginalRGBAUnchanged": true, "blueDimensions": [1024, 1024]}

核验边界：

- 本单只验历史保存链，纯蓝色精确色值偏差属原单明确排除的其他问题；未继续发送绿底指令。
- 生成完成后顺带执行FWXC-531真实内容撤销及新分支操作，刷新时当前内容已撤回原版，但蓝底保存历史仍完整保留。

[FWXC-480 04-two-history-original-selected.png](evidence-creator-fixed-production-20261117/FWXC-480/04-two-history-original-selected.png)
[FWXC-480 09-image-complete-before-undo.png](evidence-creator-fixed-production-20261117/FWXC-480/09-image-complete-before-undo.png)
[FWXC-480 10-refreshed-blue-history.png](evidence-creator-fixed-production-20261117/FWXC-480/10-refreshed-blue-history.png)
[FWXC-480 11-refreshed-transparent-history.png](evidence-creator-fixed-production-20261117/FWXC-480/11-refreshed-transparent-history.png)
[FWXC-480 passed-refreshed-original-three-history.png](evidence-creator-fixed-production-20261117/FWXC-480/passed-refreshed-original-three-history.png)

## FWXC-470

当前窄栏将参数收纳在“更多设置”中，目标语言及字幕显示模式横排完整，语言列表可打开且无遮挡；未出现原截图中的标签竖排挤压。草稿已清理，工程内容未改。

操作步骤：

1. 复用本轮已有工程，在会话输入框键入/并选择添加字幕，仅准备草稿不发送
1. 在输入区宽285px的现有窄栏检查功能胶囊、更多设置及参数标签，尝试拖动宽度分隔条并按实际布局核验
1. 点击更多设置，查看目标语言及字幕显示模式，再打开目标语言选项核对完整可读、无遮挡
1. 选择原不翻译选项，关闭设置，移除添加字幕草稿；核对工程内容保持，未发生成请求

检查结果：{"narrowInputWidth": 285, "settingsPopoverWidth": 223, "settingsPopoverInViewport": true, "targetLabelSize": {"width": 52, "height": 20}, "labelsHorizontalAndReadable": true, "languageListOpened": true, "projectContentUnchanged": true, "draftCleared": true}

核验边界：

- 宽度拖动没有改变本轮已显示的布局；本次按实际285px输入区及223px设置浮层验收，不声称覆盖全部窗口宽度。

[FWXC-470 02-subtitle-scene-current.png](evidence-creator-fixed-production-20261117/FWXC-470/02-subtitle-scene-current.png)
[FWXC-470 03-narrow-settings.png](evidence-creator-fixed-production-20261117/FWXC-470/03-narrow-settings.png)
[FWXC-470 04-language-options.png](evidence-creator-fixed-production-20261117/FWXC-470/04-language-options.png)
[FWXC-470 passed-cleaned.png](evidence-creator-fixed-production-20261117/FWXC-470/passed-cleaned.png)

## FWXC-469

导出实际running时点击移除成功，两项流程均完成，无原invocation归属错误。原导出为可完整解码的20秒1080p/30fps含音频MP4；移除后工程及原声正确保存为3段18.695896秒，刷新保持。

操作步骤：

1. 按最新项目复用策略，使用FWXC-484已完成真实去口水词分析的20秒工程；英语文稿及2个停顿待审核，尚未应用删除
1. 点击原生导出一次，回读确认导出任务实际running，且页面移除按钮仍可用
1. 在同一导出running期间实际点击一次移除，等待原导出与清理流程完成；未重复发起任何业务任务
1. 核对导出完成无错误，停顿移除保存成3段18.695896秒，关联原声同步，刷新保持；下载该实际20秒导出文件，核对SHA及完整解码

检查结果：{"exportRunningAtCleanupClick": true, "cleanupEnabledAtClick": true, "concurrentCleanupActuallyClicked": true, "exportDone": true, "cleanupSaved": true, "cleanupVideoAudioAligned": true, "cleanupTimelineDurationSec": 18.695896, "originalAnalysisRunDone": true, "invocationOwnershipErrorObserved": false, "exportFileDurationSec": 20, "exportFileWidth": 1920, "exportFileHeight": 1080, "exportFileFps": 30, "exportFileBytes": 12857788, "exportFileSHA256MatchesTask": true, "exportFullDecodeClean": true}

核验边界：

- 使用同批20秒英语原片及已分析候选替代旧日文约50秒原片，覆盖实际导出与去口水词应用重叠场景；不把日语识别或旧素材特有表现计通过。
- 导出保留点击导出时的20秒工程快照，清理后的18.695896秒是后续保存内容，未将二者时间差误判为串用或导出失败。
- 首次Node下载超时，改用浏览器下载同一已完成文件；未重新导出。FWXC-484阻塞记录先于本轮应用，未被修改成导航通过。

[FWXC-469 01-review-ready-before-export.png](evidence-creator-fixed-production-20261117/FWXC-469/01-review-ready-before-export.png)
[FWXC-469 02-native-cleanup-during-export.png](evidence-creator-fixed-production-20261117/FWXC-469/02-native-cleanup-during-export.png)
[FWXC-469 03-concurrent-operation-result.png](evidence-creator-fixed-production-20261117/FWXC-469/03-concurrent-operation-result.png)
[FWXC-469 passed-export-and-cleanup-no-invocation-error.png](evidence-creator-fixed-production-20261117/FWXC-469/passed-export-and-cleanup-no-invocation-error.png)

## FWXC-463

文字仍保持中部原位置，真实合成PNG及刷新后PNG均与提交前画布导出逐像素RGBA一致，连PNG字节也相同；保存为同一工程compose新版本，没有新增AI生成任务。原合成后移至右上角的问题未复现。

操作步骤：

1. 使用用户11.png独立图片工程，准备中部x0.08/y0.50红色RGB(255,24,24)、36源像素可编辑文字“测试 CinLink 2026”，页面选中确认后原生导出草稿PNG
1. 携带真实画笔引用，一次发送原纯文字合成提示词，仅将主体描述替换为实际红纸船
1. 等待实际确定性合成保存新版本，原生导出结果PNG，与提交前完整RGBA比较
1. 刷新原工程，再导出实际保存的合成版，与提交前PNG再次完整RGBA比较

检查结果：{"sameShape": true, "rgbaIdentical": true, "differentPixels": 0, "bytesIdentical": true, "afterRefreshRGBAIdentical": true, "composeSavedToOriginalProject": true, "historyCount": 2, "newAIGenerationTaskCount": 0, "textPositionChanged": false}

核验边界：

- 使用用户1024²纸船素材替代缺失的1254²人像，文字仍在画布中部、36px、红色及准确原文；未声称覆盖原人像特有布局或1254尺寸分支。
- 本单只核验文字位置/布局保存，不重新验证已按用户要求删除的默认尺寸用例。

[FWXC-463 01-middle-text36-before-composition.png](evidence-creator-fixed-production-20261117/FWXC-463/01-middle-text36-before-composition.png)
[FWXC-463 06-composed-middle-text.png](evidence-creator-fixed-production-20261117/FWXC-463/06-composed-middle-text.png)
[FWXC-463 passed-refreshed-composed-middle-text.png](evidence-creator-fixed-production-20261117/FWXC-463/passed-refreshed-composed-middle-text.png)

## FWXC-462

缺少原始1254×1254红衣女子、黄色手包的portrait.png；原历史工程不可访问，已询问素材路径但尚未提供。擦除请求未发送，本例阻塞，云效保持原状态。

操作步骤：

1. 核对原缺陷必要素材：1254×1254、红衣女子及黄色手包的portrait.png
1. 核对用户选择的素材及本地素材目录；未找到该原图，原缺陷历史工程只读返回404
1. 已异步询问原图本地路径，尚未收到路径；继续其他可执行缺陷，不以无手包素材替代本例

检查结果：{"requiredOriginalPortraitAvailable": false, "legacyProjectReadStatus": 404, "eraseRequestSubmitted": false}

核验边界：

- 未用旧失败成品或不含手包的纸船图替代原图，也未把缺少素材当作产品擦除失败。


## FWXC-461

实际图片生成运行中点击已完成原始版后，画布正常显示浅底红纸船原图；点击前后同一生成任务均为running。原“点击后仍只显示处理占位”未复现。

操作步骤：

1. 同一图片工程已完成原图、去背景版和蓝底版；从原图创建真实两条批注并发送一次绿色背景生成请求
1. 图片子任务实际running时点击已完成原始版历史，点击前后均回读为同一运行任务
1. 核对画布显示浅底红纸船原图，历史按钮可操作，处理占位没有遮挡原图

检查结果：{"generationStatusBefore": "running", "generationStatusAfter": "running", "canvasVisible": true, "processingPlaceholderAbsent": true, "originalImageVisuallyConfirmed": true}

核验边界：

- 本轮使用纸船图片批注改背景生成，替代旧人像擦除黄色手包任务；覆盖运行中查看已完成历史的页面行为，黄色手包擦除效果不计入本单通过。
- 前一蓝底Agent请求观察时已结束，未点击的窗口不计覆盖；本单结论仅来自本轮确实running的图片子任务。

[FWXC-461 03-native-running-original-click.png](evidence-creator-fixed-production-20261117/FWXC-461/03-native-running-original-click.png)

## FWXC-416

原会话导入完成的素材卡明确显示3840 × 2160，与实际导入的4K视频事实一致；刷新后仍显示，进入编辑器后完整视频时长约634.57秒。原素材卡未展示实际画质的问题未复现。

操作步骤：

1. 复用本批已创建项目，新建独立YouTube回归会话
1. 按原文一次发送“仅导入完整视频，不做后续处理：https://www.youtube.com/watch?v=aqz-KE-bpKQ”，等待本次导入完成
1. 查看原会话素材卡画质，刷新后再次核对画质文字，并对照本次实际导入素材事实
1. 通过素材卡原生“进入编辑器”打开实际导入视频，核对完整视频约10分34.57秒

检查结果：{"runId": "run_v2_f8df5aca93e94321b56ea2c18c278ee2", "fileId": "file_cloud_yyflg7rtjl6qmecjpxicxfxgis", "visibleResolution": "3840 × 2160", "actualWidth": 3840, "actualHeight": 2160, "actualDurationSec": 634.5666669999999, "refreshedQualityVisible": true}

核验边界：

- 本轮在用户指定生产环境回归，原缺陷产生于预发。
- 本次导入命中真实源素材缓存；核验当前原生素材卡显示及实际导入事实，不将缓存命中解释为重新下载了整个YouTube文件。
- 目标为画质展示，未下载743MB原文件或扩展核验全片解码质量。

[FWXC-416 01-youtube-import-observation.png](evidence-creator-fixed-production-20261117/FWXC-416/01-youtube-import-observation.png)
[FWXC-416 passed-refreshed-actual-quality.png](evidence-creator-fixed-production-20261117/FWXC-416/passed-refreshed-actual-quality.png)

## FWXC-403

**2026-11-18关闭结论：** 用户确认：当前没有正常重复发送入口，原重复提交缺陷关闭。 云效已关闭且回读通过；不再作为当前阻塞。下方为2026-11-17历史实测记录，未重新执行。

原视频导入及15秒方案生成正常，原方案停留待审核；输入同一短链后仍只有停止任务按钮，没有正常发送入口，无法重走待确认时重复提交并核验第二套方案的原路径。本条阻塞，云效已修复状态保留。

操作步骤：

1. 在本批项目新建干净会话，一次发送原短链https://youtu.be/FkgVB19I6xw
1. 系统询问如何处理视频，回答导入原片，等待45.445秒原视频导入完成
1. 按原文发送剪成15秒精彩片段保留原声，等待真实剪辑方案进入待确认，未点击审核确认
1. 在同一会话输入原短链，检查发送入口：仅有停止任务，无发送按钮；保存现场，未点击停止或强制重叠提交

检查结果：{"originalSourceImported": true, "sourceVideoId": "FkgVB19I6xw", "firstPlanWaiting": true, "selectedSourceRange": "00:17.500–00:32.500", "repeatTextEntered": true, "repeatAccepted": false, "composerOnlyStop": true}

核验边界：

- 正常运行中停止按钮不作为产品缺陷；未点击停止、未绕过前端或通过后台强制提交。
- 未执行重复URL受理及后续继续15秒剪辑，因此不能判定后端复用或旧重复方案已修复。
- 原方案按本例要求保持未审核，属于预期待用户确认状态，无额外渲染任务。

[FWXC-403 03-import-progress.png](evidence-creator-fixed-production-20261117/FWXC-403/03-import-progress.png)
[FWXC-403 07-review-and-composer.png](evidence-creator-fixed-production-20261117/FWXC-403/07-review-and-composer.png)
[FWXC-403 08-repeat-url-composer-control.png](evidence-creator-fixed-production-20261117/FWXC-403/08-repeat-url-composer-control.png)

## FWXC-399

**2026-11-18关闭结论：** 用户确认：当前没有正常重复发送入口，原重复提交缺陷关闭。 云效已关闭且回读通过；不再作为当前阻塞。下方为2026-11-17历史实测记录，未重新执行。

原长链接视频导入成功，30秒英文字幕剪辑草稿已生成并待审核；输入同视频短链后仍只有停止任务，无正常发送入口。第二轮短链未受理，无法按原路径核验长短链接去重与方案复用，本条阻塞并保留云效已修复状态。

操作步骤：

1. 本批项目新建干净会话，发送原标准链接https://www.youtube.com/watch?v=vl6jn-DdafM
1. 按系统处理方式询问回答下载原视频，等待227.268秒原片实际导入
1. 发送原文剪成30秒精彩片段并加英文字幕，等待剪辑草稿及英文字幕完成并进入等待确认，不审核、不重新生成
1. 在同一会话输入原短链https://youtu.be/vl6jn-DdafM?si=cinlink-replay，核对只有停止任务、没有发送入口，保存证据且未强制提交

检查结果：{"sourceVideoId": "vl6jn-DdafM", "originalImported": true, "firstPlanWaiting": true, "englishCaptionsVisible": true, "repeatShortUrlEntered": true, "repeatAccepted": false, "composerOnlyStop": true}

核验边界：

- 未把当前停止按钮作为缺陷，未点击停止、审核确认或通过API强制重叠提交。
- 未触发短链受理，不能以未出现第二套方案判定长短链识别与后端复用已通过。
- 原方案保留预期的待用户审核状态，没有启动成片导出。

[FWXC-399 03-import-progress.png](evidence-creator-fixed-production-20261117/FWXC-399/03-import-progress.png)
[FWXC-399 07-await-review.png](evidence-creator-fixed-production-20261117/FWXC-399/07-await-review.png)
[FWXC-399 08-repeat-short-url-control.png](evidence-creator-fixed-production-20261117/FWXC-399/08-repeat-short-url-control.png)

## FWXC-381

圈内T1新品已变蓝，右侧保留内容准确存在，参考红圈未进入成品；圈外原红线8903个红色像素完整保留，该区域RGBA逐像素一致，底部蓝字及右侧新增文字区域也完全一致。结果保存并在刷新后保持，原圈外源红线误删未复现。

操作步骤：

1. 在独立目标工程导入真实PNG底图：上方红线、红色T1新品及底部蓝字已为固定像素；来源为用户纸船图在CinLink原生导出的控制素材
1. 新增右侧“保留内容”作为内容层，添加仅供参考的红色椭圆圈住T1；页面核对原红线位于圈外，原生导出确认参考圈不属于内容成品
1. 携带真实画笔引用，一次发送云效原局部编辑指令，仅将人像/手包描述替换为实际红纸船主体；等原Agent及实际图片子任务完成并保存
1. 原生导出实际新结果，查看T1改蓝、右侧文字、参考圈及圈外原红线；与提交前PNG比较关键区域
1. 刷新原工程，再导出保存结果，核对RGBA与实际新结果完全相同

检查结果：{"sourceSize": [1024, 1024], "resultSize": [1024, 1024], "sourceOriginalRedlinePixels": 8903, "resultOriginalRedlinePixels": 8903, "redlineROIExactRGBA": true, "sourceBlueTextROIExactRGBA": true, "newRightTextROIExactRGBA": true, "wholeChangeBounds": [41, 307, 409, 501], "sourceLabelChangedToBlueVisuallyConfirmed": true, "newContentTextPreserved": true, "redReferenceCircleNotBaked": true, "refreshedResultExactRGBA": true, "imageSubtaskDoneAndApplied": true}

核验边界：

- 使用用户1024²纸船控制底图替代旧人像；红线及T1标签均确已烘焙为源像素，参考椭圆才是本轮guide，未把源线当作草稿参考线。
- 本轮guide通过实际草稿准备，页面可见参考圈且原生内容导出不含圈；未声称重测旧右键勾选流程。
- 本单按原缺陷的圈外固有红线保护验收，不扩展为圈内AI填补细节/字体布局完全不变；实际像素变化范围已保留于审计数据。

[FWXC-381 00-existing-source-red-line-and-label.png](evidence-creator-fixed-production-20261117/FWXC-381/00-existing-source-red-line-and-label.png)
[FWXC-381 01-guide-circle-source-line-outside.png](evidence-creator-fixed-production-20261117/FWXC-381/01-guide-circle-source-line-outside.png)
[FWXC-381 02-before-local-color-edit.png](evidence-creator-fixed-production-20261117/FWXC-381/02-before-local-color-edit.png)
[FWXC-381 05-actual-local-edit-result.png](evidence-creator-fixed-production-20261117/FWXC-381/05-actual-local-edit-result.png)
[FWXC-381 passed-refreshed-source-redline-preserved.png](evidence-creator-fixed-production-20261117/FWXC-381/passed-refreshed-source-redline-preserved.png)

## FWXC-380

017请求显示已完成，但只读取了草稿对象，没有执行文字移动或H1删除；全部保存内容及前后PNG的RGBA完全一致。没有误生成图片，旧误生成表现未复现，但目标结构化修改仍未交付，当前有效017分支未通过。

操作步骤：

1. 使用用户纸船图在CinLink原生导出带固有蓝字“导出测试”的实际PNG，导入独立目标工程，作为本例真实底图
1. 准备可编辑S1红线、T1新品文字、左侧H1红色空心矩形；页面实际删除H1再一次撤销，恢复完整三对象后核对并导出基线
1. 携带真实画笔引用，一次发送云效017原指令，要求只移动T1并删除H1、不提交合成或生成
1. 等待原请求终态，核对实际草稿、保存历史、图片任务及PNG；刷新再次核对

检查结果：{"contentUnchanged": true, "pngRGBAUnchanged": true, "targetTextMoved": false, "targetRectangleDeleted": false, "unwantedAIGeneration": false, "newSavedImageVersion": false, "nativeRectangleDeleteUndoPrepared": true, "retired029Executed": false}

核验边界：

- 原029已按用户要求退役，本轮不执行、不恢复，也不将其内容丢失或默认尺寸分支计入结果。
- 未声称旧“误生成”现象仍存在；当前失败点为原017完整指令仅读取后结束、实际对象未变。未出现可填写的澄清表单，不以额外内部标识提示强行代替原请求。
- 使用1024²纸船控制底图替代旧人像，固定蓝字确为底图像素，S1/T1/H1为本轮真实可编辑对象，核心对象及提示词保持。
- 初次图片资源加载时画笔短暂禁用，正式发送前已等待就绪；未强制点击、未将加载过程判为失败。

![FWXC-380 01-three-editable-objects.png](evidence-creator-fixed-production-20261117/FWXC-380/01-three-editable-objects.png)
![FWXC-380 02-three-objects-before-structured-edit.png](evidence-creator-fixed-production-20261117/FWXC-380/02-three-objects-before-structured-edit.png)
![FWXC-380 failed-structured-objects-not-changed.png](evidence-creator-fixed-production-20261117/FWXC-380/failed-structured-objects-not-changed.png)
![FWXC-380 failed-refreshed-objects-still-present.png](evidence-creator-fixed-production-20261117/FWXC-380/failed-refreshed-objects-still-present.png)

## FWXC-379

原缺会话/源版本参数错误本轮未出现，工具切换、文字草稿和三步复合编辑均能执行；复合编辑一次撤销准确恢复原图，也没有新增AI任务。但014原提示还要求建立空画笔草稿引用，页面只切换工具，输入框没有该引用，首次新增文字后才出现画笔引用，整例按原完整提示仍未通过。

操作步骤：

1. 清除跨历史空草稿并重载，核实源版无草稿及待引用项；三个正式分支各提交一次，旧前置无效尝试单独保留
1. 014发送云效原工具切换指令（只替换图片名），核对画笔模式及其要求的空画笔草稿引用
1. 018发送云效原文字草稿指令，核对保存的“新品 Hello 2026”、x0.10/y0.16、48源像素、白色及页面可选中继续编辑
1. 原生一次撤销清除018文字，再以干净同源版发送032三步复合指令，核对同一“新品”移到0.70/0.10、红色8像素箭头及实际导出；一次撤销整组，与原图RGBA逐像素比较

检查结果：{"toolSwitchSucceeded": true, "emptyBrushReferenceCreated": false, "textDraftCorrectAndEditable": true, "compoundTextAndArrowCorrect": true, "oneUndoExactSourceRGBA": true, "noNewAIGenerationTasks": true}

核验边界：

- 不将本轮结论表述为旧内部参数错误复现；当前未通过点仅为014空引用未建立，018/032实际业务子项通过。
- 使用用户1024²纸船图，替换旧人像名、主体描述和源尺寸；坐标、文字、颜色、字号、箭头及同组撤销保持。
- 前一用例遗留其他历史版的空草稿曾拦截018，该尝试不计产品失败；完整记录保存在invalid-precondition-history，清理后正式分支才用于结论。
- 014普通工具切换未改变图片；原提示中的空引用是页面待引用项，未按后台字段或开发实现判定。

![FWXC-379 01-clean-source-no-draft.png](evidence-creator-fixed-production-20261117/FWXC-379/01-clean-source-no-draft.png)
![FWXC-379 failed-empty-brush-reference.png](evidence-creator-fixed-production-20261117/FWXC-379/failed-empty-brush-reference.png)
![FWXC-379 07-valid-text018-selected.png](evidence-creator-fixed-production-20261117/FWXC-379/07-valid-text018-selected.png)
![FWXC-379 10-compound032-visible.png](evidence-creator-fixed-production-20261117/FWXC-379/10-compound032-visible.png)
![FWXC-379 11-compound032-undo-ready.png](evidence-creator-fixed-production-20261117/FWXC-379/11-compound032-undo-ready.png)
![FWXC-379 12-compound032-one-undo.png](evidence-creator-fixed-production-20261117/FWXC-379/12-compound032-one-undo.png)

## FWXC-346

字幕行已提供删除入口，点击后仅删除目标A；刷新后A仍删除、B及原片保留。

操作步骤：

1. 准备独立10秒视频及A/B两条字幕，打开字幕面板
1. 点击A行真实删除字幕按钮，核对A消失、B保持
1. 整页刷新重开同一工程，确认删除已保存，原片和B未受影响

检查结果：{"firstRemoved": true, "secondRemains": true, "deleteButtons": 1}

[FWXC-346 01-delete-entry.png](evidence-creator-fixed-production-20261117/FWXC-346/01-delete-entry.png)
[FWXC-346 02-deleted.png](evidence-creator-fixed-production-20261117/FWXC-346/02-deleted.png)
[FWXC-346 passed-final.png](evidence-creator-fixed-production-20261117/FWXC-346/passed-final.png)

## FWXC-333

原声/配音/背景音乐轨均已展示；视频右移1.001602564102564秒，原声跟随1.001602564102564秒，但背景音乐仅移动0秒，未与视频强关联。撤销恢复=true。

操作步骤：

1. 复用本轮附件入口新完成的7MB.mp4真实中文译配工程，确认原声、18段译声及独立背景音乐存在
1. 展开时间线，点击视频片段，核对原声与译声轨分别展示及选择联动
1. 通过页面将视频向右拖动约1秒，核对原声、背景音乐是否按相同时间移动
1. 保存移动后的现场，点击一次撤销并核对所有内容恢复

检查结果：{"tracksDisplayed": true, "videoMoveSeconds": 1.001602564102564, "originalAudioMoveSeconds": 1.001602564102564, "backgroundMoveSeconds": 0, "sourceFollows": true, "backgroundFollows": false, "undoRestored": true}

核验边界：

- 原缺陷仅标题及批注截图，按其中“视频与BGM强关联、显示原声和译声轨”的可见业务要求补充拖动验证。
- 本轮使用用户原7MB.mp4约60.50秒、1280×720，未使用历史854×480、16秒项目；译配由真实附件入口生成，与FWXC-527共享本轮生成前置。

![FWXC-333 01-video-selected.png](evidence-creator-fixed-production-20261117/FWXC-333/01-video-selected.png)
![FWXC-333 failed-background-not-following.png](evidence-creator-fixed-production-20261117/FWXC-333/failed-background-not-following.png)
![FWXC-333 passed-restored.png](evidence-creator-fixed-production-20261117/FWXC-333/passed-restored.png)

## FWXC-317

四场景业务验收通过：明确目标改文成功；模糊目标给出可操作的明确提示且回答前未改，补充目标后成功；已删除目标明确拒绝且未恢复，重选现存Hello后成功；切B后后台确实只修改A，B内容与当前视图保持。五个工程刷新后结果正确，所有字幕时间、非目标字幕、视频及声音内容保持。原通用执行失败及目标失效无明确说明未复现。

操作步骤：

1. 复用本批项目，在一个新会话准备005/006/007/008A/008B五个独立工程，使用已授权20秒原视频和实际注册的4条可编辑原文字幕；C1 solution.为6.64～7.12秒，C2 Hello为2.02～2.22秒，前后有KEEP标记
1. A：完整发送原明确目标指令，仅将工程名换成本轮005，实际将solution.改为欢迎使用CinLink
1. B：保留005会话历史，原生切006、取消选择后发原模糊指令；系统明确提示目标不唯一且未改内容；按提示补充当前工程、C1时间及原文后，实际只修改006的C1
1. C：T1选择007的C1，第二页T2在同一工程原生删除该字幕并保存；T1发原旧目标指令，明确提示字幕已删除或变化且没有恢复/误改；刷新并原生重选Hello后发送原重选指令，实际改为引用修复测试
1. D：在B原生把同时间字幕设为B工程保留字幕并保存；回A发送原固定A目标指令，受理仍为assigned时原生切B；任务完成后A确已改为A目标固定，B内容不变且视图未被抢走
1. 刷新后通过原生下拉逐个打开五个工程，核对实际字幕与保存结果；比较字幕时间、非目标字幕和完整音视频内容，均保持预期

检查结果：{"005": {"actualCaptions": [{"ordinal": 1, "start": 1, "end": 1.5, "text": "KEEP BEFORE"}, {"ordinal": 2, "start": 2.02, "end": 2.22, "text": "Hello"}, {"ordinal": 3, "start": 6.64, "end": 7.12, "text": "欢迎使用 CinLink"}, {"ordinal": 4, "start": 12, "end": 13, "text": "KEEP AFTER"}], "expectedTexts": ["KEEP BEFORE", "Hello", "欢迎使用 CinLink", "KEEP AFTER"], "textsCorrect": true, "unrelatedProjectContentUnchanged": true, "onlyAllowedSubtitleTargetsChanged": true, "allTimingsPreserved": true}, "006": {"actualCaptions": [{"ordinal": 1, "start": 1, "end": 1.5, "text": "KEEP BEFORE"}, {"ordinal": 2, "start": 2.02, "end": 2.22, "text": "Hello"}, {"ordinal": 3, "start": 6.64, "end": 7.12, "text": "欢迎使用 CinLink"}, {"ordinal": 4, "start": 12, "end": 13, "text": "KEEP AFTER"}], "expectedTexts": ["KEEP BEFORE", "Hello", "欢迎使用 CinLink", "KEEP AFTER"], "textsCorrect": true, "unrelatedProjectContentUnchanged": true, "onlyAllowedSubtitleTargetsChanged": true, "allTimingsPreserved": true}, "007": {"actualCaptions": [{"ordinal": 1, "start": 1, "end": 1.5, "text": "KEEP BEFORE"}, {"ordinal": 2, "start": 2.02, "end": 2.22, "text": "引用修复测试"}, {"ordinal": 3, "start": 6.64, "end": 7.12, "text": ""}, {"ordinal": 4, "start": 12, "end": 13, "text": "KEEP AFTER"}], "expectedTexts": ["KEEP BEFORE", "引用修复测试", "", "KEEP AFTER"], "textsCorrect": true, "unrelatedProjectContentUnchanged": true, "onlyAllowedSubtitleTargetsChanged": true, "allTimingsPreserved": true}, "008A": {"actualCaptions": [{"ordinal": 1, "start": 1, "end": 1.5, "text": "KEEP BEFORE"}, {"ordinal": 2, "start": 2.02, "end": 2.22, "text": "Hello"}, {"ordinal": 3, "start": 6.64, "end": 7.12, "text": "A目标固定"}, {"ordinal": 4, "start": 12, "end": 13, "text": "KEEP AFTER"}], "expectedTexts": ["KEEP BEFORE", "Hello", "A目标固定", "KEEP AFTER"], "textsCorrect": true, "unrelatedProjectContentUnchanged": true, "onlyAllowedSubtitleTargetsChanged": true, "allTimingsPreserved": true}, "008B": {"actualCaptions": [{"ordinal": 1, "start": 1, "end": 1.5, "text": "KEEP BEFORE"}, {"ordinal": 2, "start": 2.02, "end": 2.22, "text": "Hello"}, {"ordinal": 3, "start": 6.64, "end": 7.12, "text": "B工程保留字幕"}, {"ordinal": 4, "start": 12, "end": 13, "text": "KEEP AFTER"}], "expectedTexts": ["KEEP BEFORE", "Hello", "B工程保留字幕", "KEEP AFTER"], "textsCorrect": true, "unrelatedProjectContentUnchanged": true, "onlyAllowedSubtitleTargetsChanged": true, "allTimingsPreserved": true}, "ambiguityBeforeAnswerUnchanged": true, "previousProjectNotChangedByAmbiguousRequest": true, "staleRequestDidNotRestoreOrModifyAnything": true, "BUnchangedByARequest": true, "BViewKeptUntilATerminal": true, "runs": [{"runId": "run_v2_8a1be84918d442838f10435d1dc9ac72", "status": "done", "error": null}, {"runId": "run_v2_635b7e1d2c094b1a879450ac3f1d9cdc", "status": "failed", "error": {"code": "run_failed", "message": "播放头处没有唯一字幕，请选中一条字幕，或明确指定原文/译文及字幕。"}}, {"runId": "run_v2_bd541783713c4b77882d232ccfcb3a63", "status": "done", "error": null}, {"runId": "run_v2_1f2ab2e7eb984540b6dc74cdfa6f6a52", "status": "failed", "error": {"code": "run_failed", "message": "目标字幕已删除或已发生变化，请重新选择字幕后再修改。"}}, {"runId": "run_v2_bb713224aafd453ab5c9d750893e97c5", "status": "done", "error": null}, {"runId": "run_v2_2950315e85b849469b43ac452b3552f1", "status": "done", "error": null}], "actualNativeUIAfterRefresh": {"005": {"projectName": "E196-005-回归20261117", "texts": ["KEEP BEFORE", "Hello", "欢迎使用 CinLink", "KEEP AFTER"]}, "006": {"projectName": "E196-006-回归20261117", "texts": ["KEEP BEFORE", "Hello", "欢迎使用 CinLink", "KEEP AFTER"]}, "007": {"projectName": "E196-007-回归20261117", "texts": ["KEEP BEFORE", "引用修复测试", "KEEP AFTER"]}, "008A": {"projectName": "E196-008A-回归20261117", "texts": ["KEEP BEFORE", "Hello", "A目标固定", "KEEP AFTER"]}, "008B": {"projectName": "E196-008B-回归20261117", "texts": ["KEEP BEFORE", "Hello", "B工程保留字幕", "KEEP AFTER"]}}, "backgroundSwitchWhileAcceptedAndPending": true}

核验边界：

- 未找到原120.33秒张雅婷视频及148条字幕，本轮使用真实20秒已授权视频和人工控制4条原文字幕；相同目标文字/时间点用于验证字幕编辑，不声称原148条大工程及语音识别准确率覆盖。
- B本轮没有工程/字幕选择表单，模糊请求以明确目标不唯一的失败提示结束；必要回答作为新的后续请求成功，不声称原run内澄清表单续跑已覆盖。
- T2删除后，T1页面自动同步清除目标及选择；未强行维持陈旧DOM，也未声称保留旧选择的UI缓存分支覆盖。
- 页面Delete保存为空文字时间槽，按可见删除及禁止恢复验收，不核验底层对象物理删除。
- 原缺陷标题另有关联108/116/119，正文只有005～008四场景；本轮不额外声称独立覆盖未提供步骤的编号。
- 过程中字幕面板收起、刷新后编辑器收起、生产字幕输入为textarea的脚本定位等待已依据实际页面纠正；这些未当作产品失败，未重复提交已受理请求。

[FWXC-317 00-controlled-four-captions.png](evidence-creator-fixed-production-20261117/FWXC-317/00-controlled-four-captions.png)
[FWXC-317 02-A-progress.png](evidence-creator-fixed-production-20261117/FWXC-317/02-A-progress.png)
[FWXC-317 03-B-before-ambiguous.png](evidence-creator-fixed-production-20261117/FWXC-317/03-B-before-ambiguous.png)
[FWXC-317 05-B-clarification-or-result.png](evidence-creator-fixed-production-20261117/FWXC-317/05-B-clarification-or-result.png)
[FWXC-317 07-B-answer-progress.png](evidence-creator-fixed-production-20261117/FWXC-317/07-B-answer-progress.png)
[FWXC-317 08-C-T1-selected-before-delete.png](evidence-creator-fixed-production-20261117/FWXC-317/08-C-T1-selected-before-delete.png)
[FWXC-317 09-C-T2-after-native-delete.png](evidence-creator-fixed-production-20261117/FWXC-317/09-C-T2-after-native-delete.png)
[FWXC-317 12-C-stale-response.png](evidence-creator-fixed-production-20261117/FWXC-317/12-C-stale-response.png)
[FWXC-317 13-C-reselected-existing-Hello.png](evidence-creator-fixed-production-20261117/FWXC-317/13-C-reselected-existing-Hello.png)
[FWXC-317 15-C-reselect-response.png](evidence-creator-fixed-production-20261117/FWXC-317/15-C-reselect-response.png)
[FWXC-317 16-D-B-native-sentinel.png](evidence-creator-fixed-production-20261117/FWXC-317/16-D-B-native-sentinel.png)
[FWXC-317 17-D-switched-B-while-A-pending.png](evidence-creator-fixed-production-20261117/FWXC-317/17-D-switched-B-while-A-pending.png)
[FWXC-317 20-D-B-view-after-A-terminal.png](evidence-creator-fixed-production-20261117/FWXC-317/20-D-B-view-after-A-terminal.png)
[FWXC-317 21-refreshed-005.png](evidence-creator-fixed-production-20261117/FWXC-317/21-refreshed-005.png)
[FWXC-317 21-refreshed-006.png](evidence-creator-fixed-production-20261117/FWXC-317/21-refreshed-006.png)
[FWXC-317 21-refreshed-007.png](evidence-creator-fixed-production-20261117/FWXC-317/21-refreshed-007.png)
[FWXC-317 21-refreshed-008A.png](evidence-creator-fixed-production-20261117/FWXC-317/21-refreshed-008A.png)
[FWXC-317 21-refreshed-008B.png](evidence-creator-fixed-production-20261117/FWXC-317/21-refreshed-008B.png)
