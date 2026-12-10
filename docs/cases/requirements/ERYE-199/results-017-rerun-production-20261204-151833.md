# ERYE199-017 同源裁尾与空隙保留生产复测

2026-12-04 · CinLink 生产环境 · **通过**

A 及内嵌原声裁尾至 3 秒。B 及内嵌原声均保留 5～10 秒，源范围仍为 0～5 秒，3～5 秒保留空隙。刷新重开后，在 2 秒和 7 秒均看到源 2 秒画面并检测到原声，4 秒无画面和原声。

## 前置与操作

1. 新建生产测试项目、会话及视频工程。将同一段 10 秒有声原片从媒体库放入同一视频轨两次，分别保留源 0～5 秒，A 位于时间线 0～5 秒、B 位于 5～10 秒，均为 1 倍速。
2. 只选中 A，并在同一会话发送原用例完整提示词。

> 只把当前工程选中的首段视频尾端从5秒裁到3秒，保留片头、原素材和内嵌原声。第二段保持源0～5秒、时间线5～10秒及1倍速，保留3～5秒空隙。

3. 任务完成后检查 A/B 及原声的来源、时间范围和空隙。刷新并重开同一工程，在 2 秒、4 秒、7 秒逐一复核。
4. 刷新后 2 秒和 7 秒均显示约源 2 秒画面，播放信号包含原片约 733 Hz 测试音。4 秒无可见视频及原声。

本次验收使用同一编辑工程的时间轴和预览。应用在处理指令时同时提供了剪辑成片。

[同源实例基线](../../../../reports/erye199-017-rerun-production-20261204-151833/017/baseline.png) · [选中 A 及原始提示词](../../../../reports/erye199-017-rerun-production-20261204-151833/017/request.png) · [原任务结果](../../../../reports/erye199-017-rerun-production-20261204-151833/017/agent-result.png) · [裁尾后时间轴](../../../../reports/erye199-017-rerun-production-20261204-151833/017/after-trim.png) · [刷新重开时间轴](../../../../reports/erye199-017-rerun-production-20261204-151833/017/reopened.png) · [刷新后 A 的画面](../../../../reports/erye199-017-rerun-production-20261204-151833/017/reopened-2s.png) · [刷新后 4 秒空隙](../../../../reports/erye199-017-rerun-production-20261204-151833/017/reopened-4s.png) · [刷新后 B 的画面](../../../../reports/erye199-017-rerun-production-20261204-151833/017/reopened-7s.png) · [刷新后声画采样](../../../../reports/erye199-017-rerun-production-20261204-151833/017/reopened-points.json) · [本轮核对结果](../../../../reports/erye199-017-rerun-production-20261204-151833/017/outcome.json)

[生产会话](https://app.cinlink.ai/c/2b0da545-cafa-416a-b19a-2bec92e90454) · [现行用例](cases.md#erye199-017)

当前 141 条用例为 79 通过、29 失败、12 阻塞、19 不适用、2 待执行。

## 云效测试计划同步

「用例批量回归」中的 WLAX-991 已按本轮复测结果由「未通过」更新为「已通过」，并已按 ERYE199-017 回读核验。[测试计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59)
