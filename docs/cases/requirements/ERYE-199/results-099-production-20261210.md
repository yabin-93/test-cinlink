# ERYE199-099 · 指定译声句分割

2026-12-10，生产环境复测 **通过，4/4 个变体通过**。分别新建译文配音和双语配音会话，生成各有五个可编辑中文译声句段的工程。基础场景结束后撤销分割、恢复原句，再通过媒体面板加入 12 秒独立音频 D。 [译文会话](https://app.cinlink.ai/c/0b87d212-14c3-43ba-a28d-8edf5464d9ce) · [双语会话](https://app.cinlink.ai/c/e1895abd-ed97-4779-89a5-cbf41e225afc)

选择两种工程的第二句「不论／无论人们如何看待《平价医疗法案》，」，在句中点附近用编辑器的「分割所选片段」操作。

| 场景 | 结果 | 原句范围（秒） | 切点（秒） | 分割后两段（秒） | 独立音频 D | 截图 |
|---|---|---|---|---|---|---|
| 译文配音 | 通过 | 8.60～11.19 | 9.87 | 8.60～9.87、9.87～11.19 | — | [分割](../../../../reports/erye199-099-production-20261210/T1/split-after.png) · [重开](../../../../reports/erye199-099-production-20261210/T1/reopened.png) |
| 双语配音 | 通过 | 8.60～10.81 | 9.70 | 8.60～9.70、9.70～10.81 | — | [分割](../../../../reports/erye199-099-production-20261210/T2/split-after.png) · [重开](../../../../reports/erye199-099-production-20261210/T2/reopened.png) |
| 译文配音＋独立音频 | 通过 | 8.60～11.19 | 9.87 | 8.60～9.87、9.87～11.19 | 保持 6.00～18.00 秒 | [分割](../../../../reports/erye199-099-production-20261210/X1/split-after.png) · [重开](../../../../reports/erye199-099-production-20261210/X1/reopened.png) |
| 双语配音＋独立音频 | 通过 | 8.60～10.81 | 9.70 | 8.60～9.70、9.70～10.81 | 保持 6.00～18.00 秒 | [分割](../../../../reports/erye199-099-production-20261210/X2/split-after.png) · [重开](../../../../reports/erye199-099-production-20261210/X2/reopened.png) |

四组译声轨都从 5 段变成 6 段，仅目标句被切开。两段在切点相接，总时长等于原句。相邻译声、字幕文本和时码、视频、原声、BGM 及独立音频保持一致。撤销恢复原句，重做恢复两段，刷新重开保留分割结果。

分割前后的原生预览录音在切点两侧及后一处相邻译声的波形对齐。双语组补充录制上一句。实际编辑期间未观察到新增生成任务。 [试听对照](../../../../reports/erye199-099-production-20261210/audio-comparison.json) · [双语上一句录音](../../../../reports/erye199-099-production-20261210/X2/previous-sentence-extra.webm) · [逐组核验](../../../../reports/erye199-099-production-20261210/verified-matrix.json)

本轮采用生产 Ego Browser 界面实测，固定自动化登记为 PLAN。ERYE-199 本地台账更新为 **122 通过、19 未通过**。 云效「重构-2:112-1」计划中的 WLAX-1065 已从未通过更新为通过，并完成回读。 [云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59) [执行状态](execution-status-099-production-20261210.json)
