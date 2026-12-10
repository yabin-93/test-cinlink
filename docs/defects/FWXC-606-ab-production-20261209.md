# FWXC-606 · ERYE237-062 生产回归｜2026-12-09

生产有头 Chrome，账号 `yabinc92`，专用项目 `402a2ea6-080c-4b90-b37a-bd66361a4dfb`。沿用已登记的 1254×1254 ACME 原图。 [素材指纹](../../reports/fwxc-606-ab-production-20261209-102800/fixture-sha256.txt)

## 规则修订前的 A 组

新会话实际在瓶盖处点选，画布显示「批注 1」。填写说明后保存在 V1，普通对话提交时没有待发批注引用。一次提交后，页面报告扩图生成的图像边缘出现黑边或透明边，未定位新图、加字或导出。通过「暂时停止」及后续「保持停止」结束，原图保留，无可下载候选。该场景原验收未通过。 [A 会话](https://app.cinlink.ai/c/af80171e-afdb-46da-ad71-f9bcf5d39c4f) · [画布批注](../../reports/fwxc-606-ab-production-20261209-102800/a-cap-annotation.jpg) · [终态证据](../../reports/fwxc-606-ab-production-20261209-102800/a-outpaint-final.jpg)

依据用户随后确认，批注先在当前版本实际点选，填写后点击「添加到对话」，发送前核对当前图和版本引用。修订后的 A 组进入独立回归路径。 [设计修订](../cases/requirements/ERYE-237/revision-062-annotation-transport-20261209.md)

## B 组 · 独立扩图后在 V2 点选加白字

**通过。** 独立 V1 原图准备 27 秒完成。普通对话扩图 401 秒完成，实际下载 V2，解码为 2304×1296，四边无透明像素，完整保留原瓶、银盖、金色液体、Logo 和标签。随后在 V2 瓶盖右侧点选，填写白字批注并加入对话。发送前仅出现一条 V2 待发图片批注，提交后消息显示一条已发送批注。 [B 会话](https://app.cinlink.ai/c/9dd90728-a929-4fba-b543-4a64384b166b) · [V2 解码](../../reports/fwxc-606-ab-production-20261209-102800/b-v2-decode.json) · [待发引用](../../reports/fwxc-606-ab-production-20261209-102800/b-edit-draft.jpg) · [发送终态](../../reports/fwxc-606-ab-production-20261209-102800/b-edit-terminal.jpg)

加字请求 78 秒完成。成品「香水图片16比9-新品.png」下载后完整解码为 2304×1296，四边无透明像素，未见新增黑边、接缝或补块。白色「新品」在瓶盖右侧空白处，原标签完整可读，V1、V2 和完成版都从历史逐张重开。 [实际 PNG](../../reports/fwxc-606-ab-production-20261209-102800/b-final.png) · [解码](../../reports/fwxc-606-ab-production-20261209-102800/b-final-decode.json) · [V1](../../reports/fwxc-606-ab-production-20261209-102800/b-reopen-v1.jpg) · [V2](../../reports/fwxc-606-ab-production-20261209-102800/b-reopen-v2.jpg) · [完成版](../../reports/fwxc-606-ab-production-20261209-102800/b-reopen-v3.jpg)

## 修订后 A 组 · 原图批注加入对话后扩图

独立会话的原图 V1 准备 28 秒完成。在银盖内部实际点击一次，编辑器生成「批注 1」，此时对话输入区只有空草稿。填写说明并点击「添加到对话」后，输入区出现唯一一条「定位批注 1：银色瓶盖」。发送扩图后消息显示一条「查看已发送批注 1：银色瓶盖」，业务已受理。 [A 会话](https://app.cinlink.ai/c/ac308420-06f7-4f8d-ad94-6eaf288b600b) · [仅画布有批注](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v1-canvas-only.jpg) · [加入会话后](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v1-outpaint-draft.jpg) · [已发送](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v1-outpaint-accepted.txt)

**A 组未通过，停在 V2 画质验收。** 扩图任务 174 秒完成，交付 PNG 为 2048×1152，完整解码，四边无透明像素，原瓶和标签完整可读。实际文件右侧背景在 x≈1600 源像素出现可见竖向接缝。V2 未达到背景连续性要求，未提交黑字，未生成最终加字 PNG。该条带引用请求未复现旧工单的批注不支持提示。 [扩图终态](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v1-outpaint-terminal.jpg) · [实际扩图 PNG](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v2.png) · [解码](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v2-decode.json) · [接缝位置核对](../../reports/fwxc-606-ab-production-20261209-102800/a-revised-v2-right-background.json)

云效官方回读 FWXC-606 为「❌AI未通过」，状态写入 0 次。固定自动化为 PLAN。 [本轮状态](../cases/requirements/ERYE-237/execution-status-062-ab-production-20261209.json)
