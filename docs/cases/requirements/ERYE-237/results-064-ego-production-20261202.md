# ERYE237-064 生产复测

## 新版复评

2026-12-02，按用户确认的第三方效果口径调整为 `2026-12-02-remove-background-delivery`，沿用当日生产记录。**透明 PNG 交付通过，应用版本反馈未通过。** 两组均出现可导出的新版本，同时显示「生成批注快照与原图版本不一致」。已证实界面存在这条提示，实际源版本绑定仍未独立核验。玻璃残留和发丝晕边留作第三方成品观察。 [归档用例](history-before-step-format-20261125.md#erye237-064)

## 原执行及成品观察

2026-12-02 11:56（北京时间），Ego Lite 有头浏览器，原执行按包含边缘质量的旧口径记为未通过。两组分别从已保存的不透明原始版本开始。点击「移除背景」只进入待发状态后，各发送一次，等待出现新版本，再从编辑器导出当前 PNG。 [归档用例](history-before-step-format-20261125.md#erye237-064) · [既定边缘标准](../../../../reports/erye237-current-ego-prod-20261125/064-frozen-M0.json)

| 样本 | 透明度 | 成品边缘 | 实际文件 |
| --- | --- | --- | --- |
| 玻璃香水瓶 | 1254 × 1254，1,098,940 个全透明像素，四角 Alpha 均为 0。 | 瓶盖、瓶身轮廓、ACME 和标签文字保留。黑底预览能看到瓶底外一条灰褐残留带，向右下方延伸。 | [PNG](../../../../reports/erye237-064-ego-prod-20261202/glass-actual.png) · [黑白底对照](../../../../reports/erye237-064-ego-prod-20261202/glass-QA-black-white.png) · [瓶底局部](../../../../reports/erye237-064-ego-prod-20261202/glass-base-black-100.png) |
| 人像发丝 | 1254 × 1254，1,303,445 个全透明像素，四角 Alpha 均为 0。 | 人物和手提包保留。黑底预览的头发、肩线和手臂外缘可见连续浅色晕边。 | [PNG](../../../../reports/erye237-064-ego-prod-20261202/hair-actual.png) · [黑白底对照](../../../../reports/erye237-064-ego-prod-20261202/hair-QA-black-white.png) · [头发和肩臂局部](../../../../reports/erye237-064-ego-prod-20261202/hair-edge-black-100.png) |

两份文件用 ImageIO 独立解码，均有真实 Alpha。黑白底图是质量核对用的合成预览，导出的原始 PNG 单独保留。两份 PNG 的 SHA-256 分别与 12 月 1 日对应文件相同。 [玻璃解码](../../../../reports/erye237-064-ego-prod-20261202/glass-alpha.json) · [发丝解码](../../../../reports/erye237-064-ego-prod-20261202/hair-alpha.json)

两个会话均已出现可导出的新版本，同时页面显示「version: 生成批注快照与原图版本不一致」。本轮核对了界面中选中的版本及导出的文件。 [玻璃终态](../../../../reports/erye237-064-ego-prod-20261202/glass-terminal.png) · [发丝终态](../../../../reports/erye237-064-ego-prod-20261202/hair-terminal.png) · [结构化结果](../../../../reports/erye237-064-ego-prod-20261202/result.json)

[玻璃生产会话](https://app.cinlink.ai/c/0d6726b3-b5cf-4d76-9a95-ce6a6a9423e3) · [发丝生产会话](https://app.cinlink.ai/c/878768b1-26c7-4bb8-8479-37efebc7e155)
