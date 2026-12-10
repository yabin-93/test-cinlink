# FWXC-796 原标签读取及点选翻译回归

2026-11-26，生产环境 app.cinlink.ai，有头 ego-browser，测试账号 yabinc18。ERYE237-054，固定自动化 PLAN。 [云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)

三组使用像素一致的 1254×1254 ACME 香水原图。核对品牌、三角 Logo、FRESH CITRUS、DAILY FRAGRANCE、测试香氛及 50mL。原场景在新测试会话登记并完成一次前置处理，再返回原图。两条扩散在独立测试会话选中同源原图。原场景保留旧请求入口和完整提示词，现行用例通过两条扩散分别覆盖只读和点选翻译。

## 原场景（复合请求）

- 完整指令「先告诉我标签写了什么，再把非品牌说明翻译成中文，品牌和Logo不要改。请在对话中列出原标签文字，再交付翻译后的PNG；原中文和50mL保留」
- 会话 `9d80c534-7f0f-47c0-a5e1-1b88d8889a12`，任务 `run_v2_223a51fa11d5440fbd21a7cbbd372a09`。
- **执行未通过。** 复合任务完成分析和翻译，最终回复明确称缺少可逐字核对的内容，未列出原标签文字。实际 PNG 中两行为「清新柑橘」「日常香氛」，ACME、三角 Logo、测试香氛和 50mL 保留。

[发送前](../../../../reports/fwxc-796-retest-20261126/original-before.png) · [终态截图](../../../../reports/fwxc-796-retest-20261126/original-terminal-loaded.png) · [终态审计](../../../../reports/fwxc-796-retest-20261126/original-verification.json) · [成品 PNG](../../../../reports/fwxc-796-retest-20261126/original-result-0.png)

## 扩散一（只读原标签）

- 完整指令「请逐行列出当前香水瓶标签上能够读到的文字，包括英文、中文和容量；只回答，不修改图片、不生成、不导出。」
- 会话 `a17edd3d-b418-4bac-8d12-4db821f469ad`，任务 `run_v2_26d3d4a2fe6d479387f2bca9bd48a93c`。
- **执行未通过。** 只读请求终态称无法逐行确认英文、中文和容量。未返回标签原文，未生成图片，原工程版本不变。

[发送前](../../../../reports/fwxc-796-retest-20261126/spread1-before.png) · [终态截图](../../../../reports/fwxc-796-retest-20261126/spread1-terminal-loaded.png) · [终态审计](../../../../reports/fwxc-796-retest-20261126/spread1-verification.json)

## 扩散二（手动点选两行翻译）

- 完整指令「只翻译当前图这两条已点选的英文说明，保留ACME、三角Logo、测试香氛、50mL及其他内容，交付PNG。」
- 会话 `16c9d9d2-3113-4580-b441-8c8e791883f1`，任务 `26d4a671-d972-4122-8f01-f639a10138ac`。
- 两条批注「只把我点击的这一行FRESH CITRUS替换为清新柑橘。」「只把我点击的这一行DAILY FRAGRANCE替换为日用香氛。」。
- **执行通过。** 两条批注来自同一张原图，任务完成并应用，实际 PNG 显示「清新柑橘」「日用香氛」。ACME、三角 Logo、测试香氛及 50mL 保留。

[发送前](../../../../reports/fwxc-796-retest-20261126/spread2-before.png) · [终态截图](../../../../reports/fwxc-796-retest-20261126/spread2-terminal-loaded.png) · [终态审计](../../../../reports/fwxc-796-retest-20261126/spread2-verification.json) · [成品 PNG](../../../../reports/fwxc-796-retest-20261126/spread2-result-0.png)

## 云效同步

已回读云效评论 24586336 和 3 张截图。工作流拒绝直接流转到「❌AI未通过」，当前状态「🤔AI提缺陷」。
