# ERYE199-030～033 新版生产复测

2026-12-08 · CinLink 生产环境 · **1 条通过、3 条不适用**

在新建测试项目中执行新版 030，使用 10 秒有声 MP4 和两条 UTF-8 原文字幕。031～033 按现行范围暂缓。
[现行用例](cases.md#erye199-030) · [生产测试项目](https://app.cinlink.ai/project/a921f04e-138a-4599-a871-90d7d29c3fb1/analysis) · [030 生产会话](https://app.cinlink.ai/c/5fe3088c-7c9d-400a-bba1-3f400dd82fa6)

| 用例 | 结果 | 实测 |
|---|---|---|
| ERYE199-030 | 通过 | 下载的烧录 MP4 可完整解码，854×480，10 秒。2 秒为 Export Caption A，7 秒为 Export Caption B，两处白字黑描边及位置与预览一致，4 秒无字幕，并保留原片 733 Hz 测试音。独立导出交付一个 SRT，两条纯文本及各自时码与源字幕一致。 |
| ERYE199-031 | 不适用 | 可编辑视频转场类型、时长及对齐暂缓。 |
| ERYE199-032 | 不适用 | 视频转场源余量校验暂缓。 |
| ERYE199-033 | 不适用 | 可编辑音频转场及曲线调整暂缓。 |

<a id="erye199-030"></a>
## ERYE199-030

1. 导入两条字幕，预览字号为 24 px 白字黑描边，核对 2、4、7 秒预览。
2. 通过编辑器「导出」下载 480P 烧录 MP4，对照 2、4、7 秒成片画面。完整解码并核对 10 秒片长和源片测试音。
3. 再次打开导出面板，关闭视频与音频输出，选择「仅字幕 → SRT」。确认只有一个下载入口。
4. 打开下载的 SRT，核对 Export Caption A 为 00:00:01,000～00:00:03,000，Export Caption B 为 00:00:06,000～00:00:08,000。

[2 秒预览](../../../../reports/erye199-030-033-current-production-20261208-101514/030/preview-2s.png) · [4 秒预览](../../../../reports/erye199-030-033-current-production-20261208-101514/030/preview-4s.png) · [7 秒预览](../../../../reports/erye199-030-033-current-production-20261208-101514/030/preview-7s.png) · [MP4 导出完成](../../../../reports/erye199-030-033-current-production-20261208-101514/030/burned-export-result.png) · [MP4 字幕画面](../../../../reports/erye199-030-033-current-production-20261208-101514/030/mp4-caption-comparison.png) · [仅 SRT 设置](../../../../reports/erye199-030-033-current-production-20261208-101514/030/srt-settings.png) · [SRT 导出完成](../../../../reports/erye199-030-033-current-production-20261208-101514/030/srt-result.png) · [下载的 MP4](../../../../reports/erye199-030-033-current-production-20261208-101514/030/burned.mp4) · [下载的 SRT](../../../../reports/erye199-030-033-current-production-20261208-101514/030/plain.srt) · [文件核验数据](../../../../reports/erye199-030-033-current-production-20261208-101514/030/verification.json)

带样式字幕文件导出按新版范围暂缓。 [12 月 4 日原范围复测与截图](results-030-033-production-20261204-183618.md)
