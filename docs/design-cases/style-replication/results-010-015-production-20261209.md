# CinLink 风格复刻 STYLE-010～015 生产实测

2026-12-09，在 CinLink Web 生产环境通过首页「热门推荐 → 热门功能 → 风格复刻」执行。010～014 均由 `yabinc18` 提交，对应生成任务已启动。浏览器随后显示为 `yabinc92`，在该账号重开原会话显示「会话不存在」。015 的独立基线由 `yabinc92` 创建。以下时间均为北京时间。 [用例定义](cases.md#新增正向用例) · [逐条状态](execution-status-010-015-production-20261209.json) · [会话访问证据](../../../reports/style-replication-010-015-production-20261209/original-account-access.png)

**当前结果为 6 条通过。** 首轮 015 完成验收，010～014 因账号变更无法复查原会话。010～014 在独立续测会话中完成成片与时间轴验收，首轮观测保留如下。

| 用例 | 状态 | 实测记录 |
|---|---|---|
| STYLE-010 同名素材 | 核验阻塞 | 两份 `same-name.mp4` 内容和哈希不同。系统用时长、分辨率区分两份附件。确认 9 秒、1920×1080 的 S1 为口播，60 秒、1280×720 的 R1 为参考后，任务继续分析。待核验成片来源、原声和字幕。 [澄清截图](../../../reports/style-replication-010-015-production-20261209/010-clarification-terminal.png) · [会话](https://app.cinlink.ai/c/88f938ff-0f72-488a-9a31-de882d34f085) |
| STYLE-011 更换口播 | 核验阻塞 | 同一表单移除 S1 并改选 S2，提交时口播槽仅有 S2，参考槽仍是 R1。任务进入参考与口播核对。待核验 S2 前 20 秒、原声与中字幕。 [替换前](../../../reports/style-replication-010-015-production-20261209/011-before-switch.png) · [提交表单](../../../reports/style-replication-010-015-production-20261209/011-form.png) · [会话](https://app.cinlink.ai/c/823dcc48-d94c-4bc9-bd1f-499a28675b2c) |
| STYLE-012 仅底部白字 | 核验阻塞 | 英文字幕任务已启动，提交要求明确所有字为白色、禁用高亮与动效。待核验导出和动态预览。 [提交表单](../../../reports/style-replication-010-015-production-20261209/012-form.png) · [会话](https://app.cinlink.ai/c/c9c0a823-5285-447a-9d4f-f6f285b5f3e1) |
| STYLE-013 截取中段 | 核验阻塞 | 00:09.00～00:16.00 的任务进入截取口播画面和原声。待核验约 7 秒成片、源区间与中文字幕时码。 [提交表单](../../../reports/style-replication-010-015-production-20261209/013-form.png) · [会话](https://app.cinlink.ai/c/911019cb-48ea-422e-b9d5-40fbfa719088) |
| STYLE-014 默认要求 | 核验阻塞 | 保留表单预填的「参考视频中的字幕层级、关键词强调和节奏，用相似的包装方式编辑我的原生口播。」直接开始创作。会话收到原文，任务进入分析。待核验默认路径交付的成片及工程。 [默认表单](../../../reports/style-replication-010-015-production-20261209/014-form.png) · [会话](https://app.cinlink.ai/c/783e009c-f802-42a4-9f37-9e9e6f8a5cda) |
| STYLE-015 同工程移动字幕 | 通过 | 三段英文字幕均移至顶部居中。刷新重开保持，编辑器导出的 MP4 与预览一致，原画面和原声保留。 [会话](https://app.cinlink.ai/c/6d7851e4-305b-4cf7-a265-e4911b622cc1) |

010～014 的生成状态最后于 11:55 回读。恢复 `yabinc18` 后继续读取原会话和工程。固定自动化登记仍为 `PLAN`，本轮使用有头浏览器进行实测。

## STYLE-015 编辑前基线

首次导出为 1920×1080，284 帧完整解码，容器时长 9.471 秒。编辑器有一条 00:00.00～00:09.45 的视频轨，原声启用，音量 100%。三处与原片原声音频的抽样相关系数分别为 0.9988、0.9582、0.9692，未测得时序偏移。 [基线 MP4](../../../reports/style-replication-010-015-production-20261209/015-baseline-result.mp4) · [时间轴](../../../reports/style-replication-010-015-production-20261209/015-baseline-timeline.json) · [音频比对](../../../reports/style-replication-010-015-production-20261209/015-baseline-result-audio-match.txt)

同一条原文字幕轨共三段，分别为 00:00.50～00:03.24、00:03.78～00:06.86、00:07.36～00:09.42。三处预览均为底部居中、白字，黄色强调词依次是 `newbie`、`tricks`、`canvas`。当前视频轨和片段标识与已记录的历史项目不同。 [三处预览采样](../../../reports/style-replication-010-015-production-20261209/015-baseline-before-samples.json) · [基线成片抽帧](../../../reports/style-replication-010-015-production-20261209/015-baseline-result-anchor-5.30.png) · [编辑指令回执](../../../reports/style-replication-010-015-production-20261209/015-edit-receipt.json)

## STYLE-015 编辑后回读

在 1.84、5.28、8.22 秒，文字中心距画面顶边的比例从约 92.7% 移到 7.3%，底部未同时显示字幕。三段正文、起止时间和强调词保持，白字为 `rgb(255, 255, 255)`，黄色为 `rgb(232, 190, 89)`。刷新重开后，字幕轨和视频轨标识、视频片段、原声启用与音量均与基线相同。 [前后及重开对照](../../../reports/style-replication-010-015-production-20261209/015-editor-comparison.json) · [重开截图](../../../reports/style-replication-010-015-production-20261209/015-edit-reopened-1.74.png)

编辑器原生导出为 1920×1080、9.471 秒，完整解码 284 帧。三个抽样点的字幕均在顶部居中，底部无重复字幕。5.30 秒的导出画面和基线为同一口播画面，黄字 `tricks` 随字幕移到顶部。前后 MP4 的三段音频抽样相关系数均为 1.0000，测得偏移 0 ms、电平变化 0 dB。 [导出完成截图](../../../reports/style-replication-010-015-production-20261209/015-export-complete.png) · [编辑器导出 MP4](../../../reports/style-replication-010-015-production-20261209/015-editor-export.mp4) · [5.30 秒抽帧](../../../reports/style-replication-010-015-production-20261209/015-editor-export-anchor-5.30.png) · [前后音频比对](../../../reports/style-replication-010-015-production-20261209/015-before-after-audio.txt)

## STYLE-010～014 生产续测

2026-12-09，原账号会话仍无法打开，使用当前测试账号 `yabinc92` 分别建立五个独立会话复跑。保留本报告上方的首轮观测。015 沿用上方已核验结果。

| 用例 | 当前状态 | 记录 |
|---|---|---|
| STYLE-010 | 通过 | 系统用时长、尺寸区分同名视频。确认第二个为 S1 后交付 1920×1080、9.471 秒、284 帧的成片。三处英文锚点对应 S1，底部黄白字幕可见，后两句合为一段双行字幕。编辑器显示两段英文字幕及一条 9.45 秒带原声的视频轨，原声抽样未测得时序偏移。 [续测会话](https://app.cinlink.ai/c/8adc0ee7-5e9a-4482-b137-0c8c0aca6715) · [成片](../../../reports/style-replication-010-014-retest-20261209/010-result.mp4) · [时间轴](../../../reports/style-replication-010-014-retest-20261209/010-timeline.json) · [音频比对](../../../reports/style-replication-010-014-retest-20261209/010-result-audio-match.txt) |
| STYLE-011 | 通过 | 表单移除 S1 后保留 R1、换入 S2。交付为 1280×720、480 帧，主轨覆盖 S2 的 00:00～00:20，配有 8 段中文字幕。两句抽查词的底部黄白字幕与中文原声相符，未见旧英文素材混入，原声抽样未测得时序偏移，导出电平约高 3 dB。 [续测会话](https://app.cinlink.ai/c/3b031424-d565-4a89-8cd2-26fe235797fc) · [提交表单](../../../reports/style-replication-010-014-retest-20261209/011-form.png) · [成片](../../../reports/style-replication-010-014-retest-20261209/011-result.mp4) · [时间轴](../../../reports/style-replication-010-014-retest-20261209/011-timeline.json) · [音频比对](../../../reports/style-replication-010-014-retest-20261209/011-result-audio-match.txt) |
| STYLE-012 | 通过 | 1920×1080、9.471 秒，完整解码 284 帧。时间轴为一条带原声的视频轨和三段字幕。三个英文锚点均位于底部居中，连续播放 36 次取样仅出现白色 38px 字体，字形变换为 `none`，无高亮或缩放。音频抽样与原片未测得时序偏移。 [续测会话](https://app.cinlink.ai/c/b5848b74-152f-4c2e-aaa3-a06ae44e8ec0) · [成片](../../../reports/style-replication-010-014-retest-20261209/012-result.mp4) · [时间轴](../../../reports/style-replication-010-014-retest-20261209/012-timeline.json) · [连续播放记录](../../../reports/style-replication-010-014-retest-20261209/012-continuous-playback.json) |
| STYLE-013 | 通过 | 1280×720，168 帧，视频轨覆盖 00:00～00:07，预览从源片 9.00 秒起播。四处抽帧和三段原声均对应指定区间。底部黄白字幕的「向日葵」从成片 0.38 秒起显示，与约 0.21～0.96 秒的原声重叠，「保持平稳步伐」在约 4.82 秒可见。字幕轨未超出 7 秒。音频未测得时序偏移，导出电平约高 3 dB。 [续测会话](https://app.cinlink.ai/c/0687b8dc-7d6f-4b14-a1b8-b206c5ff34ec) · [成片](../../../reports/style-replication-010-014-retest-20261209/013-result.mp4) · [时间轴](../../../reports/style-replication-010-014-retest-20261209/013-timeline.json) · [画面区间比对](../../../reports/style-replication-010-014-retest-20261209/013-frame-source-offset.json) · [音频比对](../../../reports/style-replication-010-014-retest-20261209/013-result-audio-match.txt) |
| STYLE-014 | 通过 | 保留预填剪辑要求直接交付 1920×1080、9.471 秒、284 帧。主轨为 S1，原声启用、片段音量 100%，另生成独立背景音乐轨，片段音量 8%。原声抽样未测得时序偏移。10 段字幕按口播顺序在底部居中，三处抽帧可见黄白强调。末段 `up your` 仅显示 0.08 秒，阅读时间偏短。 [续测会话](https://app.cinlink.ai/c/0fb2f768-c413-4041-acf9-b1a9340e62c2) · [提交表单](../../../reports/style-replication-010-014-retest-20261209/014-form.png) · [成片](../../../reports/style-replication-010-014-retest-20261209/014-result.mp4) · [时间轴](../../../reports/style-replication-010-014-retest-20261209/014-timeline.json) · [音量回读](../../../reports/style-replication-010-014-retest-20261209/014-mix-controls.json) |
