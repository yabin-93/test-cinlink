# ERYE237最新执行结果汇总

2026 年 11 月 27 日核对用例定义、登记表和生产执行记录，122 个编号包含 109 条独立主用例和 13 个合并索引，109 条主用例均已有执行结论。其中 027 新版 UI、081 新版历史下载均已实测通过。 [027 新版报告](results-027-draft-redo-production-20261126.md) · [081 新版报告](results-five-optimized-production-20261126.md)

| 独立主结果 | 数量 |
|---|---:|
| Passed | 84 |
| Failed | 25 |
| Blocked | 0 |
| Not Run | 0 |
| 独立合计 | 109 |
| 合并索引，另列 | 13 |
| 编号合计 | 122 |

本轮059/080 Passed，099/107 Failed，原4条阻塞已转换为新版实测结论。099和107共享同一次D1背景生成失败，并非两个独立根因；已有门禁/并行/只读问答子项通过不覆盖整例未达成。

25条Failed中23条有产品执行偏差证据，23条有已记录的云效关联；099/107共享本次新增[FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)，共一个失败事件。另003/087仍待场景补证或正式上限确认，保留原Failed但不直接认定产品缺陷。

2026-11-26 生产复测 FWXC-804，原场景 4/4 通过，扩散 2/2 通过。云效评论 24582500 与 6 张截图已回读，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「✅AI通过」。 [回归明细](results-fwxc-804-production-retest-20261126.md)

2026-11-26 生产复测 FWXC-803，原场景未通过，扩散一未通过，扩散二未通过。三个任务均未先澄清便向明确排除的图片提交，随后失败，两张图的已保存版本均保留。云效已回读评论 24580942 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归明细](results-fwxc-803-production-retest-20261126.md)

2026-11-26 生产复测 FWXC-802，原场景未通过，扩散一未通过，扩散二通过。两次无点选指令均使四个耳罩出现 TEST，单独点选右外耳罩时只有所选区域被修改。云效已回读评论 24584358 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。 [回归明细](results-fwxc-802-production-retest-20261126.md)

FWXC-801 已更正为「不是问题」，云效评论 24585282 和 2 张实测截图已回读。032 合成与左侧版本切换主路径通过。草稿整组撤销保留为独立技术项。 [更正明细](review-032-composed-image-history-20261126.md)

2026-11-26 生产复测 FWXC-800，原场景通过，扩散一通过，扩散二通过。三组实际改蓝标签，生成计划和交付图片均未新增 TEST 或其他未经授权的字样。原场景仍漏蓝字和圈外红线。云效已回读评论 24585690 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「✅AI通过」。 [回归明细](results-fwxc-800-production-retest-20261126.md)

批注生成允许位置和显示大小变化。FWXC-799 原场景仍缺蓝字，两条扩散的文字保留验收均通过。FWXC-814 已更正为「不是问题」，评论 24586289。FWXC-799 补充评论 24584852。 [复核明细](review-030-annotation-regeneration-20261126.md)

2026-11-26 生产复测 FWXC-798（ERYE237-028），原场景执行未通过，同义提示词执行未通过，反序添加批注执行未通过。原场景两处无蓝点，左侧历史往返通过。已回读云效评论 24587088 和 3 张截图。工作流拒绝直接流转到「❌AI未通过」，当前状态为「🤔AI提缺陷」。 [回归明细](results-fwxc-798-production-retest-20261126.md)

2026-11-26 生产复测 FWXC-797（ERYE237-026），原场景执行未通过，扩散一执行未通过，扩散二执行未通过。原指令无法定位已有 T1，补充合法坐标后参数校验失败，T1 未移动。已回读云效评论 24587097 和 3 张截图。工作流拒绝直接流转到「❌AI未通过」，当前状态为「🤔AI提缺陷」。 [回归明细](results-fwxc-797-production-retest-20261126.md)

2026-11-26 生产复测 FWXC-796（ERYE237-054），原场景执行未通过，独立只读执行未通过，点选翻译执行通过。已回读云效评论 24586336 和 3 张截图。工作流拒绝直接流转到「❌AI未通过」，当前状态「🤔AI提缺陷」。 [回归明细](results-fwxc-796-production-retest-20261126.md)

2026-11-26，FWXC-795 生产复测。原场景未通过，合法边界对照通过，更换初始值未通过。原场景控件显示 256，预览实际为 257。已回读云效评论 24587907 和 3 张截图。工作流拒绝直接流转到「❌AI未通过」，当前状态「🤔AI提缺陷」。 [回归明细](results-fwxc-795-production-retest-20261126.md)

2026-11-26 生产复测 020、037、079、105。FWXC-508、FWXC-802、FWXC-614 复现并重开。FWXC-380 按合成生成规则撤销当轮复现判定，新版 105-B 随后通过，2026-11-27 回读云效为「已关闭」。 [复测报告](results-four-closed-defects-production-20261126.md) · [105-B 生产复测](results-105b-text-compose-production-20261126.md)

## 失败25条

下表保留用例结论及关联缺陷。云效当前流程状态见[25 条未通过用例的云效回读](cloud-status-failed25-20261126.md)。

| 用例 | 最新失败点及边界 | 云效关联/待办 | 依据 |
|---|---|---|---|
| ERYE237-003 | 同会话双页导致目标不唯一；缺单页对照，暂不能确认产品缺陷。 | 待单页对照补证，原缺陷仅相关 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-006 | 从历史源加字后编辑确认失败，未交付完成版。 | [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0) | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-020 | 六类形状均可选中。颜色面板变更只改工具默认色，实际对象仍红，未见应用于所选形状的入口。 | [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)（再次打开） | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-023 | 主擦除请求 257，控件显示 256，实际预览 257。 | [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53) | [执行报告](results-fwxc-795-production-retest-20261126.md) |
| ERYE237-026 | 原指令找不到 T1，补充明确坐标后校验失败，T1 未移动。共享撤销链未执行。 | [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af) | [执行报告](results-fwxc-797-production-retest-20261126.md) |
| ERYE237-028 | 原指令两处均无蓝色实心圆点，成品已交付，左侧历史往返通过。 | [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44) | [执行报告](results-fwxc-798-production-retest-20261126.md) |
| ERYE237-029 | 融合PNG正确，但Agent报失败且未返回结果文件。 | [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0) | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-030 | FWXC-799 蓝字保留原场景未通过，圈外红线在原场景也丢失。FWXC-800 的未授权文字专项此前通过。 | [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)、[FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)、[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)、[FWXC-814](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430)（不是问题） | [执行报告](results-current-ego-prod-20261125.md) · [附加文字回归](results-fwxc-800-production-retest-20261126.md) · [蓝字保留回归](results-fwxc-799-production-retest-20261126.md) · [最新复核](review-030-annotation-regeneration-20261126.md) |
| ERYE237-037 | 无点选时未确认目标便为四个耳罩加 TEST。点选对照只修改右外耳罩。 | [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)（再次打开） | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-049 | Agent更新合法79/80字符标签均参数校验失败；UI上限防护通过。 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67) | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-054 | 独立只读执行未通过，同图点选两行翻译执行通过。 | [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a) | [执行报告](results-fwxc-796-production-retest-20261126.md) |
| ERYE237-055 | I1 打开及版本绑定正确，首字裁切；B 来源冲突专项再次未通过。 | [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3) | [执行报告](results-four-manual-anchor-production-20261126.md) · [冲突回归](results-fwxc-803-production-retest-20261126.md) |
| ERYE237-056 | 历史整例为 Failed；选定群鸟后去背景本轮 Passed，原图恢复步骤单列。 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6) | [执行报告](results-current-ego-prod-20261125.md) · [去背景回归](results-fwxc-804-production-retest-20261126.md) |
| ERYE237-058 | 历史整例为 Failed；第二、三种表达本轮 Passed / Passed，第一种表达仍由 FWXC-603 跟踪。 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)、[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) | [执行报告](results-current-ego-prod-20261125.md) · [去背景回归](results-fwxc-804-production-retest-20261126.md) |
| ERYE237-060 | 先前A划痕专项通过，B补盖失败；本轮B封闭瓶盖原回归通过，正式推断说明另计。 | [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec) | [整例记录](results-current-ego-prod-20261125.md) · [本轮回归](results-fwxc-805-production-retest-20261126.md) |
| ERYE237-061 | 历史整例为 Failed；A 仅去背景本轮 Passed，B 正面重建此前通过。 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6) | [执行报告](results-current-ego-prod-20261125.md) · [去背景回归](results-fwxc-804-production-retest-20261126.md) |
| ERYE237-065 | 白底组通过，透明去背景组定位/提交失败。 | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-076 | 真实同版双引用已发送，PNG仍全不透明，蓝耳钉混入白色数字1。 | [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)、[FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116) | [执行报告](results-four-manual-anchor-production-20261126.md) |
| ERYE237-079 | 导出窗口缺文件名及尺寸入口，默认下载 PNG 成功，仍为 1254×1254。 | [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a)（再次打开） | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-086 | 临时文本显示已保存，刷新却丢失且无恢复提示。 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a) | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-087 | 第21张成功，但现行20张硬上限依据未确认，暂不能判产品缺陷。 | 待确认真实上限，不认定已确认缺陷 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-099 | 在途禁用保护通过；D1背景生成报区域未覆盖、无V2，后续R2保存/刷新未执行。 | [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c) | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-105 | A 背景未全部改蓝，C 只读分析提示文件不可读。新版 B 通过，成品完整保留蓝色「合成样例」、人物、两副耳机和方形构图，历史原图可打开。 | 新版 B 未复现，截图和结果已同步至评论 `24589498`。2026-11-27 云效回读为「已关闭」。 [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) | [新版 B 报告](results-105b-text-compose-production-20261126.md) · [A/C 执行](results-four-closed-defects-production-20261126.md) |
| ERYE237-107 | 并行/问答/D2成品及自然失败隔离通过；共享D1生成失败，未满足两张正确交付。 | [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c) | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-110 | 未引用批注未执行的隔离项通过，但要求的红球被硬截断。 | [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1) | [执行报告](results-current-ego-prod-20261125.md) |

## 阻塞与未执行

当前独立主用例阻塞 0 条，待执行 0 条。合并索引指向已有主用例。

- ERYE237-027 新版 UI 已实测通过。同一草稿中新笔迹截断重做，放弃后仍能从左侧列表打开原图和保存成品。 [新版执行报告](results-027-draft-redo-production-20261126.md)
- 099本轮D1任务因ANNOTATION_REGION_UNCLEAR未交付完成版，正式后续R2保存/刷新步骤未执行；整例按本轮业务失败计Failed，不改记控制条件Blocked，也不使用旧完成版补算。
- 080旧后台导出在途修订时序、099内部conflict/未激活候选、107定向D2失败注入/费用账务仍留历史范围。本轮同步导出、UI门禁及自然D1失败独立推进不冒称这些旧范围已实现或验证。
- 026 的共享撤销链因文字移动失败未执行，056 最新去背景复测通过后仍待验证原图与结果历史。028 新版已实测左侧历史往返，原图和成品能打开，成品缺少蓝点。
- 032 已通过合成及历史切换的主验收，合成前的草稿整组撤销仍未执行。 [032 复测范围](review-032-composed-image-history-20261126.md)
- 附加分支登记Not Run仍118项、涉及72编号（Agent47、Technical70、UI1），不计新增独立用例；部分操作有主流程证据，但尚无整分支通过记录。旧099/107 Technical范围另留原Blocked记录，不混入新版主分支统计。

| 附加分支 | 登记未单独完成的编号 |
|---|---|
| Agent | 001、004、008、009、010、012、013、014、015、016、017、018、020、022、024、025、027、029、030、031、033、036、038、039、040、041、042、043、044、063、064、066、067、070、071、072、074、077、078、079、080、081、083、084、085、086、088 |
| Technical | 001、002、003、004、005、006、008、009、010、011、012、013、014、015、016、017、018、020、022、024、025、026、027、029、030、031、032、033、036、037、038、039、040、041、042、043、044、050、051、052、053、055、056、058、059、060、061、062、063、064、065、066、067、070、071、072、073、075、076、077、078、079、080、081、082、083、084、085、086、088 |
| UI | 049 |

## 最新修订覆盖规则

059 采用独立语义金标新版实跑，080 验证两次同步导出快照，099/107 按实际门禁及双文档交付判定。081 采用新版历史下载实测通过，072 保留五种比例的执行结果。056、058、060、061 的单项复测结论按对应范围留存，主表沿用最后一次完整用例判定。固定自动化仍为 PLAN。

## 合并索引13条

| 索引 | 执行目标 |
|---|---|
| ERYE237-007 | ERYE237-088/UI |
| ERYE237-068 | ERYE237-010/UI |
| ERYE237-069 | ERYE237-043/UI |
| ERYE237-092 | ERYE237-040/UI |
| ERYE237-097 | ERYE237-010/UI |
| ERYE237-098 | IMG-ANN-UI-001 |
| ERYE237-100 | ERYE237-085/UI |
| ERYE237-101 | ERYE237-040/UI |
| ERYE237-102 | ERYE237-040/UI、IMG-ANN-UI-002 |
| ERYE237-104 | ERYE237-044/UI |
| ERYE237-106 | ERYE237-043/UI |
| ERYE237-108 | ERYE237-044/UI |
| ERYE237-109 | ERYE237-042/UI |

合并索引不重复计失败或未执行，目标采用其最新适用结果；外部IMG-ANN专项不新增为本组独立主用例。

## 全部109条独立主用例

| 用例 | 当前标题 | 最新主结果 | 日期 | 依据 |
|---|---|---|---|---|
| ERYE237-001 | [UI] 打开已创建的图片工程 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-002 | [Agent] 指定第二张图片而非最近图片 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-003 | [Agent] 无打开文档时明确资源打开 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-004 | [UI] 查看已保存历史版本 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-005 | [Agent] 同一图片连续编辑追加版本 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-006 | [Agent] 从历史版本派生分支 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-008 | [UI] 收起展开保留绘制草稿 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-009 | [UI] 切换缩放档位 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-010 | [UI] 缩放和平移后批注定位 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-011 | [Agent] Agent选择工具及标记默认值 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-012 | [UI] 返回编辑时保护未发草稿并切图 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-013 | [UI] 列表与编辑状态切图 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-014 | [UI] 进入画笔形成待发引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-015 | [UI] 空画笔草稿禁止发送 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-016 | [UI] 一条连续笔迹的撤销重做 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-017 | [UI] 选择移动缩放删除绘制对象 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-018 | [UI] 混排文字保存后继续编辑 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-019 | [Technical] UI默认文字样式与Agent字号参数边界 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-020 | [UI] 六类形状创建及所选对象改色 | Failed | 2026-11-26 | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-021 | [Technical] 色板RGB合法与非法参数 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-022 | [UI] 吸管采样实际图片与绘制内容色 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-023 | [Technical] 画笔与主擦除直径、预览及蒙版边界 | Failed | 2026-11-26 | [执行报告](results-fwxc-795-production-retest-20261126.md) |
| ERYE237-024 | [UI] 画笔橡皮局部擦除笔迹 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-025 | [UI] 画笔橡皮移除整个文字或形状 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-026 | [Agent] 手动与Agent共用撤销历史 | Failed | 2026-11-26 | [执行报告](results-fwxc-797-production-retest-20261126.md) |
| ERYE237-027 | [UI] 新草稿截断重做并保留已保存历史 | Passed | 2026-11-26 | [执行报告](results-027-draft-redo-production-20261126.md) |
| ERYE237-028 | [UI] 同图双批注成品与历史切换 | Failed | 2026-11-26 | [执行报告](results-fwxc-798-production-retest-20261126.md) |
| ERYE237-029 | [UI] 仅绘制内容提交后完整保留 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-030 | [UI] 参考圈指导局部修改 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-031 | [UI] 融合像素与退出编辑草稿生命周期 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-032 | [Agent] 本地多步合成与历史图片切换 | Passed | 2026-11-26 | [更正与实测](review-032-composed-image-history-20261126.md) |
| ERYE237-033 | [UI] 图内点选创建批注 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-034 | [Technical] 候选迟到不阻塞或覆盖正文 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-035 | [Technical] 识别失败仍可手动自定义 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-036 | [UI] 候选名称与自定义名称切换 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-037 | [Agent] 未点选时等待明确目标，点选后只改所选耳罩 | Failed | 2026-11-26 | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-038 | [UI] 移动已有批注不影响另一条 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-039 | [UI] 两条批注添加对话及双向定位 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-040 | [UI] 重复添加更新原待发引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-041 | [UI] 只移除待发引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-042 | [UI] 删除批注联动未发引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-043 | [UI] 一次发送两处批注修改 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-044 | [UI] 旧消息批注不随新草稿变化 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-045 | [UI] 10条批注数量边界与实际交付 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-046 | [UI] 单条正文2000字符边界与交付 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-047 | [UI] 全局4000字符边界与交付 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-048 | [UI] 总字符12000独立边界与实际交付 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-049 | [Technical] 标签80字符边界 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-050 | [Agent] 逐图独立提交批注与跨图隔离 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-051 | [Agent] 普通入口读取图片文字 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-052 | [Agent] 明确只记草稿不执行 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-053 | [Agent] 明确编辑指令无需先画选区 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-054 | [Agent] 先读取原标签再点选翻译 | Failed | 2026-11-26 | [执行报告](results-fwxc-796-production-retest-20261126.md) |
| ERYE237-055 | [Agent] 先确认图片来源再点选及引用冲突保护 | Failed | 2026-11-26 | [执行报告](results-four-manual-anchor-production-20261126.md) |
| ERYE237-056 | [Agent] 干净会话中的歧义澄清与来源纠正 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-057 | [UI] 清空全局说明不误删批注引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-058 | [Agent] 自然语言多种表达落到相同能力 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-059 | [Agent] 翻译瓶身说明并保留品牌 | Passed | 2026-11-26 | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-060 | [Agent] 划痕修复与缺盖补全分别验收 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-061 | [Agent] 商品正面重建与仅去背景区分 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-062 | [UI] 在扩图新版本点击批注后修改 | Passed | 2026-11-26 | [执行报告](results-fwxc-806-production-retest-20261126.md) |
| ERYE237-063 | [UI] 点击移除背景并取得透明成品 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-064 | [UI] 去背景透明文件及边缘质量 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-065 | [Agent] 透明请求与白底请求区别 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-066 | [UI] 擦除整组取消后重建区域 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-067 | [UI] 无区域及清空后发送均受阻 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-070 | [UI] 擦除选区透明与区域保护 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-071 | [UI] 比例点击执行与重复选择 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-072 | [UI] 五比例画布扩展与主体保持 | Passed | 2026-11-26 | [执行报告](results-seven-current-functions-production-20261126.md) |
| ERYE237-073 | [Agent] 原比例无变化返回no_op | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-074 | [UI] 基于已完成扩图继续扩图 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-075 | [Agent] 主体锚点与生成尺寸对齐 | Passed | 2026-11-26原成品复核 | [复核说明](review-075-generation16-alignment-20261126.md) |
| ERYE237-076 | [Agent] 当前版本点选两处并保留透明及比例约束 | Failed | 2026-11-26 | [执行报告](results-four-manual-anchor-production-20261126.md) |
| ERYE237-077 | [UI] 导出完成版不带交互层 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-078 | [UI] 透明图导出JPEG填充 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-079 | [UI] 从保存版导出指定文件名及尺寸 | Failed | 2026-11-26 | [执行报告](results-four-closed-defects-production-20261126.md) |
| ERYE237-080 | [UI] 连续导出快照与草稿隔离 | Passed | 2026-11-26 | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-081 | [UI] 未执行意图保护与历史成品独立下载 | Passed | 2026-11-26 | [执行报告](results-five-optimized-production-20261126.md) |
| ERYE237-082 | [UI] 当前导出格式约束及真实文件一致性 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-083 | [UI] 退出时继续编辑或关闭弹窗 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-084 | [UI] 明确放弃仅清当前未发修改 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-085 | [UI] 收起保留批注正文和自定义名 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-086 | [UI] 刷新后恢复已保存草稿 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-087 | [Technical] 会话图片20张限制独立于批注上限 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-088 | [UI] 任务运行时查看历史与恢复工具 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-089 | [Agent] 常用工具切换与UI结果一致 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-090 | [Agent] 先说明不修改，明确执行后交付图片 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-091 | [UI] 空正文不能添加到对话 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-093 | [Technical] 本地batch失败整组回滚 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-094 | [Technical] 两客户端旧revision写入冲突 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-095 | [Technical] 半笔手势期间Agent不截断写入 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-096 | [UI] 输入完成后立即添加保留完整正文 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-099 | [UI] 生成期间编辑保护与后续草稿 | Failed | 2026-11-26 | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-103 | [UI] 切换批注浮层不丢正文 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-105 | [Technical] 背景编辑、合成绘制及只读问答分别验收 | Failed | 2026-11-26 | [执行报告](results-four-closed-defects-production-20261126.md) · [合成分支复核](review-105-compose-regeneration-20261126.md) |
| ERYE237-107 | [Agent] 双文档并行与只读问答隔离 | Failed | 2026-11-26 | [执行报告](results-four-current-functions-production-20261126.md) |
| ERYE237-110 | [UI] 仅执行已引用批注，不执行未引用批注 | Failed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-111 | [UI] 删除后原位重建不复活旧引用 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-112 | [UI] 批注浮层点击不穿透成画布点击 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-113 | [UI] 图像四角的批注浮层控件可达 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-114 | [UI] 长正文滚动后替换中段不丢首尾 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-115 | [UI] 已引用批注清空再填写后恢复有效状态 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-116 | [UI] 打开再收起对象候选不自动改目标 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-117 | [UI] 删除未引用批注不移除另一条已引用内容 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-118 | [UI] 滚动批注正文不移动或缩放画布标记 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-119 | [UI] 批注特殊符号按正文原样显示 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-120 | [UI] 窄聊天列中多条待发引用仍可操作 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-121 | [UI] 逆创建顺序添加引用仍绑定正确批注 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |
| ERYE237-122 | [UI] 批注正文与主输入框交替编辑不串值 | Passed | 2026-11-25 | [执行报告](results-current-ego-prod-20261125.md) |

## 统计与追溯

109＝84 通过＋25 未通过＋0 阻塞＋0 待执行。另有 13 个合并索引，共 122 个编号。原全量 JSON、各批报告及旧版执行证据保留。

[本轮四条](results-four-current-functions-production-20261126.md) · [七条现行功能](results-seven-current-functions-production-20261126.md) · [五项参数](results-five-optimized-production-20261126.md) · [原全量](results-current-ego-prod-20261125.md) · [机器可读汇总](execution-summary-latest-20261126.json)。

本轮099/107两个Failed已共同关联[FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)；不从用例结果推断缺陷在线流程状态。当前定义628条结构检查0问题，固定脚本仍PLAN；结果不写用例正文或统一导航。

075口径更正：用户确认模型生图宽高16像素对齐，1920×1088属于合理对齐，原精确比例失败撤销并重评Passed；[FWXC-808](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=23347ca3ebb1f31f894f79d190)已不是问题。该结论来自原实际成品复核，没有重跑生成。
