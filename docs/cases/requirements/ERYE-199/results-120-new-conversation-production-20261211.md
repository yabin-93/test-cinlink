# ERYE199-120 生产新会话复测

2026-12-11，在 CinLink 生产环境从原片新建一个测试会话，完成 X1 译文工程并独立复测。结论为 **未通过**。正式用例的 X2 双语变体沿用上一轮记录，本次新会话复测范围为 X1。 [新测试会话](https://app.cinlink.ai/c/3cc48968-b87e-4002-84ba-b6c779700b4c) · [结构化状态](execution-status-120-new-conversation-production-20261211.json)

从 F20 原片经附件预检提交一次，成功生成新工程。核对视频、关联原生 BGM、独立原声、五句译声和字幕。生成工程末尾另有 20.00～20.37 秒的图片，作为未选对照保留。导入独立音频 D 并对齐 6～18 秒，在同轨放置未选中的 18～30 秒定位片段，确认 30 秒之后为空白。

| 操作 | 粘贴前选区 | 实际播放头 | 预期副本 | 实际副本 | 刷新重开 |
|---|---:|---:|---:|---:|---|
| Ctrl+C / Ctrl+V | 6 | 30.000 秒 | 6 | 0 | 没有副本，原时间轴保持 |
| macOS Command+C / Command+V 对照 | 6 | 30.000 秒 | 6 | 0 | 没有副本，原时间轴保持 |

两轮均未新增媒体或字幕副本，也未弹出提示。Command 对照观察到浏览器复制和粘贴事件。副本试听、对应的撤销重做以及字幕副本隔离因没有副本无法执行。云效未写入。

- [六类片段选中且播放头位于 30 秒](../../../../reports/erye199-120-new-conversation-production-20261211-1147/X1/120-before-paste-30s.png)
- [Ctrl 粘贴后](../../../../reports/erye199-120-new-conversation-production-20261211-1147/X1/120-after-paste.png) · [Command 粘贴后](../../../../reports/erye199-120-new-conversation-production-20261211-1147/X1-macos/120-after-paste.png) · [刷新重开](../../../../reports/erye199-120-new-conversation-production-20261211-1147/X1-macos/120-reopen-no-paste.png)
