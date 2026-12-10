# ERYE199-021 预览拖动画面、撤销与重做生产复测

2026-12-04 · CinLink 生产环境 · **通过**

预览画面在 2、5、8 秒均右移画布宽度的 25%。一次撤销恢复居中，一次重做恢复右移。刷新重开同一工程后仍右移 25%，原视频保持单片段 0～10 秒、1 倍速，预览播放检测到素材原声。

## 前置与执行

1. 在新项目和会话中建立可编辑视频工程。素材为 640×360、10 秒的有声 MP4，内嵌 733 Hz 测试音。时间轴仅一个视频片段。5 秒选中片段，确认画面居中并铺满画布。
2. 在预览区将视频画面从中央水平向右拖动四分之一画布宽度。松开后分别停在 2、5、8 秒，左侧露出的画布背景均占 25%，垂直位置及画面尺寸保持。
3. 在 5 秒点击一次「撤销」，画面居中并铺满画布。点击一次「重做」，画面恢复右移 25%。
4. 等待保存后刷新并重开同一工程，在 5 秒确认位置保持。实际播放画面继续推进，仍是同一视频片段，范围 0～10 秒且速度 1 倍。播放信号中检出原素材的 733 Hz 测试音。

[5 秒居中基线](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/01-baseline-5s.png) · [拖动松开](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/02-drag-release-5s.png) · [2 秒预览](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/03-shift-2s.png) · [5 秒预览](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/03-shift-5s.png) · [8 秒预览](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/03-shift-8s.png) · [撤销恢复居中](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/04-undo-5s.png) · [重做恢复右移](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/05-redo-5s.png) · [刷新后 5 秒](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/06-reopened-5s.png) · [刷新后播放](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/07-playback-after-refresh.png) · [画面位置与原声核验数据](../../../../reports/erye199-021-preview-position-production-20261204-171013/021/outcome.json)

[生产会话](https://app.cinlink.ai/c/abbf972d-12e8-4cff-83ee-d66c45d1d6ea) · [新版用例](cases.md#erye199-021) · [旧版位置动画复测](results-021-rerun-production-20261204-170120.md)

当前 141 条用例为 81 通过、29 失败、12 阻塞、17 不适用、2 待执行。
