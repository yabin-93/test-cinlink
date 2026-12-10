# ERYE237-062 生产复测

2026-12-02 10:29（北京时间），Ego Lite 有头浏览器执行，**未通过**。按用例复用该测试会话中已保存的 16:9 扩图 V2。在已保存的 2240×1260 扩图 V2 点选瓶盖右侧。提交前只有一条 V2 文字批注，待发图片操作为空。提交后页面挂出「扩图 16:9」并提示无需扩图，未交付带字 PNG。V1/V2 重开画布指纹一致。 [用例](cases.md#erye237-062) · [生产会话](https://app.cinlink.ai/c/07efc5dc-09b5-4ea8-926f-6a7c769a1eb5)

| 检查项 | 结论 | 证据 |
| --- | --- | --- |
| 扩图版本前置 | 通过。V1 为 1254 × 1254，V2 为 2240 × 1260。 | [V1](../../../../reports/erye237-062-ego-prod-20261202/V1-baseline.png) · [V2](../../../../reports/erye237-062-ego-prod-20261202/V2-baseline.png) |
| 点选及提交 | 通过。清理已确认属于上轮的测试草稿和扩图操作。在 V2 的瓶盖右侧空白重新点选，待发区仅一条 V2 批注。 | [旧草稿读数](../../../../reports/erye237-062-ego-prod-20261202/previous-draft-confirmed.json) · [提交前截图](../../../../reports/erye237-062-ego-prod-20261202/edit-before.png) · [点选及待发读数](../../../../reports/erye237-062-ego-prod-20261202/edit-intent.json) |
| 生成与交付 | 未通过。提交一次后出现「扩图 16:9」，终态为「原图已经是选定的比例和尺寸，无需扩图。」未新增版本或 PNG。 | [终态截图](../../../../reports/erye237-062-ego-prod-20261202/edit-terminal.png) · [终态读数](../../../../reports/erye237-062-ego-prod-20261202/edit-terminal.json) |
| 历史保留 | 通过。清理本轮草稿后分别重开 V1、V2，两个版本的画布指纹均与提交前一致。 | [历史回读](../../../../reports/erye237-062-ego-prod-20261202/history-readback.json) |

成品文字位置和画幅无实际交付可供核对。[结构化结果](../../../../reports/erye237-062-ego-prod-20261202/result.json)

## 云效同步

2026-12-02，项目 Bug 分页检索共 687 条，回读 22 条候选。同用例的 FWXC-606、806、807、812、813 分别涉及扩图准备、参数校验、旧图执行或文字落点。本轮误触发扩图导致加字未执行，查重无相同现象。新建 FWXC-875，标题带 ERYE237-062，状态为「🤔AI提缺陷」。已回读核对正文、2 张嵌入截图及 1 份提交读数。[FWXC-875](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9bf26dc24c8a11d8c79ac6b144) · [查重记录](../../../../reports/yunxiao/erye237-062-prod-20261202/dedup/decision.json) · [回读回执](../../../../reports/yunxiao/ERYE237-062-OUTPAINT-MISROUTE-PROD-20261202/result.json)
