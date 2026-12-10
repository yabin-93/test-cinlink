# ERYE199-083 生产新会话复测

2026-12-09，在生产环境新建会话复测 ERYE199-083 译文配音分割，结果为通过。视频与关联 BGM 在 10.000 秒分割，独立原声、配音及字幕保持，预览、撤销重做和重开通过。 本地 141 条为 118 通过、23 失败、0 阻塞。

[新建测试会话](https://app.cinlink.ai/c/48b5e561-c353-48e4-98ae-a91d794e8545) · [本轮提交记录](../../../../reports/erye199-083-new-conversation-production-20261209-165321/T1-live/fixture.json)

使用 ERYE199-083-F20-English-with-BGM.mp4，在「翻译配音」卡片选择「简体中文」和「译文」，生成可编辑配音工程。其他 7 个场景沿用本日 [082～086 复测报告](results-082-086-production-20261209-151056.md#erye199-083) 的结果。

完整提示词为「将这条视频翻译成简体中文配音，并显示简体中文字幕。请生成可编辑的视频工程，保留视频、原声、原有背景音乐、译文配音和字幕各自的轨道。」。

配音成片生成后，另在同一会话设置已有 BGM 与原片双向联动并核对两侧时间范围。字幕正文为中文，轨名显示「原文字幕」，另有一条图片轨。分割后两轨内容保持。

## 操作与实测

在 10.000 秒选中视频并点击「分割所选片段」。预期关联 BGM 同点分割，独立原声、译声和字幕保持。

| 轨道 | 分割前 | 分割后 |
| --- | --- | --- |
| 视频 | 0.000～20.000 秒 | 0.000～10.000 秒、10.000～20.000 秒 |
| 背景音乐 | 0.000～20.000 秒 | 0.000～10.000 秒、10.000～20.000 秒 |
| 独立原声 | 0.000～20.000 秒 | 0.000～20.000 秒 |

切点预览通过，撤销通过，重做通过，重开核验通过。

## 分段原声补测

在同一新工程内先把独立原声分为 0～8.60、8.60～11.52、11.52～20 秒三段，再选中视频在 10 秒分割。中间段与上次失败时跨越切点的原声段范围一致。

结果为通过。视频和 BGM 同步在 10 秒分割，独立原声的 3 个片段均保留，切点预览和重开通过。

分割后原声片段为 0.000～8.600 秒、8.600～11.520 秒、11.520～20.000 秒。
测试结束后已撤销测试编辑并返回单段原声基线。

## 证据

- [before-split](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/before-split.png)
- [T1-V-split-after](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-V-split-after.png)
- [T1-V-split-preview](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-V-split-preview.png)
- [T1-V-split-reopened](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-V-split-reopened.png)
- [segmented-before-split](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/segmented-before-split.png)
- [T1-segmented-V-split-after](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-segmented-V-split-after.png)
- [T1-segmented-V-split-reopened](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-segmented-V-split-reopened.png)
- [editor-qualification](../../../../reports/erye199-083-new-conversation-production-20261209-165321/T1-live/editor-qualification.png)
- [核验结果](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/result.json)
- [完整核验记录](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-V-split-verification.json)
- [准备阶段记录](../../../../reports/erye199-083-new-conversation-production-20261209-165321/T1-live/current-state.json)
- [BGM 联动准备指令](../../../../reports/erye199-083-new-conversation-production-20261209-165321/T1-live/link-intent.json)
- [分段原声核验结果](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/segmented-result.json)
- [分段原声完整核验记录](../../../../reports/erye199-083-new-conversation-production-20261209-165321/083/T1-segmented-V-split-verification.json)
