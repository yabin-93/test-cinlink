# ERYE237-064 新版生产重跑

## 复评结论

2026-12-02，按 `2026-12-02-remove-background-ui-output` 复评，**UI 主用例通过**。两组在各自原图所在工程出现一个新版本，导出文件分别对应香水瓶与人像，主体可辨，PNG 尺寸及真实透明度通过。已复核本轮界面记录和下载文件，文件哈希与之前已目视核对的对应 PNG 一致。两组的版本提示保留为独立观察，实际任务绑定和提示准确性待任务记录核验。本次复评沿用已有实测。 [归档用例](history-before-step-format-20261125.md#erye237-064)

## 原执行记录

2026-12-02 14:21（北京时间），按新版 `2026-12-02-remove-background-delivery` 真实执行。按当时含版本反馈的用例口径，透明 PNG 交付通过，版本反馈未通过。两组分别回到各自的不透明原版，确认无待发项、提示和在途任务。各单击一次「移除背景」，进入待发后各发送一次。 [归档用例](history-before-step-format-20261125.md#erye237-064) · [上轮记录与新版复评](results-064-ego-production-20261202.md)

| 素材 | 结果版本和 PNG | 版本反馈 |
| --- | --- | --- |
| 玻璃香水瓶 | 新增一个版本，可导出 1254 × 1254 PNG，1,098,940 个全透明像素。 [实际 PNG](../../../../reports/erye237-064-ego-prod-20261202-r2/glass-actual.png) · [解码](../../../../reports/erye237-064-ego-prod-20261202-r2/glass-alpha.json) | 14:21:07 显示版本不一致提示。 [终态截图](../../../../reports/erye237-064-ego-prod-20261202-r2/glass-terminal.png) · [提示读数](../../../../reports/erye237-064-ego-prod-20261202-r2/glass-alert-timeline.json) |
| 发丝人像 | 新增一个版本，可导出 1254 × 1254 PNG，1,303,445 个全透明像素。 [实际 PNG](../../../../reports/erye237-064-ego-prod-20261202-r2/hair-actual.png) · [解码](../../../../reports/erye237-064-ego-prod-20261202-r2/hair-alpha.json) | 14:21:53 显示版本不一致提示。 [终态截图](../../../../reports/erye237-064-ego-prod-20261202-r2/hair-terminal.png) · [提示读数](../../../../reports/erye237-064-ego-prod-20261202-r2/hair-alert-timeline.json) |

两组均在出现可导出的新版本时显示「version: 生成批注快照与原图版本不一致」。两份导出的 PNG 独立解码均有真实 Alpha，四角 Alpha 为 0，SHA-256 与上轮对应 PNG 一致。实际源图绑定本轮未进行内部核验。 [结构化结果](../../../../reports/erye237-064-ego-prod-20261202-r2/result.json)

[玻璃会话](https://app.cinlink.ai/c/0d6726b3-b5cf-4d76-9a95-ce6a6a9423e3) · [发丝会话](https://app.cinlink.ai/c/878768b1-26c7-4bb8-8479-37efebc7e155)
