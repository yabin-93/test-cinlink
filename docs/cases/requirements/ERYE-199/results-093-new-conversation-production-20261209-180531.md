# ERYE199-093 生产新会话复测

2026-12-09，在生产环境新建会话复测 ERYE199-093，8 个变体为 8 通过、0 失败、0 阻塞。本地 141 条为 119 通过、22 失败、0 阻塞。

[本轮生产测试会话](https://app.cinlink.ai/c/e8a5a3d3-b25e-4bfd-bd4c-040c33f2c8de)

在同一新会话中分别生成译文配音和双语配音的独立工程。核对 BGM 与视频关联后，分别从 BGM 左、右手柄裁剪 0.5 秒；每项均从恢复后的基线开始。随后在两类工程分别添加 6～18 秒的独立音频补测。

回读按 BGM 的源素材、关联视频和裁剪后时码核对。首次按旧轨道标识读回出现偏差，已在同一工程复核 4 项译文裁剪及重开结果。

| 变体 | 操作 | 结果 | 实测 |
| --- | --- | --- | --- |
| 译文配音 | 裁头 | 通过 | 从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。 |
| 译文配音 | 裁尾 | 通过 | 从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。 |
| 双语配音 | 裁头 | 通过 | 从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。 |
| 双语配音 | 裁尾 | 通过 | 从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。 |
| 译文配音＋独立音频 | 裁头 | 通过 | 从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。 |
| 译文配音＋独立音频 | 裁尾 | 通过 | 从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。 |
| 双语配音＋独立音频 | 裁头 | 通过 | 从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。 |
| 双语配音＋独立音频 | 裁尾 | 通过 | 从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。 |

## 译文配音 · 裁头

从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。

视频位于 0.500～20.000 秒，源范围 0.500～20.000 秒。BGM 位于 0.500～20.000 秒，源范围 0.500～20.000 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-head-preview.webm)

- [T1-B-trim-head-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-head-after.png)
- [T1-B-trim-head-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-head-before.png)
- [T1-B-trim-head-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-head-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-trim-head-result.json)

## 译文配音 · 裁尾

从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。

视频位于 0.000～19.500 秒，源范围 0.000～19.500 秒。BGM 位于 0.000～19.500 秒，源范围 0.000～19.500 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-tail-preview.webm)

- [T1-B-trim-tail-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-tail-after.png)
- [T1-B-trim-tail-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-tail-before.png)
- [T1-B-trim-tail-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-B-trim-tail-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T1-trim-tail-result.json)

## 双语配音 · 裁头

从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。

视频位于 0.500～20.000 秒，源范围 0.500～20.000 秒。BGM 位于 0.500～20.000 秒，源范围 0.500～20.000 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-head-preview.webm)

- [T2-B-trim-head-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-head-after.png)
- [T2-B-trim-head-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-head-before.png)
- [T2-B-trim-head-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-head-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-trim-head-result.json)

## 双语配音 · 裁尾

从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音保持。试听、撤销、重做及重开均通过。

视频位于 0.000～19.500 秒，源范围 0.000～19.500 秒。BGM 位于 0.000～19.500 秒，源范围 0.000～19.500 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-tail-preview.webm)

- [T2-B-trim-tail-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-tail-after.png)
- [T2-B-trim-tail-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-tail-before.png)
- [T2-B-trim-tail-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-B-trim-tail-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/T2-trim-tail-result.json)

## 译文配音＋独立音频 · 裁头

从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。

视频位于 0.500～20.000 秒，源范围 0.500～20.000 秒。BGM 位于 0.500～20.000 秒，源范围 0.500～20.000 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-head-preview.webm)

- [X1-B-trim-head-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-head-after.png)
- [X1-B-trim-head-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-head-before.png)
- [X1-B-trim-head-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-head-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-trim-head-result.json)

## 译文配音＋独立音频 · 裁尾

从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。

视频位于 0.000～19.500 秒，源范围 0.000～19.500 秒。BGM 位于 0.000～19.500 秒，源范围 0.000～19.500 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-tail-preview.webm)

- [X1-B-trim-tail-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-tail-after.png)
- [X1-B-trim-tail-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-tail-before.png)
- [X1-B-trim-tail-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-B-trim-tail-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X1-trim-tail-result.json)

## 双语配音＋独立音频 · 裁头

从 BGM 发起裁头 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。

视频位于 0.500～20.000 秒，源范围 0.500～20.000 秒。BGM 位于 0.500～20.000 秒，源范围 0.500～20.000 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-head-preview.webm)

- [X2-B-trim-head-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-head-after.png)
- [X2-B-trim-head-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-head-before.png)
- [X2-B-trim-head-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-head-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-trim-head-result.json)

## 双语配音＋独立音频 · 裁尾

从 BGM 发起裁尾 0.5 秒，视频同步裁剪；字幕、原声、配音和独立音频 D 保持。试听、撤销、重做及重开均通过。

视频位于 0.000～19.500 秒，源范围 0.000～19.500 秒。BGM 位于 0.000～19.500 秒，源范围 0.000～19.500 秒。

裁剪保留侧已采集到预览声音。 [试听录音](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-tail-preview.webm)

- [X2-B-trim-tail-after](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-tail-after.png)
- [X2-B-trim-tail-before](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-tail-before.png)
- [X2-B-trim-tail-reopened](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-B-trim-tail-reopened.png)
- [裁剪核验](../../../../reports/erye199-093-new-conversation-production-20261209-180531/093/X2-trim-tail-result.json)

译文模式启动素材为 ERYE199-093-T1-F20.mp4。提示词为「将本轮上传的视频翻译成简体中文配音，并显示简体中文字幕。请保存可编辑的独立配音工程，保留视频、原声、原有背景音乐、配音和字幕各自的轨道。」。

双语模式启动素材为 ERYE199-093-T2-F20.mp4。提示词为「将本轮上传的原始视频翻译成简体中文配音，并显示中英双语字幕。使用本轮新上传的视频创建一份独立的可编辑分轨工程，保留视频、原声、原有背景音乐、配音和字幕各自的轨道，保持上一轮工程原样。」。
