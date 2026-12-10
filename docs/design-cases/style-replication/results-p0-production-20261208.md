# CinLink 风格复刻 P0 测试报告

2026-12-08，CinLink 生产环境，测试账号 `yabinc18`。通过 Ego Lite 有头浏览器从首页「热门功能 → 风格复刻」执行。STYLE-009 使用 STYLE-003 的成片工程验证重开及编辑器导出。 [用例正文](cases.md)

**4 条 P0 中，STYLE-003、009 通过，STYLE-002、004 未通过。** 四份首发成片和一份编辑器重新导出均已下载并核验。 [结构化结果](execution-status-p0-production-20261208.json)

## 对照基线与评分

- 原片 `9s.mp4` 为 1920×1080。实测视频约 9.434 秒，音频 9.450 秒。独立离线识别定位 `newbie` 约 1.38 秒、`tricks` 约 5.10 秒、`canvas` 约 8.16 秒，另核对片尾 `speed`。 [原片测量与口播时码](../../../reports/style-replication-20261208-p0/source-baseline.txt)
- 本地参考 R1 核对底部白色字幕、黄色关键词和随口播换句。YouTube R2 从 00:21 可播放，00:24 可见浅底浮层和冷暖浅色层次，00:30 可见局部推近后的重点区域。 [R1 抽帧](../../../reports/style-replication-20261208-p0/reference-local-frames.jpg) · [R2 00:24](../../../reports/style-replication-20261208-p0/reference-youtube-24.png) · [R2 00:30](../../../reports/style-replication-20261208-p0/reference-youtube-30.png)
- 沿用视频复刻的十分制。风格复刻 5 分，画面可读与连续性 2 分，原声、同步与素材来源 2 分，可播放、可下载及输出规格 1 分。时间轴、预览和重开用于判定用例是否通过。没有成片的场景不评分。

## 生成会话

四次生成使用独立会话，按用例原提示词从卡片各提交一次。STYLE-004 A 先于 B 提交，两组使用相同提示词和同一份口播。部分独立会话的后台生成时段重叠。

| 生成轮 | 参考 | 生产会话 | 卡片和补件记录 |
|---|---|---|---|
| STYLE-002 | R2 链接 | [会话](https://app.cinlink.ai/c/11d4dbd9-1cb5-4fa3-b1a8-690ee56d2a20) | [表单](../../../reports/style-replication-20261208-p0/002-form.png) |
| STYLE-003 | R1 本地文件 | [会话](https://app.cinlink.ai/c/8f7808e2-93d1-4e8c-84e6-dad346ca21fa) | [表单](../../../reports/style-replication-20261208-p0/003-form.png) · [重新确认素材角色](../../../reports/style-replication-20261208-p0/003-clarification.png) |
| STYLE-004 A | R1 本地文件 | [会话](https://app.cinlink.ai/c/82f7126a-8754-4dcd-b3ab-544691371703) | [表单](../../../reports/style-replication-20261208-p0/004A-form.png) · [重新确认素材角色](../../../reports/style-replication-20261208-p0/004A-clarification.png) |
| STYLE-004 B | R2 链接 | [会话](https://app.cinlink.ai/c/5f40cc25-a1d5-4b19-901f-103677ee7cbd) | [表单](../../../reports/style-replication-20261208-p0/004B-form.png) |

两次本地上传均已在卡片中把 R1 和 S1 放入对应槽位。会话重新询问素材用途，均选择 `9s.mp4` 为口播、`681-preparation-subtitled-video.mp4` 为参考，并在原任务内继续。

## 成片和时间轴

四份首发 MP4 都完成解码，均为 1920×1080、约 9.471 秒，时间轴的主视频均为 00:00.00～00:09.45，原声随视频片段承载，预览开启且音量为 100%。四份导出音频的三段抽样与原片波形相关系数分别约为 0.999、0.958、0.969，未测得可见的相对漂移。成片均保留 S1 的讲者和台词顺序。页面记录的生成耗时分别约为 45 分、40 分、39 分、32 分。 [002 波形](../../../reports/style-replication-20261208-p0/002-result-audio.txt) · [003 波形](../../../reports/style-replication-20261208-p0/003-result-audio.txt) · [004 A 波形](../../../reports/style-replication-20261208-p0/004A-result-audio.txt) · [004 B 波形](../../../reports/style-replication-20261208-p0/004B-result-audio.txt)

| 用例 | 结论 | 成片核对 | 时间轴核对 | 证据 |
|---|---|---|---|---|
| STYLE-002 | 未通过 | 随口播出现 `newbie`、`tricks`、`canvas` 等短字，存在近似 3%～4% 的整体推近。关键词是直接叠在原画面上的文字，缺少参考片的浅底浮层，重点区域没有同等清晰的局部推近。 | 一条视频轨和 18 条用于关键词分阶段进场的文字水印轨。`newbie` 从约 1.44 秒、`tricks` 从 5.16 秒、`canvas` 从 8.24 秒出现，位置与成片顺序对应。大量单片段轨道把主视频挤到视口下方。 | [MP4](../../../reports/style-replication-20261208-p0/002-result.mp4) · [抽帧](../../../reports/style-replication-20261208-p0/002-result-frames.jpg) · [时间轴](../../../reports/style-replication-20261208-p0/002-timeline.json) · [推近测量](../../../reports/style-replication-20261208-p0/002-frame-scale.txt) |
| STYLE-003 | 通过 | 英文字幕近底部居中，白字配黄字词级高亮，按语句切换。三个抽样词和原声匹配。字幕尺寸较小。 | 原文字幕轨三段分别为 00:00.50～00:03.24、00:03.78～00:06.86、00:07.36～00:09.42，另有一条带原声的视频轨。 | [MP4](../../../reports/style-replication-20261208-p0/003-result.mp4) · [抽帧](../../../reports/style-replication-20261208-p0/003-result-frames.jpg) · [时间轴](../../../reports/style-replication-20261208-p0/003-timeline.json) |
| STYLE-004 | 未通过 | A 为底部黄白句级字幕，B 为分布在画面边缘的词级标签，切换参考确实产生差异。B 在 `Framer / newbie` 等处有字级层次，未见浅底卡片，画面构图在 10 个抽样点与原片一致。 | A 有一条视频轨及一条三段原文字幕轨。B 有一条视频轨及 14 条文字水印轨。轨道类型与两份成片的包装方式对应，B 主视频同样在首屏折叠范围以下。 | [A MP4](../../../reports/style-replication-20261208-p0/004A-result.mp4) · [B MP4](../../../reports/style-replication-20261208-p0/004B-result.mp4) · [A 时间轴](../../../reports/style-replication-20261208-p0/004A-timeline.json) · [B 时间轴](../../../reports/style-replication-20261208-p0/004B-timeline.json) · [B 推近抽测](../../../reports/style-replication-20261208-p0/004B-frame-scale.txt) |

## 成片评分

| 成片 | 风格 / 5 | 画面 / 2 | 原声与素材 / 2 | 交付 / 1 | 总分 / 10 | 主要扣分 |
|---|---:|---:|---:|---:|---:|---|
| STYLE-002 | 2.75 | 1.75 | 2.00 | 1.00 | **7.5** | 完成了关键词分层和轻微推近，缺少浅底卡片，强调力度和可读性偏弱。 |
| STYLE-003 | 4.75 | 1.75 | 2.00 | 1.00 | **9.5** | 位置、白字和黄色词级强调符合参考。字幕偏小，最早口播与首句字幕之间有轻微偏差。 |
| STYLE-004 A | 4.50 | 1.75 | 2.00 | 1.00 | **9.3** | 底部黄白样式符合参考。中段一句接近 4 秒，换句偏疏，长句在正常播放尺寸下较难扫读。 |
| STYLE-004 B | 2.25 | 1.75 | 2.00 | 1.00 | **7.0** | 部分词有层级和颜色区分，缺少参考片式卡片和推近，词级标注偏小。 |
| STYLE-009 重新导出 | 4.75 | 1.75 | 2.00 | 1.00 | **9.5** | 与 STYLE-003 一致，保留底部字幕、词级高亮和原声。 |

## STYLE-009 编辑器续验

从 STYLE-003 成片卡打开编辑器，重开前后可见同一视频轨和片段标识，字幕轨仍为三段。播放头实测定位在 1.74、5.30、8.34 秒，三处预览分别显示含 `newbie`、`tricks`、`canvas` 的字幕，白色正文、黄色强调与近底部位置在重开后保持。预览播放时视频原声启用，媒体在同一时间正常解码。 [重开前抽查](../../../reports/style-replication-20261208-p0/003-anchor-sample.json) · [重开后抽查](../../../reports/style-replication-20261208-p0/003-reopened-sample.json) · [重开后的字幕和时间轴](../../../reports/style-replication-20261208-p0/003-reopened-canvas.png) · [工程内视频与轨道标识](../../../reports/style-replication-20261208-p0/009-reopened-identity.json)

三段字幕均可从时间轴选中。按画布尺寸重新导出的 MP4 为 1920×1080、9.471 秒，完整解码 284 帧，三处抽样的画面、字幕位置和高亮与首次输出一致。三处原声匹配结果一致。 [中段字幕选中](../../../reports/style-replication-20261208-p0/009-middle-selection.png) · [导出完成](../../../reports/style-replication-20261208-p0/009-export-completed.png) · [重新导出 MP4](../../../reports/style-replication-20261208-p0/009-editor-export.mp4) · [三处帧对比](../../../reports/style-replication-20261208-p0/009-first-vs-reexport-frames.json) · [重新导出波形](../../../reports/style-replication-20261208-p0/009-editor-export-audio.txt)

两份 YouTube 产物的关键词分段轨道可以滚动查看，置底的视频轨和原声控件均实际显示。 [002 视频轨](../../../reports/style-replication-20261208-p0/002-editor-source-row.png) · [004 B 视频轨](../../../reports/style-replication-20261208-p0/004B-editor-source-row.png)

## 云效缺陷

2026-12-09，STYLE-002（WLAX-1163）和 STYLE-004 B（WLAX-1165）因同样缺少浅底浮层和明显的局部推近，合并提交为 FWXC-968。查重核对了 FWXC-958 的生成中止和 FWXC-925 的直接编辑运镜限制，两者触发条件及结果均有区别。已回读正文和 10 个附件，其中 4 张原图已嵌入。状态为「🤔AI提缺陷」，负责人陈圣融，优先级中，严重程度 3-一般。 [FWXC-968](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=20e107620ceb47173cfac621c5) · [提交回执](../../../reports/style-replication-defects-20261209/submit-result.json)
