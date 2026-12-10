# ERYE199-084 生产新会话复测

2026-12-09，生产环境新建会话复测 ERYE199-084 原文字幕场景，结果为失败。视频右移 1 秒后，视频和原声的编辑结果已保存。重开同一工程后，原文字幕由 7 段合并为 5 段；撤销平移回到 0 秒后再次重开，仍出现相同的字幕合并。 本地 141 条为 118 通过、23 失败、0 阻塞。

[新建测试会话](https://app.cinlink.ai/c/5de13b5b-5729-4b57-bc2c-96c99c4e1d44)

使用 ERYE199-084-F20-English-with-BGM.mp4，通过「添加字幕」卡片选择「不翻译」和「原文」。提示词为「为这条视频添加原文字幕。保留完整视频和原声，交付带原文字幕的 MP4，并保存可编辑工程。」。
由本轮成片进入可编辑工程。视频为 20 秒英语口播，自动生成 7 段原文字幕。其他 7 个工作流场景沿用 [本日上一轮结果](results-082-086-production-20261209-151056.md#erye199-084)。

| 操作 | 视频时间轴 | 原文字幕 |
| --- | --- | --- |
| 平移前 | 0～20 秒 | 7 段 |
| 拖动视频主体右移 1 秒并保存 | 1～21 秒，源范围仍为 0～20 秒 | 当前编辑页仍为 7 段 |
| 在新标签页重开同一个工程 | 1～21 秒 | 合并为 5 段，5.00 秒及 15.92 秒的分段边界消失 |
| 撤销并恢复到视频起点 0 秒，保存后再次重开 | 0～20 秒 | 从 7 段合并为 5 段 |

撤销、重做及恢复初始视频位置均通过。平移后在 3.1 秒试听，录音与源视频约 2.1 秒位置的原声匹配。视频恢复到 0 秒后，分段仍在重开时合并。

自动生成的 7 段字幕已覆盖原失败现象。额外尝试手动分段时，选中字幕后分割按钮未启用。

## 证据

- [基线截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/before-move.png)
- [右移后截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/S0-generated-V-move-after.png)
- [重开失败截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/S0-generated-V-move-reopen-observation.png)
- [恢复到 0 秒的基线截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/zero-move-before-reopen.png)
- [恢复到 0 秒后重开的截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/zero-move-reopened.png)
- [手动分段观察截图](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/segmented-guard.png)
- [平移及重开核验](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/result.json)
- [撤销后的重开核验](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/zero-move-control.json)
- [原声比对](../../../../reports/erye199-084-new-conversation-production-20261209-172400/084/source-audio-verification.json)
