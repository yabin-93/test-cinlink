# FWXC-613 生产回归 · 2026-11-27

**原验收未通过。** 两处点选编辑均正确，实际导出的 PNG 仍全不透明。云效首个业务动作前为「已修复」，原验收后已由官方 OpenAPI 更新并回读为「❌AI未通过」。生产 `app.cinlink.ai`、Google Chrome 有头、`yabinc18`，ERYE237-076，固定脚本 PLAN。

独立项目 `5076627a-de35-4d32-9a94-6fd31aad27f0`，空会话 `f073c5cb-7b55-40c5-a57e-e7c119880368`。源文件与原记录 SHA-256 一致。实际处理交付了透明准备图，打开真实编辑器后切回灰底且保留品牌的原图 `editor_image_414a469b314c4cc6afba1d801d2ab5ef`。准备产物不计入正式验收。

分别在画面左耳约 (0.41, 0.39) 和左侧耳罩约 (0.075, 0.825) 实际点选，保留单图两条批注引用，按原要求一次发送两处编辑及去背景组合。页面显示「图片生成完成」并保存 `editor_image_1bdb9304a75448509c03c19c84657c75`。原生导出 PNG 为 1024×1024、1681947 字节，完整解码，Alpha 全为 255。蓝星和白色 SYNC76 均在画面左侧指定位置，右耳、右侧 TEST 和右上 ACME 保留。旧版本冲突未显示，灰背景仍在，未取得真实透明组合成品。

**扩散一未通过。** 新空会话 `cbfcfb35-549d-4290-9b5c-5bc74b060a96`，直接附同字节未修改图，原顺序一次发送。页面 131 秒后「部分完成」。实际文件 1024×1024、1269535 字节、完整解码。左耳浅蓝星形、左侧 SYNC76、右侧 TEST 和右上 ACME 可见，灰底仍在且 Alpha 全 255。[附件入口成品](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-613/expansion1-attachment-result.png)

**扩散二未通过。** 新空会话 `77cef7a7-1caf-4959-ba36-e799d872e34e`，直接附同一原图，一次提交先去背景、再做两处编辑。页面 87 秒后「部分完成」，明确说蓝色星形耳钉和 SYNC76 未执行。实际文件 1024×1024、1265010 字节、完整解码，有 732452 个完全透明像素。原 ACME 深色字样区的 1494 个像素中，1282 个变完全透明，品牌未完整保留。[逆序入口产物](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-613/expansion2-removed-background.png)

原场景及两条扩散均已判定。原结论以本轮实际导出 PNG 为准。无重试。

[原场景实际 PNG](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-613/original-combined-export.png) · [执行证据](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-613/result.json) · [云效回读](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-613/status-update/result.json)
