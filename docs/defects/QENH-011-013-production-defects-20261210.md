# QENH-011～013 生产复测缺陷

2026-12-10 在云效 cinlink-WEB 提交两条缺陷，回读为「🤔AI提缺陷」。两条新单分别关联对应的用例库条目及计划执行记录。 [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=684c6e7e3eeed7a19590cba16d) · [生产复测报告](../design-cases/quality-enhancement/results-001-018-guarded-production-20261209.md)

## QENH-011 和 QENH-012 · FWXC-1013

单独提交损坏 MP4 或同时提交正常 F20 时，界面都只显示「发送待确认」，缺少明确的换件提示或跳过坏附件的路径。 已关联 WLAX-1221、WLAX-1222。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5c8d661d6d1a9170be4c261941) · [QENH-011 生产会话](https://app.cinlink.ai/c/1116988b-2c32-4a1c-93d9-dc5eeaf60a64) · [QENH-012 生产会话](https://app.cinlink.ai/c/1945581d-d1e6-430b-8bf1-276dd075cdaf) · [历史缺陷 FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81)

正文已嵌入并回读核验 4 张原始截图。 [QENH-011-form.png](../../reports/qenh-011-013-defects-20261210/corrupt/QENH-011-form.png) · [QENH-011-terminal.png](../../reports/qenh-011-013-defects-20261210/corrupt/QENH-011-terminal.png) · [QENH-012-form.png](../../reports/qenh-011-013-defects-20261210/corrupt/QENH-012-form.png) · [QENH-012-terminal.png](../../reports/qenh-011-013-defects-20261210/corrupt/QENH-012-terminal.png) · [回读回执](../../reports/qenh-011-013-defects-20261210/corrupt/verified.json)

## QENH-013 · FWXC-1014

表单接收 TXT 并允许提交，处理界面只要求上传视频，缺少明确的格式不支持提示。 已关联 WLAX-1223。 [云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c96c454f43a742953137fb162b) · [QENH-013 生产会话](https://app.cinlink.ai/c/9cec4dd1-77d0-4f97-9d29-d291ca397f09) · [历史缺陷 FWXC-997](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50cfd6f3424910d505f183260e)

正文已嵌入并回读核验 2 张原始截图。 [QENH-013-form.png](../../reports/qenh-011-013-defects-20261210/format/QENH-013-form.png) · [QENH-013-terminal.png](../../reports/qenh-011-013-defects-20261210/format/QENH-013-terminal.png) · [回读回执](../../reports/qenh-011-013-defects-20261210/format/verified.json)
