# ERYE199-043 声道映射与 WAV 导出复测

2026-12-01 · CinLink 生产环境 · Ego Lite 有头浏览器

**按确认后的口径，本轮判定为通过。** 单声道导出为 48 kHz；立体声以原采样率 44.1 kHz 导出，左右声道顺序正确；六声道显示明确的混音能力限制。三种原片段重开后均保留。

原口径要求统一导出为 48 kHz，因此首次记录为失败。用户确认立体声保留原始 44.1 kHz 可通过，本结论依据本轮已下载的 WAV、页面截图和刷新记录复核。

## 执行步骤

1. 新建测试项目，分别创建三个独立会话。每个工程通过「选择媒体」只导入对应的五秒 WAV 文件。
2. 核对时间轴只有本轮原 WAV，区间为 0～5 秒。依次点击「导出 → 音频 → WAV → 导出」。
3. 下载可用结果，用 ffprobe 核验声道数、采样率、时长，并比较各声道测试音主频。六声道保留页面提示截图。
4. 刷新三个会话，确认原 WAV 对应的单段音频仍存在且处于原时间范围。原素材采样率取自导入文件实测，页面未单独显示保存的采样率字段。

## 变体结果

| 变体 | 原始 WAV | 实测 | 判定 |
|---|---|---|---|
| 单声道 | 1 声道，48 kHz | 导出 1 声道、48 kHz、5 秒，330 Hz 测试音保留 | 通过 |
| 立体声 | 2 声道，44.1 kHz | 导出 2 声道、44.1 kHz、5 秒，左声道 440 Hz、右声道 880 Hz 均正确 | 通过 |
| 六声道 | 5.1，48 kHz | 明确提示「当前工程混音支持单声道或双声道」，没有导出文件 | 限制提示通过 |

## 证据

- [立体声导出截图](../../../../reports/erye199-043-rerun-production-20261201-204309/stereo-failure.png) · [实际 WAV](../../../../reports/erye199-043-rerun-production-20261201-204309/stereo-export.wav) · [生产会话](https://app.cinlink.ai/c/ab6463df-b7e9-4c7b-a831-80cb34f3df29)
- [单声道导出截图](../../../../reports/erye199-043-rerun-production-20261201-204309/mono-exported.png) · [实际 WAV](../../../../reports/erye199-043-rerun-production-20261201-204309/mono-export.wav) · [生产会话](https://app.cinlink.ai/c/9f46ddc4-3d11-4c23-875c-475e804d23b6)
- [六声道限制提示截图](../../../../reports/erye199-043-rerun-production-20261201-204309/six-failure.png) · [生产会话](https://app.cinlink.ai/c/551d248e-ae8b-461f-adab-c0a292b125ce)
- [每个文件的采样率和时长](../../../../reports/erye199-043-rerun-production-20261201-204309/results.json) · [左右声道核验](../../../../reports/erye199-043-rerun-production-20261201-204309/channel-map.json) · [刷新记录](../../../../reports/erye199-043-rerun-production-20261201-204309/reopened.json)
