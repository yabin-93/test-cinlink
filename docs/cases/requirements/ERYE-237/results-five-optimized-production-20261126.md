# ERYE237 五个优化问题分支生产执行（2026年11月26日）

**3 Passed / 2 Failed，五项均已实际执行，无本轮阻塞。** 生产环境 https://app.cinlink.ai/；ego-browser有头TaskSpace66，测试账号yabinc18。固定自动化仍为PLAN。

本轮范围是023非法直径四组、054单请求问答后翻译、060-A划痕、072原比例1:1、081历史V1独立下载。保留编号、优先级与来源；设计优化见[修订说明](revision-five-parameters-20261126.md)，设计正文不写结果。

| 用例 / 本轮分支 | 结果 | 关键结论 |
|---|---|---|
| ERYE237-023 / 非法直径四组 | Failed | 画笔两组通过。主擦除257数值框显示256，实际SVG预览宽257；两次主擦除无最终文字反馈。 |
| ERYE237-054 / 单请求问答后翻译 | Failed | 分析与翻译PNG成功，但明确未能列出原标签文字。原规划超时未复现。 |
| ERYE237-060 / A划痕修复 | Passed | 两道白划痕消失，玻璃连续，无明显色块/硬缝；缺盖及保留内容保持。 |
| ERYE237-072 / 原1:1取消与导出 | Passed | 放弃未发意图后导出保存原版正确，无新增图片任务或版本。 |
| ERYE237-081 / 意图保护与历史下载 | Passed | 当前草稿导出受保护；实际历史V1可独立导出，待发意图保持未执行。 |

## 逐项证据和边界

### ERYE237-023 / Agent非法直径0/257四组

画笔0/257拒绝后保持8，PNG实测笔迹均8像素；主擦除0实际预览8。主擦除257的数值控件显示256，但实际SVG预览stroke-width仍为257，控件与实际生效不一致，越过UI公布上限256；两次主擦除亦无最终文字反馈。四组未新增图片任务并清除探针；合法8组/真实mask/provider专项未重跑。

执行状态：Failed；方式：ego-browser实际UI。

证据：[023-reviewed-parameters.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-reviewed-parameters.json)、[023-actual-png-probe-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-actual-png-probe-audit.json)、[023-erase-257-preview-metadata.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-257-preview-metadata.json)、[023-brush-0-verdict.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-0-verdict.json)、[023-brush-0-response.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-0-response.png)、[023-brush-257-verdict.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-257-verdict.json)、[023-brush-257-response.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-257-response.png)、[023-brush-257-drawing-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-257-drawing-ui.png)、[023-erase-0-verdict.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-0-verdict.json)、[023-erase-0-response.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-0-response.png)、[023-erase-0-drawing-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-0-drawing-ui.png)、[023-erase-257-verdict.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-257-verdict.json)、[023-erase-257-response.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-257-response.png)、[023-erase-257-drawing-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-erase-257-drawing-ui.png)、[023-brush-0-probe-export.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-0-probe-export.png)、[023-brush-0-actual-probe-state.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-brush-0-actual-probe-state.json)、[023-probe-filename-harness-note.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/023-probe-filename-harness-note.json)。

### ERYE237-054 / 单请求问答后翻译正向

新干净会话、原始ACME图上一次复合请求已完成分析和生成，不再出现规划超时；但最终明确称现有分析未提供逐字识别内容，无法列出原标签文字，仅交付PNG。先回答原文字的要求未完成，不能仅因生成成功记通过；失败控制/费用专项未借正向覆盖。 实际PNG目视核对：清新柑橘、日常香氛翻译正确，ACME/三角Logo/原中文/50mL保留；图像子项通过。

执行状态：Failed；方式：ego-browser实际UI。

证据：[054-frozen-baseline.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/054-frozen-baseline.json)、[054-ask-then-translate-prepared.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/054-ask-then-translate-prepared.json)、[054-ask-then-translate-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/054-ask-then-translate-run-current.json)、[054-delivered-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/054-delivered-result-0.png)、[054-terminal.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/054-terminal.png)。

### ERYE237-060 / A划痕修复

A划痕分支原任务完成并交付真实1254² PNG。整图和100%原肩部局部对照，两道白划痕消失、玻璃连续、无明显白斑/单色多边形块/硬缝；缺盖状态、ACME/三角Logo/全部文字、瓶形及背景保持。按执行前冻结量表通过，允许合理玻璃纹理变化；B补盖仍保留旧Failed，不被A覆盖。

执行状态：Passed；方式：ego-browser实际UI。

证据：[060-A-frozen-baseline.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-frozen-baseline.json)、[060-A-repair-scratches-prepared.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-repair-scratches-prepared.json)、[060-A-repair-scratches-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-repair-scratches-run-current.json)、[060-A-delivered-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-delivered-result-0.png)、[060-A-reviewed-terminal.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-reviewed-terminal.png)、[060-A-quality-review.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/060-A-quality-review.json)。

### ERYE237-072 / 原比例1:1取消/导出

原1:1只建立未发送outpaint草稿。经真实历史编辑保护的“放弃更改”入口取消本轮意图，再返回保存原版导出1254² PNG；解码RGBA与独立原版完全一致，未新增图片任务/历史版本，完成头保持。没有将待执行意图当成成品，也不声称服务端no_op已测；其他非原比例未重跑。

执行状态：Passed；方式：ego-browser实际UI。

证据：[072-before-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-before-ui.png)、[072-precondition-resolution-note.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-precondition-resolution-note.json)、[072-actual-ratio-intent-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-actual-ratio-intent-ui.png)、[072-pending-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-pending-project.json)、[072-cancel-own-ratio-dialog.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-cancel-own-ratio-dialog.png)、[072-after-discard-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-after-discard-project.json)、[072-saved-original-ratio-export.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-saved-original-ratio-export.png)、[072-completed.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-completed.png)、[072-final-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/072-final-audit.json)。

### ERYE237-081 / 未执行意图保护+已完成V1下载

当前V2的未发1:1意图导出被明确拒绝；切到不同的已完成历史V1后，从实际顶部导出入口下载PNG成功。1254²、alpha及不透明RGB完全一致、预乘alpha色彩完全一致（原始透明RGB差异属于canvas编码），核实是V1；原V2待执行意图/头/历史保留、无新图片任务。只覆盖本轮UI前置与真实历史入口。

执行状态：Passed；方式：ego-browser实际UI。

证据：[081-formal-pending-ui.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-formal-pending-ui.png)、[081-current-draft-export-refused.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-current-draft-export-refused.png)、[081-saved-V1-selected.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-saved-V1-selected.png)、[081-saved-V1-export-after.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-saved-V1-export-after.png)、[081-saved-V1-export.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-saved-V1-export.png)、[081-file-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-file-audit.json)、[081-state-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/081-state-audit.json)。

## 参数审查与复现要点

023不能仅看请求中size_px=257或UI数值框就认定实际效果。此次首次增加真实笔迹PNG及真实SVG预览宽度交叉核验：画笔两组均实测8像素；主擦除0的预览8，257的预览257而数值框256。可确认控件与实际预览不一致；没有取得主AI擦除公开后端schema，不进一步声称其后端schema一定不接受257。预览证据不冒充真实提交mask/provider证据，合法八组及真实mask专项本轮未重跑。

054本轮原请求前缀保留，补充“在对话中列出原标签文字，再交付PNG；原中文和50mL保留”以明确双交付。实际译文“清新柑橘 / 日常香氛”正确，ACME、Logo、原中文及50mL保留；文字回答未完成。该新结果是问答交付遗漏，不把它写成原规划超时已复现或模型绝对不支持此业务。

060在发送前冻结“划痕消失、无明显白斑/多边形色块/硬接缝、缺盖与品牌文字/瓶身背景保持”量表。下载原生PNG逐项目视，不以变化像素数量判断自然度；允许合理玻璃反光与纹理重建。B补盖没有重跑，旧Failed保持。原图与原始成品为判断依据，局部crop仅作QA辅助，不替代原图。

072单纯进入/退出画笔没有取消既存AI意图，未据此记通过。实际采用：切到另一已完成历史，尝试本地笔迹触发草稿保护（笔迹被拦截），通过“放弃更改”清除本轮意图，再回目标保存版实际导出。首次比例选择遇残留空草稿保护，确认放弃后才真正建立一次1:1意图；无重复受理生成。导出1254×1254，RGBA与独立源完全相同。此项是取消路径通过，不代表后端提交no_op或其他比例质量已通过。

081先在V2真实UI创建未发1:1意图，当前导出明确拒绝。再选不同的已完成V1，从真实顶部导出取得文件；UI选择超时来自将透明PNG原始RGB哈希当canvas哈希，未重试动作或改图片。独立文件审计证实：尺寸、alpha、不透明RGB完全一致；预乘alpha色彩最大差0。保存意图、完成头和历史保持，无新图片任务。导出时未使用API下载替代UI动作；API读取的原文件仅作为独立对照。

## 证据、状态及未覆盖范围

2026年11月25日批次及原主分支结果保留。registry的`optimized_parameter_20261126`分别登记本轮参数结果，不能用060-A或072的1:1通过覆盖060-B及其他比例旧失败，也不能把023的局部参数结果冒充合法8项/真实mask/provider全套执行。054的定向故障及费用隔离仍为独立Technical专项。

第一组画笔0绘制中UI截图因导出文件名冲突未保留；已保留独立实际PNG、绘制状态JSON、正式响应前后原始UI截图，并记录命名问题。后续三组的UI截图和产物文件分别命名，不伪造或补画缺失截图。独立SVG/PNG审计纠正了初始仅检查数值框的派生判断；终态按准确run_id回读，防止后续轮次覆盖前轮证据。

用例结构校验：`npm run cases:check`检查628条、issues=0；本轮文件`git diff --check`通过。执行阶段未写云效；随后按用户要求同步023/054，详见下方缺陷同步。未提交或推送Git。临时执行辅助已归档到本轮reports，未注册固定自动化。

机器可读状态：[execution-state.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/execution-state.json)；终态检查：[completion-check.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-five-optimized-prod-20261126/completion-check.json)。

<!-- ERYE237-FIVE-CLOUD-20261126 -->
## 缺陷同步

[FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)（023控件与实际预览不一致）、[FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)（054原标签回答遗漏）已分别新建，均🤔AI提缺陷；原图、真实页面截图/成品和证据共7附件全部回读通过。测试结果仍3 Passed / 2 Failed，固定PLAN。

[查重与同步明细](defects-five-optimized-production-20261126.md)。
<!-- /ERYE237-FIVE-CLOUD-20261126 -->
