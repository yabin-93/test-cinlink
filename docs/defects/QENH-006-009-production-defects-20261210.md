# QENH-006 和 QENH-009 生产复测缺陷

2026-12-10 在云效 cinlink-WEB 提交两条缺陷。两条新单均关联原用例和「重构-2:112-1」对应执行记录，云效回读为「🤔AI提缺陷」。 [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=684c6e7e3eeed7a19590cba16d) · [生产复测报告](../design-cases/quality-enhancement/results-001-018-guarded-production-20261209.md)

## QENH-006 · FWXC-1011

画质增强设置为宽高各放大两倍后，系统提示无法减轻压缩色块。选择保留原要求后，应用保留工程并明确未导出 MP4。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7f590bd88c1a62f25c9a252a5e) · [生产会话](https://app.cinlink.ai/c/06d4d2c1-7003-4236-ab36-177eed59ea9f) · [历史缺陷 FWXC-996](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c91af05dc6e953d1d94930d756)

已关联 WLAX-1216。正文嵌入和回读均核对了三张原始截图。 [QENH-006-form.png](../../reports/qenh-006-009-defects-20261210/006/QENH-006-form.png) · [QENH-006-preserve-requirement.png](../../reports/qenh-006-009-defects-20261210/006/QENH-006-preserve-requirement.png) · [QENH-006-terminal.png](../../reports/qenh-006-009-defects-20261210/006/QENH-006-terminal.png) · [回读回执](../../reports/qenh-006-009-defects-20261210/006/verified.json)

## QENH-009 · FWXC-1012

首页画质增强快捷入口受理后完成两倍超分及画面预检。MP4 导出在 9% 超时，耗时 601.2 秒。原会话回查无可下载成片。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2e7b431c402ab57cd9022999b) · [生产会话](https://app.cinlink.ai/c/b7f91792-f17f-4941-8be8-c0def0176db4) · [历史缺陷 FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a)

已关联 WLAX-1219。正文嵌入和回读均核对了三张原始截图。 [QENH-009-form.png](../../reports/qenh-006-009-defects-20261210/009/QENH-009-form.png) · [QENH-009-terminal.png](../../reports/qenh-006-009-defects-20261210/009/QENH-009-terminal.png) · [QENH-009-verify-terminal.png](../../reports/qenh-006-009-defects-20261210/009/QENH-009-verify-terminal.png) · [回读回执](../../reports/qenh-006-009-defects-20261210/009/verified.json)
