# ERYE237 现行入口优化版生产复测

2026-12-02，北京时间，使用 Ego Lite 有头浏览器在 CinLink 生产环境复测。新版 ERYE237-003、030、080 **全部通过**。 [结构化执行结果](execution-status-existing-entry-20261202.json) · [现行用例规则](annotation-authoring-rules.md#现行入口验收)

| 用例 | 结果 | 实测 |
| --- | --- | --- |
| [ERYE237-003](cases.md#erye237-003) | 通过 | 收起编辑区后发送一次只读指令，正确打开水鸟工程 V1。画布为 1000×666，像素指纹、保存版本和图片卡片均与基线一致。 [收起状态](../../../../reports/erye237-existing-entry-ego-prod-20261202/003-collapsed.png) · [版本和画布读数](../../../../reports/erye237-existing-entry-ego-prod-20261202/003-result.json) |
| [ERYE237-030](cases.md#erye237-030) | 通过 | 用现有标注入口点选香水标签并发送一条批注。新版本实际 PNG 中标签底色为蓝色，原标签字样、蓝色「保留内容」、左上原图红线及瓶身保持。源版可从历史重开，画布指纹与提交前一致。 [提交前唯一批注](../../../../reports/erye237-existing-entry-ego-prod-20261202/030-send.png) · [实际 PNG](../../../../reports/erye237-existing-entry-ego-prod-20261202/030-actual.png) · [源图重开读数](../../../../reports/erye237-existing-entry-ego-prod-20261202/030-reopen.json) |
| [ERYE237-080](cases.md#erye237-080) | 通过 | 实际下载两份 1254×1254 PNG。相对原图，F1 仅红线区域变化 1159 像素；相对 F1，F2 仅绿线区域变化 1298 像素。F1 哈希保持，第二笔仍可选中编辑，任务和完成版本数量保持。 [首图 PNG](../../../../reports/erye237-existing-entry-ego-prod-20261202/080-F1.png) · [第二图 PNG](../../../../reports/erye237-existing-entry-ego-prod-20261202/080-F2.png) · [像素差分](../../../../reports/erye237-existing-entry-ego-prod-20261202/080-F1-F2-diff.json) · [编辑状态及哈希](../../../../reports/erye237-existing-entry-ego-prod-20261202/080-readback.json) |

030 使用已验证的红线源图和既有蓝字图样准备测试素材，保存版与本地测试图的 1,572,516 个像素一致。结论适用于新版的点选批注及源图内容保留场景。历史缺陷记录中的草稿文字归属和 guide 角色依旧以各自原有证据追溯。 [测试源图](../../../../reports/erye237-existing-entry-ego-prod-20261202/030-source.png) · [素材像素核对](../../../../reports/erye237-existing-entry-ego-prod-20261202/030-fixture-source-audit.json) · [历史缺陷复核](review-030-annotation-regeneration-20261126.md)
