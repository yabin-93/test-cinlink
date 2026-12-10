# ERYE199-053 异常 SRT 导入生产复测

2026-12-04 · CinLink 生产环境 · Ego Lite 有头浏览器

<a id="erye199-053"></a>

**通过。** 空 SRT 页面提示「字幕文件没有可导入的内容。」，刷新后保持本分支操作前的轨道状态。非法时码 SRT 页面提示「Subtitle block has no timing」，刷新后保持本分支操作前的轨道状态。原 A/B 字幕、时码、预览样式、视频及原声保持。后续将 A 改为 RECOVER053，刷新后保存成功，B 保持。

本轮确认替换后拒绝空字幕文件。刷新后时间轴只有原字幕轨，上一轮出现的额外空字幕轨未复现。

## 前置与操作

1. 新建测试项目。上传 10 秒带原声视频和合法 SRT，建立一条可编辑原文字幕轨。预览 A 为 1～3 秒，B 为 6～8 秒。
2. 分别从「媒体 → 导入素材」选择 0 字节的 empty.srt 和时码行为 not-a-timestamp 的 broken.srt。登记后从素材卡片拖入原字幕轨触发解析，出现覆盖确认时点「确定」，出现绑定窗口时选原文字幕和原有字幕。
3. 刷新同一编辑工程，核对 A/B 的文字、时码、样式及原片和原声。再将 A 改为 RECOVER053，刷新查看保存结果。

## 实测与截图

| 分支 | 实际结果 | 证据 |
|---|---|---|
| 空 SRT | 页面提示「字幕文件没有可导入的内容。」，刷新后保持本分支操作前的轨道状态。 | [登记](../../../../reports/erye199-053-rerun-production-20261204-101439/empty-registered.png) · [确认替换](../../../../reports/erye199-053-rerun-production-20261204-101439/empty-replace-confirmation.png) · [解析现场](../../../../reports/erye199-053-rerun-production-20261204-101439/empty-actual.png) · [刷新后](../../../../reports/erye199-053-rerun-production-20261204-101439/empty-unchanged-after-refresh.png) · [回读数据](../../../../reports/erye199-053-rerun-production-20261204-101439/empty-result.json) |
| 非法时码 SRT | 页面提示「Subtitle block has no timing」，刷新后保持本分支操作前的轨道状态。 | [登记](../../../../reports/erye199-053-rerun-production-20261204-101439/broken-registered.png) · [确认替换](../../../../reports/erye199-053-rerun-production-20261204-101439/broken-replace-confirmation.png) · [解析现场](../../../../reports/erye199-053-rerun-production-20261204-101439/broken-actual.png) · [刷新后](../../../../reports/erye199-053-rerun-production-20261204-101439/broken-unchanged-after-refresh.png) · [回读数据](../../../../reports/erye199-053-rerun-production-20261204-101439/broken-result.json) |

[原字幕基线](../../../../reports/erye199-053-rerun-production-20261204-101439/baseline-A.png) · [非法输入后刷新](../../../../reports/erye199-053-rerun-production-20261204-101439/original-after-refresh.png) · [合法编辑后刷新](../../../../reports/erye199-053-rerun-production-20261204-101439/recovery-after-refresh.png) · [完整核验记录](../../../../reports/erye199-053-rerun-production-20261204-101439/outcome.json)

[生产会话](https://app.cinlink.ai/c/779ebcf3-c538-4756-b840-106a6edd6158)

## 云效状态

- FWXC-591 已从「待设计」改为「✅AI通过」，已回读确认。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cf695e0a8ad4e178279e339726)
- FWXC-772 回读为「测试完成」。云效工作流拒绝直接转为「✅AI通过」。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4d4335357c65dbb6dc46ff5cc7)
- WLAX-972 已从「失败」改为「通过」，已按 ERYE199-053 回读确认。 [云效测试计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59)
