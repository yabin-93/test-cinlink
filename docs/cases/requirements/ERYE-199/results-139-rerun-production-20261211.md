# ERYE199-139 生产复测

2026-12-11 使用既有双语翻译配音测试工程。N1 与 K 是同一独立音频素材的不同源区间，拖放前分别处于两条轨。**复测未通过**。 [测试会话](https://app.cinlink.ai/c/b32f0a47-6c7c-43d8-838c-89b04aa98a48) · [用例定义](cases.md#erye199-139) · [云效用例 WLAX-1103](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=ac1ec53d2bfb74256ddd17cf3d) · [逐项核验数据](execution-status-139-rerun-production-20261211.json)

| 核验项 | 实测结果 |
| --- | --- |
| 初始位置 | N1 在目标轨 2–6 秒，N2 在同一轨 8–12 秒，K 在另一条独立音轨 14–18 秒。 |
| 放置 K | 从 K 片段主体拖至 N1 所在轨的 4 秒并释放。K 到达 4–8 秒，进入 N1 的原轨。 |
| 轨道及非目标片段 | N1 和 N2 一起被移到新增音轨，时间区间保持。K 原轨被移除，音频轨总数仍为 6 条。主视频、关联 BGM、原声、译声、字幕及其他片段保持。 |
| 音频内容 | N1 和 K 各保留一段，原源范围、音量 100% 及未关联属性保持。分别隔离试听并录制，两段都检出音频信号。 |
| 撤销、重做和重开 | 撤销恢复基线，重做和保存重开复现上述落轨结果。测试后已复位并重开核对。 |

预期 K 到达 4–8 秒并放至新增音轨，固定 N1 和同轨 N2 保留在原轨。核验以轨道标识、片段身份与时间轴时码为准。

[拖放前](../../../../reports/erye199-139-rerun-production-20261211/before-editor.png) · [拖放后](../../../../reports/erye199-139-rerun-production-20261211/after-drop-editor.png) · [撤销](../../../../reports/erye199-139-rerun-production-20261211/after-undo-editor.png) · [重做](../../../../reports/erye199-139-rerun-production-20261211/after-redo-editor.png) · [保存重开](../../../../reports/erye199-139-rerun-production-20261211/after-reopen-editor.png) · [测试复位](../../../../reports/erye199-139-rerun-production-20261211/restored-reopened-editor.png)

试听时临时静音其他音轨，在 2.07–3.13 秒采集 N1，在 4.03–4.72 秒单独采集 K。两段录音均已解码并验证有信号，临时静音已撤销。 [N1 录音](../../../../reports/erye199-139-rerun-production-20261211/audition-N1.webm) · [K 录音](../../../../reports/erye199-139-rerun-production-20261211/audition-K.webm) · [声音核验数据](../../../../reports/erye199-139-rerun-production-20261211/audio-verified.json)
