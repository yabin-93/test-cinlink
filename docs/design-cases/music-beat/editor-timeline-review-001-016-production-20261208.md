# CinLink 音乐踩点编辑器时间轴复核

2026-12-08 在 CinLink 生产环境按现行 MBEAT-001～016 复核。**12 条成片用例的 13 份产物均可从原产物卡进入编辑器，时间轴轨道显示符合用例。** 另有 4 条用例无成片，轨道检查不适用。010 的 A、B 两轮分别复核。 [现行用例](cases.md) · [轨道与导出帧对照数据](../../../reports/mbeat-editor-001-016-production-20261208/timeline-comparison.json)

13 份工程均显示 **30.000 秒**，每份各有一条从 0 到 30 秒的背景音乐轨，均可见实际波形。共核对 103 段视频和 7 段图片。视觉片段按顺序覆盖全段，轨道类型、片段边界和同期导出画面一致。时码按导出帧率核对，编辑页显示到两位小数。现行 015、016 分别使用原 016、017 的成片。 [编号对照](results-012-017-production-20261208.md#现行编号对照)

| 现行用例 | 视频轨 | 图片轨 | 背景音乐轨 | 结果与证据 |
|---|---|---|---|---|
| MBEAT-001 | — | — | — | 不适用。入口与取消场景无成片。 [取消结果](../../../reports/mbeat-001-005-production-20261208-1404/001-cancelled.png) |
| MBEAT-002 | 1 轨，13 段 | — | 1 轨，1 段 | 通过。末段放大后显示缩略图，可从时间轴定位至 29.15 秒。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/002-timeline.png) · [末段验证](../../../reports/mbeat-editor-001-016-production-20261208/002-short-clip-zoomed.png) |
| MBEAT-003 | 1 轨，13 段 | — | 1 轨，1 段 | 通过。剪辑边界连续，首、中、后段可回读。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/003-timeline.png) |
| MBEAT-004 | 1 轨，14 段 | — | 1 轨，1 段 | 通过。已核对 WING IT!、CHARGE、Spring 的首次出现顺序。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/004-timeline.png) |
| MBEAT-005 | 1 轨，4 段 | — | 1 轨，1 段 | 通过。三个固定边界显示为 8.46、15.96、25.33 秒。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/005-timeline.png) |
| MBEAT-006 | 1 轨，9 段 | — | 1 轨，1 段 | 通过。8 个新增硬切对应 9 段视频。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/006-timeline.png) |
| MBEAT-007 | 1 轨，2 段 | 1 轨，1 段 | 1 轨，1 段 | 通过。静帧位于图片轨 0.54～2.08 秒，视频位于静帧两侧。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/007-timeline.png) |
| MBEAT-008 | — | — | — | 不适用。重开会话仍提示补传指定音乐，页面无成片编辑入口。 [页面反馈](../../../reports/mbeat-editor-001-016-production-20261208/008-no-artifact.png) |
| MBEAT-009 | — | — | — | 不适用。重开会话仍提示补传视频，页面无成片编辑入口。 [页面反馈](../../../reports/mbeat-editor-001-016-production-20261208/009-no-artifact.png) |
| MBEAT-010 | A 轮 1 轨 13 段，B 轮 1 轨 11 段 | — | 每轮各 1 轨、1 段 | 通过。两轮重开后保留各自的剪辑边界。 [A 时间轴](../../../reports/mbeat-editor-001-016-production-20261208/010-A-timeline.png) · [B 时间轴](../../../reports/mbeat-editor-001-016-production-20261208/010-B-timeline.png) |
| MBEAT-011 | 1 轨，16 段 | — | 1 轨，1 段 | 通过。15 处切点与导出帧对齐。放大抽查两处缩略图，画面与同片段预览一致。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/011-timeline.png) · [3.25 秒](../../../reports/mbeat-editor-001-016-production-20261208/011-shot-1-zoomed.png) · [22 秒](../../../reports/mbeat-editor-001-016-production-20261208/011-shot-11-zoomed.png) |
| MBEAT-012 | 1 轨，2 段 | 1 轨，2 段 | 1 轨，1 段 | 通过。两张静帧同轨，按 8.00～11.75 秒及 22.04～30.00 秒分段显示。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/012-timeline.png) |
| MBEAT-013 | 1 轨，2 段 | 2 轨，各 1 段 | 1 轨，1 段 | 通过。两张静帧分轨，分别占 8.45～15.96 秒及 25.33～30.00 秒，出场顺序和导出一致。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/013-timeline.png) |
| MBEAT-014 | — | — | — | 不适用。单选和替换仅验收表单。 [换歌后表单](../../../reports/mbeat-012-017-production-20261208/014-form.png) |
| MBEAT-015 | 1 轨，2 段 | 1 轨，1 段 | 1 轨，1 段 | 通过。只显示保留的两段视频和离场静帧，工厂静帧已移除。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/015-timeline.png) |
| MBEAT-016 | 1 轨，2 段 | 1 轨，1 段 | 1 轨，1 段 | 通过。工厂静帧位于 11.92～16.71 秒，背景音乐轨为单段。结合本轮导出证据，最终曲目为 Funkorama。 [时间轴](../../../reports/mbeat-editor-001-016-production-20261208/016-timeline.png) · [导出波形](../../../reports/mbeat-012-017-production-20261208/017-measure.txt) |

MBEAT-013 与 012 的图片轨组织存在差异。013 将两张时间不重叠的静帧分在两条图片轨，012 则使用同一图片轨。两个用例均按指定时段播放，现行用例以素材类型、时序和导出一致性验收。 [013 图片分轨](../../../reports/mbeat-editor-001-016-production-20261208/013-timeline.png) · [012 图片同轨](../../../reports/mbeat-editor-001-016-production-20261208/012-timeline.png)
