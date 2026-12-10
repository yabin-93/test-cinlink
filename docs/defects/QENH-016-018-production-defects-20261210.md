# QENH-016～018 生产复测缺陷

2026-12-10 在云效 cinlink-WEB 提交两条缺陷，回读为「🤔AI提缺陷」。两条新单均已关联对应的用例与计划执行记录。 [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=684c6e7e3eeed7a19590cba16d) · [生产复测报告](../design-cases/quality-enhancement/results-001-018-guarded-production-20261209.md)

## QENH-016 · FWXC-1015

项目内仅选择 F20 后，MP4 导出在 9% 超时，耗时 600.2 秒。回查未交付成片。项目原有 9s.mp4 仍可播放。 已关联 WLAX-1226。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=611073e18beafcd4523667e312) · [016 生产会话](https://app.cinlink.ai/c/0aa38405-40ea-4610-a704-d3780c6614da) · [历史缺陷 FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a)

正文已嵌入并回读 4 张现场原始截图。 [QENH-016-project-membership.png](../../reports/qenh-016-018-defects-20261210/project-export/QENH-016-project-membership.png) · [QENH-016-form.png](../../reports/qenh-016-018-defects-20261210/project-export/QENH-016-form.png) · [QENH-016-terminal.png](../../reports/qenh-016-018-defects-20261210/project-export/QENH-016-terminal.png) · [QENH-016-verify-terminal.png](../../reports/qenh-016-018-defects-20261210/project-export/QENH-016-verify-terminal.png) · [回读回执](../../reports/qenh-016-018-defects-20261210/project-export/verified.json)

## QENH-017 和 QENH-018 · FWXC-1016

截断 PNG 或同会话新增截断 MP4 后，页面只显示「发送待确认」，未提供具体损坏提示。换有效图后恢复出图，既有视频成片仍可播放并重下。 已关联 WLAX-1227、WLAX-1228。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7d74063468d6f21f604e0195bf) · [017-A 生产会话](https://app.cinlink.ai/c/5a933de3-3fd2-431c-894f-c282df6c774c) · [017-B 生产会话](https://app.cinlink.ai/c/7e7ba71a-4eb3-4d64-81d8-ce39b6d975be) · [018 生产会话](https://app.cinlink.ai/c/505d94cc-ab33-4e23-b2ac-95dda77a5cd6) · [历史缺陷 FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81) · [历史缺陷 FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a)

正文已嵌入并回读 5 张现场原始截图。 [QENH-017-A-form.png](../../reports/qenh-016-018-defects-20261210/invalid-media/QENH-017-A-form.png) · [QENH-017-A-terminal.png](../../reports/qenh-016-018-defects-20261210/invalid-media/QENH-017-A-terminal.png) · [QENH-017-B-terminal.png](../../reports/qenh-016-018-defects-20261210/invalid-media/QENH-017-B-terminal.png) · [QENH-018-terminal.png](../../reports/qenh-016-018-defects-20261210/invalid-media/QENH-018-terminal.png) · [QENH-018-after-artifact-1-playing.png](../../reports/qenh-016-018-defects-20261210/invalid-media/QENH-018-after-artifact-1-playing.png) · [回读回执](../../reports/qenh-016-018-defects-20261210/invalid-media/verified.json)
