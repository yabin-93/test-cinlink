# 音乐踩点未通过用例复测

生产环境 · 北京时间 2026-12-15 18:02 · 3 条通过，1 条未通过。

4 份成片平均 9.50/10。022、024、042 本次未复现原问题，027 的字幕标点仍未呈现。四个工程的时间轴均已核对保存、重开和刷新结果。该结论仅反映本轮样本，不代表已确认修复。

[上轮报告](results-018-046-production-20261215.md) · [本轮状态](execution-status-retest-022-024-027-042-production-20261215.json) · [证据目录](../../../reports/mbeat-retest-022-024-027-042-20261215/)

复测上轮未通过的四条用例。041 上轮阻塞，本轮未执行。首轮结果保留在上轮报告中。按指令完成度 4 分、音画同步 3 分、镜头编排 3 分评估本次目标成片，未取得可核验目标文件时不打分。

| 用例 | 上轮缺陷 | 上轮评分 | 本轮结论 | 本轮评分 | 实际结果 | 编辑器和时间轴 |
|---|---|---:|---|---:|---|---|
| MBEAT-022 P0 换歌后按新节奏重新踩点 | FWXC-1044 | 8.5 | 通过 | 10.0 | 执行通过。30 秒 720 帧按近景、工厂、动作、离场顺序连续匹配，视频原速。三处硬切为 7.208、16.708、28.583 秒，均在指定窗口，距新曲对应低频起峰约 7、12、8 毫秒。只有 Funkorama 从 9.480 秒起连续播放，未见原切点残留。 | 时间轴为两段视频、两张图和一条 100% 配乐，保存重开及刷新后片段与边界一致。末切从上轮 29.14 秒变为 28.55 秒，28.4 秒仍是动作、28.8 秒已是离场。 |
| MBEAT-042 P0 切换会话后仅修改当前工程 | FWXC-1045 | 9.0 | 通过 | 10.0 | 执行通过。甲在会话中自动交付 1920×1080、30 fps 的 12 秒 MP4。360 帧均匹配首版前 12 秒，8.467 秒从近景切到工厂图，音乐取自 M4 的 134.980～146.980 秒。乙复导仍为 30 秒，900 帧匹配，5 个音频采样区间与首版一致。 | 甲仅余近景、工厂图及一条配乐，重开并刷新后三者最晚止于 12 秒。乙保持原有 9 段视频和 2 段配乐，原声 100%，音乐前 8 秒 35%、之后 100%。未发现跨会话改动。 |
| MBEAT-024 P1 只加快中段换镜节奏 | FWXC-1046 | 9.0 | 通过 | 10.0 | 执行通过。逐帧识别为近景、工厂、Spring、工厂、动作、离场，30 秒共五次切换。新增切点为 11.333 和 13.125 秒，误差不超过 1 帧，原三个切点不变。M4 从 134.980 秒连续播放。 | 图片轨有四段。刷新后分别选中 8.45～11.29 秒和 13.13～15.96 秒的工厂图，确认两个独立片段。Spring 独占 11.29～13.13 秒，重开与刷新后的轨道一致。 |
| MBEAT-027 P1 给踩点成片加字幕后再改文案 | FWXC-1047 | 8.0 | 未通过 | 8.0 | 改字后从编辑器导出 854×480 MP4，有效视频时长 30.033 秒。逐帧提取确认仅显示“你好”和“CinLink”，逗号与感叹号均未呈现。五个采样区间与原片音频相关系数均为 1.0000，未叠旧字幕。 | 初次识别正确。面板和字幕轨保留“你好，”及“CinLink！”，区间为 1.26～1.98 秒和 1.98～2.40 秒，刷新、重开一致。预览也缺失末尾标点，复现上轮差异。 |

## 首版准备及核验范围

022、042 甲和乙的首版任务都出现中断，使用原任务的重试入口后再次中断。已保留中断现场。确认时间轴为空且原素材仍在后，在同一工程内按原提示词继续准备首版。首版恢复与二次编辑单独判定。027 复用本地核准的 017 人声首版 MP4，在新会话重新添加字幕。

### MBEAT-022

[会话](https://app.cinlink.ai/c/c41e897d-6f8a-4e6a-8dd1-15a071faafc7) · [首版表单](../../../reports/mbeat-retest-022-024-027-042-20261215/22b-form.png) · [首版中断](../../../reports/mbeat-retest-022-024-027-042-20261215/22b-before-restore.png) · [恢复准备](../../../reports/mbeat-retest-022-024-027-042-20261215/22b-restore-form.png) · [首版轨道](../../../reports/mbeat-retest-022-024-027-042-20261215/22b-timeline.png) · [首版文件](../../../reports/mbeat-retest-022-024-027-042-20261215/22b.mp4) · [首版回复](../../../reports/mbeat-retest-022-024-027-042-20261215/22b-terminal.png) · [修改指令](../../../reports/mbeat-retest-022-024-027-042-20261215/22-form.png) · [任务回复](../../../reports/mbeat-retest-022-024-027-042-20261215/22-terminal.png) · [时间轴](../../../reports/mbeat-retest-022-024-027-042-20261215/22-timeline.png) · [重开](../../../reports/mbeat-retest-022-024-027-042-20261215/22-reopen-timeline.png) · [刷新](../../../reports/mbeat-retest-022-024-027-042-20261215/22-reload-timeline.png) · [轨道比对](../../../reports/mbeat-retest-022-024-027-042-20261215/22-persist.json) · [定位](../../../reports/mbeat-retest-022-024-027-042-20261215/22-samples.json) · [切点复核](../../../reports/mbeat-retest-022-024-027-042-20261215/22-boundary-samples.json) · [28.4 秒](../../../reports/mbeat-retest-022-024-027-042-20261215/22-boundary-preview-28.4.png) · [28.8 秒](../../../reports/mbeat-retest-022-024-027-042-20261215/22-boundary-preview-28.8.png) · [导出成片](../../../reports/mbeat-retest-022-024-027-042-20261215/22.mp4) · [实测](../../../reports/mbeat-retest-022-024-027-042-20261215/22.metrics.json) · [声音](../../../reports/mbeat-retest-022-024-027-042-20261215/22-continuity.json) · [逐帧检查](../../../reports/mbeat-retest-022-024-027-042-20261215/22-frame-check.json) · [下载来源](../../../reports/mbeat-retest-022-024-027-042-20261215/22-download.json)

### MBEAT-042

[甲会话](https://app.cinlink.ai/c/b5087eae-d2b4-49f2-ac3b-be8a73c839ad) · [乙会话](https://app.cinlink.ai/c/2fa05526-b1d9-4c82-990e-0faa643d5acc) · [首版表单](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-form.png) · [首版中断](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-before-restore.png) · [恢复准备](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-restore-form.png) · [首版轨道](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-timeline.png) · [首版文件](../../../reports/mbeat-retest-022-024-027-042-20261215/42b.mp4) · [甲首版画面](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-frame-check.json) · [首版回复](../../../reports/mbeat-retest-022-024-027-042-20261215/42b-terminal.png) · [乙中断](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb-before-restore.png) · [乙首版](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb.mp4) · [乙首版轨道](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb-end-timeline.png) · [乙原声](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb-isolated-playback.json) · [乙混音](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb-mix-playback.json) · [乙首版音量](../../../reports/mbeat-retest-022-024-027-042-20261215/42hb-voice.json) · [修改指令](../../../reports/mbeat-retest-022-024-027-042-20261215/42-form.png) · [任务回复](../../../reports/mbeat-retest-022-024-027-042-20261215/42-terminal.png) · [时间轴](../../../reports/mbeat-retest-022-024-027-042-20261215/42-timeline.png) · [重开](../../../reports/mbeat-retest-022-024-027-042-20261215/42-reopen-timeline.png) · [刷新](../../../reports/mbeat-retest-022-024-027-042-20261215/42-reload-timeline.png) · [轨道比对](../../../reports/mbeat-retest-022-024-027-042-20261215/42-persist.json) · [定位](../../../reports/mbeat-retest-022-024-027-042-20261215/42-samples.json) · [导出成片](../../../reports/mbeat-retest-022-024-027-042-20261215/42.mp4) · [实测](../../../reports/mbeat-retest-022-024-027-042-20261215/42.metrics.json) · [声音](../../../reports/mbeat-retest-022-024-027-042-20261215/42-continuity.json) · [逐帧检查](../../../reports/mbeat-retest-022-024-027-042-20261215/42-frame-check.json) · [乙复核](../../../reports/mbeat-retest-022-024-027-042-20261215/42-eth-timeline.png) · [乙导出](../../../reports/mbeat-retest-022-024-027-042-20261215/42-eth.mp4) · [乙人声](../../../reports/mbeat-retest-022-024-027-042-20261215/42-eth-voice.json) · [乙末段](../../../reports/mbeat-retest-022-024-027-042-20261215/42-eth-end-timeline.png) · [甲逐帧及声音](../../../reports/mbeat-retest-022-024-027-042-20261215/42-first12.json) · [下载来源](../../../reports/mbeat-retest-022-024-027-042-20261215/42-download.json) · [乙前后对照](../../../reports/mbeat-retest-022-024-027-042-20261215/42-eth-check.json)

### MBEAT-024

[会话](https://app.cinlink.ai/c/5e5c48e0-f3d2-4801-baf0-d7116d496187) · [首版表单](../../../reports/mbeat-retest-022-024-027-042-20261215/24b-form.png) · [首版轨道](../../../reports/mbeat-retest-022-024-027-042-20261215/24b-timeline.png) · [首版文件](../../../reports/mbeat-retest-022-024-027-042-20261215/24b.mp4) · [首版回复](../../../reports/mbeat-retest-022-024-027-042-20261215/24b-terminal.png) · [修改指令](../../../reports/mbeat-retest-022-024-027-042-20261215/24-form.png) · [任务回复](../../../reports/mbeat-retest-022-024-027-042-20261215/24-terminal.png) · [时间轴](../../../reports/mbeat-retest-022-024-027-042-20261215/24-timeline.png) · [重开](../../../reports/mbeat-retest-022-024-027-042-20261215/24-reopen-timeline.png) · [刷新](../../../reports/mbeat-retest-022-024-027-042-20261215/24-reload-timeline.png) · [轨道比对](../../../reports/mbeat-retest-022-024-027-042-20261215/24-persist.json) · [定位](../../../reports/mbeat-retest-022-024-027-042-20261215/24-samples.json) · [独立选中](../../../reports/mbeat-retest-022-024-027-042-20261215/24-selections.json) · [前段选中](../../../reports/mbeat-retest-022-024-027-042-20261215/24-selected-08.45.png) · [后段选中](../../../reports/mbeat-retest-022-024-027-042-20261215/24-selected-13.13.png) · [导出成片](../../../reports/mbeat-retest-022-024-027-042-20261215/24.mp4) · [实测](../../../reports/mbeat-retest-022-024-027-042-20261215/24.metrics.json) · [声音](../../../reports/mbeat-retest-022-024-027-042-20261215/24-continuity.json) · [逐帧检查](../../../reports/mbeat-retest-022-024-027-042-20261215/24-frame-check.json) · [下载来源](../../../reports/mbeat-retest-022-024-027-042-20261215/24-download.json)

### MBEAT-027

[会话](https://app.cinlink.ai/c/84c852c8-2d6e-42f9-a4d6-41883eb900d9) · [首版表单](../../../reports/mbeat-retest-022-024-027-042-20261215/27b-form.png) · [首版轨道](../../../reports/mbeat-retest-022-024-027-042-20261215/27b-timeline.png) · [首版文件](../../../reports/mbeat-retest-022-024-027-042-20261215/27b.mp4) · [首版回复](../../../reports/mbeat-retest-022-024-027-042-20261215/27b-terminal.png) · [时间轴](../../../reports/mbeat-retest-022-024-027-042-20261215/27-timeline.png) · [重开](../../../reports/mbeat-retest-022-024-027-042-20261215/27-reopen-timeline.png) · [刷新](../../../reports/mbeat-retest-022-024-027-042-20261215/27-reload-timeline.png) · [轨道比对](../../../reports/mbeat-retest-022-024-027-042-20261215/27-persist.json) · [定位](../../../reports/mbeat-retest-022-024-027-042-20261215/27-samples.json) · [导出成片](../../../reports/mbeat-retest-022-024-027-042-20261215/27.mp4) · [实测](../../../reports/mbeat-retest-022-024-027-042-20261215/27.metrics.json) · [字幕截帧](../../../reports/mbeat-retest-022-024-027-042-20261215/27-subtitles.png) · [原句对照](../../../reports/mbeat-retest-022-024-027-042-20261215/27-speech-test.json) · [字幕预览](../../../reports/mbeat-retest-022-024-027-042-20261215/27-rendered-preview-2.1.png) · [下载来源](../../../reports/mbeat-retest-022-024-027-042-20261215/27-download.json) · [字幕面板与预览](../../../reports/mbeat-retest-022-024-027-042-20261215/27-check-preview-2.1.png)

## 导出和时间判定

022、024、042 甲均取自本轮自动交付结果卡。027 改字后和 042 乙复核时由编辑器默认 480p 导出。027 的有效视频时长按 MP4 显示时间计算，音频封装尾部填充不计入画面时长。只对每例的目标成片评分，042 乙作为对照。

## 云效测试计划同步

2026-12-15 18:23 已同步至[云效「重构-2:112-1」音乐踩点](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b)。逐条回读 46 条用例，44 条已通过、1 条未通过、1 条暂缓。MBEAT-041 本轮未执行，保留暂缓。同步用例时未调整缺陷状态。

| 用例 | 云效编号 | 同步前 | 回读结果 |
| --- | --- | --- | --- |
| MBEAT-022 | [WLAX-1347](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/973c8271bcee9d0e30c1deb764) | 未通过 | 已通过 |
| MBEAT-024 | [WLAX-1349](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/b831e77e0eb9735cd33cf08306) | 未通过 | 已通过 |
| MBEAT-027 | [WLAX-1352](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/771dc4747ad6324e97dee6cf37) | 未通过 | 未通过 |
| MBEAT-042 | [WLAX-1367](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/96eaa53fdb2de7409466278ff8) | 未通过 | 已通过 |

[同步回执](../../../reports/testhub-mbeat-retest-022-024-027-042-20261215/verified.json)

## 云效缺陷状态

2026-12-15 18:26 依据生产复测结果，已关闭 MBEAT-022（FWXC-1044）、MBEAT-024（FWXC-1046）、MBEAT-042（FWXC-1045）对应的缺陷。MBEAT-027（FWXC-1047）的字幕标点问题仍能复现，保留「待确认」，未解决。4 条状态均已回读。

[缺陷记录](../../defects/MBEAT-018-046-production-20261215.md#复测后缺陷状态) · [云效回执](../../../reports/mbeat-018-046-defects-20261215/closure/verified.json)
