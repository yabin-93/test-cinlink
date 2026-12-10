# ERYE-196 当前执行状态

<a id="erye196-testhub-plan-to-plan-20261204"></a>

2026-12-04，按「用例批量回归」源计划的执行状态同步到「重构-2:112-1」中的 ERYE-196 编辑器自然语言目录。34 条逐条回读一致，更新 33 条，ERYE196-022 原状态已一致。目标目录为 23 已通过、8 未通过、2 暂缓、1 待测试。 [源计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=a5d59a2f5bc60dde1bfe65150c) · [目标计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a5d59a2f5bc60dde1bfe65150c) · [回读记录](../../../../reports/yunxiao/ERYE196-TESTHUB-PLAN-TO-PLAN-20261204-173713/verified.json)


<!-- FWXC-339-LEGACY-013-V2-PRODUCTION-20261202 -->
2026-12-02，FWXC-339 v2 在有头 Chrome 生产新项目、新会话回归。主场景通过，视频裁头 2 秒，两组字幕和两段配音均前移 2 秒，固定 BGM 保持 0～20 秒。刷新重开及实际 1080P 成片验证通过，云效已回读「✅AI通过」。独立预绑定联动因配音无法分别绑定字幕及视频继续记未覆盖。固定自动化 PLAN。 [回归报告](../../../defects/FWXC-339-v2-production-20261202.md)
<!-- /FWXC-339-LEGACY-013-V2-PRODUCTION-20261202 -->

<!-- FWXC-339-LEGACY-013-V2-20261202 -->
2026-12-02，FWXC-339 旧版波纹裁头用例优化为 v2 专项。主场景使用内嵌原声和可独立试听的配音，按各段实际时码核对前移 2 秒。预绑定随动单列验收。新版待执行，固定自动化 PLAN。 [新版用例](../../../design-cases/multi-workflow/fwxc-339-ripple-trim.md)
<!-- /FWXC-339-LEGACY-013-V2-20261202 -->

<!-- FWXC-339-LEGACY-013-PRODUCTION-20261202 -->
2026-12-02，FWXC-339 对应旧版 ERYE196-013 波纹裁头生产复测。使用新会话和原生音频夹具执行裁头，视频 18 秒、两句字幕和配音均前移 2 秒、固定 BGM 0～20 秒，刷新重开和 1080P 成片核验通过。原夹具的预绑定外部原声和两段两秒逐句配音未建立，原场景 Blocked，云效回读「已修复」。自动化 PLAN。 [本轮报告](../../../defects/FWXC-339-production-retest-20261202.md)
<!-- /FWXC-339-LEGACY-013-PRODUCTION-20261202 -->

当前 **34 条**，编号 **ERYE196-001～034**，对应 TP-01～TP-34。**23 条通过、8 条失败、1 条阻塞、1 条暂缓、1 条待执行**。固定自动化均为 PLAN。[功能点与用例映射](functional-test-points.md) · [编号对照](case-id-map-20261127.md)

2026-11-30 Chrome 生产回归已登记 10 条通过、5 条失败、1 条阻塞、5 条待执行、1 条暂缓、10 条已启动待核验。[本轮逐例报告](results-full-chrome-production-20261130.md)。

2026-12-03，云效测试计划「用例批量回归」已同步 ERYE196-001～034。计划共 34 条。23 条已通过、8 条未通过、2 条暂缓、1 条待测试。 [云效计划目录](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=a5d59a2f5bc60dde1bfe65150c) · [033～034 同步明细](testhub-sync-033-034-20261203.md) · [先前 32 条同步明细](testhub-sync-current-20261203.md)

| 用例 | 状态 | 自动化 | 记录 |
|---|---|---|---|
| [ERYE196-001](cases.md#erye196-001) | Failed | PLAN | [12-01 生产二次复测](results-001-chrome-prod-retest-20261201-r2.md) · [12-01 首次复测](results-001-chrome-prod-retest-20261201.md) · [11-30 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告（执行时 166）](results-166-chrome-prod-20261127.md) · [FWXC-853](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e68a40f5f33c56fb4d0dbb7c6) |
| [ERYE196-002](cases.md#erye196-002) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告（执行时 167）](results-167-chrome-prod-20261127.md) |
| [ERYE196-003](cases.md#erye196-003) | Blocked | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-004](cases.md#erye196-004) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-005](cases.md#erye196-005) | Passed | PLAN | [12-01 修订复判与原实测](results-ten-case-resume-chrome-prod-20261201.md#erye196-005) · [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-006](cases.md#erye196-006) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-007](cases.md#erye196-007) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-008](cases.md#erye196-008) | Passed | PLAN | [12-02 生产复测 B 组对时](../../../defects/FWXC-786-revised-production-20261202.md) · [12-01 新会话生产复测](results-008-fresh-chrome-prod-20261201.md) · [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-008) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-009](cases.md#erye196-009) | Passed | PLAN | [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-009) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-010](cases.md#erye196-010) | Passed | PLAN | [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-010) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-011](cases.md#erye196-011) | Passed | PLAN | [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-011) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-012](cases.md#erye196-012) | Passed | PLAN | [12-01 新会话生产复测](results-012-chrome-prod-retest-20261201.md) · [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-012) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-013](cases.md#erye196-013) | Passed | PLAN | [12-01 生产复测](results-013-chrome-prod-retest-20261201.md) · [11-30 Chrome 生产报告](results-full-chrome-production-20261130.md) · [按全局显示复判](results-tp-003-023-chrome-prod-20261127.md#erye196-013-全局水印口径复核) |
| [ERYE196-014](cases.md#erye196-014) | Passed | PLAN | [12-01 修订复判与原实测](results-ten-case-resume-chrome-prod-20261201.md#erye196-014) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-015](cases.md#erye196-015) | Failed | PLAN | [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-015) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) · [FWXC-855](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f40d817d262416cf92f19afa81) |
| [ERYE196-016](cases.md#erye196-016) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-017](cases.md#erye196-017) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-018](cases.md#erye196-018) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-019](cases.md#erye196-019) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-020](cases.md#erye196-020) | Failed | PLAN | [12-01 生产复测](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-020) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) · [FWXC-848](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=eb5c2633316fda3f098fae0c26) |
| [ERYE196-021](cases.md#erye196-021) | Failed | PLAN | [12-01 生产复测](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-021) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) · [FWXC-864](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=956fb5a7f1b26926ce32af257e) |
| [ERYE196-022](cases.md#erye196-022) | Not Run | PLAN | [12-01 验收修订及原生产复测](results-022-chrome-prod-retest-20261201.md) · [11-30 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) · [FWXC-854](https://devops.aliyun.com/projex/bug/FWXC-854)（不是问题） |
| [ERYE196-023](cases.md#erye196-023) | Passed | PLAN | [12-01 生产复测](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-023) · [Chrome 生产执行报告](results-tp-003-023-chrome-prod-20261127.md) |
| [ERYE196-024](cases.md#erye196-024) | Failed | PLAN | [12-01 生产复测](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-024) · [Chrome 生产执行报告](results-tp-024-027-chrome-prod-20261127.md#erye196-024) · [WLAX-876](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d81beddb309ec870f529c9d576) · [FWXC-865](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=255d0af017ed2cab48b6838a47) |
| [ERYE196-025](cases.md#erye196-025) | Passed | PLAN | [12-01 生产复测](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-025) · [Chrome 生产执行报告](results-tp-024-027-chrome-prod-20261127.md#erye196-025) · [WLAX-877](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8a814323386512ba353d7ceb92) |
| [ERYE196-026](cases.md#erye196-026) | Passed | PLAN | [12-01 新版生产复测](results-026-v2-chrome-prod-20261201.md) · [12-01 独立项目补测](results-026-chrome-prod-retest-20261201.md#independent-dubbing-project) · [12-01 新会话生产复测](results-026-chrome-prod-retest-20261201.md) · [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-026) · [Chrome 生产执行报告](results-tp-024-027-chrome-prod-20261127.md#erye196-026) · [FWXC-823](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e5a027b6af22103c484451b87) · [WLAX-878](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/872e18523160f0902b9d20a2c7) |
| [ERYE196-027](cases.md#erye196-027) | Not Applicable | PLAN | [12-01 双页观察](results-020-021-023-025-027-chrome-prod-20261201.md#erye196-027) · [范围复核](results-tp-024-027-chrome-prod-20261127.md#erye196-027-范围复核) · [WLAX-879](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/1a3c2e2dd6d48a272de5b4980d) |
| [ERYE196-028](cases.md#erye196-028) | Failed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产复测报告](results-028-chrome-prod-retest-20261127.md) · [FWXC-819](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=747132a548991066e0bc30ee95) · [WLAX-880](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ec9fe392f1d999ae5dfad91765) |
| [ERYE196-029](cases.md#erye196-029) | Passed | PLAN | [12-01 生产续测](results-ten-case-resume-chrome-prod-20261201.md#erye196-029) · [Chrome 生产执行报告](results-tp-028-032-chrome-prod-20261127.md#erye196-029) · [FWXC-820](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4974c994fc88ea2676f76ad0c1) · [WLAX-881](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2cad4c73e0f774ff7457bcc83c) |
| [ERYE196-030](cases.md#erye196-030) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-028-032-chrome-prod-20261127.md#erye196-030) · [FWXC-821](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=800c2063f546131b6591a9132c) · [WLAX-882](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6b5f80af9d32354e5bb7778099) |
| [ERYE196-031](cases.md#erye196-031) | Failed | PLAN | [12-01 生产复测](results-031-chrome-prod-retest-20261201.md) · [11-30 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-028-032-chrome-prod-20261127.md#erye196-031) · [FWXC-767](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b62eed2930df8ed174cbd57362)（12-01 补证据 24682745） · [WLAX-883](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/992e7a66d73b205e32dc9c493e) |
| [ERYE196-032](cases.md#erye196-032) | Passed | PLAN | [本轮 Chrome 生产报告](results-full-chrome-production-20261130.md) · [Chrome 生产执行报告](results-tp-028-032-chrome-prod-20261127.md#erye196-032) · [FWXC-822](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6ce3c24ed48dc57ec690e005d6) · [WLAX-884](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d2afeaf736077918dd5ceb37db) |
| [ERYE196-033](cases.md#erye196-033) | Failed | PLAN | [12-03 Chrome 生产实测](results-033-034-chrome-prod-20261203.md#erye196-033) · [WLAX-964](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c81d67102481207a25421e7d83) |
| [ERYE196-034](cases.md#erye196-034) | Passed | PLAN | [12-03 Chrome 生产实测](results-033-034-chrome-prod-20261203.md#erye196-034) · [WLAX-965](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f0f125ac103333dc6248146f74) |

早期版本的 001～165 已归档，现行编号按 TP 对应关系识别。原执行状态、报告与缺陷关联见历史归档。[旧用例定义](retired-cases-001-165-20261127.md) · [原执行记录](retired-execution-history-001-165-20261127.md) · [历史状态及登记快照](retired-case-history-001-165-20261127.json)
