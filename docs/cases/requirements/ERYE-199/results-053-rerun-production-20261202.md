# ERYE199-053 异常 SRT 导入生产复测

2026-12-02 · CinLink 生产环境 · Ego Lite 有头浏览器

<a id="erye199-053"></a>

**失败。** 空 SRT 页面没有显示明确的拒绝或无有效字幕提示，刷新后仍显示额外的空字幕轨。非法时码 SRT 页面提示「Subtitle block has no timing」，刷新后原轨道保持。原 A/B 字幕、时码、预览样式、视频及原声保持。后续将 A 改为 RECOVER053，刷新后保存成功，B 保持。

## 前置与操作

1. 新建测试项目。上传 10 秒带原声视频和合法 SRT，建立一条可编辑原文字幕轨。预览 A 为 1～3 秒，B 为 6～8 秒。
2. 分别从「媒体 → 导入素材」选择 0 字节的 empty.srt 和时码行为 not-a-timestamp 的 broken.srt。登记后从素材卡片拖入原字幕轨触发解析，出现绑定窗口时选原文字幕和原有字幕。
3. 刷新同一编辑工程，核对 A/B 的文字、时码、样式及原片和原声。再将 A 改为 RECOVER053，刷新查看保存结果。

## 实测与截图

| 分支 | 实际结果 | 证据 |
|---|---|---|
| 空 SRT | 页面没有显示明确的拒绝或无有效字幕提示，刷新后仍显示额外的空字幕轨。 | [登记](../../../../reports/erye199-053-rerun-production-20261202-100326/empty-registered.png) · [解析现场](../../../../reports/erye199-053-rerun-production-20261202-100326/empty-actual.png) · [刷新后](../../../../reports/erye199-053-rerun-production-20261202-100326/empty-after-refresh.png) · [回读数据](../../../../reports/erye199-053-rerun-production-20261202-100326/empty-result.json) |
| 非法时码 SRT | 页面提示「Subtitle block has no timing」，刷新后原轨道保持。 | [登记](../../../../reports/erye199-053-rerun-production-20261202-100326/broken-registered.png) · [解析现场](../../../../reports/erye199-053-rerun-production-20261202-100326/broken-actual.png) · [刷新后](../../../../reports/erye199-053-rerun-production-20261202-100326/broken-unchanged-after-refresh.png) · [回读数据](../../../../reports/erye199-053-rerun-production-20261202-100326/broken-result.json) |

[原字幕基线](../../../../reports/erye199-053-rerun-production-20261202-100326/baseline-A.png) · [非法输入后刷新](../../../../reports/erye199-053-rerun-production-20261202-100326/original-after-refresh.png) · [合法编辑后刷新](../../../../reports/erye199-053-rerun-production-20261202-100326/recovery-after-refresh.png) · [完整核验记录](../../../../reports/erye199-053-rerun-production-20261202-100326/outcome.json)

[生产会话](https://app.cinlink.ai/c/a6ca0a90-2122-406a-833e-3e1ddc032ce7)
