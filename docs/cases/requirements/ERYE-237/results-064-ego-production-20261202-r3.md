# ERYE237-064 生产重跑与历史重开验证

2026-12-02，ERYE237-064 已从现行用例移除，Testhub 用例 WLAX-830 和云效缺陷 FWXC-878 已执行删除。以下是删除前的历史记录。 [删除与回读回执](../../../../reports/yunxiao/erye237-064-retire-20261202/final-verification.json)

2026-12-02 14:34（北京时间），按 `2026-12-02-remove-background-ui-output` 在生产环境实跑。**透明 PNG 交付通过，结果版本从历史重开未通过。** 两组各从对应的不透明原版出发，单击「移除背景」，出现待发项后各发送一次。 [归档用例](history-before-step-format-20261125.md#erye237-064) · [上轮复评](results-064-ego-production-20261202-r2.md#复评结论)

| 素材 | 首次显示和导出 | 切回原图后重开结果 |
| --- | --- | --- |
| 玻璃香水瓶 | 在同一工程新增结果，PNG 为 1254 × 1254，瓶身和标签对应，1,098,940 个全透明像素。 [初次结果](../../../../reports/erye237-064-ego-prod-20261202-r3/glass-terminal.png) · [PNG](../../../../reports/erye237-064-ego-prod-20261202-r3/glass-actual.png) | 新版本缩略图可见。点击后仍选中原图，画布维持不透明，并显示版本提示。 [重开截图](../../../../reports/erye237-064-ego-prod-20261202-r3/glass-reopened.png) · [版本读数](../../../../reports/erye237-064-ego-prod-20261202-r3/glass-reopened.json) |
| 发丝人像 | 在同一工程新增结果，PNG 为 1254 × 1254，红衣人像和手提包对应，1,303,445 个全透明像素。 [初次结果](../../../../reports/erye237-064-ego-prod-20261202-r3/hair-terminal.png) · [PNG](../../../../reports/erye237-064-ego-prod-20261202-r3/hair-actual.png) | 关闭已有通知后点击新版本，提示重新出现，选中项和画布仍是原图。 [重开截图](../../../../reports/erye237-064-ego-prod-20261202-r3/hair-reopened.png) · [版本读数](../../../../reports/erye237-064-ego-prod-20261202-r3/hair-reopened.json) |

提示为「version: 生成批注快照与原图版本不一致」。本轮失败依据是历史里的新结果无法切回。两组原版和结果缩略图仍在列表，原图回读指纹与提交前一致。实际任务的源版本绑定待内部记录核验。 [玻璃 PNG 解码](../../../../reports/erye237-064-ego-prod-20261202-r3/glass-alpha.json) · [发丝 PNG 解码](../../../../reports/erye237-064-ego-prod-20261202-r3/hair-alpha.json) · [结构化记录](../../../../reports/erye237-064-ego-prod-20261202-r3/result.json)

[玻璃生产会话](https://app.cinlink.ai/c/0d6726b3-b5cf-4d76-9a95-ce6a6a9423e3) · [发丝生产会话](https://app.cinlink.ai/c/878768b1-26c7-4bb8-8479-37efebc7e155)

## 云效同步

2026-12-02，项目 Bug 分页检索共 690 条，回读 21 条候选。接近的旧单涉及任务运行期间的历史切换、Agent 参数缺失或去背景阶段的提交冲突。按本轮终态后从历史无法重开已生成结果的现象查重，未发现相同缺陷。已新建 FWXC-878，状态「🤔AI提缺陷」。玻璃及发丝两组证据放在同一条，已回读核对正文、4 张嵌入截图和 1 份版本读数。[FWXC-878](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4ebad1b01d93232a630a174a57) · [查重记录](../../../../reports/yunxiao/erye237-064-prod-20261202/dedup/decision.json) · [回读回执](../../../../reports/yunxiao/ERYE237-064-REMOVE-BG-HISTORY-REOPEN-PROD-20261202/result.json)
