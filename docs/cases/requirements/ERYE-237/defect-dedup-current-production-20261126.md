# ERYE237 本轮失败缺陷查重清单（2026年11月26日）

**经产品有效性复核，建议分别新提交15条；原20项为查重候选，其中2项用例预期/流程问题、3项待补证暂缓。** [逐项复核依据](product-validity-review-20261126.md)。原查重统计： 2026年11月25日本轮34条失败用例按独立问题拆成38项：20项查重候选未发现相同云效缺陷（不等于20项均为产品缺陷）、17组已有同类记录、1项需核对需求。用例数量与问题项数量不等同：030、055、060、062、072、076等包含不同失败点；不把它们压成一个大缺陷。

官方OpenAPI读取cinlink-WEB全部582条Bug（200/200/182，含全部状态），读取83条候选/相近缺陷正文及23组评论。结束前再次全量检索，ID/gmtModified与起始快照一致。当前检索范围未发现相同项，不代表已证明内部代码根因不同。本次云效写入0。

相同业务、触发阶段和实际现象才合并。合法标签79/80更新失败、合成已保存但交付失败等只因错误文案变化不重复新建；准备失败、提交失败、结果内容错误、依赖保护失效分别判断。已关闭、不是问题或暂不修复的相同项仍认重，现有处理决定不自动推翻。

## 原20项查重候选（15可提、5暂缓）

| 序号 | 用例及分支 | 候选现象 | 与相近云效项的区别 | 有效性复核 |
|---|---|---|---|---|
| N01 | 023 | Agent主AI擦除直径257未明确拒绝 | FWXC-581是合法擦除受理/交付失败，FWXC-679是文字字号7被错误接受；工具及非法参数不同。 [FWXC-581](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=53fde222a7123c53dc605edd63)、[FWXC-679](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dc51a723d47f6f5dbd5794fcf9)  用例预期/流程问题，暂不提 |
| N02 | 026 | Agent移动现有可编辑文字时参数invalid oneOf，文字未移动 | FWXC-530是移动误入生成并失去历史；本轮无生成且移动命令本身未成功，不能以同编号归同一问题。 [FWXC-530](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=18a1b2c2fd1f311ef3ccd57994)、[FWXC-379](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=208c359a4550c1e3d299e5dc5a)  可确认产品偏差 |
| N03 | 028 | 双蓝点请求显示完成，实际成品只有灰痕、未出现蓝色实心点 | FWXC-670是已出现蓝色圆点但外形被裁；本轮颜色/绘制要求未实现，不将颜色遗漏与几何裁切推定为同根因。 [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)  可确认产品偏差 |
| N04 | 030；保留内容文字 | 参考圈局部改色时，明确要求保留的新增content文字未进入成品 | FWXC-381的新增保留内容文字实际存在，仅源红线被删；本轮新增文字遗漏独立记录。FWXC-380是纯绘制提交链路，非本轮局部AI改色。 [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)、[FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)  可确认产品偏差 |
| N05 | 030；未请求TEST | 局部改标签的执行计划擅加TEST要求，成品新增未请求文字 | 本轮用户指令及源图没有TEST，实际generate_image参数却增加保留TEST，成品也出现TEST；与FWXC-381删除原红线不同。 [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)  可确认产品偏差 |
| N06 | 032 | 本地批次确定性合成完成后撤销/重做均禁用 | FWXC-533是撤销可执行但切错源；本轮撤销入口不可用，无法执行同组撤销，独立记录。 [FWXC-533](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=abebbb1f6a6464746c94761fc8)  可确认产品偏差 |
| N07 | 037 | 同图两副同名耳机加Logo只问Logo内容，未问目标并同时改两副 | FWXC-419是字幕工程澄清后修改失败，FWXC-546是已废止单请求双源图片串用；均不是同图同名对象目标未澄清。 [FWXC-419](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4707e10acb457f8a29e3c147a0)、[FWXC-546](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6747933083e9981923015ca4ff)  可确认产品偏差 |
| N08 | 054 | 图片问答后翻译复合请求规划1200秒超时，两项均未执行 | FWXC-602是翻译已完成但最终回复错误；FWXC-625/249虽也超时，分别为女装批量和双视频字幕流程，不仅因TimeoutError相同合并。 [FWXC-602](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9bf6923e009140677cc52cd828)、[FWXC-625](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c87a29cd1d5996c0fa46eb4adf)、[FWXC-249](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dc950e30e2c88409857929f4a4)  证据/质量待确认，暂不提 |
| N09 | 055；B：明确目标与当前引用冲突 | 明确指定I1但携I2批注时未澄清，静默向I2提交修改 | 原任务实际顶层源/工程为I2；FWXC-546/599原目标是单请求双图交付，本轮只要求一个I1，不复用旧双图问题。 [FWXC-546](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6747933083e9981923015ca4ff)、[FWXC-599](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=debe06fe7d9bbc319134bd541e)  可确认产品偏差 |
| N10 | 056,058,061；056选图后；058第2/3表达；061仅去背景组 | Agent去背景准备成功后提交invalid oneOf，未受理任务或交付透明图 | 仅合并相同remove_background业务及同一提交阶段失败的变体。FWXC-603是目标定位/历史或导出失败，本组定位及准备成功后在提交失败，分开记录。 [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)  可确认产品偏差 |
| N11 | 060；A：划痕修复 | 修复玻璃白划痕后留下明显块状补丁 | FWXC-604是补全后未说明推断，不是实际划痕修复质量；本轮局部1206像素块状补丁独立记录。 [FWXC-604](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a461aeec8fc446e5f32aacaf5a)  证据/质量待确认，暂不提 |
| N12 | 060；B：缺盖补全 | 补全缺失银色瓶盖只放大/改银喷头，喷孔仍外露 | FWXC-604原先已产补盖图但缺推断说明；本轮实际结构未补成封闭瓶盖，不因同用例合并。 [FWXC-604](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a461aeec8fc446e5f32aacaf5a)  可确认产品偏差 |
| N13 | 062；扩图提交 | 扩图加字链中扩图准备成功后任务提交参数invalid oneOf | FWXC-606原为准备阶段拒绝已有批注，本轮prepare已成功、submit失败；保留不同失败阶段，不能覆盖成旧问题未修复。 [FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437)  可确认产品偏差 |
| N14 | 062；失败后的依赖保护 | 扩图失败后仍在旧1:1源图加字并导出，未遵循阶段依赖 | FWXC-606的后续步骤全部skipped；本轮仍分析/加字/导出旧1254²图，即便最终文字承认失败，依赖保护仍未实现。 [FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437)  可确认产品偏差 |
| N15 | 072；1:1无变化请求 | 原图选择相同1:1比例后残留未执行AI意图，阻断下载 | FWXC-372是非原比例的背景接缝；本轮1:1无新版本却留下意图并阻断下载，独立记录。 [FWXC-372](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f08ed4417846c25c3a8e038a4b)  用例预期/流程问题，暂不提 |
| N16 | 075 | 请求16:9且人物位于左1/3，实际交付1920×1088非16:9 | FWXC-612原为无法执行锚点/未交付；本轮已有正确偏左人物成品，失败是实际文件宽高比，不能因同号归旧问题。这里只核成品，不提交接口尺寸参数。 [FWXC-612](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8648f3fd16deff8138c63246d6)  可确认产品偏差 |
| N17 | 076；透明约束 | 双批注和透明去背景组合完成后，实际PNG仍整张不透明 | FWXC-613是版本冲突无交付；FWXC-634是去背景成功后丢失批注及品牌。本轮批注/品牌部分保留而透明要求遗漏，单独记录。 [FWXC-613](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6e23227e926fd60e5a378ca15a)、[FWXC-634](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc4e59330d61c0927da96ef1f5)  可确认产品偏差 |
| N18 | 076；批注编号进入实际耳饰 | 蓝色圆形耳饰被生成带白色数字1的批注标记 | 数字1存在于真实PNG，非页面标记叠层。FWXC-400/566为视频批注辅助标记/坐标烘焙，媒体与触发入口不同，不推定同根因。 [FWXC-400](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a048405540dc619d65678f604d)、[FWXC-566](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a1bd54036645b006ffa010ea62)  可确认产品偏差 |
| N19 | 081 | 存在未执行AI意图时，明确重选已完成V1仍不能独立导出 | FWXC-618是正在生成时历史导出按钮全局禁用；本轮无运行任务且明确选已完成历史，仍因待执行草稿意图拒绝。 [FWXC-618](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1b8cdbc7f080e57509f19c748d)  证据/质量待确认，暂不提 |
| N20 | 110 | 按单条批注添加小红球，成品球体底部硬截断 | FWXC-670为蓝色圆点残缺，原正文明确未确认与红球同根因；此前红球截边仅本地登记未提云效。本轮可复现红球截断单独提交。 [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)  可确认产品偏差 |


## 17组已有记录，不重复新建

| 本轮用例/分支 | 现象 | 原云效及当前状态 | 对比结论 |
|---|---|---|---|
| 003 | 空文档页面无法打开已有图片工程 | [FWXC-360](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9c6900f0ecb8225f5219b10b66) / 待设计 | 核心打开行为及空编辑器未进入目标相同；本轮同会话双页是补充变体，不把跨会话准备错误计入。 |
| 006,055；055仅A，不含错路由B | 加字草稿可见但编辑未确认，未保存/交付带字完成版 | [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0) / 待确认 | FWXC-738首次同样Editor did not confirm the action、画布可见字但无带字新完成版；006历史分支及055A跨图已选目标作为变体补充，不依据STALE错误单独新建。 |
| 020 | 所选形状改色只改变工具默认值 | [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27) / 已关闭 | 六形状选择后改色不应用、撤销回上一绘制，与原单相同。 |
| 029 | 纯绘制合成已正确保存，但任务失败且未交付结果文件 | [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0) / ✅AI通过 | 两轮同为正确合成PNG存在、Agent失败/no result_files。现报编辑确认未应用、原报resource port无file，保留错误阶段差异作为旧单变体，不称共同代码根因已证实。 |
| 030；源红线保护 | 局部标签改色误删圈外已融合的源红线 | [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) / 测试完成 | 触发指令、guide与源红线区分、实际红线被删、预期圈外不改一致；新增文字遗漏和TEST另列新项。 |
| 036 | 点识别对象候选只改名称，未真实换绑 | [FWXC-534](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=20ea7ab5b26716d137f678b4f4) / 不是问题 | label改变、锚点/target_ref未绑定的表现相同。 |
| 049 | 合法79/80字符批注标签Agent更新未生效 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67) / ✅AI通过 | 相同合法标签边界及编辑动作未保存；错误由修订解析变参数schema，不仅因错误文本变化再新建。 |
| 051 | 携批注的纯文字问答误入图片生成 | [FWXC-600](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b4d33b83b62accbda4aa0db43c) / 不是问题 | 相同问答被路由编辑、未回答原图文字；原单不是问题，不能当不存在而重报。 |
| 058,065；仅定位阶段，不覆盖所有去背景报错 | Agent去背景定位原源/历史失败，无唯一live editor | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) / 待设计 | 058第1表达和065透明组首先目标定位失败；与旧603定位/历史问题匹配。定位及准备已成功的提交schema问题另列N10。 |
| 063 | 点击移除背景即直接执行 | [FWXC-607](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=71301e0a3586c805c47fa957b5) / 不是问题 | 原单不是问题，保留产品决定，不重复新建。 |
| 070 | 区域擦除将选区变成透明洞而未填补背景 | [FWXC-610](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4c1ebc0fcc10da216335cec832) / 不是问题 | 包体/提手mask到alpha0透明洞与旧单正文及评论相同；已有评论明确擦除结果就是透明，不自动推翻。 |
| 071 | 选择比例即生成而非待发送草稿 | [FWXC-371](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c0b830eb50e111cb243f475b69) / 不是问题 | 原单不是问题，同一直接执行行为不重复新建。 |
| 072；非原比例 | 非原比例扩图背景存在明显矩形接缝 | [FWXC-372](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f08ed4417846c25c3a8e038a4b) / 不是问题 | 四种比例新增区域与原背景接缝与旧正文/评论一致；1:1意图下载问题另列新项。 |
| 079 | 导出弹窗缺少文件名/目标尺寸入口 | [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) / 已关闭 | 相同UI缺项，旧单已关闭，不按缺陷关闭视作没有重复项。 |
| 086 | 未提交文本显示已保存，刷新后丢失且无提示 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a) / 暂不修复 | 同一未按Enter编辑文本及刷新丢失恢复要求，旧单暂不修复。 |
| 087 | 同会话20张独立生图后第21张仍成功 | [FWXC-616](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63971532e6d95f56f4f093f10c) / 已关闭 | 同一图片数量上限行为，旧单已关闭；不能把状态关闭当新问题。 |
| 105 | 纯绘制引用请求未遵守确定性合成，误生成并丢内容 | [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) / 已关闭 | FWXC-380已有携画笔引用纯合成却误生成/丢内容。本轮无关海底城堡是更明显结果变体；与FWXC-652已合成但导出回执失败不同。 |


## 1项需求待核，暂不计入新提交数

ERYE237-066：066正文要求右键保存入口；TD-023明确需求未要求不生成即可单独保存/下载mask，设计观察D10只记圆形光标、mask和滑杆。独立保存要求尚未从本机原始需求确认，暂不新建，也不擅自将本轮Failed改Passed；FWXC-609为预览撤销错版本，非缺保存入口。

## 明确不合并的相近项

- 028新增蓝点变灰，与FWXC-670已为蓝色但被裁片不同；110红球截边也单独保留，FWXC-670正文明确尚未确认与旧红球同根因。
- 030拆成圈外源红线丢失（已有FWXC-381）、新增content文字丢失（新项）、计划擅加TEST（新项）。
- 032撤销入口禁用，与FWXC-533可撤销但切到错误底图不同。
- 055A正确目标已写草稿但带字成品未保存，关联FWXC-738；055B明确I1却向I2提交，另提。
- 060划痕块状修补与瓶盖未补成分别提；旧FWXC-604只针对推断说明缺失，不按编号套用。
- 062准备阶段拒绝已有定位批注（旧FWXC-606）、本轮提交参数失败（新项）、失败后继续旧图加字导出（新项）分别判断。
- 072接缝关联FWXC-372；1:1残留意图阻断下载另提。075本轮已正确摆放主体，实际比例不符不归旧FWXC-612未能执行锚点的现象。
- 076透明约束遗漏及数字编号烘焙分别提，不归FWXC-613版本冲突或FWXC-634去背景后丢批注/品牌。

本轮4条主阻塞059/080/099/107不进入34条失败统计；本清单没有把其技术证据缺口改报产品缺陷。原71 Passed / 34 Failed / 4 Blocked及13合并索引、固定脚本PLAN均保持。

原始只读快照与逐项判断：`reports/yunxiao/erye237-current-20261125-dedup-20261126/decision.json`。真实本轮失败证据沿用`reports/erye237-current-ego-prod-20261125/`，没有重跑、生成新素材、改图或修改云效。
