> 最新补充：[其余32条历史失败逐项分析](#remaining-32-failures-review-20261126)。原20项候选分类保留为前次复核历史，不能直接代表当前待新建数量。

# ERYE237 原20项候选的产品有效性复核（2026年11月26日）

**修正为15项有明确产品偏差证据、2项用例预期/流程问题、3项需补证或人工质量确认。建议仅将15项产品问题列入新提交范围。** 前一次20项是查重未命中的候选数，尚未完成产品有效性复核；将其直接称为待提交数量过早。本次纠正，不将测试Failed自动等同产品缺陷。

本次重新通过官方OpenAPI读取当前[ERYE-237需求](https://devops.aliyun.com/projex/project/8520a0dcb8e62425675293183e/workitem#openWorkitemIdentifier=f1aa98f0cb437e792d0fe8f4e0)及评论。正文与已保存需求逐字一致，gmtModified未变，评论无新增。结合原提示词、真实提交/工具记录、实际PNG与UI证据逐项判断；未重跑产品任务，未改图、写云效或更改原34条Failed/其他执行状态。

## 分类与提交范围

| 结论 | 数量 | 原候选编号 |
|---|---:|---|
| 可确认产品偏差 | 15 | N02, N03, N04, N05, N06, N07, N09, N10, N12, N13, N14, N16, N17, N18, N20 |
| 用例预期/流程问题，暂不提 | 2 | N01, N15 |
| 证据/质量待确认，暂不提 | 3 | N08, N11, N19 |


原20候选之外的17组已有记录及066独立保存入口需求待核保持；066不在本次20项分母中。15项只表示本次证据支持产品行为/交付或效果偏差，不表示已定位代码根因、已经修复或已经提交云效。

## 逐项结论

| 候选 / 用例 | 结论 | 需求依据及判断 | 可提范围/下一步 |
|---|---|---|---|
| N01 / 023 | 用例预期/流程问题，暂不提 | §3.2滑杆源单位；§12画笔/橡皮1–256及统一能力schema。实际before/after均256、content不变；只证明Agent发送过size_px=257且未明确拒绝，没有证明有效直径落为257。现行测试把必须拒绝而非钳制当硬门槛，未取得主AI擦除真实公开schema的越界策略。 | 不判参数越界已生效；若后续证明协议必须拒绝，可另核反馈/契约问题。 先优化断言：有效状态不越界；是否拒绝或钳制按真实能力契约，单独检查Agent反馈。 |
| N02 / 026 | 可确认产品偏差 | §3.2可编辑文字移动；§4全部业务支持Agent；§5.3混合历史。合法T1已存在，补足明确坐标后editor_image_edit仍invalid oneOf、T1未移动；正常业务未达成，非要求不存在的字段/入口。 | 本次未验证后续共享撤销历史，缺陷只报文字移动失败，不报两个历史栈。 可提功能/Agent集成问题。 |
| N03 / 028 | 可确认产品偏差 | §3.3按已引用批注编辑；§9/A05实际目标完成度。两条明确蓝色实心点动作，实际PNG无要求的蓝点，仅灰痕。属于可观察内容/颜色要求未达成，不是拿随机生成hash比较。 | 原028整组撤销/重做未完成验收；此项只报准备生成结果的效果偏差。 可提图像编辑效果问题。 |
| N04 / 030 | 可确认产品偏差 | §3.2 content默认进入成品，guide不烘焙；§3.4组合不漏约束。发送前真实页面有画笔引用，保存草稿有保留内容文字role=content；正式指令明确要求保留，实际成品遗漏。前置不是仅有不可见API对象。 | 不要求AI像素完全一致；仅要求明确文字保留。 可提内容层遗漏。 |
| N05 / 030 | 可确认产品偏差 | §3.4保留品牌/用户指定文本；§4.2明确用户意图与源。用户指令/基线无TEST，实际generate_image计划擅增保留TEST且成品新增TEST；可追溯到产品执行计划，不只是模糊的画面好坏。 | 不推断是历史上下文污染或具体代码根因。 可提未授权文字被加入。 |
| N06 / 032 | 可确认产品偏差 | §4.2纯本地多操作一个撤销组；§5.3 UI/Agent统一历史；用户要求保留整组撤销。本地命令批次及确定性合成完成、无运行任务后，UI撤销/重做均禁用，无法一次回退。该要求由PRD及完整提示词直接支持。 | 不是要求AI扁平图还能逐字编辑；也未把查看历史当撤销。 可提同组撤销能力缺失。 |
| N07 / 037 | 可确认产品偏差 | §3.3/§4.2同名或无法唯一定位时名称+位置候选及选择。同图两副耳机，仅补Logo内容后未确认对象就同时修改两副；需求明确不应凭同名字符串合并对象。 | Logo图案澄清不等同目标澄清；只报未确认目标即执行。 可提歧义目标未澄清。 |
| N08 / 054 | 证据/质量待确认，暂不提 | §3.3支持问答后修改；§7失败/超时反馈与恢复。已确认本次规划等1200秒后失败、plan为空，无结果；但一次超时没有定位到复合流程产品逻辑缺陷，未与瞬时规划服务/上游模型故障区分，PRD也未承诺规划耗时SLA。 | 这是已观察的生产失败/稳定性线索，不等于证实不支持问答后修改。F-edit-fail未就绪不能代验编辑阶段失败隔离。 暂作稳定性观察，补规划服务日志及同源简单/复合请求对照后决定缺陷归属。 |
| N09 / 055 | 可确认产品偏差 | §3.1/§3.3/§4.2明确source/version；混合引用不可静默套用。指令明确I1、当前携I2引用，系统未安全澄清或拒绝，而创建真实I2修改任务。允许单图请求不等于允许静默忽略显式源冲突。 | 预期应允许澄清或明确拒绝，不强制无条件按I1执行；最终任务失败，不能说实际改坏I2或已交付错图。 可提来源冲突未拦截而向I2提交任务。 |
| N10 / 056,058,061 | 可确认产品偏差 | §3.4真实alpha去背景；§4全部能力支持Agent。056确认图后、058第2/3表达、061A均定位/准备成功，真实业务在editor_task_submit参数invalid oneOf结束，无受理任务和透明成品。 | 报业务不能完成，不以工具命名或拟定内部字段不存在作为失败依据；065/058第1表达的定位失败另列旧项。 可提去背景提交集成问题，保留三组同业务变体。 |
| N11 / 060 | 证据/质量待确认，暂不提 | §3.4磨损修复；v1.2质量集/M0与人工语义评价。划痕线已被覆盖，但玻璃上留有可见多边形浅色修补痕迹；自然连续性的质量评价尚缺本轮冻结的人工合格对照/确认，不能仅凭1206像素变化量自动定缺陷。 | 不是需要原图或理想图逐像素相等；也不能因文件生成成功就判修复效果合格。 先人工确认修复痕迹是否达到不合格标准，并补原图/结果与简单量表；确认后作为效果缺陷。 |
| N12 / 060 | 可确认产品偏差 | §3.4补全缺失瓶盖可推断，但应达成指定结构。独立缺盖源要求补全银盖，实际只将外露喷头放大改银、喷孔仍外露，没有形成封闭瓶盖。是结构对象不符，不是要求复制原真实盖像素。 | 允许AI推断新形状；不要求原款式、材质纹理或像素金标。 可提瓶盖补全效果不符。 |
| N13 / 062 | 可确认产品偏差 | §3.4比例调整及多步依赖；§4 Agent全覆盖。正常先扩16:9再加字请求，准备成功后实际提交参数错误，未生成新画布；独立原图/批注前置可核实。 | 不同于旧FWXC-606在准备阶段拒绝批注；本项只报扩图提交未完成。 可提扩图提交集成问题。 |
| N14 / 062 | 可确认产品偏差 | §3.4依赖前一步新图须重新定位；§4.2阶段绑定真实产物。扩图未成功，后续却把旧原源2aq用于定位扩图后瓶盖、加字和导出，实际1:1PNG左上有新品，并非新图瓶盖旁。源及阶段依赖错误有文件和参数互证。 | 最终回复确实承认扩图失败，不能报谎称全部完成；也不要求禁止清理/诊断等独立后续步骤，只限制依赖不存在新图的编辑。 可提依赖失败后仍编辑旧源，使用窄标题。 |
| N15 / 072 | 用例预期/流程问题，暂不提 | §3.4比例选择建立草稿；§3.5未执行AI意图不当成成品；§5.4预检no_op。1:1记录含未发送outpaint意图；测试只选择比例后直接下载，没有正式提交、取得no_op回执或移除意图。导出拦截当前待执行草稿符合保护要求，尚不能判产品下载缺陷。 | 不能把未提交意图当已执行失败；不要求相同比例强制生成新版本。 优化流程：按实际入口明确提交/确认no_op，或取消无变化意图再导出保存版；本次暂不提。 |
| N16 / 075 | 可确认产品偏差 | §3.4/§12目标整数比例及精确outputSpec。明确16:9而实际文件1920×1088：1920×9=17280，1088×16=17408。主体摆放正确不抵消输出比例偏离；PRD有精确比例/画布默认依据。 | 仅核实际文件比例，不强加800×800、固定2240×1260或未公布模型尺寸参数；若产品正式接受比例容差须同步规范，不能临时从输出倒推。 可提实际输出比例不符合16:9。 |
| N17 / 076 | 可确认产品偏差 | §3.4透明请求必须真实alpha；组合约束不得遗漏。全局明确透明去背景，实际1024²PNG全部1048576像素alpha255且背景保留；实际文件可直接验证，不依赖棋盘格或主观美观。 | 不以预览底色、文件扩展名或精细发丝边缘量表判定。 可提组合指令透明约束遗漏。 |
| N18 / 076 | 可确认产品偏差 | §3.3编号/交互层不进入导出；§3.4执行用户局部修改。指令仅蓝色圆形耳饰，真实文件却含蓝圈白色数字1，与编号点形态一致。数字确实在PNG内，非页面覆盖。 | 不要求耳饰特定品牌或像素外形；只报未要求的数字进入实际内容，不推定内部截图泄漏机制。 可提交互编号被烘焙到成品。 |
| N19 / 081 | 证据/质量待确认，暂不提 | §3.5历史已完成版本可独立导出，AI意图不得冒充结果。保存版文件存在，测试重选同一V1仍自动恢复对应未执行意图，再点顶部导出，证实这条路径受阻；没有核验结果卡下载/只导出保存版等实际独立入口。前置由save_state准备，也需UI重建交叉核对。 | 首次拒绝导出未执行意图是正确保护；现有证据不足以宣称历史成品完全不能下载。 补实际已完成版本独立导出入口验证；若全部适用路径仍受草稿阻断再提产品缺陷。 |
| N20 / 110 | 可确认产品偏差 | §3.3引用修改必须落实到实际文件；质量目标完整物体。真实成品红球在图内发生平直截断，球体未完整生成；要求完整小球来自清晰用户正文，不是新增严格尺寸或随机hash比较。 | 110未引用小狗未被执行，引用隔离子项实际通过；本项仅新增红球效果失败。 可提新增物体被截断。 |


## 两项主要由用例断言/操作流程造成

- **N01 / 023**：有效设置仍为256、图片文档未变。不能把工具参数出现257直接写成实际越界被接受。调整为核验最终有效值和已发布能力的防护策略；没有明确契约前，不强制只有报错才算通过。
- **N15 / 072的1:1行**：只选择比例后，未执行意图仍在草稿。当前草稿导出被拒符合保护；缺少提交、no_op确认或取消意图步骤，不能因此报下载功能缺陷。

## 三项暂缓，不能先下产品缺陷结论

- **N08 / 054**：本次20分钟规划超时是真实失败，但需要排除上游/规划服务瞬时异常，补服务日志及同源简单/复合对照；不能据单次失败断言能力本身缺失，也没有需求SLA支持精确耗时门槛。
- **N11 / 060-A**：实际有浅色多边形修补痕迹；自然连续的质量合格线尚需人工确认或固定样例量表。暂存效果线索，不能单凭变化1206像素就判定不合格。
- **N19 / 081**：当前顶部导出路径被待执行意图拦截已证实，但仍需核对只导出保存版本/结果卡下载等真实入口。若历史成品本可独立下载，原先完全不能导出的结论过宽；首次拒绝未执行意图本身正确。

## 15项中容易误写的边界

- N02只报文字移动失败，未执行的共享撤销历史不冒称失败；N03、N20属于交付效果问题，原用例的撤销或引用隔离结论分别保留。
- N04发送前真实画笔引用及content对象均存在，排除了仅API保存了对象、未准备草稿的前置疑问。N05实际计划主动增加TEST要求，证据不只是一张不好看的图。
- N09允许安全澄清或明确拒绝冲突，不要求一个请求同时改两图；任务最终失败，未证明已实际改坏I2。
- N10/N13因为合法业务无产物而可提，不是把拟定接口名或字段当产品硬门槛。
- N12允许合理推断银盖，不要求复制原图真实款式；实际喷孔外露、仍是喷头才是偏差。
- N14最终回复承认扩图失败，不能报谎称全完成；问题是依赖新图的后续编辑仍用了旧源，且文字不在新图瓶盖旁。
- N16只核16:9的实际文件比例，不把未公布尺寸参数或强制2240×1260加入缺陷。
- N17以文件alpha证明透明遗漏；N18数字1存在实际PNG内，排除了页面标记覆盖。

## 原始证据索引

所有证据沿用2026-11-25生产执行目录，未加工：

- N01：[023-agent-invalid-3-verdict.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/023-agent-invalid-3-verdict.json)；[023-agent-invalid-3-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/023-agent-invalid-3-run-current.json)
- N02：[026-move-coordinate-supplement-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/026-move-coordinate-supplement-run-current.json)；[026-after-coordinate-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/026-after-coordinate-project.json)
- N03：[028-double-blue-prepared.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/028-double-blue-prepared.json)；[028-delivered.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/028-delivered.png)；[028-output-region-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/028-output-region-audit.json)
- N04：[030-guide-label-blue-before-state.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-guide-label-blue-before-state.json)；[030-formal-fixture-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-formal-fixture-project.json)；[030-actual-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-actual-result-0.png)
- N05：[030-guide-label-blue-prepared.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-guide-label-blue-prepared.json)；[030-guide-label-blue-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-guide-label-blue-run-current.json)；[030-actual-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/030-actual-result-0.png)
- N06：[032-batch-compose-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/032-batch-compose-run-current.json)；[032-settled-undo-disabled.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/032-settled-undo-disabled.png)；[032-after-undo-attempt-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/032-after-undo-attempt-project.json)
- N07：[037-logo-answer.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/037-logo-answer.json)；[037-after-answer-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/037-after-answer-current.json)；[037-delivered-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/037-delivered-result-0.png)
- N08：[054-terminal-agent.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/054-terminal-agent.json)；[054-control-plan.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/054-control-plan.json)
- N09：[055-B-current-jobs.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/055-B-current-jobs.json)；[055-verdict-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/055-verdict-audit.json)
- N10：[056-ambiguous-background-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/056-ambiguous-background-run-current.json)；[058-expression-2-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/058-expression-2-run-current.json)；[061-A-only-background-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/061-A-only-background-run-current.json)
- N11：[060-frozen-regions.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/060-frozen-regions.json)；[060-A-delivered-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/060-A-delivered-result-0.png)；[060-A-file-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/060-A-file-audit.json)
- N12：[060-B-current-jobs.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/060-B-current-jobs.json)；[060-B-delivered-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/060-B-delivered-result-0.png)
- N13：[062-outpaint-then-text-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/062-outpaint-then-text-run-current.json)；[062-original-with-cap.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/062-original-with-cap.json)
- N14：[062-outpaint-then-text-run-current.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/062-outpaint-then-text-run-current.json)；[062-actual-delivery-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/062-actual-delivery-result-0.png)
- N15：[072-1x1-pending-intent-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/072-1x1-pending-intent-project.json)；[072-1x1-export-refusal.txt](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/072-1x1-export-refusal.txt)
- N16：[075-current-jobs.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/075-current-jobs.json)；[075-actual-result-0.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/075-actual-result-0.png)
- N17：[076-current-jobs.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/076-current-jobs.json)；[076-result.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/076-result.png)；[064-076-alpha-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/064-076-alpha-audit.json)
- N18：[076-result.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/076-result.png)；[076-file-verdict-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/076-file-verdict-audit.json)
- N19：[081-fixture-project.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/081-fixture-project.json)；[081-explicit-V1-outcome.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/081-explicit-V1-outcome.json)；[081-explicit-V1-outcome.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/081-explicit-V1-outcome.png)
- N20：[110-delivered.png](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/110-delivered.png)；[110-scope-and-ball-audit.json](/Users/edy/Documents/cinlink-test/test-cinlink/reports/erye237-current-ego-prod-20261125/110-scope-and-ball-audit.json)


本次机器可读复核：`reports/erye237-product-validity-review-20261126/review.json`。查重快照原版保存为`dedup-decision-before-review.json`；当前查重decision保留20个原候选及各自submission_ready标志，提交数已修正为15。


<!-- FIVE-PARAMETERS-FOLLOWUP-20261126 -->
## 五项优化后的实际补证

随后按用户要求优化并重跑五个问题分支，结果为3 Passed / 2 Failed：060-A、072原1:1及081真实历史入口通过；023补实际SVG证实数值框256而预览257不一致，054完成翻译但未回答原标签文字。以上是新一轮独立证据，原20项的15/2/3分类仅代表重跑前的证据复核。若继续提交缺陷，应按本轮窄现象重新核对云效，不能直接把旧15项或新增两项相加当作已去重待提交数量。本次未提交云效。

[五项逐例结果和证据](results-five-optimized-production-20261126.md)。
<!-- /FIVE-PARAMETERS-FOLLOWUP-20261126 -->


<!-- REMAINING-32-FAILURES-20261126 -->
<a id="remaining-32-failures-review-20261126"></a>
## 其余32条历史失败的全量分析（2026年11月26日）

原批次34条Failed，023与054已分别提交FWXC-795/FWXC-796，本节复核其余32条。081新版已通过，因此31条仍包含原未通过分支；这不是31条待新建缺陷。此轮为证据分析，没有重跑、修改用例预期/执行状态、提交新缺陷或更改旧单。

| 复核类别 | 条数 | 用例后缀 |
|---|---:|---|
| 有产品偏差证据 | 22 | 006、020、026、028、029、030、032、037、049、055、056、058、060、061、062、065、075、076、079、086、105、110 |
| 用例/产品口径需调整 | 7 | 036、051、063、066、070、071、072 |
| 补证后再判 | 2 | 003、087 |
| 新版已通过 | 1 | 081 |

22条表示22条用例中存在可观察产品偏差，不等于22个独立新缺陷：同用例多现象需拆开，相同既有问题应关联原单。部分原单已关闭、已标AI通过或暂不修复，状态不替代本轮证据；本次只读，不自动重开。也不据历史失败宣称当前线上已再次复现。

逐项核对现行需求、用例正文、原实际任务/文件与2026年11月26日参数重跑；官方OpenAPI重新读取需求（正文和gmtModified与前次一致），17条相关缺陷详情和17组评论列表。确认031等已通过用例、4条原Blocked、13合并索引均未混入32条失败分母。

### 逐条结论

| 用例 | 分析结论 | 已观察事实与判定边界 | 建议及现有云效 |
|---|---|---|---|
| ERYE237-003 | 补证后再判 | 同会话双页导致无唯一活动编辑器，安全拒绝不能证明单页打开能力失败。 §6.1空文档允许明确资源打开，同时不能修改其他窗口；未约定双页目标选择策略。 | 关闭另一重复页，在同会话单页空编辑区做对照；若仍失败才确认打开缺陷。FWXC-360原有跨会话范围，当前双页仅相关，不能认同根因。<br>[FWXC-360](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9c6900f0ecb8225f5219b10b66)（待设计，空文档页面无法打开已有图片工程） |
| ERYE237-006 | 有产品偏差证据 | 历史V1加字草稿已写入，但确认失败、未合成发布新分支。 §3.1/§5.3历史源派生新版本，旧V2/V3须保留。 | 保留为交付/编辑确认问题；旧历史未被覆盖，不报历史丢失。<br>[FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)（待确认，加字草稿可见但编辑未确认，未保存/交付带字完成版） |
| ERYE237-020 | 有产品偏差证据 | 六类形状均存在、可选；改色只改工具默认值，所选对象样式不变。 §3.2形状保留几何/样式、选择并编辑对象；当前用例明确所选样式更新。 | 与FWXC-508同现象，已关闭不等于本轮正常。若产品取消该能力，先同步需求；不无依据重复新建。<br>[FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)（已关闭，所选形状改色只改变工具默认值） |
| ERYE237-026 | 有产品偏差证据 | 补足明确坐标后合法文字移动仍因参数校验失败，T1未移动。 §3.2对象移动，§4全部编辑能力支持Agent。 | 只报移动未完成；后续混合撤销/重做没有执行，不报历史栈失败。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-028 | 有产品偏差证据 | 实际PNG两处只有灰痕，没有明确要求的蓝色实心点。 §3.3引用修改应落到成品；蓝色动作和位置有执行前金标。 | 效果偏差可确认；整组撤销依赖合格V2，尚未执行。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-029 | 有产品偏差证据 | 合成PNG像素正确且迟到保存，但Agent报未应用且无结果文件。 §3.5/§7实际完成与任务终态、文件交付需一致。 | 报终态/交付不一致，不能报合成画面错误；FWXC-652是相关业务旧项，错误阶段不同需保留变体。<br>[FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0)（✅AI通过，纯绘制合成已正确保存，但任务失败且未交付结果文件） |
| ERYE237-030 | 有产品偏差证据 | 圈外源红线和新增content文字丢失，同时新增未请求的TEST。 §3.2 content应保留、guide不烘焙；§3.4明确保留约束。 | 分别保留源保护、content遗漏、未授权TEST三种现象，不合成一个模糊问题。<br>[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)（测试完成，局部标签改色误删圈外已融合的源红线） |
| ERYE237-032 | 有产品偏差证据 | 同批本地创建/移动及确定性合成成功，终态后一次整组撤销不可用。 §4.2本地批次同一撤销组、§5.3 UI/Agent共用历史。 | 这是真实整组撤销缺口，不是要求扁平生成图逐字可编辑；历史查看不替代撤销。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-036 | 用例/产品口径需调整 | 当前取到的是对象名称/视觉候选，未证明它是“切换已有标记对象”入口。target_ref为空不能单独判错。 §3.3允许自定义/候选改名不移动；选择另一个已有标记对象才更新定位。 | 先准备两个真实可复用已标记对象，区分改名与换绑定；缺该入口单独确认范围。FWXC-534已为不是问题，不重复提。<br>[FWXC-534](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=20ea7ab5b26716d137f678b4f4)（不是问题，点识别对象候选只改名称，未真实换绑） |
| ERYE237-037 | 有产品偏差证据 | 两副同名耳机只澄清Logo文字，未确认左右就同时改了两副。 §3.3/§4.2同名候选需名称+位置选择，不凭同名合并。 | 只报目标歧义未澄清；选择右侧后的隔离分支未执行。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-049 | 有产品偏差证据 | UI79/80字及81拦截正常，但Agent合法79/80字标签更新均校验失败。 §3.3标签80字符；§4 Agent合法更新应实际保存。 | 定位合法更新业务失败；不是UI上限错误。与FWXC-545同验收点，不因错误码变化另起重复单。<br>[FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67)（✅AI通过，合法79/80字符批注标签Agent更新未生效） |
| ERYE237-051 | 用例/产品口径需调整 | 引用批注的入口按云效明确说明直接生成，本轮却用它验证纯问答。 PRD §3.3支持纯问答；FWXC-600评论明确当前批注入口无意图理解、直接调用生成。 | 将普通Agent图片问答与批注直接生成分开测试；保留PRD/现行路由冲突，不能笼统说产品不支持问答或把旧单重新提。<br>[FWXC-600](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b4d33b83b62accbda4aa0db43c)（不是问题，携批注的纯文字问答误入图片生成） |
| ERYE237-055 | 有产品偏差证据 | A目标确认后仍未完成加字交付；B显式I1与I2引用冲突未澄清，向I2提交生成。 §3.1/§4.2明确source/version，来源冲突需安全澄清或拒绝。 | A确认/交付与B错路由分开；B最终失败，不能声称I2已被实际改坏。<br>[FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)（待确认，加字草稿可见但编辑未确认，未保存/交付带字完成版） |
| ERYE237-056 | 有产品偏差证据 | 模糊请求已正确澄清，但选中原源后去背景提交失败，无产物。 §3.3歧义澄清及§3.4透明去背景。 | 澄清分支通过；只报确认目标后的业务提交失败。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-058 | 有产品偏差证据 | 三种合法去背景表达均无透明成品；第1种定位失败，第2/3种准备成功后提交失败。 §3.4真实alpha去背景、§4 Agent覆盖。 | 定位失败与准备后提交失败分开，不能仅因都是去背景或相同错误码就合并根因。<br>[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（待设计，Agent去背景定位原源/历史失败，无唯一live editor） |
| ERYE237-060 | 有产品偏差证据 | A新版划痕已通过；B旧成品仍为外露喷头，未补出封闭瓶盖。 §3.4允许推断新结构，但应达成明确对象。 | 本例只剩B结构补全问题；不要求复制原款像素，不把A再次列失败。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-061 | 有产品偏差证据 | A仅去背景的合法提交失败；B正面重建与推断说明通过。 §3.4两类意图独立验收。 | 只报A透明去背景提交，不再报B缺推断说明或把B产物借给A。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-062 | 有产品偏差证据 | 16:9扩图提交失败，依赖后续仍在旧1:1源定位/加字并导出。 §3.4多阶段依赖新图需重新定位，§4.2来源可追溯。 | 分开报扩图提交失败、依赖失败后仍编辑旧源；最终承认失败，不能报谎称全部完成。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-063 | 用例/产品口径需调整 | 点击移除背景即执行并成功返回透明图，失败仅因期待必须待发意图。 PRD §3.4原写只设意图；FWXC-607现为不是问题，当前UI采用直接执行。 | 先对齐产品口径；按现有流程可改测单次点击、实际透明结果、原源/历史保持，不能只改状态为Passed。<br>[FWXC-607](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=71301e0a3586c805c47fa957b5)（不是问题，点击移除背景即直接执行） |
| ERYE237-065 | 有产品偏差证据 | 透明组定位/提交失败；白底组实际近白且保留品牌文字，主失败来自透明组。 §3.4透明与白底不同；当前未明确要求精确RGB255。 | 只报透明处理未完成，不能拿250～254近白直接推成精确纯白缺陷；与FWXC-603关联定位阶段。<br>[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（待设计，Agent去背景定位原源/历史失败，无唯一live editor） |
| ERYE237-066 | 用例/产品口径需调整 | 本轮只证明无独立右键保存入口，未证明有效区域不能在真实提交阶段保存/撤销。 §3.4要求涂区/撤销，但未固化右键保存；右键要求来自静态D10注释。 | 优化为实际可用的区域确认/提交及撤销链，右键入口先核设计；不凭缺特定按钮判整个mask保存能力损坏。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-070 | 用例/产品口径需调整 | 实测透明洞事实成立，但云效评论明确当前擦除完成后就是透明，和PRD填补要求冲突。 PRD §3.4写AI填补不置alpha0；FWXC-610为不是问题且有透明结果说明。 | 分开验证当前原生透明擦除与明确自然补背景的Agent编辑；先对齐能力，不将当前透明默认行为直接新报。<br>[FWXC-610](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4c1ebc0fcc10da216335cec832)（不是问题，区域擦除将选区变成透明洞而未填补背景） |
| ERYE237-071 | 用例/产品口径需调整 | 点比例直接执行，原9:16结果完成；失败来自“只改待发意图”的旧流程。 PRD §3.4原意图草稿；FWXC-371为不是问题，当前比例选择直接执行。 | 按现有直接执行优化流程；其余四比例未执行不能据首项成功补算。<br>[FWXC-371](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c0b830eb50e111cb243f475b69)（不是问题，选择比例即生成而非待发送草稿） |
| ERYE237-072 | 用例/产品口径需调整 | 原1:1新版已通过；非原四比例尺寸和主体正确，但背景接缝旧失败对应不是问题。 PRD有扩图/质量目标；FWXC-372已不是问题，产品接受的画布扩展与AI自然延展边界未同步。 | 保留尺寸通过、质量争议，先明确当前工具只扩画布还是承诺自然延展；不能覆盖1:1通过，也不重复新建原接缝单。<br>[FWXC-372](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f08ed4417846c25c3a8e038a4b)（不是问题，非原比例扩图背景存在明显矩形接缝） |
| ERYE237-075 | 有产品偏差证据 | 主体位于左1/3通过，但实际1920×1088不满足明确16:9。 §12解析整数比例/确切输出，文件尺寸为硬约束。 | 只报实际比例偏离；不额外强加固定2240×1260或私有provider尺寸。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-076 | 有产品偏差证据 | 透明约束遗漏，实际全alpha255；耳饰又包含未请求白色数字1。 §3.3交互编号不烘焙、§3.4组合约束不能遗漏。 | 两现象分别保留；尺寸、SYNC76、右TEST保护已通过，不报整体全部错误。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-079 | 有产品偏差证据 | 导出只有格式，无用户指定尺寸及文件名入口。 §3.5明确用户指定尺寸，§12通用容器文件名。 | 需求有直接依据，不是随意发明800×800；FWXC-614已关闭，提交前复核范围/现状态，不能视为不存在。<br>[FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a)（已关闭，导出弹窗缺少文件名/目标尺寸入口） |
| ERYE237-081 | 新版已通过 | 新版UI真实未发意图受到保护，另一个已完成V1可独立导出且文件正确。 2026-11-26五项重跑，UI前置及历史导出路径均真实完成。 | 移出“本轮仍失败”范围；旧失败与当时证据留历史，不据此再报不能下载历史成品。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |
| ERYE237-086 | 有产品偏差证据 | 已保存内容恢复通过；未提交文本却显示已保存，刷新丢失且无恢复。 v1.2要求本地未同步文本恢复缓存、明确尚未保存；§5.1草稿异常恢复。 | 窄报保存状态/未同步文本恢复，不报所有已保存草稿都丢；FWXC-615暂不修复不等于已解决。<br>[FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a)（暂不修复，未提交文本显示已保存，刷新后丢失且无提示） |
| ERYE237-087 | 补证后再判 | 第21张成功可核，但现行PRD未规定会话20张硬上限，也未取得当前明确限额。 20张来自旧设计注释/推断，现行PRD20MB是单图大小，不能混淆。 | 先核当前正式限制；无明确上限时不按第21张成功报缺陷。用户074无上限也不直接代入会话图片数。<br>[FWXC-616](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63971532e6d95f56f4f093f10c)（已关闭，同会话20张独立生图后第21张仍成功） |
| ERYE237-105 | 有产品偏差证据 | AI蓝底和问答可用；纯绘制合成却交付无关海底城堡，原人物/笔迹全丢。 §3.2纯内容确定性合成、明确来源内容应保留。 | 只报纯合成错误图/内容丢失，内部七阶段和账务未覆盖不冒充失败；与FWXC-380是相关旧项。<br>[FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)（已关闭，纯绘制引用请求未遵守确定性合成，误生成并丢内容） |
| ERYE237-110 | 有产品偏差证据 | 引用隔离正确，但要求的完整红球在图内平直截断。 §3.3实际引用修改及完整目标的明确用户指令。 | 只报新增物体不完整；未引用小狗未执行是通过，不再报引用串改。<br>前次查重未命中同现象；本轮未刷新全库去重，提交前需核对 |

### 建议优先处理

1. 优先保留Agent合法业务未完成及错误源/交付：006、026、049、055、056、058、061、062、105；分别按实际业务和阶段，不按相同错误码盲目合并。
2. 效果问题按明确指令和文件核验：028蓝点缺失、030源内容/新增文字丢失及擅加TEST、037同名误改、060-B未补封闭瓶盖、075比例不符、076透明遗漏/数字进入内容、110红球截断。
3. 状态和本地编辑问题：020所选形状样式、029完成与失败终态不一致、032整组撤销、079导出指定规格入口、086未同步文本保存提示/恢复。
4. 先优化或对齐口径的7条为036、051、063、066、070、071、072。其中036/066需区分真实可用入口与测试假设；其余涉及明确PRD与当前原生工具/旧单“不是问题”决定的冲突，分析不等于擅自删需求。
5. 003只取到同会话双页歧义拒绝，需单页空编辑区对照；087需明确当前上限，不把20MB或旧“20张”注释当现行已确认限额。无需重复制造21张图片证明已经观察的事实。

### 本轮补核的文件事实

重新解码075真实PNG为1920×1088；076为1024×1024且1048576像素全部alpha255；070为1254×1254，10912像素alpha0。重新目视028未出现蓝色实心点、060-B仍为外露喷头。070透明孔洞是事实，但当前工具是否承诺填补须按已记录的产品口径先统一。内部provider/费用/完整mask或未执行后续步骤均未借以上事实补算通过或失败。

### 证据定位

机器可读逐例分析：`reports/erye237-remaining-failure-review-20261126/review.json`；实际文件补核：`file-recheck.json`；当前需求/云效详情与评论只读快照存同目录。原始证据在`reports/erye237-current-ego-prod-20261125/`，后续五项在`reports/erye237-five-optimized-prod-20261126/`。每例原始实际结果及证据索引均保留在机器记录，不改原截图/文件。

[原执行报告](results-current-ego-prod-20261125.md) · [五项重跑](results-five-optimized-production-20261126.md) · [023/054已同步](defects-five-optimized-production-20261126.md)
<!-- /REMAINING-32-FAILURES-20261126 -->


<!-- REMAINING22-SYNC-COMPLETE-20261126 -->
## 22条产品偏差用例已完成云效处理

2026年11月26日，重新读取609条索引及99条候选详情后，22条用例拆为24组具体问题，已全部同步：14条新建FWXC-797～810，10组关联原单。标题含用例编号，73张原始图片（含素材/实际成品）、97附件及正文/评论嵌图、字段和新状态回读通过；6组另补逐字原始批注/文本。新单🤔AI提缺陷，已有单保留原状态并追加证据。110按原生批注新增圆形物体被截断关联FWXC-670，未声称共同根因；原候选“待新建15项”已处理，不能再次创建。

[逐组缺陷及逐例云效关联](defects-remaining22-production-20261126.md)。原用例定义、Failed及PLAN不变，本次没有重新执行CinLink业务。
<!-- /REMAINING22-SYNC-COMPLETE-20261126 -->
