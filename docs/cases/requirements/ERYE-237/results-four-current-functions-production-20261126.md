# 四条原阻塞用例现行功能生产重跑

版本：2026-11-26-four-current-functions-v1。ego-browser有头TaskSpace68，https://app.cinlink.ai/，账号yabinc18。原Blocked/旧范围保留；新版据真实UI、文件及任务分别判断，固定脚本PLAN。修订见[说明](revision-four-current-functions-20261126.md)。

当前统计：{"Passed":2,"Failed":2}

| 用例 | 状态 | 实际结果 | 证据目录内文件 |
|---|---|---|---|
| ERYE237-059 | Passed | v2独立原请求done，实际顶层原文件2aqty。1254² PNG为“清新柑橘香／日常香氛”，符合预先冻结的清新柑橘香型及日常香氛语义，无功效/价格新增；ACME、三角Logo、测试香氛、50mL及完整瓶身保持。v1字面预期修订另保留，不将旧成品补算新版重跑。 | 059-v2-semantic-gold.json、059-v2-definition-frozen.json、059-v2-semantic-translate-run-all.json、059-v2-delivered-result-0.png、059-v2-quality-audit.json、059-v2-terminal-ui.png |
| ERYE237-080 | Passed | 两次真实UI导出均1254²：F1仅红content（2086变化像素），后加绿笔只进入F2（1861新增像素）；两份guide区域及其他未改区与源RGBA一致。首文件哈希保持，绿笔可重新选中编辑，source/head保持。guide仅通过已发布save_state准备，正式导出/后加笔均UI；采用同步下载快照，不声称在途后台修订已测。 | 080-frozen-project.json、080-guide-setup-attempt.json、080-F1-export.png、080-F2-export.png、080-file-audit.json、080-export-timing.json、080-S2-selectable-ui.png |
| ERYE237-099 | Failed | 本轮D1原生任务已真实运行，在途画笔按钮disabled且实际点击被禁用阻止，未接受R1，门禁子项通过。但原任务39fb4b25终态failed：ANNOTATION_REGION_UNCLEAR（自动修改区域未覆盖本轮背景锚点），没有成品。因没有本轮V2，后续“在该完成版新增R2、保存并刷新”未执行，不借旧版或重发补算通过。源及旧完成头保持。 | 107-D1-blue-prepared.json、107-D1-blue-actual-tasks.json、099-inflight-edit-protection.json、099-inflight-protection-ui.png、099-original-task-failed-ui.png、099-original-task-audit.json |
| ERYE237-107 | Failed | 两个原生任务实际同时running，生命周期真实重叠。D1人像39fb4b25因ANNOTATION_REGION_UNCLEAR未交付成品；D2香水53d4f988在D1失败后继续并done/applied，1254²蓝底PNG保留瓶身/Logo/全部标签、未串成人像。Q实际分析D1同一原文件aox，正确回答红衣/牛仔裤/黄色包，图片任务及工程均0。并行/来源/只读问答/自然失败独立推进子项通过；按两请求均需正确交付规则，整条仍Failed。与099共享同一次D1失败，不是另一个独立根因。 | 107-live-overlap.json、107-D1-blue-actual-tasks.json、107-D2-blue-actual-tasks.json、107-D2-blue-delivered-result-0.png、107-Q-run-all.json、107-Q-completed-ui.png、107-Q-image-jobs.json、107-isolation-audit.json |

证据目录：reports/erye237-four-current-prod-20261126。原全量报告/原始JSON保持，正常双成功不当受控失败隔离、同步下载不当在途后台修订、UI门禁不当内部conflict契约。未覆盖旧范围不继承本轮通过。本轮执行阶段未自动修改云效状态，后续授权同步见末节。

## 参数和判定边界

本轮4条均有主结果：2 Passed / 2 Failed / 0 Blocked / 0 Not Run。失败后的依赖步骤仍单列未执行，不代表子项全部覆盖。

- 059采用单例修订2026-11-26-four-current-functions-059-v2：v1字面表未明确商品类别词，首轮语义正确但未计入v2；v2先冻结清新/柑橘香型、日常使用香氛及不得新增功效/价格等语义条件，再从同一原文件独立提交。真实v2为“清新柑橘香／日常香氛”，保留ACME/三角Logo/测试香氛/50mL。原请求及首轮图片保留，不当产品缺陷。
- 080以真实UI绘制S1/G1；当前UI没有guide开关，仅用已发布save_state准备G1角色，然后正式点击两次导出及新增绿笔。实际F1只含红线、F2新增绿线，guide区域及其他源像素保持；绿笔仍可选中。同步完成后的修改未冒称在途修订。
- 099真实在途UI画笔disabled，尝试进入被禁用阻止、R1未接受。随后原生生成失败，无本轮V2，正式R2保存/刷新步骤未执行；未使用其他旧成品替代，也没有重发原生成。
- 107两个任务在04:16:52 UTC受理并实际同时running；D1于04:17:17 UTC失败，D2继续至04:18:44 UTC done/applied。独立Q准确回答D1原人像（实际input_file_ids为原aox文件），图片任务/图片工程均0。自然D1失败未取消D2的实际证据可用，不宣称完成受控D2失败注入或费用账务验收。

## 共享失败证据

099/107共享D1原生任务39fb4b25-a750-42a9-9ff2-7f391b759a4d。源为原1254²人像，批注位于右上背景(0.88,0.38)，正文“仅把整张图背景改成蓝色，主体与其他内容保持不变。”，全局原文“只把当前图片背景改为蓝色，主体不变”。任务报ANNOTATION_REGION_UNCLEAR：“自动识别的修改区域未覆盖对应批注位置，请补充描述后重试。”未交付实际成品。此为真实执行失败，不把终态错误提示当等待补槽；未点击重试，不据相同代码推断其他缺陷根因。

两条Failed分别对应本例完整交付/后续步骤未达成；已通过的在途门禁、真实并行、独立Q来源/不生成、D2成品和自然失败独立推进保留。不将同一次D1失败重复说成两个独立产品问题。旧内部conflict、导出后台时序及账务/定向失败范围仍保留历史。

Q在已有测试项目内建立新会话，仅附D1原文件进行问答，不以附件上传认定媒体工程已建立。准备时侧栏新会话图标被滚动项目名遮挡，原生点击未生效；通过页面已有且启用的新会话按钮DOM事件完成前置，未注入应用私有状态或伪造后端路由；该操作不算正式测试项通过。

<!-- ERYE237-099107-CLOUD-20261126 -->
## 生成失败云效同步

2026-11-26按用户授权，099/107共享D1失败已查重并共同关联新建[FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)，状态🤔AI提缺陷。3张图片/4附件及正文嵌图回读通过，两个执行结果仍Failed，不重跑生成。见[查重与同步说明](defects-099-107-shared-production-20261126.md)。
<!-- /ERYE237-099107-CLOUD-20261126 -->
