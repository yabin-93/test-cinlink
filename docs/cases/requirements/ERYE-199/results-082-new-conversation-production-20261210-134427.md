# ERYE199-082 生产新会话复测

2026-12-10，在生产环境新建会话复测 ERYE199-082，本轮未通过。首轮字幕正文为简体中文，时间轴显示「原文字幕」轨，预期为「译文字幕」轨。第二轮配音按人工验收判定通过。时间轴实际显示 6 轨，包含图片轨。两轮对应独立工程，回切和刷新后均打开对应工程。首轮在初次打开和刷新后均保留了原片英文原声。

[本轮测试会话](https://app.cinlink.ai/c/a8a56483-9d03-405d-9b04-68d3dd467e6c)

两轮使用同一份原片。第一轮添加简体中文译文字幕，第二轮从同一会话提交译文配音。

| 检查点 | 页面轨道 | 工程 |
| --- | --- | --- |
| 初次打开字幕 | 原文字幕、视频 | project_daa5e0b2-aaaf-4ef7-add2-6c6396342d58 |
| 第二轮译文配音（通过） | 图片、译文字幕（现场验收）、视频、原声、背景音乐、配音 | project_d8c93d0f-5658-4c4f-be67-0c480fe6af37 |
| 返回首轮字幕 | 原文字幕、视频 | project_daa5e0b2-aaaf-4ef7-add2-6c6396342d58 |
| 刷新后首轮字幕 | 原文字幕、视频 | project_daa5e0b2-aaaf-4ef7-add2-6c6396342d58 |
| 刷新后第二轮配音（通过） | 图片、译文字幕（现场验收）、视频、原声、背景音乐、配音 | project_d8c93d0f-5658-4c4f-be67-0c480fe6af37 |

初次打开的试听与源视频音频采样匹配。 [试听录音](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/S1-preview-audio.webm)

刷新重开的试听与源视频音频采样匹配。 [试听录音](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/reopened-S1-preview-audio.webm)

第二轮按用户现场验收通过。用户看到的是「译文字幕」，图片轨随本轮结果验收。浏览器轨道标题记录仍可查阅。 [浏览器轨道标题记录](../../../../reports/erye199-082-new-conversation-production-20261210-134427/visible-track-review-current.json)

## 证据

- [before-fixture](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/before-fixture.png)
- [checked-s1-result-after-refresh](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/checked-s1-result-after-refresh.png)
- [initial-t1](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/initial-t1.png)
- [reopened-s1-track](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/reopened-s1-track.png)
- [reopened-s1](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/reopened-s1.png)
- [reopened-t1](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/reopened-t1.png)
- [return-s1-track](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/return-s1-track.png)
- [return-s1](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/return-s1.png)
- [S1-audio-preview](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/S1-audio-preview.png)
- [S1-before-second](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/S1-before-second.png)
- [T1-before-submit](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/T1-before-submit.png)
- [T1-run-observation](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/T1-run-observation.png)
- [两轮工程核验数据](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/editor-verification.json)
- [刷新后首轮结果入口核验](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/checked-s1-result-after-refresh.json)
- [原声音频比对数据](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/source-audio-verification.json)
- [会话状态](../../../../reports/erye199-082-new-conversation-production-20261210-134427/082-live/latest-browser-state.json)
