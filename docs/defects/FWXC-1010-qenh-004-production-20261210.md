# FWXC-1010 画质增强双视频批量导出超时

2026-12-10 已在云效 cinlink-WEB 提交，状态回读为「🤔AI提缺陷」。已关联 WLAX-1214 用例及「重构-2:112-1」中的对应执行记录。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0f05c5a151f130d128dc24d57b) · [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=684c6e7e3eeed7a19590cba16d)

2026-12-09 生产复测使用两条可播放源视频，在画质增强卡片提交一次。两段视频分别完成两倍增强设置和画面预检。G2 在 48% 超时，耗时 601.9 秒。F20 在 36% 超时，耗时 601.4 秒。分别回查两个工程后均没有可下载的 MP4。 [生产会话](https://app.cinlink.ai/c/b81a1ebe-244e-4a9d-9d13-61164fec9ae6) · [画质增强复测报告](../design-cases/quality-enhancement/results-001-018-guarded-production-20261209.md)

已核对云效正文的复现步骤、实际与预期结果，以及嵌入的三张原始截图。 [WLAX-1214 对应用例](../design-cases/quality-enhancement/cases.md#qenh-004) · [QENH-004-form.png](../../reports/qenh-004-defect-20261210/QENH-004-form.png) · [QENH-004-terminal.png](../../reports/qenh-004-defect-20261210/QENH-004-terminal.png) · [QENH-004-verify-terminal.png](../../reports/qenh-004-defect-20261210/QENH-004-verify-terminal.png) · [回读回执](../../reports/qenh-004-defect-20261210/verified.json)
