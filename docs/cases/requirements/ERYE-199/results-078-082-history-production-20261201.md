# ERYE199-078、082 历史工程切换生产复测

2026-12-01，**078 按最新口径复核通过，082 未通过**。在新建生产项目内分别创建两个独立会话。五轮均从原生卡片发送现行提示词，每轮重新附带同一段 F20 原片，均完成。

| 轮次 | 模式 | 实测 | 证据 |
| --- | --- | --- | --- |
| 078-1 | 不翻译／原文 | 原文字幕＋视频，英文原声与 F20 匹配。SRT 卡片可下载，字幕工程从会话工程列表切换。 | [当轮](../../../../reports/erye199-078-082-production-20261201-190836/078-S0-tracks.png) · [历史重开](../../../../reports/erye199-078-082-production-20261201-190836/078-S0-history-refreshed-missing-entry.png) |
| 078-2 | 简体中文／译文 | 译文字幕＋视频，英文原声与 F20 匹配。SRT 卡片可下载，字幕工程从会话工程列表切换。 | [当轮](../../../../reports/erye199-078-082-production-20261201-190836/078-S1-tracks.png) · [历史重开](../../../../reports/erye199-078-082-production-20261201-190836/078-S1-history-refreshed-missing-entry.png) |
| 078-3 | 翻译配音／双语 | 五轨齐全，预览显示双语，下载成片有中文配音。独立结果可重开。 | [当轮](../../../../reports/erye199-078-082-production-20261201-190836/078-T2-preview.png) · [历史重开](../../../../reports/erye199-078-082-production-20261201-190836/078-T2-history-refreshed.png) |
| 082-1 | 简体中文／译文 | SRT 正文为中文。原执行记录中，会话工具栏当时打开的是 078 第一轮的原文字幕工程。 | [当轮](../../../../reports/erye199-078-082-production-20261201-190836/082-S1-failure.png) · [历史重开](../../../../reports/erye199-078-082-production-20261201-190836/082-S1-history-refreshed-missing-entry.png) |
| 082-2 | 翻译配音／译文 | 成片有中文配音。编辑器仅显示原文字幕、视频、背景音乐、原声四轨。字幕正文为中文，轨道标为「原文字幕」，缺独立配音轨。 | [当轮](../../../../reports/erye199-078-082-production-20261201-190836/082-T1-settled-result.png) · [历史重开](../../../../reports/erye199-078-082-production-20261201-190836/082-T1-history-refreshed.png) |

078 两条 SRT 卡片提供字幕下载。按用户确认，此行为符合预期。第三轮从结果卡打开同一五轨工程。首次历史重开曾显示 7 个双语字幕片段，刷新及再次复核均显示初次进入时的 5 个，未据此认定内容丢失。

082 刷新后再次从配音结果进入，仍只有四轨。标为「原声」的片段文字为中文。本次从下载成片独立识别出中文语音，编辑器中原声音轨与译声的实际独立播放没有作为通过项。

[078 生产会话](https://app.cinlink.ai/c/56348125-c26d-4e09-a60c-318cb7d31ab3) · [082 生产会话](https://app.cinlink.ai/c/f18f7cb4-dac5-49b3-9ac3-99451a92d719) · [078 核验数据](../../../../reports/erye199-078-082-production-20261201-190836/078-outcome.json) · [082 核验数据](../../../../reports/erye199-078-082-production-20261201-190836/082-outcome.json) · [11 月 30 日报告](results-full-production-20261130-11-27-10.md)

## 078 历史结果入口复操作

2026-12-01 19:23，在同一生产会话核对卡片行为。第三轮成片在刷新前后均可从结果卡的「进入编辑器」打开五轨工程。回到前两轮，鼠标移到各自的 SRT 卡片时均无编辑入口。分别点击两张卡片，实际下载各自的 SRT，页面停留在原会话。刷新后仍是相同的下载行为，会话保留原有三轮。

[第一轮结果卡](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/before-refresh-S0-card.png) · [第二轮结果卡](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/before-refresh-S1-card.png) · [第三轮刷新后重开](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/after-refresh-T2-opened.png) · [核验记录](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/verification.json)

## 078 按确认口径复核工程切换

在原会话用工程列表切换 S0 和 S1，第三轮从成片进入编辑器。刷新前后 6 次切换均打开对应工程，视频轨标识、字幕语言和轨道组合与各轮基线一致。两轮字幕工程仍启用内嵌英文原声。原任务保持三轮。

刷新前的截图 · [078-S0](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-before-refresh-078-S0.png) · [078-S1](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-before-refresh-078-S1.png) · [078-T2](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-before-refresh-078-T2.png)

刷新后的截图 · [078-S0](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-after-refresh-078-S0.png) · [078-S1](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-after-refresh-078-S1.png) · [078-T2](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/revised-after-refresh-078-T2.png)

[工程切换核验数据](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/corrected-project-switch-verification.json) · [修订后结果](../../../../reports/erye199-078-082-production-20261201-190836/078-history-replay-20261201-192349/corrected-outcome.json)
