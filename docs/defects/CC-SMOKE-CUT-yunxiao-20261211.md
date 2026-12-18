# CC 去口水词缺陷提交

2026-12-11 在 `cinlink.cc-web` 项目分别提交两条缺陷。已用 OpenAPI 回读两条状态为「🤔AI提缺陷」，并在指定缺陷视图中找到两项。 [指定视图](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#viewIdentifier=1dedc5afd44979211cad516f) · [原执行报告](../design-cases/cc-main-workflows/results-cut-rerun-20261211.md) · [提交回读](../../reports/cc-cut-rerun-20261211/yunxiao/submission-verified.json)

| 缺陷 | 问题 | 验证附件 |
| --- | --- | --- |
| [OLEF-194](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=6bc450bef1287d405967e8d464) | 6 处口水词开头分别残留 48、63、33、65、34 和 70 毫秒 | 三张真实截图、原片、成片、逐处波形和用例步骤，共 7 个附件 |
| [OLEF-195](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=dffaa76da197a25f9963c41c02) | Studio 有可下载 MP4，会话卡片仍显示「等待渲染结果」 | 三张真实截图、原片、成片、逐处波形、用例步骤和末态回读，共 8 个附件 |

两条正文均嵌入了本次真实截图。`CC-SMOKE-CUT` 用例编号写入两条正文，测试定义 `CC-SMOKE-CUT.md` 已作为附件上传。当前配置的令牌读取 Testhub 用例及工作项关联列表均返回 HTTP 403，正式关联待补。没有将其他场景的用例代作关联。
