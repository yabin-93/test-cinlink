# 首页画质增强 · 9 条未通过用例复测

2026-12-18 11:21（北京时间） · [原始报告](results-019-066-production-20261217.md) · [用例设计](cases.md#qenh-019) · [状态与证据索引](execution-status-retest-9-production-20261218.json)

本轮共 9 条，4 条未通过、3 条通过、2 条阻塞。原始报告保留 12 月 17 日的结论。

## 复测发现

- 019 的视频选择标签已修正，拖放提示和更多设置仍有本地化问题。
- 029～033 的文件都未误入首页。031 在弹窗内静默接收两条视频，按现有单选验收标准仍未通过。
- 037、048、051 分别新建会话。048 按用例停在确认前。037 和 051 在原会话继续验证补传或确认后的交付。

已有云效问题仅作复测记录，未新增或关闭缺陷。拖放通过浏览器文件拖放事件模拟，核对实际目标及接收字节。033 的系统文件筛选按网页声明核对，未目视系统窗口中 PNG 的置灰状态。

## 逐条结论

| 用例与会话 | 优先级 | 结果 | 评分 | 实际表现 | 证据 |
|---|---|---|---|---|---|
| QENH-019 | P1 | 未通过 | — | 「视频」「选择视频」已中文化，仍有英文拖放提示 or drag and drop，分辨率及提示词仍显示「目标解决方案」「即时(可选)」。关闭后 21 个会话标识无新增。 | [设置](../../../reports/qenh-retest-20261218-0958/019-details.png) |
| [QENH-029](https://app.cinlink.ai/c/4bc40d87-08a0-4d85-a702-c3d7859486ba) | P0 | 阻塞 | — | 拖入 F20 正常，首页无残留。11:20 仍在合成画面并编码。已重开，原片单轨 0～20 秒，5 秒、15 秒定位播放正常，未再出现预览报错。无可验收成片。 | [拖入后](../../../reports/qenh-retest-20261218-0958/029.png) · [拖放落点](../../../reports/qenh-retest-20261218-0958/029-proof.json) · [提交前](../../../reports/qenh-retest-20261218-0958/029-ready.png) · [最新进度](../../../reports/qenh-retest-20261218-0958/029-follow1117.png) · [本次时间轴](../../../reports/qenh-retest-20261218-0958/029-check1117-timeline.png) · [前次进度](../../../reports/qenh-retest-20261218-0958/029-last.png) · [预览报错](../../../reports/qenh-retest-20261218-0958/029-beforeExport-point0-timeline.png) · [恢复](../../../reports/qenh-retest-20261218-0958/029-recovered-point0-timeline.png) · [制作中重开](../../../reports/qenh-retest-20261218-0958/029-opened-timeline.png) · [定位记录](../../../reports/qenh-retest-20261218-0958/029-beforeExport-points.json) |
| [QENH-030](https://app.cinlink.ai/c/b02bdf8e-ec61-4d19-8109-c28d068e6cd2) | P0 | 未通过 | 9/10 | 拖入 9s.mp4 后仅保留新片，档位 2K 和文字保持。成片 2560×1440，284 帧，比原片多 1 帧，仍在容差内。原声偏移 0 ms，刷新前后均为 0～9.45 秒原片单轨。两次下载保存的文件均为 HTML。 | [拖入后](../../../reports/qenh-retest-20261218-0958/030.png) · [拖入前](../../../reports/qenh-retest-20261218-0958/030-previous.png) · [拖放落点](../../../reports/qenh-retest-20261218-0958/030-proof.json) · [提交前](../../../reports/qenh-retest-20261218-0958/030-ready.png) · [会话](../../../reports/qenh-retest-20261218-0958/030-end.png) · [可播放文件](../../../reports/qenh-retest-20261218-0958/030.mp4) · [首下](../../../reports/qenh-retest-20261218-0958/030-download.json) · [重下](../../../reports/qenh-retest-20261218-0958/030-retry-download.json) · [媒体](../../../reports/qenh-retest-20261218-0958/030-analysis.json) · [原帧](../../../reports/qenh-retest-20261218-0958/030-original.png) · [增强帧](../../../reports/qenh-retest-20261218-0958/030-result.png) · [时间轴](../../../reports/qenh-retest-20261218-0958/030-timeline.png) · [重开](../../../reports/qenh-retest-20261218-0958/030-reload-timeline.png) |
| QENH-031 | P0 | 未通过 | — | 拖入 F20 和 9s.mp4 后，弹窗直接显示两个附件，增强按钮可用，无拒绝或单选提示。文件选择器仍声明单选。关闭后首页为空，按步骤未提交。 | [拖入后](../../../reports/qenh-retest-20261218-0958/031.png) · [拖放落点](../../../reports/qenh-retest-20261218-0958/031-proof.json) · [关闭后](../../../reports/qenh-retest-20261218-0958/031-home.png) |
| QENH-032 | P0 | 通过 | — | 原有 F20 和 4K 保留。弹窗列出 PNG 和 WAV 并提示后缀不符合要求，两个文件都未添加，首页无附件。未提交。 | [拖入后](../../../reports/qenh-retest-20261218-0958/032.png) · [拖入前](../../../reports/qenh-retest-20261218-0958/032-previous.png) · [拖放落点](../../../reports/qenh-retest-20261218-0958/032-proof.json) · [关闭后](../../../reports/qenh-retest-20261218-0958/032-home.png) |
| QENH-033 | P1 | 通过 | — | 选择器仅声明视频后缀，取消选择后把同一 PNG 拖入空槽，明确提示后缀不符合要求，增强按钮禁用，首页无残留。未提交。 | [拖入后](../../../reports/qenh-retest-20261218-0958/033.png) · [拖放落点](../../../reports/qenh-retest-20261218-0958/033-proof.json) · [关闭后](../../../reports/qenh-retest-20261218-0958/033-home.png) |
| [QENH-037](https://app.cinlink.ai/c/03731cdf-4d25-41fe-a71b-16bdcbd4b17c) | P0 | 阻塞 | — | 截断文件正确拦截。原会话补传 F20，未残留坏片。11:20 仍在合成画面并编码。已重开，原片单轨 0～20 秒，5 秒、15 秒定位播放正常，未再出现预览报错。无可验收成片。 | [提交前](../../../reports/qenh-retest-20261218-0958/037-ready.png) · [反馈](../../../reports/qenh-retest-20261218-0958/037-response.png) · [确认前轨道](../../../reports/qenh-retest-20261218-0958/037-stop-timeline.png) · [补传](../../../reports/qenh-retest-20261218-0958/037r-draft.png) · [最新进度](../../../reports/qenh-retest-20261218-0958/037r-follow1117.png) · [本次时间轴](../../../reports/qenh-retest-20261218-0958/037r-check1117-timeline.png) · [前次进度](../../../reports/qenh-retest-20261218-0958/037r-last.png) · [预览报错](../../../reports/qenh-retest-20261218-0958/037r-beforeExport-point0-timeline.png) · [恢复](../../../reports/qenh-retest-20261218-0958/037r-recovered-point0-timeline.png) · [制作中重开](../../../reports/qenh-retest-20261218-0958/037r-opened-timeline.png) · [定位记录](../../../reports/qenh-retest-20261218-0958/037r-beforeExport-points.json) |
| [QENH-048](https://app.cinlink.ai/c/b6ac06e4-e9a2-43f5-829a-555e3532b822) | P1 | 通过 | — | 识别 3840×2160 与 1080p 冲突，说明宽高减半及像素数变化，给出保留 4K 和允许降档两项。按用例停在确认前，无成片，空白工程零片段。 | [提交前](../../../reports/qenh-retest-20261218-0958/048-ready.png) · [反馈](../../../reports/qenh-retest-20261218-0958/048-response.png) · [确认前轨道](../../../reports/qenh-retest-20261218-0958/048-stop-timeline.png) · [会话](../../../reports/qenh-retest-20261218-0958/048-end.png) |
| [QENH-051](https://app.cinlink.ai/c/0afb3f97-6bf9-42dc-971b-f3d909d9598b) | P0 | 未通过 | 9/10 | 先解释 4K 与 1080p 冲突，确认前无结果卡、零片段。选择 1080p 后生成 1 份预览。结果卡下载 4 次均为 11,135 字节 HTML。播放源为 1920×1080、30 fps、20 秒，原声抽样无偏移。重开同一 F20 单轨，0～20 秒，波形和缩略图正常。原中断未复现，下载验收失败。 | [提交前](../../../reports/qenh-retest-20261218-0958/051-ready.png) · [反馈](../../../reports/qenh-retest-20261218-0958/051-response.png) · [确认前轨道](../../../reports/qenh-retest-20261218-0958/051-stop-timeline.png) · [确认](../../../reports/qenh-retest-20261218-0958/051-confirm.png) · [前次进度](../../../reports/qenh-retest-20261218-0958/051-last.png) · [会话](../../../reports/qenh-retest-20261218-0958/051-end.png) · [可播放文件](../../../reports/qenh-retest-20261218-0958/051.mp4) · [首下](../../../reports/qenh-retest-20261218-0958/051-download.json) · [重下](../../../reports/qenh-retest-20261218-0958/051-retry-download.json) · [媒体](../../../reports/qenh-retest-20261218-0958/051-analysis.json) · [原帧](../../../reports/qenh-retest-20261218-0958/051-original.png) · [增强帧](../../../reports/qenh-retest-20261218-0958/051-result.png) · [时间轴](../../../reports/qenh-retest-20261218-0958/051-timeline.png) · [重开](../../../reports/qenh-retest-20261218-0958/051-reload-timeline.png) |

成片按来源及规格 4 分、画质及连续性 3 分、原声及同步 3 分评估。没有取得可核验文件的用例不评分。编辑器按原片轨道验收，交付规格以实际下载文件为准。


## 仍在编码的两条用例

11:20 本次回查核对了两条原任务编号，仍未出现成片卡和下载入口。重开后与上次各自片段标识一致。两个工程均为 1280×720 的 F20 原片单轨，0～20 秒，9 张缩略图全部加载，原声波形可见，音量 100%，未静音。本次在 5 秒和 15 秒均能直接定位播放。最终交付的 1080p 规格、画质及声画同步尚待成片验证。

10:30 回查时，029 仍显示「合成画面并编码」，037 补传后的进度为 1%。两条均未取得成片，依据用例中的生成未结束判定规则记阻塞。制作中的工程均为独立的 F20 原片，缩略图 9/9、波形、100% 音量正常，无额外片段。首次跳转提示「浏览器未能下载预览资源」，点击「重试预览」后恢复。从历史记录重开后，工程与片段标识不变，均能在 5 秒、15 秒处播放。仍待导出结束后从结果卡检查成片、下载及最终工程。

## 下载复核与评分依据

通过结果卡的下载按钮保存文件时，自动化浏览器收到扩展名为 MP4 的 HTML 文档。复核时直接在同一浏览器读取下载事件对应的地址，HTTP 状态为 200，类型为 video/mp4。下表列出的有效文件与卡片播放源逐字节相同。按成片必须可从下载按钮正常取得的口径，保存异常记为未通过。仅在 Ego Lite 自动化环境复现，尚未区分浏览器自动化、浏览器本身和产品下载实现的影响。不能据此断定增强生成失败或所有浏览器均受影响。

| 用例 | 下载按钮实际保存 | 同地址读取的有效文件 | 成片和时间轴复核 |
|---|---|---|---|
| 030 | 2 次均为 11,135 字节 HTML | 9,414,142 字节 | 2560×1440，完整解码 284 帧，约 9.47 秒。比原视频多 1 帧，无黑帧。对应木桌前讲者。重开仍为 1920×1080 原片，6 张缩略图和内嵌原声波形正常。 |
| 051 | 4 次均为 11,135 字节 HTML | 11,243,682 字节 | 1920×1080，20 秒，600 帧，无黑帧。重开仍为 1280×720 原片，9 张缩略图、波形、5 秒和 15 秒播放均正常。 |

两份有效文件的声音在首、中、尾与各自原片相关系数均至少为 0.999，测得偏移均为 0 ms。相同时码画面来源、构图和动作一致，细节改善不明显，均按规格及来源 4 分、画质 2 分、声音 3 分评分。分数针对实际视频，不能代表下载步骤通过。

[查看文件类型、字节数与 SHA-256 对照](../../../reports/qenh-retest-20261218-0958/download-comparison.json) · [030 下载地址回读](../../../reports/qenh-retest-20261218-0958/030-retry-http.json) · [051 下载地址回读](../../../reports/qenh-retest-20261218-0958/051-http-retry-http.json)
