# ERYE199-111 · 四步复合编辑的撤销与重做

2026-12-10，第二轮生产复测 **通过**。四步编辑均保存成功，4 次撤销、4 次重做逐项回到预期阶段。首次撤销恢复了 C1 原译文，视频/BGM 始终按一次关联编辑恢复。重开保留最后重做状态，目标译声只有分割后的两段。 [双语测试会话](https://app.cinlink.ai/c/478cea8f-90eb-4bcb-b88c-fa979702d32a)

本轮在生产「非项目」另开双语配音会话，以 F20 生成可编辑的音视频和双语字幕工程。通过媒体入口加入独立音频 D 并保存六轨基线。四步编辑依次完成，再对照每次操作后的时间轴和客户端保存内容，验证逐项撤销与重做。

| 阶段 | 实测 | 证据 |
|---|---|---|
| 原始基线 | 视频、BGM 0.00～20.00 秒，D 6.00～18.00 秒，原有 5 句译声。 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/0-saved-baseline.png) |
| 视频/BGM 平移后 | 视频和 BGM 均移到 1.00～21.00 秒，源范围保持。 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/1-V-B-move.png) |
| D 裁尾后 | D 为 6.00～17.50 秒，源出点为 11.50 秒。 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/2-D-trim.png) |
| 译声分割后 | 切点 10.03 秒，译声分成 8.60～10.04 秒和 10.04～11.51 秒。 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/3-T-split.png) |
| C1 改字后 | 第一条译文改为「恢复核验111」，英文原文、时码和其余内容保持。 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/4-C1-edit.png) |

| 操作 | 预期阶段 | 实际阶段 | 结果 | 证据 |
|---|---|---|---|---|
| 撤销1 | 译声分割后 | 译声分割后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/undo-1.png) |
| 撤销2 | D 裁尾后 | D 裁尾后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/undo-2.png) |
| 撤销3 | 视频/BGM 平移后 | 视频/BGM 平移后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/undo-3.png) |
| 撤销4 | 原始基线 | 原始基线 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/undo-4.png) |
| 重做1 | 视频/BGM 平移后 | 视频/BGM 平移后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/redo-1.png) |
| 重做2 | D 裁尾后 | D 裁尾后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/redo-2.png) |
| 重做3 | 译声分割后 | 译声分割后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/redo-3.png) |
| 重做4 | C1 改字后 | C1 改字后 | 通过 | [截图](../../../../reports/erye199-111-repeat-production-20261210/X2/redo-4.png) |

分割后和重开后均保留跨切点的工程预览录音。[分割后试听](../../../../reports/erye199-111-repeat-production-20261210/X2/3-T-split-preview.webm) · [重开后试听](../../../../reports/erye199-111-repeat-production-20261210/X2/final-reopened-preview.webm)

 固定自动化登记为 PLAN。本地 ERYE-199 台账为 **125 通过、16 未通过、0 阻塞**。 [逐步核验](../../../../reports/erye199-111-repeat-production-20261210/X2/outcome.json) · [执行状态](execution-status-111-repeat-production-20261210.json) · [重开截图](../../../../reports/erye199-111-repeat-production-20261210/X2/final-reopened.png)
