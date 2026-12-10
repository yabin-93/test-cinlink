<!-- ERYE237-075-ALIGN16-REVIEW-20261126 -->

2026-11-26 后续更正：032 的合成结果可由左侧历史切换，FWXC-801 已按确认的产品规则标为「不是问题」。[更正与实测](review-032-composed-image-history-20261126.md)
075后续已确认：FWXC-808的1920×1088是模型16像素对齐允许尺寸，原精确比例判定为预期误报，已改不是问题；075重评Passed。此前“可分别验收”仅说明与旧FWXC-612的失败阶段不同，不代表808仍是有效产品缺陷。今天新建数量17仍是历史提交数，不等于17条均为有效产品问题。
<!-- /ERYE237-075-ALIGN16-REVIEW-20261126 -->

# 同一用例关联多个缺陷的拆分复核

2026年11月26日提交记录：ERYE237共新建17条（FWXC-795～811），其中同一用例在当天新建两条的为030、062、076。其余同号多单还包含历史缺陷与本次新现象、不同参数组，以及一个缺陷覆盖多条用例的情况。

本次只核对今天的提交依据和上轮官方OpenAPI已回读的正文，不修改云效状态或合并关闭缺陷。用例编号标识复现来源，不能单独作为缺陷去重键；拆单也不能只看错误文案或成品外观差异。不同可单独验收的问题可拆，同一问题复现应追加原单。

## 重点结论

030：FWXC-799新增content文字丢失，FWXC-800新增未请求TEST；062：FWXC-806扩图提交失败，FWXC-807前序失败后仍在旧源继续；076：FWXC-809透明背景遗漏，FWXC-810圆形耳饰带多余数字。三组分别按不同验收点拆单，但没有声称代码根因已确认不同。

028：FWXC-798无蓝点、只灰痕；FWXC-670蓝点残缺。两者均涉及批注生成蓝点完整性，目前以输出外观差异拆分的依据偏弱，存在重复/拆分过细风险；需要复核后决定是否关联原单，不能直接宣称已证实独立根因。此处尚未认定重复，也未擅自关闭或合并。

099和107的同一次生成失败已只提一条FWXC-811，两条用例共同关联。

## 同号条目逐组对照

| 用例 | 缺陷 | 拆分依据 | 复核判断 |
|---|---|---|---|
| ERYE237-023 | [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)、[FWXC-581](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=53fde222a7123c53dc605edd63) | 不同参数/阶段：非法直径显示与实际不一致；合法擦除生成未交付。 | 可分别验收 |
| ERYE237-026 | [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af)、[FWXC-530](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=18a1b2c2fd1f311ef3ccd57994) | 移动参数校验失败；旧单是移动进入融合生成后无法共享撤销历史。 | 可分别验收，不认定代码根因独立 |
| ERYE237-028 | [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44)、[FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1) | 目标蓝点未出现与蓝点残缺，均为同类批注生成目标完整性失败。仅输出外观差异不足以证实独立问题。 | 拆分依据偏弱，疑似重复/拆分过细，需复核 |
| ERYE237-030 | [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)、[FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)、[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) | 明确保留的新增content文字丢失；擅自新增TEST；旧单为圈外原图红线丢失。 | 不同保留/新增验收点，根因未确认 |
| ERYE237-032 | [FWXC-801](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9b91ee586b68c572abcf6b1e5d)、[FWXC-533](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=abebbb1f6a6464746c94761fc8) | 撤销/重做禁用；旧单是可以撤销但恢复到错误底图。 | 可分别验收 |
| ERYE237-054 | [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)、[FWXC-602](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9bf6923e009140677cc52cd828) | 遗漏原标签文字回答；旧单是图片已完成却答复未获得图片。 | 不同交付信息缺失 |
| ERYE237-055 | [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3)、[FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0) | I1/I2来源冲突误路由；另为编辑确认失败未保存/交付。 | 不同来源/交付阶段 |
| ERYE237-058 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)、[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) | 来源已定位并准备成功后提交参数失败；旧单定位或导出目标缺失。 | 不同失败阶段，仍应保留关联关系 |
| ERYE237-060 | [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec)、[FWXC-604](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a461aeec8fc446e5f32aacaf5a) | 补盖形状未补成；旧单成图达标但遗漏推断补全说明。 | 不同图片与文字交付验收 |
| ERYE237-061 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)、[FWXC-605](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2e1154db15233c803f4fe9db1) | 去背景参数组提交失败；旧单正面重建成图后未说明推断结构。 | 不同参数组和验收点 |
| ERYE237-062 | [FWXC-806](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b43d61d6343297a13e9fc7dc88)、[FWXC-807](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=535c43e0692a2df1e37e998cf7)、[FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437) | 本次扩图提交失败；前序失败后继续在旧图执行依赖步骤；旧单为带定位批注准备阶段拒绝。 | 提交能力与依赖失败处理分开验收 |
| ERYE237-075 | [FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190)、[FWXC-612](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8648f3fd16deff8138c63246d6) | 已交付但比例不符；旧单锚点/位置请求无法执行。 | 不同实际交付阶段 |
| ERYE237-076 | [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)、[FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116)、[FWXC-634](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc4e59330d61c0927da96ef1f5)、[FWXC-613](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6e23227e926fd60e5a378ca15a)、[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) | 本次透明背景遗漏与多余数字；旧单分别为去背景丢修改/品牌、版本冲突、目标定位/导出失败。 | 不同验收点，不按同用例一概合并 |
| ERYE237-107 | [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)、[FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 来源正确的人像背景区域识别失败；旧单群鸟工程绑定STALE_VIEW。 | 不同来源与失败阶段；811同时覆盖099 |

事实来源：reports/yunxiao/erye237-same-case-audit-20261126/audit.json中的逐项API回读文件和今天三批同步清单。执行状态、缺陷状态、附件及原提交记录保持；本复核不重新执行产品。
