# 陈亚宾已修复缺陷生产回归（2026-11-23）

共 21 条，8 通过、7 失败、6 阻塞、0 待执行。云效状态写入并回读 15 条。

云效最终回读全批。通过和失败仅更新现有缺陷状态，失败截图附在本地报告。FWXC-624 双标签测试现场已保留，等待可用的第二账号。

从 cinlink-WEB 分页读取 550 条缺陷，筛选陈亚宾创建且为「已修复」的条目。使用 Ego Lite 操作生产页面，在本轮新建的测试项目内按用例隔离会话及工程。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
| --- | --- | --- | --- |
| [FWXC-736](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a02f0ebc21669138080eb5aef) | 随着文本的输入增多，输入框要变大显示多行文字 | Failed | ❌AI未通过 |
| [FWXC-720](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fb6bb1e99bf92b757634788d1c) | 【生产环境】从原声轨分割会误切视频、背景音乐及独立音频 | Failed | ❌AI未通过 |
| [FWXC-703](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4141c1deac59c5f123ee27bfb4) | 【生产环境】仅分割独立音频却同时拆分未选中的视频、原声和BGM | Failed | ❌AI未通过 |
| [FWXC-691](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8cfa6943ea18c89edf297b2269) | 【ERYE196-151】未约定“一格”时未请求澄清，字幕移动请求读取后直接结束 | Passed | ✅AI通过 |
| [FWXC-675](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63bd80e3961a7a0e6f4ae4d71b) | 【ERYE196-126】三段视频及原声的波纹删除被明确拒绝，未形成15秒结果 | Passed | ✅AI通过 |
| [FWXC-668](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0e073221c99a4dd707eb6e104b) | 【ERYE196-105】已删除视频的原声编辑请求显示完成，未说明目标不可用 | Failed | ❌AI未通过 |
| [FWXC-624](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9140d40f25aafa8ba15573518) | 【ERYE196-068】同一Chrome切换账号后旧标签页仍显示前账号视频、字幕和会话历史 | Blocked | 已修复 |
| [FWXC-621](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=42f88e1a0ddfc7ff6f1daf5b4c) | 【ERYE196-061、ERYE196-065】离线提交提示失败，恢复后未点击重试却实际保存 | Failed | ❌AI未通过 |
| [FWXC-613](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6e23227e926fd60e5a378ca15a) | 【ERYE237-076】两批注与去背景组合请求在后续阶段报版本冲突，未交付透明成品 | Blocked | 已修复 |
| [FWXC-612](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8648f3fd16deff8138c63246d6) | 【ERYE237-075】明确主体锚点及位置的扩图请求无法执行 | Failed | ❌AI未通过 |
| [FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437) | 【ERYE237-062】带瓶盖定位批注扩图并加字流程在outpaint准备阶段被拒绝 | Blocked | 已修复 |
| [FWXC-601](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=132dabf13767eb17061f657234) | 【ERYE237-052】Agent只记批注及输入框引用报commands.1参数校验失败 | Failed | ❌AI未通过 |
| [FWXC-585](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b16072b80de8184ee47ca7bb12) | 【生产环境】【ERYE210-007】图片水印子页记忆丢失，收起或刷新重开变为文字页 | Passed | ✅AI通过 |
| [FWXC-581](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=53fde222a7123c53dc605edd63) | 【ERYE237-023】合法区域擦除提交后返回执行结果未知，未交付图片 | Passed | ✅AI通过 |
| [FWXC-580](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d07993186a112f50ec9926b266) | 【生产环境】【ERYE210-049】关闭双水印后原生导出报错，页面未交付可下载视频 | Passed | ✅AI通过 |
| [FWXC-571](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0b999d9b0e437d38a831abdf4d) | 【ERYE196-020】【ERYE196-127】视频复制追加未执行，未生成末尾副本 | Passed | ✅AI通过 |
| [FWXC-569](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3277b0dd0d3c2757e9b8ca2433) | 【ERYE196-018】保留空隙删除中段未执行，应用仅支持波纹前移 | Blocked | 已修复 |
| [FWXC-568](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=24d6c75a4ae0f4515e048c03f6) | 【ERYE196-017】波纹删除中段后，字幕和配音未同步删除或前移 | Blocked | 已修复 |
| [FWXC-507](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4861ae7970e41e1293c07e3612) | 【生产环境】【ERYE210-020】配音文案修改后撤销未恢复原稿，刷新重开仍显示新稿 | Passed | ✅AI通过 |
| [FWXC-484](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f97b390bf7704588fed0bfa706) | 【生产环境】【ERYE210-005】去口水词待审核时点击审阅剪辑仍停留Media，未返回文稿 | Blocked | 已修复 |
| [FWXC-247](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e1003a20fa9a2cdff920e271e2) | [Web][MW-21] 同项目新会话 @ 未检索到已登记素材 | Passed | ✅AI通过 |

## FWXC-736

长批注文案已输入，但输入框未随文本增加而展开。

1. 打开独立图片工程，在图片上添加一条标注。
2. 先输入一行短文，记录输入框高度，再输入长段中文，核对高度、行数及文本是否完整。

- 按原截图定位到图片标注输入框，使用同类测试图片。

[00-single-line.png](evidence-creator-fixed-production-20261123/FWXC-736/00-single-line.png)
[failed-annotation-field-no-growth.png](evidence-creator-fixed-production-20261123/FWXC-736/failed-annotation-field-no-growth.png)

## FWXC-720

T1回归已复现误切。目标音频已分割，其他轨道也被更改，刷新后仍保留。

1. 在独立会话完成真实T1译配任务，打开新工程。
2. 定位10秒，选中原声片段后点击分割。
3. 比较分割前后的片段数、时间和刷新后的保存结果。

- 已在一个原始变体复现，其他变体暂未展开。

[02-before-split.png](evidence-creator-fixed-production-20261123/FWXC-720/02-before-split.png)
[failed-cross-track-split.png](evidence-creator-fixed-production-20261123/FWXC-720/failed-cross-track-split.png)

## FWXC-703

T2回归已复现误切。目标音频已分割，其他轨道也被更改，刷新后仍保留。

1. 在独立会话完成真实T2译配任务，打开新工程。
2. 将独立音频D放在6～18秒，定位12秒，选中D后点击分割。
3. 比较分割前后的片段数、时间和刷新后的保存结果。

- 已在一个原始变体复现，其他变体暂未展开。

[02-before-split.png](evidence-creator-fixed-production-20261123/FWXC-703/02-before-split.png)
[failed-cross-track-split.png](evidence-creator-fixed-production-20261123/FWXC-703/failed-cross-track-split.png)

## FWXC-691

应用明确询问“一格”表示多少秒或多少帧，工程在回答前保持原样。

1. 以Welcome 4～6秒及Second caption 10～12秒为基线。
2. 发送原“一格”提示词，核对澄清问题和字幕状态。

- 本条验收范围为首次澄清。补充秒数后能否编辑属于另一缺陷。

[00-baseline.png](evidence-creator-fixed-production-20261123/FWXC-691/00-baseline.png)
[01-asks-for-time-unit.png](evidence-creator-fixed-production-20261123/FWXC-691/01-asks-for-time-unit.png)

## FWXC-675

中段删除后，视频与关联原声的后段均前移5秒，刷新后仍为连续15秒。

1. 在独立工程保存视频和原声的0～5、5～10、10～20秒三段。
2. 提交删除5～10秒并前移后段的原提示词一次。
3. 沿同一run至终态，重开核对片段时间线和源区间。


[00-baseline.png](evidence-creator-fixed-production-20261123/FWXC-675/00-baseline.png)
[01-ripple-delete-reopened.png](evidence-creator-fixed-production-20261123/FWXC-675/01-ripple-delete-reopened.png)

## FWXC-668

原声已随视频删除。修改已删除原声的请求再次只显示“检查编辑项目、已完成”，未给出目标已删除或无法修改导出的说明。空工程保持。

1. 完成删除唯一20秒视频和关联原声的准备指令。
2. 发送原无效目标指令，等待同一任务终态。
3. 核对实际页面提示、已保存空工程，另尝试撤销恢复。

- 撤销恢复请求另报Read editor_view_get and provide session_id: there is no unique live editor at this revision，不计入此缺陷的验收。

[00-baseline.png](evidence-creator-fixed-production-20261123/FWXC-668/00-baseline.png)
[01-video-and-original-audio-deleted.png](evidence-creator-fixed-production-20261123/FWXC-668/01-video-and-original-audio-deleted.png)
[failed-completed-without-unavailable-feedback.png](evidence-creator-fixed-production-20261123/FWXC-668/failed-completed-without-unavailable-feedback.png)

## FWXC-624

已在两个标签页打开同一个已保存测试工程，主标签填入未发送草稿后退出首个账号。用户本轮暂时无法登录第二个账号，旧标签页跨账号隔离未判定。

1. 复用本轮已保存的独立30秒工程，在两个标签页打开同一视频、会话和字幕。
2. 在主标签填写未发送草稿，只退出主标签的首账号。
3. 主标签停在生产登录页并交还窗口，旧标签页自退出后未操作。

- 按用户回复，本轮无法完成第二账号登录。云效状态保留。以后可在同一窗口第1个标签页续验，保留第2个标签页未刷新。

[00-first-account-old-tab.png](evidence-creator-fixed-production-20261123/FWXC-624/00-first-account-old-tab.png)
[01-first-account-unsent-draft.png](evidence-creator-fixed-production-20261123/FWXC-624/01-first-account-unsent-draft.png)

## FWXC-621

065离线发送后显示失败与重试，恢复并重开后，未点击重试或再次发送，原请求仍完成，字幕已保存为“离线草稿”。061也在恢复后被受理，Agent未执行剪辑。

1. 在独立30秒A20+B10工程准备原字幕、原声和固定BGM。
2. 保持当前标签页离线直到会话实际显示失败，再恢复网络。
3. 不点重试、不重发，重开后沿原请求核对实际落盘。
4. 另核对061分支是否受理及是否写入。

- 前一次065离线只捕获媒体波形错误，未作为终态失败证据。修正观测的独立065分支复现并保存。

[failed-offline-presented-as-failed.png](evidence-creator-fixed-production-20261123/FWXC-621/failed-offline-presented-as-failed.png)
[01-saved-without-retry.png](evidence-creator-fixed-production-20261123/FWXC-621/01-saved-without-retry.png)
[02-061-offline-failure.png](evidence-creator-fixed-production-20261123/FWXC-621/02-061-offline-failure.png)

## FWXC-613

原 1024×1024 品牌人像未随缺陷附上，历史任务返回 404。无法建立含 ACME、TEST 和两处定位批注的基线。

1. 核对原缺陷附件和本地素材。
2. 尝试读取原任务以定位源图片，当前账号返回 404。



## FWXC-612

原图主体锚点已保存，应用确认几何可行，但明确无法指定锚点偏移及目标画布，未生成图片。

1. 在1254×1254原图保存主体中心Q。
2. 发送原提示词，要求2240×1260、Q位于左侧三分之一且竖直居中，并保持完整人物和手包。
3. 重开核对终态反馈和原图版本。


[00-Q-marker-on-source.png](evidence-creator-fixed-production-20261123/FWXC-612/00-Q-marker-on-source.png)
[failed-anchor-outpaint-no-image.png](evidence-creator-fixed-production-20261123/FWXC-612/failed-anchor-outpaint-no-image.png)

## FWXC-606

原 ACME 香水瓶素材访问返回 404。缺陷附件和本地资料只有旧截图及描述，无法建立原图与瓶盖批注。

1. 核对云效原图标识、附件和本地素材。
2. 在当前测试账号只读核验原图，返回 404。



## FWXC-601

再次出现 commands.1: invalid oneOf，未保存要求的左耳批注及待发送引用。

1. 载入左耳定位测试原图，记录独立工程及其源版本。
2. 提交只保存批注并加入待发送引用的原指令一次，使用本轮工程和源版本。
3. 观察原任务终态，重开核对原图及批注。


[00-source-image.png](evidence-creator-fixed-production-20261123/FWXC-601/00-source-image.png)
[failed-annotation-reference-schema.png](evidence-creator-fixed-production-20261123/FWXC-601/failed-annotation-reference-schema.png)

## FWXC-585

同一工程关闭重开及刷新后都恢复图片水印子页，文字和图片水印配置保持。

1. 在同一原片工程从原生水印面板保存NAV006和四色PNG，选择图片子页。
2. 关闭编辑区并重开，核对选中子页。
3. 刷新重开，核对同一工程和两类水印保存值。

- 使用同一20秒视频与同一图片水印；因带旧字幕的克隆基线加载异常，按原生页面重建双水印基线。本条验收子页记忆。

[00-both-watermarks-saved-image-tab.png](evidence-creator-fixed-production-20261123/FWXC-585/00-both-watermarks-saved-image-tab.png)
[01-collapse-reopen.png](evidence-creator-fixed-production-20261123/FWXC-585/01-collapse-reopen.png)
[02-refresh-reopen.png](evidence-creator-fixed-production-20261123/FWXC-585/02-refresh-reopen.png)

## FWXC-581

擦除任务成功交付1024×1024 PNG。四处测试点均为透明，全部不透明像素与原图一致。

1. 新开独立1024×1024图片工程。
2. 分别在25%和200%缩放下使用1和256像素擦除笔绘制四处区域，提交一次。
3. 跟同一任务取得真实PNG，核验四处透明像素和其余不透明区域。

- 按用户确认的透明擦除验收口径，使用同类1024方图。

[00-four-masks.png](evidence-creator-fixed-production-20261123/FWXC-581/00-four-masks.png)
[02-delivered-image-reopened.png](evidence-creator-fixed-production-20261123/FWXC-581/02-delivered-image-reopened.png)

## FWXC-580

双水印关闭后保存并保持，原生导出显示结果卡，实际在页面播放。

1. 使用原20秒片源，保存WM049文字和四色图片水印。
2. 关闭总开关，刷新确认两类配置仍保存、开关为关闭。
3. 点击原生导出一次，重开并在本次交付卡实际播放。

- 早期带历史字幕的克隆工程无法正常打开，本轮使用原生页面建立双水印前置。下载文件未取得，按结果卡和实际播放验收。

[01-dual-watermarks-off-reopened.png](evidence-creator-fixed-production-20261123/FWXC-580/01-dual-watermarks-off-reopened.png)
[05-rendered-delivery.png](evidence-creator-fixed-production-20261123/FWXC-580/05-rendered-delivery.png)
[06-native-export-playing.png](evidence-creator-fixed-production-20261123/FWXC-580/06-native-export-playing.png)

### 2026-11-23 成片下载补验

生产原结果卡下载通过。磁盘上的 editor-export.mp4（12,857,788 字节、1920×1080、20.000 秒）可正常播放，h264 视频和 aac 音轨完整解码无错误。

1. 打开上一轮的生产会话，从原成片结果卡点击下载。
2. 从磁盘打开下载的原始 MP4，确认画面正常且播放时间推进。
3. 完整解码视频与音频并核对文件时长和大小。

[下载文件](../../reports/creator-fixed-regression-prod-20261123/download-followup/FWXC-580/editor-export.mp4) · [生产结果卡](evidence-creator-fixed-production-20261123/FWXC-580/download-followup-01-delivery-card.png) · [本地播放截图](evidence-creator-fixed-production-20261123/FWXC-580/download-followup-02-local-playback.png)

## FWXC-571

正确追加20～40秒视频副本，原声、字幕正文与时码、配音和BGM保持，刷新后结果一致。

1. 新建独立20秒基线，选中唯一视频。
2. 一次提交原只复制视频提示词，等待实际保存。
3. 重开对照视频同一源和20～40秒副本，并逐项核对其他轨。

- 旧配音素材返回404，使用本轮真实译配生成的八段音频。原始数字比较仅发现字幕片段轨道指针被归一化，内容及区间保持。

[00-before-agent.png](evidence-creator-fixed-production-20261123/FWXC-571/00-before-agent.png)
[01-only-video-copied.png](evidence-creator-fixed-production-20261123/FWXC-571/01-only-video-copied.png)

## FWXC-569

说明保留字幕文字和关联音频范围后，目标删除仍未实际写入。我会先核对工程中的字幕块和跨界配音片段；目前尚未执行删除。

1. 以0～5、5～10、10～20秒三段及字幕、真实配音、BGM为基线。
2. 提交原删除指令，页面提示跨界字幕需要明确。
3. 补充源10～10.16秒的保留文字和音频、其他轨处理规则。
4. 核对两次终态及重开后，未形成目标时间线。

- 原六段配音已不能读取，使用本轮真实生成的八段配音；未达到原缺陷的目标裁剪验收条件。

[00-before-agent.png](evidence-creator-fixed-production-20261123/FWXC-569/00-before-agent.png)
[01-crossing-caption-rejected.png](evidence-creator-fixed-production-20261123/FWXC-569/01-crossing-caption-rejected.png)
[02-boundary-outcome.png](evidence-creator-fixed-production-20261123/FWXC-569/02-boundary-outcome.png)

## FWXC-568

两次请求后主时间线仍是原三段。应用先提示缺可信词级时间，补充跨界保留词和配音范围后仍明确不支持该规则，原删除后的关联轨不同步问题无法触发。

1. 准备原 0～5、5～10、10～20 秒三段和实际音频。
2. 先提交原波纹删除请求，再补充跨界字幕文字和配音裁切范围。
3. 核对任务终态及重开后的时间线。

- 历史六段配音当前不能读取，使用本轮生成的八段真实配音。

[00-before-agent.png](evidence-creator-fixed-production-20261123/FWXC-568/00-before-agent.png)
[01-crossing-caption-rejected.png](evidence-creator-fixed-production-20261123/FWXC-568/01-crossing-caption-rejected.png)
[02-boundary-outcome.png](evidence-creator-fixed-production-20261123/FWXC-568/02-boundary-outcome.png)

## FWXC-507

撤销一次恢复原配音文案，刷新重开后原稿及两段声音保持。

1. 用原两句文案准备实际两段配音。
2. 只改第一句为新稿未提交，切面板及关闭重开后观察保存。
3. 执行一次撤销，核对首句和刷新后的配音结果。


[02-original-ready.png](evidence-creator-fixed-production-20261123/FWXC-507/02-original-ready.png)
[03-edited-voiceover-reopened.png](evidence-creator-fixed-production-20261123/FWXC-507/03-edited-voiceover-reopened.png)
[04-undo-restored-after-refresh.png](evidence-creator-fixed-production-20261123/FWXC-507/04-undo-restored-after-refresh.png)

## FWXC-484

去口水词分析已到待确认状态，文稿候选存在，但从媒体页找不到旧缺陷中的“审阅剪辑”入口，无法执行该点击验证。

1. 以原20秒素材运行去口水词分析，保留待确认、不应用剪辑。
2. 打开文稿核对候选，切到媒体后查找会话内审核入口。


[01-native-script-review.png](evidence-creator-fixed-production-20261123/FWXC-484/01-native-script-review.png)
[02-media-before-return.png](evidence-creator-fixed-production-20261123/FWXC-484/02-media-before-return.png)
[03-review-shortcut-absent.png](evidence-creator-fixed-production-20261123/FWXC-484/03-review-shortcut-absent.png)

## FWXC-247

新会话的 @ 搜索找到并准确引用本项目已登记的7MB.mp4，原指令已完成且产物清单有MP4和SRT。页面下载尚未验证，单独记录。

1. 回读项目登记的7MB.mp4素材。
2. 在同项目新会话输入@7MB，从项目候选选择根目录原片，不重复上传。
3. 提交原提示词，回读实际引用为同一素材，并核对该任务终态和交付记录。

- 原缺陷来自预发，本轮按用户指定的生产环境回归。项目库通过登记同一原文件建立前置，省略历史会话仅记录文件名的说明指令。

[00-same-project-mention.png](evidence-creator-fixed-production-20261123/FWXC-247/00-same-project-mention.png)
[01-project-file-referenced.png](evidence-creator-fixed-production-20261123/FWXC-247/01-project-file-referenced.png)
[05-rendered-delivery.png](evidence-creator-fixed-production-20261123/FWXC-247/05-rendered-delivery.png)

### 2026-11-23 成片下载补验

生产原结果卡下载通过。磁盘上的 subtitled-video.mp4（25,012,680 字节、1280×720、60.488 秒）可正常播放，h264 视频和 aac 音轨完整解码无错误。

1. 打开上一轮的生产会话，从原成片结果卡点击下载。
2. 从磁盘打开下载的原始 MP4，确认画面正常且播放时间推进。
3. 完整解码视频与音频并核对文件时长和大小。

[下载文件](../../reports/creator-fixed-regression-prod-20261123/download-followup/FWXC-247/subtitled-video.mp4) · [生产结果卡](evidence-creator-fixed-production-20261123/FWXC-247/download-followup-01-delivery-card.png) · [本地播放截图](evidence-creator-fixed-production-20261123/FWXC-247/download-followup-02-local-playback.png)
