# ERYE199-107 · 视频与 BGM 双向裁剪

2026-12-10，生产复测 **通过**。两种配音工程各完成视频及 BGM 的裁头、裁尾。八组均同步裁减 0.5 秒，字幕、独立原声、译声及 D 保持，撤销、重做和重开一致。 [译文配音＋独立音频会话](https://app.cinlink.ai/c/da666e29-78a4-4db1-91e6-c1692c9d776e) · [双语配音＋独立音频会话](https://app.cinlink.ai/c/091a13b3-e405-47c0-96b4-44396b35f6c5)

在生产「非项目」分别新建译文和双语会话，复用本轮会话的已核对基线。每一组开始前用原生撤销还原基线，再单独操作。分别在两种配音工程中加入 12 秒独立音频 D，放在 6.00～18.00 秒。视频与原生 BGM 从 0.00～20.00 秒开始。每组通过原生时间轴拖动裁剪手柄 0.5 秒。裁头预期时间轴为 0.50～20.00 秒、源入点为 0.50 秒。裁尾预期时间轴为 0.00～19.50 秒、源出点为 19.50 秒。以时间轴显示和客户端保存工程的回读为证据。

| 工程 | 操作 | 结果 | 视频时间轴（秒） | BGM 时间轴（秒） | 异常检查 | 证据 |
|---|---|---|---|---|---|---|
| 译文配音＋独立音频 | 视频裁头 | 通过 | 0.50～20.00 | 0.50～20.00 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X1/V-head-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X1/V-head-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X1/V-head-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X1/V-head-reopen.png) |
| 译文配音＋独立音频 | 视频裁尾 | 通过 | 0.00～19.50 | 0.00～19.50 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X1/V-tail-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X1/V-tail-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X1/V-tail-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X1/V-tail-reopen.png) |
| 译文配音＋独立音频 | BGM 裁头 | 通过 | 0.50～20.00 | 0.50～20.00 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X1/B-head-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X1/B-head-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X1/B-head-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X1/B-head-reopen.png) |
| 译文配音＋独立音频 | BGM 裁尾 | 通过 | 0.00～19.50 | 0.00～19.50 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X1/B-tail-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X1/B-tail-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X1/B-tail-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X1/B-tail-reopen.png) |
| 双语配音＋独立音频 | 视频裁头 | 通过 | 0.50～20.00 | 0.50～20.00 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X2/V-head-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X2/V-head-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X2/V-head-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X2/V-head-reopen.png) |
| 双语配音＋独立音频 | 视频裁尾 | 通过 | 0.00～19.50 | 0.00～19.50 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X2/V-tail-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X2/V-tail-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X2/V-tail-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X2/V-tail-reopen.png) |
| 双语配音＋独立音频 | BGM 裁头 | 通过 | 0.50～20.00 | 0.50～20.00 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X2/B-head-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X2/B-head-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X2/B-head-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X2/B-head-reopen.png) |
| 双语配音＋独立音频 | BGM 裁尾 | 通过 | 0.00～19.50 | 0.00～19.50 | — | [裁剪](../../../../reports/erye199-107-production-20261210/X2/B-tail-after.png) · [撤销](../../../../reports/erye199-107-production-20261210/X2/B-tail-undo.png) · [重做](../../../../reports/erye199-107-production-20261210/X2/B-tail-redo.png) · [重开](../../../../reports/erye199-107-production-20261210/X2/B-tail-reopen.png) |

临时静音其他音频轨，只试听原生 BGM。8/8 组的保留段录音有声。试听结束恢复原工程。 [试听核验](../../../../reports/erye199-107-production-20261210/audio-verification.json)

首次刷新时，译文组出现动态模块加载失败，双语组刷新超时。重新打开原会话后，逐组核对了保存结果。原生 BGM 的内部轨道 ID 在裁剪时重建，轨道位置、素材和视频关联均保持。 [首次刷新异常](../../../../reports/erye199-107-production-20261210/X1/first-reopen-V-head-error.png)

固定自动化登记为 PLAN，本地台账为 123 通过、18 未通过、0 阻塞。 [逐组核验](../../../../reports/erye199-107-production-20261210/verified-matrix.json) · [执行状态](execution-status-107-production-20261210.json)
