# ERYE199-014 跨轨多选删除与撤销生产复测

2026-12-04 · CinLink 生产环境 · **通过**

一次 Delete 只删除视频首段和音频首段。未选中的视频 4～10 秒、音频 2～5 秒保留原轨、原时码和源范围。一次撤销恢复四段，刷新重开后保持，1 秒和 4.5 秒均有对应画面和独立音频输出。

## 前置与执行

1. 新建测试项目及会话，使用「选择媒体」创建工程。加入 10 秒有声视频和单独导入的 5 秒 WAV，均从 0 秒开始。视频在 4 秒分割，音频在 2 秒分割。
2. 单击视频 0～4 秒片段，按住 Shift 单击音频 0～2 秒片段。确认只高亮这两段。时间轴保持焦点时按一次 Delete。
3. 视频 4～10 秒和音频 2～5 秒仍各在原轨，源范围、波形和前方空档保留。点击一次「撤销」，两段一同恢复。
4. 刷新并重开同一会话的工程，确认四段保持。在 1 秒、4.5 秒预览时均有对应画面，音频播放信号均检测到独立 WAV 的约 523 Hz 测试音。

[四段基线](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/baseline.png) · [跨轨多选](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/selected.png) · [一次删除后](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/after-delete.png) · [一次撤销后](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/after-undo.png) · [刷新重开](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/reopened.png) · [1 秒画面](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/preview-1s.png) · [4.5 秒画面](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/preview-4.5s.png) · [操作明细](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/edit-results.json) · [刷新回读](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/reopen.json) · [声画采样](../../../../reports/erye199-014-cross-track-production-20261204-144108/014/preview.json)

[生产会话](https://app.cinlink.ai/c/4c912fbe-cec2-417a-ab8f-d28460be5c40) · [新版用例](cases.md#erye199-014)

当前 141 条用例为 78 通过、29 失败、12 阻塞、20 不适用、2 待执行。

## 云效测试计划同步

已更新「用例批量回归」中 WLAX-988 的标题、前置条件、操作步骤和预期结果，执行状态由「暂缓」改为「已通过」。用例库与测试计划已回读核验。[云效用例](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/feeed5f3bef037b590b6c0eb7c) · [云效测试计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59)
