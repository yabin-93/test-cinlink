# ERYE-199 六条优化用例生产复测

2026-12-08，生产环境复测优化后的 ERYE199-059、102、105、109、112、116，结果为 4 通过、2 失败。本地 141 条用例为 104 通过、32 失败、3 阻塞、0 不适用、2 待执行。

本轮使用生产环境已保存的专用 QA 工程，通过界面操作和刷新回读验收，记录各个补充场景的实际前置。

| 用例 | 结果 | 实测表现 |
| --- | --- | --- |
| [ERYE199-059](#erye199-059) | 通过 | 断网静音后，联网并重开同一工程仍保持静音，源视频仍为 0～10 秒单段，5 秒处正常预览。离线界面仍显示「已同步」，未出现明确保存失败或重试入口。 |
| [ERYE199-102](#erye199-102) | 通过 | 译文：目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。 双语：目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。 |
| [ERYE199-105](#erye199-105) | 失败 | 双语：视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.08～11.10 秒也被切成 8.08～10.00 和 10.00～11.10 秒两段。 译文：视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.60～11.52 秒也被切成 8.60～10.00 和 10.00～11.52 秒两段。 |
| [ERYE199-109](#erye199-109) | 通过 | 视频拖向音频行、WAV 拖向视频行，均进入新建同类型轨。刷新后原片段和时码保持，WAV 预览实测 733.3 Hz，与 734 Hz 测试音匹配。 |
| [ERYE199-112](#erye199-112) | 失败 | 视频与 BGM 同移 1 秒，独立音频裁尾至 17.5 秒，首条译文更新后，切换五个面板、收起展开和重开均保持。 扩展场景失败。累计四项编辑及切换面板后均正确。重开后，非目标双语字幕由 12.00～15.92、15.92～17.10 秒两段合并成 12.00～17.10 秒一段。 |
| [ERYE199-116](#erye199-116) | 通过 | 双语 18/18 通过。译文 18/18 通过。 |

<a id="erye199-059"></a>

## ERYE199-059 短时断网后的编辑草稿与恢复

断网静音后，联网并重开同一工程仍保持静音，源视频仍为 0～10 秒单段，5 秒处正常预览。离线界面仍显示「已同步」，未出现明确保存失败或重试入口。

5 秒处预览原声开启时录到信号。静音后同一工程的预览仍可播放，视频保持原素材和单段 0～10 秒，原声音频输出保持关闭。
隔离标签页断网期间页面显示「已同步」。本轮未出现明确保存失败和重试入口，条件分支未触发。

[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/059/outcome.json) · [01-baseline.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/059/01-baseline.png) · [02-offline.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/059/02-offline.png) · [03-reconnected.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/059/03-reconnected.png) · [04-reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/059/04-reopened.png)

<a id="erye199-102"></a>

## ERYE199-102 目标译声句纵向换轨并保持来源

译文：目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。 双语：目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。

- 译文 · 通过。目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。
- 双语 · 通过。目标译声只移动到同类型新轨，原轨无副本，时码、音量、启用、相邻句和字幕保持。撤销、重做和重开通过，目标和相邻句预览录音相关系数分别为 0.98、1.00。

[生产会话](https://app.cinlink.ai/c/82c8ae79-0b0c-4c17-bc6e-bb6eaaaf0749) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/102/outcome.json) · [after.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/102/bilingual/after.png) · [reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/102/bilingual/reopened.png) · [after.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/102/translated/after.png) · [reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/102/translated/reopened.png)

<a id="erye199-105"></a>

## ERYE199-105 视频与关联 BGM 分割后右段双向联动

双语：视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.08～11.10 秒也被切成 8.08～10.00 和 10.00～11.10 秒两段。 译文：视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.60～11.52 秒也被切成 8.60～10.00 和 10.00～11.52 秒两段。

- 双语 · 失败。视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.08～11.10 秒也被切成 8.08～10.00 和 10.00～11.10 秒两段。视频发起：通过，可见区间 [[[0, 10], [11, 21]], [[0, 10], [11, 20.99997732426304]]]，撤销=True，重做=True，重开=True
- 译文 · 失败。视频与 BGM 分割并双向联动至 11～21 秒，撤销、重做和刷新均通过。原声 8.60～11.52 秒也被切成 8.60～10.00 和 10.00～11.52 秒两段。视频发起：通过，可见区间 [[[0, 10], [11, 21]], [[0, 10], [11, 20.99997732426304]]]，撤销=True，重做=True，重开=True 关联 BGM发起：通过，可见区间 [[[0, 10], [11, 21]], [[0, 10], [11, 20.99997732426304]]]，撤销=True，重做=True，重开=True

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/outcome.json) · [source-split-failure.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/bilingual/source-split-failure.png) · [V-verified.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/bilingual/V-verified.png) · [source-split-failure.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/translated/source-split-failure.png) · [V-verified.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/translated/V-verified.png) · [B-verified.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/translated/B-verified.png) · [failure.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/105/failure.png)

<a id="erye199-109"></a>

## ERYE199-109 视频或音频拖向异类型轨道的落点处理

视频拖向音频行、WAV 拖向视频行，均进入新建同类型轨。刷新后原片段和时码保持，WAV 预览实测 733.3 Hz，与 734 Hz 测试音匹配。

补充场景要求配音工程对应时间段的视频行存在空白。本轮现有 0～20 秒完整配音原片覆盖了相应音频区间，关联 BGM、原声、译声的异类型落点未进入补测。

[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/outcome.json) · [baseline.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/baseline.png) · [V-verified.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/V-verified.png) · [reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/V/reopened.png) · [D-verified.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/D-verified.png) · [reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/D/reopened.png) · [result.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/109/result.png)

<a id="erye199-112"></a>

## ERYE199-112 累计编辑后切面板及刷新保持

视频与 BGM 同移 1 秒，独立音频裁尾至 17.5 秒，首条译文更新后，切换五个面板、收起展开和重开均保持。 扩展场景失败。累计四项编辑及切换面板后均正确。重开后，非目标双语字幕由 12.00～15.92、15.92～17.10 秒两段合并成 12.00～17.10 秒一段。

扩展场景。累计四项编辑及切换面板后均正确。重开后，非目标双语字幕由 12.00～15.92、15.92～17.10 秒两段合并成 12.00～17.10 秒一段。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/outcome.json) · [baseline.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/baseline.png) · [reopened.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/basic/reopened.png) · [result.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/result.png) · [baseline.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/extension/baseline.png) · [reopen-failure.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/extension/reopen-failure.png) · [failure.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/112/extension/failure.png)

<a id="erye199-116"></a>

## ERYE199-116 时间轴拖拽边界与 Esc 取消

双语 18/18 通过。译文 18/18 通过。

- 双语 · 18/18 通过。
[逐组合记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/bilingual/results.json)
- 译文 · 18/18 通过。
[逐组合记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/translated/results.json)

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [原始记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/outcome.json) · [result.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/bilingual/D-trim-tail/result.png) · [result.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/translated/T-before-zero/result.png) · [result.png](../../../../reports/erye199-059-116-optimized-production-20261208-145835/116/result.png)

[预览音频核验记录](../../../../reports/erye199-059-116-optimized-production-20261208-145835/audio-verification.json)
