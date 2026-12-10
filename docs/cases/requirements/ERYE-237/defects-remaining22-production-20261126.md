<!-- ERYE237-075-ALIGN16-REVIEW-20261126 -->

2026-11-26 后续更正：032 的合成结果可由左侧历史切换，FWXC-801 已按确认的产品规则标为「不是问题」。[更正与实测](review-032-composed-image-history-20261126.md)
后续口径更正（2026-11-26）：N16/ERYE237-075的1920×1088符合用户确认的模型16像素对齐规则，原精确比例误报已撤销，[FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190)状态不是问题，075重评Passed。本文件保留原提交时点记录，当前以[复核说明](review-075-generation16-alignment-20261126.md)为准，非新重跑。
<!-- /ERYE237-075-ALIGN16-REVIEW-20261126 -->

# ERYE237其余22条产品偏差用例云效同步（2026年11月26日）

当前已回读24/24组：新建14/14、关联10/10；完整覆盖22/22条用例。

范围仅为前次分析中22条有产品偏差证据的用例。030、062、076的独立失败现象分别保留；同一业务相同阶段的变体合并为具体问题组。已提交023/FWXC-795及054/FWXC-796、7条口径问题、003/087补证、081新版通过均不在本次写入范围。

## 查重与执行边界

官方OpenAPI读取609条全状态Bug索引、99条候选详情和12组相关评论列表。语义查重后24组为14新建/10关联；110按原生批注新增圆形物体在图内截断关联FWXC-670，不宣称共同代码根因；028两处没有蓝点、仅灰痕仍独立。原先15项候选不是本次新建数量。

新缺陷标题包含对应用例编号；同现象旧单以评论追加本批完整复现、原始图片和脱敏执行证据，标题补缺失用例编号。现有单的正文、业务字段、历史附件和状态保持。只有本次新单设为🤔AI提缺陷。未重跑/生成/导出CinLink业务，不因同步将Failed改通过；固定自动化PLAN。

## 逐问题记录

| 组 | 用例 | 处理 | 云效及状态 | 本批问题范围 | 图片/附件 |
|---|---|---|---|---|---|
| N02 | ERYE237-026 | 新建 | [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af) / 🤔AI提缺陷 | Agent移动已有可编辑文字时参数校验失败，文字位置未改变 | 3/4 |
| N03 | ERYE237-028 | 新建 | [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44) / 🤔AI提缺陷 | 两条批注要求添加蓝色实心圆点，实际成品只有灰痕 | 3/4 |
| N04 | ERYE237-030 | 新建 | [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa) / 🤔AI提缺陷 | 参考圈局部改色后，明确要求保留的content文字未进入成品 | 4/5 |
| N05 | ERYE237-030 | 新建 | [FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6) / 🤔AI提缺陷 | 局部标签改色的执行计划擅加TEST要求，实际图片新增未请求文字 | 4/5 |
| N06 | ERYE237-032 | 新建 | [FWXC-801](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9b91ee586b68c572abcf6b1e5d) / 🤔AI提缺陷 | 本地批次确定性合成完成后撤销与重做均禁用 | 3/4 |
| N07 | ERYE237-037 | 新建 | [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c) / 🤔AI提缺陷 | 同名耳机只澄清Logo内容，未确认目标便同时修改两副 | 4/5 |
| N09 | ERYE237-055 | 新建 | [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3) / 🤔AI提缺陷 | 指令明确I1但携I2批注时未澄清，向I2提交图片修改 | 4/5 |
| N10 | ERYE237-056,ERYE237-058,ERYE237-061 | 新建 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6) / 🤔AI提缺陷 | Agent去背景准备成功后提交参数校验失败，未交付透明成品 | 6/7 |
| N12 | ERYE237-060 | 新建 | [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec) / 🤔AI提缺陷 | 补全缺失瓶盖仅放大喷头，喷孔仍外露 | 4/5 |
| N13 | ERYE237-062 | 新建 | [FWXC-806](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b43d61d6343297a13e9fc7dc88) / 🤔AI提缺陷 | 扩图加字链中扩图准备成功，提交参数校验失败 | 3/4 |
| N14 | ERYE237-062 | 新建 | [FWXC-807](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=535c43e0692a2df1e37e998cf7) / 🤔AI提缺陷 | 扩图失败后依赖步骤仍在旧1:1源图加字导出 | 3/4 |
| N16 | ERYE237-075 | 新建 | [FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190) / 🤔AI提缺陷 | 明确请求16:9扩图，实际PNG为1920×1088 | 3/4 |
| N17 | ERYE237-076 | 新建 | [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb) / 🤔AI提缺陷 | 组合批注及透明去背景完成后，PNG仍全图不透明 | 4/5 |
| N18 | ERYE237-076 | 新建 | [FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116) / 🤔AI提缺陷 | 蓝色圆形耳饰被生成带白色数字1的标记 | 4/5 |
| D02 | ERYE237-006,ERYE237-055 | 关联原单FWXC-738 | [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0) / 待确认 | 加字草稿可见但编辑未确认，未保存或交付带字完成版 | 2/3 |
| D03 | ERYE237-020 | 关联原单FWXC-508 | [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27) / 已关闭 | 选中已有形状后改色只改变默认颜色，未应用所选对象 | 2/3 |
| D04 | ERYE237-029 | 关联原单FWXC-652 | [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0) / ✅AI通过 | 纯绘制合成已正确保存，但Agent报失败且无结果文件 | 2/3 |
| D05 | ERYE237-030 | 关联原单FWXC-381 | [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) / 测试完成 | 标签局部改色误删圈外已融合的源红线 | 3/4 |
| D07 | ERYE237-049 | 关联原单FWXC-545 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67) / ✅AI通过 | 合法79与80字符批注标签Agent更新均失败 | 2/3 |
| D09 | ERYE237-058,ERYE237-065 | 关联原单FWXC-603 | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) / 待设计 | Agent去背景定位原源失败，未得到可交付透明图 | 2/3 |
| D14 | ERYE237-079 | 关联原单FWXC-614 | [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) / 已关闭 | 导出弹窗缺少文件名及指定尺寸设置 | 1/2 |
| D15 | ERYE237-086 | 关联原单FWXC-615 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a) / 暂不修复 | 未提交文本显示已保存，刷新后丢失且没有恢复 | 2/3 |
| D17 | ERYE237-105 | 关联原单FWXC-380 | [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) / 已关闭 | 纯绘制合成明确禁止AI重绘，却交付无关海底城堡 | 3/4 |
| D18 | ERYE237-110 | 关联原单FWXC-670 | [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1) / 待确认 | 图片批注新增圆形物体后，实际成品在图内硬截断 | 2/3 |

## 每条用例关联完整性

| 用例 | 已核验云效关联 | 尚待问题组 |
|---|---|---|
| ERYE237-006 | [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)（加字草稿可见但编辑未确认，未保存或交付带字完成版） | 无 |
| ERYE237-020 | [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)（选中已有形状后改色只改变默认颜色，未应用所选对象） | 无 |
| ERYE237-026 | [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af)（Agent移动已有可编辑文字时参数校验失败，文字位置未改变） | 无 |
| ERYE237-028 | [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44)（两条批注要求添加蓝色实心圆点，实际成品只有灰痕） | 无 |
| ERYE237-029 | [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0)（纯绘制合成已正确保存，但Agent报失败且无结果文件） | 无 |
| ERYE237-030 | [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)（参考圈局部改色后，明确要求保留的content文字未进入成品）；[FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)（局部标签改色的执行计划擅加TEST要求，实际图片新增未请求文字）；[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)（标签局部改色误删圈外已融合的源红线） | 无 |
| ERYE237-032 | [FWXC-801](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9b91ee586b68c572abcf6b1e5d)（本地批次确定性合成完成后撤销与重做均禁用） | 无 |
| ERYE237-037 | [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)（同名耳机只澄清Logo内容，未确认目标便同时修改两副） | 无 |
| ERYE237-049 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67)（合法79与80字符批注标签Agent更新均失败） | 无 |
| ERYE237-055 | [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3)（指令明确I1但携I2批注时未澄清，向I2提交图片修改）；[FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)（加字草稿可见但编辑未确认，未保存或交付带字完成版） | 无 |
| ERYE237-056 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（Agent去背景准备成功后提交参数校验失败，未交付透明成品） | 无 |
| ERYE237-058 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（Agent去背景准备成功后提交参数校验失败，未交付透明成品）；[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（Agent去背景定位原源失败，未得到可交付透明图） | 无 |
| ERYE237-060 | [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec)（补全缺失瓶盖仅放大喷头，喷孔仍外露） | 无 |
| ERYE237-061 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（Agent去背景准备成功后提交参数校验失败，未交付透明成品） | 无 |
| ERYE237-062 | [FWXC-806](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b43d61d6343297a13e9fc7dc88)（扩图加字链中扩图准备成功，提交参数校验失败）；[FWXC-807](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=535c43e0692a2df1e37e998cf7)（扩图失败后依赖步骤仍在旧1:1源图加字导出） | 无 |
| ERYE237-065 | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（Agent去背景定位原源失败，未得到可交付透明图） | 无 |
| ERYE237-075 | [FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190)（明确请求16:9扩图，实际PNG为1920×1088） | 无 |
| ERYE237-076 | [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)（组合批注及透明去背景完成后，PNG仍全图不透明）；[FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116)（蓝色圆形耳饰被生成带白色数字1的标记） | 无 |
| ERYE237-079 | [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a)（导出弹窗缺少文件名及指定尺寸设置） | 无 |
| ERYE237-086 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a)（未提交文本显示已保存，刷新后丢失且没有恢复） | 无 |
| ERYE237-105 | [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)（纯绘制合成明确禁止AI重绘，却交付无关海底城堡） | 无 |
| ERYE237-110 | [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)（图片批注新增圆形物体后，实际成品在图内硬截断） | 无 |

所有上传图片均为本批原文件副本：实际UI截图、实际成品或明确标注的前置测试素材；QA拼图只用于本机复核，未上传为失败截图。准备与正式指令、补槽原文、未覆盖步骤及原始run/task/来源分别记录，不以相同错误码推断共同根因。058/065/061的部分截图取同一失败已显示、下一组尚未发送时，caption已区分；079截图页面别名为Torvalds，如实保留。

当前已核验图片73、附件总数97；最终总计计划为73张图片（含素材和实际成品）、97附件。回读核对附件ID/名称/字节数、正文/评论嵌图引用、标题编号及新状态，旧单其他字段须保持。

[前次32条分析](product-validity-review-20261126.md#remaining-32-failures-review-20261126) · [原实际执行报告](results-current-ego-prod-20261125.md) · [逐组缺陷简表](../../../defects/ERYE237-remaining22-production-sync-20261126.md)

本机不可重放检查点：`reports/yunxiao/erye237-remaining22-prod-20261126/`；每个同步key绑定唯一计划和证据哈希，恢复先读取已创建项/评论/附件，不重复发送创建/上传。

原始输入补充：N09、N12、N16、N17、N18、D15共6组已追加逐字批注/文本、锚点、源版本及引用状态的核验评论；无新增附件或业务重跑。
