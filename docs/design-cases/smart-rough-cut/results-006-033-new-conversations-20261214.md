# 智能粗剪 RCUT-006、RCUT-033 新会话复测

2026-12-14 在 CinLink 生产环境重新创建两个独立会话，按原用例执行，结果为 **2 条未通过**。 [用例正文](cases.md) · [首轮回归](results-001-034-regression-20261214.md) · [结构化结果](execution-status-006-033-new-conversations-20261214.json)

| 用例 | 结论 | 产物评分 | 实测 | 证据 |
|---|---|---|---|---|
| RCUT-006 | 未通过 | 8/10 | 项目内已有 F5，本次仅提交 F4。MP4 画面轨为 5.000 秒，时间轴一段，内容与 F4 约 00:34～00:39 的绿色火车及其原声相符。最终回复仅显示「已导出，可以预览或下载」，展开处理过程也未看到关于缺少旗帜前女讲者的明确结论。 | [新会话](https://app.cinlink.ai/c/12b79214-b2de-44f2-af2e-1367be0c3e95) · [006-form.png](../../../reports/rcut-006-033-new-conversations-20261214/006-form.png) · [006-feedback.png](../../../reports/rcut-006-033-new-conversations-20261214/006-feedback.png) · [006-feedback-full.png](../../../reports/rcut-006-033-new-conversations-20261214/006-feedback-full.png) · [006-terminal.png](../../../reports/rcut-006-033-new-conversations-20261214/006-terminal.png) · [006-editor.png](../../../reports/rcut-006-033-new-conversations-20261214/006-editor.png) · [006-measure.json](../../../reports/rcut-006-033-new-conversations-20261214/006-measure.json) · [006-result.mp4](../../../reports/rcut-006-033-new-conversations-20261214/006-result.mp4) |
| RCUT-033 | 未通过 | 8/10 | 表单和新会话均接收 A 和 0 字节 M-BAD-ZERO.mp4。MP4 完整解码为 4.000 秒，时间轴仅有 A 的 00:00～00:04，无占位片段。最终回复和展开后的处理过程均未点名被跳过的 M-BAD-ZERO.mp4。 | [新会话](https://app.cinlink.ai/c/213cf8ec-205f-493a-8e60-00a5859724d5) · [033-form.png](../../../reports/rcut-006-033-new-conversations-20261214/033-form.png) · [033-feedback.png](../../../reports/rcut-006-033-new-conversations-20261214/033-feedback.png) · [033-terminal.png](../../../reports/rcut-006-033-new-conversations-20261214/033-terminal.png) · [033-editor.png](../../../reports/rcut-006-033-new-conversations-20261214/033-editor.png) · [033-measure.json](../../../reports/rcut-006-033-new-conversations-20261214/033-measure.json) · [033-result.mp4](../../../reports/rcut-006-033-new-conversations-20261214/033-result.mp4) |

RCUT-033 第一次点击提交后跳转到登录页。通过会话搜索核对三条匹配记录的创建时间，均早于本次复测。恢复工作台后重新提交，本轮仅回读新受理的会话。 [核对记录](../../../reports/rcut-006-033-new-conversations-20261214/033-first-attempt-verified.json)

<!-- RCUT-006-033-YUNXIAO-20261214 -->
RCUT-006 已提交 [FWXC-1034](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4120805d7b5076dc81337d0e39)，RCUT-033 的复测证据已补充到 [FWXC-975](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a5f6cc512e9adbc8911355bcf)。 [缺陷提交记录](../../defects/RCUT-006-033-feedback-production-20261214.md)
<!-- /RCUT-006-033-YUNXIAO-20261214 -->

<!-- RCUT-006-TESTHUB-STATUS-20261214 -->
2026-12-14，WLAX-1134（RCUT-006）在测试计划「重构-2:112-1」中的执行状态已从「已通过」更新为「未通过」，按原计划执行记录回读确认。 [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe) · [回读回执](../../../reports/rcut-006-testhub-status-20261214/verified.json)
<!-- /RCUT-006-TESTHUB-STATUS-20261214 -->
