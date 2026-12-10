# ERYE199-069、070 内嵌原声生产复测

2026-12-01，CinLink 生产环境。新建专用项目，在两个独立会话分别从「添加字幕」卡片提交原用例指令。每次只附本轮 F20 原片，任务均一次提交并完成。

| 用例 | 参数和提示词 | 结果 | 现场证据 |
| --- | --- | --- | --- |
| ERYE199-069 | 目标语言「不翻译」，显示「原文」。为这条视频添加原文字幕。 | **通过**。原文字幕轨＋视频轨，7 条英文原文字幕片段，英文原声内嵌在视频轨，返回及刷新重开后保持。 | [字幕截图](../../../../reports/erye199-069-070-embedded-production-20261201-181936/069/caption-overlay-2.1.png) · [刷新后的双轨](../../../../reports/erye199-069-070-embedded-production-20261201-181936/069/refreshed-preview.png) · [原声核验](../../../../reports/erye199-069-070-embedded-production-20261201-181936/069/source-audio-verification.json) · [生产会话](https://app.cinlink.ai/c/d049634a-c03b-49e3-ad25-90a0fb3d4a9a) |
| ERYE199-070 | 目标语言「简体中文」，显示「译文」。为这条视频添加简体中文字幕。 | **通过**。译文字幕轨＋视频轨，5 条简体中文字幕片段，英文原声内嵌在视频轨，返回及刷新重开后保持。 | [字幕截图](../../../../reports/erye199-069-070-embedded-production-20261201-181936/070/caption-overlay-2.1.png) · [刷新后的双轨](../../../../reports/erye199-069-070-embedded-production-20261201-181936/070/refreshed-preview.png) · [原声核验](../../../../reports/erye199-069-070-embedded-production-20261201-181936/070/source-audio-verification.json) · [生产会话](https://app.cinlink.ai/c/1022aa57-403b-41bf-96ac-8281d3dbc7ce) |

两条结果初次打开时均有可编辑字幕，画面叠加默认关闭。开启字幕显示后分别在 2.1 和 9.3 秒核对对应字幕，随后恢复初始显示设置。视频播放期间采集实际预览音频，首次进入和刷新后分别与 F20 对应位置比较，每段三处采样均匹配。两个会话的画面均显示 F20 源标记，视频为 1280×720、20 秒。

旧状态读取脚本收到 HTML 响应，本轮从已提交的原会话页面确认任务完成并采集证据。所有任务均未重发。

[测试进度](execution-status-current.md#retest-069-070-20261201) · [F20 素材清单](../../../../reports/erye199-069-070-embedded-production-20261201-181936/media.json)
