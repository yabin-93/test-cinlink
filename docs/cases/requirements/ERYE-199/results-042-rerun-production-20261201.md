# ERYE199-042 对白和音乐片段音量复测

2026-12-01 · CinLink 生产环境 · Ego Lite 有头浏览器

**本轮通过。** 实际拖动对白为 58% → 0% → 58%，音乐为 30% → 15% → 30%。刷新分别保留对白／音乐 58%／15% 和 58%／30%，视频与音频片段源、起止及时间位置保持。对照 WAV 证实对白 0% 时仅剩音乐，音乐 15% 的信号幅度约为 30% 时的一半。

## 前置与步骤

1. 新建独立 10 秒工程，放入原视频、对白 D 和独立音乐 M。视频内嵌原声设为 0%。对白使用 0～10 秒，音乐使用 13 秒测试素材的前 10 秒，均从时间轴 0 秒开始。
2. 以对白 100%、音乐 30% 为基线。用鼠标拖动目标片段音量线，每次读取页面百分比并播放 2～4 秒。
3. 只把音乐调至 15%，刷新核对。恢复音乐 30% 后再次刷新，核对源文件引用、片段位置和音量。
4. 额外导出三组对照 WAV，将 2～4 秒的对白和音乐信号与原文件分量匹配。完成后重开工程确认最终音量。

## 实测

| 操作 | 对白 D | 音乐 M | 核验 |
|---|---:|---:|---|
| 工程基线 | 100% | 30% | 两条独立音频，视频内嵌原声为 0% |
| 拖动对白 | 58% | 30% | 非目标音乐保持 |
| 对白拉至 0% | 0% | 30% | 对照 WAV 中音乐保持，未测得有效对白分量 |
| 恢复对白 | 58% | 30% | 同区间对白信号恢复 |
| 将音乐降到 15% 后刷新 | 58% | 15% | 音乐幅度约为降音量前的 49.99%，对白保持 |
| 恢复音乐并再次刷新 | 58% | 30% | 两段音频及视频的来源和范围保持 |

## 证据

- [生产会话](https://app.cinlink.ai/c/0eb48d19-3b8b-48b7-a260-3688cfddef6a) · [基线](../../../../reports/erye199-042-rerun-production-20261201-211621/baseline-editor.png) · [对白 58%](../../../../reports/erye199-042-rerun-production-20261201-211621/dialogue-58-committed.png) · [对白 0%](../../../../reports/erye199-042-rerun-production-20261201-211621/dialogue-0-committed.png)
- [恢复对白](../../../../reports/erye199-042-rerun-production-20261201-211621/dialogue-restored-committed.png) · [音乐 15%](../../../../reports/erye199-042-rerun-production-20261201-211621/music-15-committed.png) · [刷新后 58%／15%](../../../../reports/erye199-042-rerun-production-20261201-211621/refresh-58-15.png) · [最终刷新 58%／30%](../../../../reports/erye199-042-rerun-production-20261201-211621/final-restored-verified.png)
- [58%／30% WAV](../../../../reports/erye199-042-rerun-production-20261201-211621/mix-58-30.wav) · [0%／30% WAV](../../../../reports/erye199-042-rerun-production-20261201-211621/mix-0-30.wav) · [58%／15% WAV](../../../../reports/erye199-042-rerun-production-20261201-211621/mix-58-15.wav) · [音频对照数据](../../../../reports/erye199-042-rerun-production-20261201-211621/audio-verification.json) · [逐步页面读数](../../../../reports/erye199-042-rerun-production-20261201-211621/outcome.json)
