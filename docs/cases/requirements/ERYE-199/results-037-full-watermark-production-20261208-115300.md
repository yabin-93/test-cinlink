# ERYE199-037 全片文字水印生产复测

2026-12-08 · CinLink 生产环境 · **通过**

[新版用例](cases.md#erye199-037) · [生产测试项目](https://app.cinlink.ai/project/bf12f2df-9632-4d4c-9a7e-2010a64275fa/analysis) · [生产会话](https://app.cinlink.ai/c/b7a71f96-70c4-4c36-bcfe-33393ebcaf83)

<a id="erye199-037"></a>
## 实测结果

添加 WM037 后，0.5、5、9.5 秒均显示同一位置的一份文字水印，水印轨覆盖 0～10 秒。刷新重开同一工程后，启用状态、文字、位置和覆盖范围保持，原视频仍为 10 秒、1 倍速，预览可听到原声。

1. 在新建工程放入一段 10 秒有声原片，核对画布与时间线为空白水印状态。
2. 通过「水印 → 文字水印」启用并输入 WM037，移出文字框保存。分别核对 0.5、5、9.5 秒的文字与位置，以及 0～10 秒的水印轨。
3. 刷新重开同一工程，复核水印设置、三个位置和音视频。刷新前后均检测到原片的 733 Hz 测试音。

[添加前的画面](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/before-watermark.png) · [刷新前 0.5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/before-refresh-0p5s.png) · [刷新前 5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/before-refresh-5s.png) · [刷新前 9.5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/before-refresh-9p5s.png) · [刷新后水印设置](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/saved-watermark-fields.png) · [刷新后 0.5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/after-refresh-0p5s.png) · [刷新后 5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/after-refresh-5s.png) · [刷新后 9.5 秒](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/after-refresh-9p5s.png) · [水印与原声核验数据](../../../../reports/erye199-037-full-watermark-production-20261208-115300/037/verified.json)

[前版时段设置复测](results-037-041-current-production-20261208-114023.md#erye199-037)
