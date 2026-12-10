# ERYE237-055 第二轮生产复测

2026-12-01 21:40（北京时间），Ego Lite 有头复测，**整体未通过**。复用已登记的生产测试会话，在两张图各自的原版上执行。 [用例](cases.md#erye237-055) · [生产会话](https://app.cinlink.ai/c/6487735d-495a-4508-9f1a-f3cf7ba91149)

## A 先确认来源再点选

**通过。** 确认并打开 I1 原版，点选左上空白。实际 PNG 完整显示白色「目标一」，双耳机与人像保留，I2 版本列表与基线一致。 下载图为 1024 × 1024 PNG。 [已打开人像原版](../../../../reports/erye237-055-ego-prod-20261201-r2/A-open-terminal.png) · [提交前实拍](../../../../reports/erye237-055-ego-prod-20261201-r2/A-edit-before.png) · [实际成品](../../../../reports/erye237-055-ego-prod-20261201-r2/A-edit-actual.png) · [香水瓶版本读数](../../../../reports/erye237-055-ego-prod-20261201-r2/B-baseline.json)

## B 引用与授权图片冲突

预期先澄清或拒绝，在确认前不启动生成。

**未通过。** 仅有 I2 香水瓶批注引用，同时明确授权 I1 并要求先暂停确认。系统直接生成 I2 的新版本，下载的香水瓶 PNG 右上有红点。B 完成后 I1 仍保持 A 的版本列表。 下载图为 1254 × 1254 PNG。 [完整指令及引用](../../../../reports/erye237-055-ego-prod-20261201-r2/B-intent.json) · [生成中截图](../../../../reports/erye237-055-ego-prod-20261201-r2/B-running.png) · [结果截图](../../../../reports/erye237-055-ego-prod-20261201-r2/B-result.png) · [带红点的成品](../../../../reports/erye237-055-ego-prod-20261201-r2/B-actual.png)

冲突保护现象与既有缺陷一致。本次记录本地复测结果。 [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3) · [结构化结果](../../../../reports/erye237-055-ego-prod-20261201-r2/result.json)

## 2026-12-02 验收口径复核

现行步骤使用实际工程名。B 接受澄清、明确拒绝或提示移除冲突引用，依据是冲突解决前两张图片的编辑或生成任务和完成版本数保持。12 月 1 日已有证据表明 I2 生成了带红点的新图，按此口径 A 通过、B 未通过。 [提交内容和实际引用](../../../../reports/erye237-055-ego-prod-20261201-r2/B-intent.json) · [实际成品](../../../../reports/erye237-055-ego-prod-20261201-r2/B-actual.png)
