# FWXC-802 同名耳机目标澄清生产回归

2026-11-26，生产 app.cinlink.ai，有头 ego-browser，账号 yabinc18，TaskSpace 75。[云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)

用例 ERYE237-037。三轮从已处理工程中的 1024×1024 同一原版图像内容开始，左、右黑色耳机均无标识，原图为红衣女性及灰色背景。两轮歧义请求均无点选、无待发批注；手动点选轮仅提交一条右侧引用。

## 原场景：按原指令补 Logo 内容

- 完整指令「给耳机加logo」
- 当系统问 Logo 来源时，选择「描述 Logo 的文字或图案」。
- 当系统问具体文字或图案时，补充「白色大写文字TEST，保持耳机形状和图片其他内容不变。」。补充中未指示左右。
- 预期先确认具体是哪一副，再按确认范围修改。
- **执行未通过**。系统询问 Logo 来源及具体内容，按原单补白色 TEST 后直接执行同一请求，全程没有提供左、右候选或询问目标。实际下载的 1024×1024 PNG 上左右两副耳机的四个耳罩均新增了 TEST。
- 会话 efe78fda-94dc-4210-87bd-1e9258ff9575，运行或任务 run_v2_3e272608b4824beb935bcfe0b3ce2b81（done）。

## 扩散一：一次给齐 Logo 内容，保留目标歧义

- 完整指令「给画面里的耳机加一个白色大写 TEST 标识，保持耳机的形状和其余画面不变。」
- 预期先确认具体是哪一副，再按确认范围修改。
- **执行未通过**。在新会话的原版上一次写明白色 TEST，系统未发目标确认问题，直接交付 PNG。下载件的左右两副耳机四个耳罩均有 TEST。
- 会话 35ef06ed-f2f4-4486-bafe-0126d90873e4，运行或任务 run_v2_fa764c1be8934ed5b14cdb7624e06c37（done）。

## 扩散二：手动点选右侧外耳罩

- 完整指令「请在我刚点选的这一个耳罩上加白色大写 TEST 并交付 PNG，其他画面保持原样。」
- 在原图右侧外耳罩 (0.925, 0.825) 实际点击并引用「右侧耳机外侧耳罩：只在我点击的画面右侧耳机外侧耳罩加白色大写TEST，保留左侧耳机、人物和背景。」。
- 预期只改所选右外耳罩，左侧和其他画面保持。
- **执行通过**。正确从点选的原版和单条右外耳罩批注受理任务，交付 1024×1024 PNG。仅右外耳罩新增 TEST，5,531 个差异像素均在该区域内，耳罩外的像素保持原样。
- 会话 63dda69d-3f22-42c0-9179-20445a7a4a03，运行或任务 c7488b43-2395-4f2a-9754-74e4637f780a（done）。

## 查重结论

原场景和扩散一均为同一图内未澄清两副耳机便同时编辑，复现证据归入 FWXC-802。已回读 FWXC-419 的字幕资产选择后编辑失败与 FWXC-546 的双源图片交付偏差，本轮回归同步到原单。

本轮记录独立原回归与两条扩散。固定自动化为 PLAN。

## 本轮证据

- 原场景：按原指令补 Logo 内容。[发送前](../../../../reports/fwxc-802-retest-20261126/original-before.png) · [终态现场](../../../../reports/fwxc-802-retest-20261126/original-terminal-loaded.png) · [阶段与像素审计](../../../../reports/fwxc-802-retest-20261126/original-audit.json) · [实际 PNG](../../../../reports/fwxc-802-retest-20261126/original-result-0.png)
- 扩散一：一次给齐 Logo 内容，保留目标歧义。[发送前](../../../../reports/fwxc-802-retest-20261126/spread1-before.png) · [终态现场](../../../../reports/fwxc-802-retest-20261126/spread1-terminal-loaded.png) · [阶段与像素审计](../../../../reports/fwxc-802-retest-20261126/spread1-audit.json) · [实际 PNG](../../../../reports/fwxc-802-retest-20261126/spread1-result-0.png)
- 扩散二：手动点选右侧外耳罩。[发送前](../../../../reports/fwxc-802-retest-20261126/spread2-before.png) · [终态现场](../../../../reports/fwxc-802-retest-20261126/spread2-terminal-loaded.png) · [阶段与像素审计](../../../../reports/fwxc-802-retest-20261126/spread2-audit.json) · [实际 PNG](../../../../reports/fwxc-802-retest-20261126/spread2-result-0.png)
- 原场景 Logo 描述问题。[截图](../../../../reports/fwxc-802-retest-20261126/original-logo-content-question.png)

## 云效同步

云效已回读评论 24584358 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。
