# ERYE237 未通过用例的云效状态

## 2026-11-27 最新回读

2026-11-27 10:46（北京时间）通过云效官方 OpenAPI 逐单核对。25 条主用例仍为未通过，其中 23 条关联 24 个去重后的工作项。003、087 的相关旧单另列。 [本次回读记录](../../../../reports/yunxiao/erye237-failed-status-live-20261127/live-results.json)

| 云效状态 | 缺陷数 | 用例 → 云效缺陷 |
|---|---:|---|
| 待确认 | 11 | 006 → [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)、023 → [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)、026 → [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af)、028 → [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44)、030 → [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)、054 → [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)、055 → [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3)、076 → [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)、076 → [FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116)、099/107 → [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)、110 → [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1) |
| 已关闭 | 5 | 030 → [FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)、030 → [FWXC-814](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430)、056/058/061 → [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)、060 → [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec)、105 → [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) |
| 再次打开 | 3 | 020 → [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)、037 → [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)、079 → [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) |
| ✅AI通过 | 2 | 029 → [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0)、049 → [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67) |
| 测试完成 | 1 | 030 → [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) |
| 待设计 | 1 | 058/065 → [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) |
| 暂不修复 | 1 | 086 → [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a) |

003 待补单页对照，相关旧单 [FWXC-360](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9c6900f0ecb8225f5219b10b66) 为「待设计」。087 待确认现行会话图片上限，相关旧单 [FWXC-616](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63971532e6d95f56f4f093f10c) 为「已关闭」。

105-B 已复测通过，FWXC-380 已关闭。105 主用例仍因 A 背景改色、C 只读问答未通过而保持未通过。 [105-B 复测记录](results-105b-text-compose-production-20261126.md)

## 2026-11-26 历史快照

2026-11-26 19:19（北京时间）通过云效 OpenAPI 逐单回读。以项目当前 25 条未通过用例为范围，23 条已关联 24 个不同工作项，003 和 087 另有旧单，当前失败场景仍待补证或确认需求。本次只读核对。

| 云效状态 | 去重后数量 | 缺陷编号 |
|---|---:|---|
| 待确认 | 11 | [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)、[FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)、[FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)、[FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)、[FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af)、[FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44)、[FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)、[FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3)、[FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)、[FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116)、[FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c) |
| 已关闭 | 8 | [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)、[FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)、[FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a)、[FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)、[FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)、[FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)、[FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec)、[FWXC-814](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430) |
| ✅AI通过 | 2 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67)、[FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0) |
| 待设计 | 1 | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70) |
| 测试完成 | 1 | [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5) |
| 暂不修复 | 1 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a) |

## 按用例核对

| 用例 | 云效缺陷及当前状态 |
|---|---|
| ERYE237-003 | 本轮待补单页对照。历史相关单 [FWXC-360](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9c6900f0ecb8225f5219b10b66)（待设计）。 |
| ERYE237-006 | [FWXC-738](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=27a9d7751cb677a17b199ef0c0)（待确认） |
| ERYE237-020 | [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27)（已关闭） |
| ERYE237-023 | [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)（待确认） |
| ERYE237-026 | [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af)（待确认） |
| ERYE237-028 | [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44)（待确认） |
| ERYE237-029 | [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0)（✅AI通过） |
| ERYE237-030 | [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)（待确认）、[FWXC-800](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)（已关闭）、[FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)（测试完成）、[FWXC-814](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430)（已关闭） |
| ERYE237-037 | [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c)（已关闭） |
| ERYE237-049 | [FWXC-545](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dbea749e5000a6fc54788c6c67)（✅AI通过） |
| ERYE237-054 | [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)（待确认） |
| ERYE237-055 | [FWXC-803](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fd8907871a79f68d68450510f3)（待确认） |
| ERYE237-056 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（已关闭） |
| ERYE237-058 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（已关闭）、[FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（待设计） |
| ERYE237-060 | [FWXC-805](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d7af0e83570f2c75599131dec)（已关闭） |
| ERYE237-061 | [FWXC-804](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d7234e676b6f1dd8e191d3c9d6)（已关闭） |
| ERYE237-065 | [FWXC-603](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=211e1c93bc4a0a1f168db56f70)（待设计） |
| ERYE237-076 | [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb)（待确认）、[FWXC-810](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=557fd5e15786e9a12b7f6a8116)（待确认） |
| ERYE237-079 | [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a)（已关闭） |
| ERYE237-086 | [FWXC-615](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=77d00cfe5d4b4f49d8eb7d543a)（暂不修复） |
| ERYE237-087 | 本轮待确认现行会话图片上限。历史相关单 [FWXC-616](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63971532e6d95f56f4f093f10c)（已关闭）。 |
| ERYE237-099 | [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)（待确认） |
| ERYE237-105 | [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba)（已关闭） |
| ERYE237-107 | [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c)（待确认） |
| ERYE237-110 | [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1)（待确认） |

FWXC-804 关联 056、058、061，FWXC-603 关联 058、065，FWXC-811 关联 099、107。030 的 FWXC-814 此前按口径复核为「不是问题」，本次在线流程状态为「已关闭」。

云效状态采用本次回读值。ERYE237 的整例执行状态继续以已验收范围及实际结果为准。

[用例执行汇总](execution-summary-latest-20261126.md) · [云效回读记录](../../../../reports/yunxiao/erye237-failed-status-live-20261126/live-results.json)

## 四单定向复测后的状态

此处记录四单复测完成后的回读。上表保留 19:19 的全量查询快照。

| 缺陷 | 定向复测结论 | 状态 | 回归评论 |
|---|---|---|---|
| [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27) | 仍复现 | 再次打开 | 24588027 |
| [FWXC-802](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=90847b538e365e34b8a782752c) | 仍复现 | 再次打开 | 24587937 |
| [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) | 仍复现 | 再次打开 | 24590061 |
| [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) | 按合成规则撤销本轮复现判定 | 再次打开，工作流拒绝直接恢复已关闭 | 24588511 |

[复测报告](results-four-closed-defects-production-20261126.md)

后续新版 105-B 生产复测通过，FWXC-380 在该场景未复现。评论 `24589498` 和成品截图已同步并回读。2026-11-27 官方接口回读 FWXC-380 已关闭，工作项动态显示由「再次打开」经「已修复」流转关闭。 [新版 105-B 复测与同步记录](results-105b-text-compose-production-20261126.md)
