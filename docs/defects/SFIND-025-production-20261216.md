# SFIND-025 · AI 素材搜索的关店决定原声被截断

2026-12-16 已提交至 cinlink-WEB，云效缺陷 [FWXC-1058](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7869f1c7640c504cd96b500439)。提交时状态为「🤔AI提缺陷」，负责人陈圣融，迭代「重构11-30」，优先级中，严重程度 3-一般。标签为「生产环境」及「首页模板类-生产」。

[生产测试报告](../design-cases/smart-find/results-001-100-production-20261216.md) · [用例状态](../design-cases/smart-find/execution-status-001-100-production-20261216.json) · [云效用例 WLAX-1186](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7a4f3da9d0346d56bea86936b4)

两次任务都完成了，文字给出完整的关店决定，但实播未播完“掉”字。复测卡片在 30:18.799 自动暂停。按同一区间回听原声，句尾同样不完整。仅将原片终点延至 30:19.600，即可听清“全关掉”。

| 轮次 | 卡片原片范围 | 正文截图 |
|---|---|---|
| [初测](https://app.cinlink.ai/c/71ac43d9-6e08-4597-8f6c-3d5830111c0c) | 30:12.400～30:18.800 | [SFIND-025-initial.png](../../reports/sfind-025-defect-20261216/SFIND-025-initial.png) |
| [复测](https://app.cinlink.ai/c/b452f7a5-788d-4a6f-a243-7a0fa9522f10) | 30:11.860～30:18.800 | [SFIND-025-retest.png](../../reports/sfind-025-defect-20261216/SFIND-025-retest.png) |

## 已核验的音频附件

- [A · 复测卡片实播](../../reports/sfind-025-defect-20261216/SFIND-025-A-preview.wav)
- [B · 相同区间的原声](../../reports/sfind-025-defect-20261216/SFIND-025-B-source-30m18s800.wav)
- [C · 终点延后 0.8 秒的原声对照](../../reports/sfind-025-defect-20261216/SFIND-025-C-source-30m19s600.wav)

[正文存档](../../reports/sfind-025-defect-20261216/description.md) · [同步回执](../../reports/sfind-025-defect-20261216/defect-sync.json) · [复测核验](../../reports/sfind-001-100-production-20261216/025r1-validation.json)

已核对两次会话、正文中的两张原始截图及五个附件的文件名、标识和大小。云效测试计划状态未变更。
