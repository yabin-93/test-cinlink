# ERYE199-051「选择媒体」入口生产复测

**结果：通过。** 新项目及同项目内第二个无视频工程的会话均显示并可点击「选择媒体」。选入 MP4 后入口隐藏，刷新仍打开各自的工程。上轮观察到的空会话误载同项目其他会话视频，本轮未复现。

2026-12-01，在 CinLink 生产环境通过 Ego Browser 新建专用项目。两个测试会话均先用纯文本创建，不附素材，随后通过视频编辑器的「选择媒体」入口导入各自的 MP4。

| 场景 | 无视频工程 | 选入 MP4 后 | 刷新重开 |
| --- | --- | --- | --- |
| 新项目的首个会话 | 「选择媒体」可用，时间线为空。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/clean-before.png) | 加载 10 秒视频工程，入口隐藏。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/clean-after.png) | 同一会话、工程名称和视频轨，仍可预览 10 秒视频，入口仍隐藏。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/clean-refresh.png) |
| 同项目内的第二个会话，首个会话已有工程 | 「选择媒体」可用，时间线为空，未打开首个会话的 10 秒视频。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/existing-project-before.png) | 加载独立的 20 秒 F20 视频工程，入口隐藏。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/existing-project-after.png) | 同一会话、工程名称和视频轨，仍可预览 20 秒 F20，入口仍隐藏。[截图](../../../../reports/erye199-051-entry-production-20261201-185412/existing-project-refresh.png) |

以相同会话路径、工程显示名称、页面视频轨和片段时码、预览规格核对刷新身份。首轮脚本额外要求的片段 ID 未由页面提供，已按上述可观察证据复核判定。

[首个生产会话](https://app.cinlink.ai/c/ab2a3818-ce42-45dd-b729-0340b1db5f8b) · [第二个生产会话](https://app.cinlink.ai/c/955a86e0-b769-44dd-a137-13f56520419d) · [详细核验数据](../../../../reports/erye199-051-entry-production-20261201-185412/outcome.json) · [11 月 30 日原报告](results-full-production-20261130-11-27-10.md)
