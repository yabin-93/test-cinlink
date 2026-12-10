# 风格复刻 STYLE-016～018 缺陷提交记录

2026-12-09，在云效 cinlink-WEB 提交 3 条生产缺陷。逐条回读确认状态为「🤔AI提缺陷」，负责人为陈圣融，正文嵌入的 8 张原始截图及全部 10 个附件均已核验。三条缺陷均关联了用例库条目和「重构-2:112-1」中的未通过执行记录。
[云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6db5295763c541e14fbd3433f9) · [生产实测报告](../design-cases/style-replication/results-016-021-production-20261209.md) · [关联回读记录](../../reports/style-replication-016-018-defects-20261209/verified.json)

| 用例 | 云效案例 | 云效缺陷 | 失败证据 |
|---|---|---|---|
| STYLE-016 | [WLAX-1205](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d13dcda8d5a828515003dc4ddf) | [FWXC-978](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e2ab0e1b630d33954c3b735b13) | [016-form.png](../../reports/style-replication-016-018-defects-20261209/STYLE-016/016-form.png) · [016-terminal.png](../../reports/style-replication-016-018-defects-20261209/STYLE-016/016-terminal.png) |
| STYLE-017 | [WLAX-1206](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e37cc88fbd90535e5beddbd355) | [FWXC-979](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9f6b0741fa23836f7c7cfdfc82) | [017-before-remove.png](../../reports/style-replication-016-018-defects-20261209/STYLE-017/017-before-remove.png) · [017-form.png](../../reports/style-replication-016-018-defects-20261209/STYLE-017/017-form.png) · [017-terminal.png](../../reports/style-replication-016-018-defects-20261209/STYLE-017/017-terminal.png) |
| STYLE-018 | [WLAX-1207](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/50d57ff90af49423d1a9f1736c) | [FWXC-980](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=931d6e5fd19e56b19d3bf45ebf) | [018-scrolled-form.png](../../reports/style-replication-016-018-defects-20261209/STYLE-018/018-scrolled-form.png) · [018-terminal.png](../../reports/style-replication-016-018-defects-20261209/STYLE-018/018-terminal.png) · [018-retry-final.png](../../reports/style-replication-016-018-defects-20261209/STYLE-018/018-retry-final.png) |

STYLE-017 覆盖已选参考后主动移除的步骤，回复已能明确补传参考。STYLE-018 覆盖风格复刻参考槽的非空损坏文件。相邻场景记录在 FWXC-969 和 FWXC-977，当前缺陷正文分别注明了触发条件。
