# 七条现行功能生产重跑

版本：2026-11-26-seven-current-functions-v1。ego-browser有头TaskSpace67；https://app.cinlink.ai/；账号yabinc18。复用自己已有处理产物及可编辑工程，固定脚本仍PLAN。旧失败及旧需求范围保留，不修改历史证据或云效状态。设计变更见[修订说明](revision-seven-current-functions-20261126.md)。

当前统计：{"Passed":7}

| 用例 | 状态 | 实际结果 | 证据目录内文件 |
|---|---|---|---|
| ERYE237-036 | Passed | 自定义“左耳复核”收起重开保持，再选真实候选“脸”后重开保持；两条批注ID/锚点/正文及另一条“脸B”不变，原图RGBA保持，无图片生成。初次API快速回读B正文尚未保存，已以创建UI和改名后稳定保存快照补证，未将此时序当产品失败。没有将名称选择当对象重新绑定。 | 036-two-prepared-ui.png、036-custom-name-reopened-ui.png、036-candidate-name-reopened-ui.png、036-audit.json |
| ERYE237-051 | Passed | 普通Agent原请求done，直接回答FRESH CITRUS；无计划工具/结果文件，画布原图RGBA及工程content/头/历史保持。未添加批注引用，不以费用账单作未覆盖证明。 | 051-ordinary-qa-prepared.json、051-ordinary-qa-run-all.json、051-answer-ui.png、051-before-project.json、051-after-project.json |
| ERYE237-063 | Passed | 一次主工具点击直接处理，实际1254² PNG有1129998个全透明像素，瓶身/瓶盖/Logo/ACME及标签保留；观察到生成中及导出禁用，完成后恢复。仅新增一个完成版本，原图RGBA及旧完成版仍可打开，无追加发送。 | 063-clicked-ui.png、063-completed-ui.png、063-removeBG-export.png、063-file-audit.json、063-interaction-audit.json、063-old-completed-accessible-ui.png |
| ERYE237-066 | Passed | 正式20/8像素两笔经SVG核准，一次Escape整组清除且未生成；重建20像素R2后单次提交done。实际蒙版2697像素均擦为alpha0，取消的两处无蒙版像素且RGBA保持，蒙版外RGBA完全保持。测试审计曾额外套用未约定的半透明边缘合成公式，已纠正为原设计的“选区透明、外区保持”，保留诊断计数。初次18px参数准备另留记录，不计正式参数。 | 066-valid-two-strokes-ui.png、066-valid-old-two-preview.json、066-valid-two-cancelled-ui.png、066-valid-new-one-preview.json、066-valid-only-new-region-actual-tasks.json、066-valid-mask-result-0.png、066-valid-export.png、066-valid-pixel-audit.json、066-preparation-correction.json |
| ERYE237-070 | Passed | 正式20像素包体、8像素实际黄色提手局部均擦为透明；1602个实际蒙版像素alpha均为0，蒙版外RGBA完全与1254²原图一致，人物/手/裤子及未选包体保持。真实PNG和原源/历史均可访问；初轮提手空隙定位不足另保留，不计正式覆盖，不要求整件自动扩删或背景修补。 | 070-valid-mask-ui.png、070-valid-real-preview.json、070-valid-bag-region-actual-tasks.json、070-valid-mask-result-0.png、070-valid-export.png、070-valid-pixel-audit.json、070-valid-target-audit.json、070-preparation-correction.json |
| ERYE237-071 | Passed | 五比例分别从同一原V1点击执行；每行观察生成中/导出禁用及完成恢复，四个非原比例各仅新增一个完成版本，旧历史全部保持。1:1只留本轮未发意图，经真实放弃后取消且无新版本；完成16:9上再次选16:9同样取消本轮未发意图，画布/头/历史保持且无新图片任务。未将取消当服务端no_op。 | 071-five-interaction-audit.json、072-9x16-ui-events.json、072-3x4-ui-events.json、072-1x1-discard-dialog-ui.png、072-4x3-ui-events.json、072-16x9-ui-events.json、071-repeat16x9-discard-dialog-ui.png、071-repeat16x9-final-ui.png、071-repeat16x9-audit.json |
| ERYE237-072 | Passed | 五行均从同一1254²原图独立操作并取得实际PNG，尺寸分别1260×2240、1254×1672、1254²、1672×1254、2240×1260；中央1254²原图逐RGBA一致，人物/手包/四肢完整。1:1经真实放弃本轮未发意图后导出原保存版，无新增生成。扩展边缘为灰色纹理且可见接缝，本轮仅按画布扩展验收，不宣称旧自然背景续绘要求已实现。 | 072-file-audit.json、072-9x16-export.png、072-3x4-export.png、072-1x1-export.png、072-4x3-export.png、072-16x9-export.png、072-1x1-discard-dialog-ui.png、072-1x1-path.json |

证据目录：reports/erye237-seven-current-prod-20261126。071/072共享五行真实操作，分别核交互和文件，不重复提交。同组取消不冒称已保存内容Undo；透明擦除不冒称自然修补；画布扩展不冒称AI背景续绘。内部计费及未覆盖技术分支不声明通过。

## 参数与前置复核

生产会话C6使用完整ACME原图，C2使用1254×1254原始人像；均复用自己已有处理产物创建且可编辑的工程。实际身份、原文件及画布RGBA见p1/p2-fixture.json和baseline文件。没有仅凭上传或预览认定已建工程。

| 比例 | 实际PNG尺寸 | 中央原图RGBA | 新完成版本 |
|---|---|---|---|
| 9:16 | 1260×2240 | 完全一致 | 1 |
| 3:4 | 1254×1672 | 完全一致 | 1 |
| 1:1 | 1254×1254 | 完全一致 | 0，取消本轮未发意图后导出 |
| 4:3 | 1672×1254 | 完全一致 | 1 |
| 16:9 | 2240×1260 | 完全一致 | 1 |
| 完成版重复16:9 | 保持2240×1260 | 完成版像素保持 | 0，无新增图片任务 |

每行均实际观察到处理中和导出禁用，完成后恢复；四个非原比例各仅新增一个完成版本。原比例和重复比例采用真实历史编辑保护的“放弃更改”入口取消本轮意图，不代表验证了服务端no_op。四张扩图的灰色纹理及可见边界如实保留，旧自然背景衔接要求不计本版通过范围。

066正式涂区先20/8两笔，再一次整组取消；重建20像素新区域后，真实蒙版2697像素均透明。070正式包体20/提手8像素，真实蒙版1602像素均透明。两例均核对蒙版外RGBA完全保持；不强加原用例未要求的边缘半透明合成算法。准备期18像素滑块未提交、070首轮提手空隙定位及036快速保存回读的纠正均在独立证据中保留，不隐去，不算正式参数覆盖。

## 交付检查

七条ID、优先级、来源、PLAN及空脚本映射保留；未执行的Agent/Technical分支不改判。628条用例结构校验0问题，registry YAML 628项可解析，七条主分支及未执行分支保护比对通过，引用证据全部存在，git diff检查通过。原109条原始执行JSON哈希不变。顺带修正了已有028云效关联列表的缩进语法，字段值、关联和原执行结论保持，修前快照已留存。

本轮未提交/更改云效缺陷，未提交Git；固定自动化仍PLAN。一次性有头操作辅助过程仅归档用于追溯，不新增固定测试入口或AUTO登记。详细审计见reports/erye237-seven-current-prod-20261126/final-validation.json。
