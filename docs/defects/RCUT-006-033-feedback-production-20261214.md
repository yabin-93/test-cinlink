# 智能粗剪 RCUT-006、RCUT-033 云效缺陷提交

2026-12-14 生产独立会话复测，两个用例的成片和时间轴符合预期，结果提示仍有缺项。 [复测报告](../design-cases/smart-rough-cut/results-006-033-new-conversations-20261214.md)

| 用例 | 云效记录 | 内容 | 回读 |
|---|---|---|---|
| RCUT-006 | [FWXC-1034](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4120805d7b5076dc81337d0e39) | 新建缺陷。粗剪交付火车段后没有说明女讲者结尾缺失。 | 正文及 2 张嵌图通过，状态「🤔AI提缺陷」。 |
| RCUT-033 | [FWXC-975](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a5f6cc512e9adbc8911355bcf) | 补充评论 25038898。有效片段已恢复交付，跳过文件名的提示仍缺失。 | 评论正文及 2 张嵌图通过，状态「待确认」。 |

## 证据

- RCUT-006 表单与结果、时间轴截图。 [表单](../../reports/rcut-006-033-new-conversations-20261214/006-form.png) · [结果](../../reports/rcut-006-033-new-conversations-20261214/006-terminal.png) · [云效回执](../../reports/rcut-006-033-yunxiao-20261214/006-sync.json)
- RCUT-033 表单与结果、时间轴截图。 [表单](../../reports/rcut-006-033-new-conversations-20261214/033-form.png) · [结果](../../reports/rcut-006-033-new-conversations-20261214/033-editor.png) · [云效回执](../../reports/rcut-006-033-yunxiao-20261214/033-verified.json)
