# ERYE199-085 生产新会话复测

2026-12-09，生产环境新建会话复测 ERYE199-085 原文字幕场景，结果为失败。裁头 0.5 秒失败，视频裁剪到 0.500～20.000 秒，源入点 0.500 秒并成功保存；重开时原文字幕由 7 段变为 5 段；裁尾 0.5 秒失败，视频裁剪到 0.000～19.500 秒，源出点 19.500 秒并成功保存；重开时原文字幕由 7 段变为 5 段。 本地 141 条为 118 通过、23 失败、0 阻塞。

[新建测试会话](https://app.cinlink.ai/c/a766aada-d938-42ae-a056-c4f1fce15e4f)

使用 ERYE199-085-F20-English-with-BGM.mp4，选择「添加字幕」「不翻译」「原文」。提示词为「为这条视频添加原文字幕。保留完整视频和原声，交付带原文字幕的 MP4，并保存可编辑工程。」。从本轮成片进入编辑器。
其余七个工作流的 14 个裁剪变体沿用 [本日上一轮复测结果](results-082-086-production-20261209-151056.md#erye199-085)。

| 场景 | 结果 | 实测 |
| --- | --- | --- |
| 裁头 0.5 秒 | 失败 | 视频裁剪到 0.500～20.000 秒，源入点 0.500 秒并成功保存；重开时原文字幕由 7 段变为 5 段。 |
| 裁尾 0.5 秒 | 失败 | 视频裁剪到 0.000～19.500 秒，源出点 19.500 秒并成功保存；重开时原文字幕由 7 段变为 5 段。 |

## 对照检查

生成后未进行裁剪时直接重开同一工程，字幕由 7 段变为 5 段。

每项裁剪均独立执行。两项的撤销、重做及恢复 20 秒基线已核对。

裁头 0.5 秒、裁尾 0.5 秒保留区间的预览录音与对应时码的源视频原声匹配。

## 证据

- [S0-V-trim-head-observation](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-observation.png)
- [S0-V-trim-head-readback-after](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-readback-after.png)
- [S0-V-trim-head-readback-final-after](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-readback-final-after.png)
- [S0-V-trim-head-readback-final-reopen-observation](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-readback-final-reopen-observation.png)
- [S0-V-trim-head-readback-reopen-observation](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-readback-reopen-observation.png)
- [S0-V-trim-head-retry-after](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-retry-after.png)
- [S0-V-trim-head-retry-reopen-observation](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-head-retry-reopen-observation.png)
- [trim-head-before](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/trim-head-before.png)
- [S0-V-trim-tail-after](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-tail-after.png)
- [S0-V-trim-tail-reopen-observation](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/S0-V-trim-tail-reopen-observation.png)
- [trim-tail-before](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/trim-tail-before.png)
- [baseline](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/baseline.png)
- [unedited-reopened](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/unedited-reopened.png)
- [裁头核验](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/trim-head-result.json)
- [裁尾核验](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/trim-tail-result.json)
- [未裁剪对照](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/unedited-control.json)
- [原声比对](../../../../reports/erye199-085-new-conversation-production-20261209-173115/085/source-audio-verification.json)
