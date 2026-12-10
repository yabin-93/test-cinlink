# ERYE199-018 恢复视频裁尾与源时长上限生产复测

2026-12-04 · CinLink 生产环境 · **通过**

视频及内嵌原声先裁到 6 秒，再恢复至 10 秒；尝试拖至 11 秒后仍止于原片的 10 秒。独立音频始终为 0～12 秒。刷新重开后，9 秒有视频、原声和独立音频，11 秒只检测到独立音频。

## 前置与执行

1. 新建普通可编辑视频工程。视频为 10 秒有声 MP4，内嵌 733 Hz 测试音。另导入独立的 12 秒 WAV，包含 523 Hz 测试音。均从 0 秒开始，两轨未静音。
2. 拖动视频的右侧裁剪手柄至 6 秒，视频和原声均止于 6 秒。沿原手柄向右恢复至 10 秒，视频和原声均回到 0～10 秒。
3. 将同一手柄拖向 11 秒并松开。视频和原声仍止于 10 秒，素材来源、速度和片段数量保持，独立音频仍为 0～12 秒。
4. 刷新重开同一工程。9 秒显示原片画面，采样同时检出 733 Hz 及 523 Hz。11 秒无原片画面，采样仅检出 523 Hz。

[原片与独立音频基线](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/baseline.png) · [裁尾至 6 秒](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/trim-to-6.png) · [恢复至 10 秒](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/restore-to-10.png) · [尝试拖至 11 秒后的结果](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/beyond-limit.png) · [刷新重开时间轴](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/reopened.png) · [9 秒预览](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/reopened-9s.png) · [11 秒预览](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/reopened-11s.png) · [拖拽回执和片段范围](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/beyond-limit.json) · [轨道与声画核验](../../../../reports/erye199-018-trim-boundary-production-20261204-163514/018/outcome.json)

[生产会话](https://app.cinlink.ai/c/60f5c7d4-ca82-4cf5-8451-cd5a2dc7c128) · [新版用例](cases.md#erye199-018)

当前 141 条用例为 80 通过、29 失败、12 阻塞、18 不适用、2 待执行。

## 云效测试计划同步

已在「用例批量回归」中更新 WLAX-992 的新版标题、前置条件、步骤和预期结果，并将执行状态由「暂缓」更新为「已通过」。用例库及原计划条目均已回读核验。[云效用例](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/3b998be3f0aaa419f2d979ef4c) · [云效测试计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59)
