# ERYE199-137 全选删除时间轴对象生产复测

2026-12-03 · CinLink 生产环境 · Ego Lite 有头浏览器

<a id="erye199-137"></a>

**通过。** 一次全选删除后时间轴清空，刷新后仍为空。Ctrl+A 实际选中 25 个对象，其中 7 个是灰显原文字幕片段。撤销恢复原对象，重做还原删除结果。素材库保留，独立 D 可以重新加入。

云效 FWXC-783 对应 ERYE199-137。本轮使用新项目生成译文配音工程，在工程媒体库登记独立音频 D，用同一原视频对应的英文 SRT 补齐应用中显示为「原文字幕」的独立轨道，再将其隐藏。在时间轴按 Ctrl+A 并按一次 Delete，依次检查素材库、撤销、重做、刷新重开及重新放入 D。

| 步骤 | 实际观察 | 证据 |
|---|---|---|
| 前置 | 时间轴共 25 个对象。灰显原文字幕 7 个，独立音频 D 放在 6～18 秒。 | [前置截图](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/baseline.png) |
| 全选 | Ctrl+A 选中 25 个对象，另有 0 个未选中。 | [选区截图](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/selected.png) |
| 删除 | 按 Delete 一次后余 0 个对象，其中灰显原文字幕 0 个。媒体库保留。 | [删除后](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/after-delete.png) |
| 撤销与重做 | 撤销恢复原对象，重做恢复删除后的状态。 | [撤销](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/undo.png) · [重做](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/redo.png) |
| 刷新重开 | 同一工程仍有 0 个时间轴对象，其中灰显原文字幕 0 个。 | [刷新后](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/after-reopen.png) |
| 重新加入素材 | 仍可从素材库重新放入同源 D。 | [重新加入 D](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/reinsert-D.png) |

[完整核验数据](../../../../reports/erye199-137-rerun-production-20261203-141633/X1/result.json) · [本轮生产会话](https://app.cinlink.ai/c/b1aa0752-3016-44c8-958a-2062812a975c)
