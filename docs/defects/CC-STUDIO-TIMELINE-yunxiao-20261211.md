# CC Studio 时间轴缺陷提交

2026-12-11 将 6 项未通过整理为 4 条缺陷提交至 `cinlink.cc-web`，状态均为「🤔AI提缺陷」。已回读指定视图、功能入口、复现步骤、7 张正文嵌图和 22 个附件。 [缺陷视图](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#viewIdentifier=1dedc5afd44979211cad516f) · [云效回执](../../reports/cc-studio-timeline-20261211/yunxiao/submission-verified.json) · [测试报告](../design-cases/cc-main-workflows/results-studio-timeline-20261211.md)

| 云效缺陷 | 本地用例 | 现象 | 功能入口 | 已回读证据 |
| --- | --- | --- | --- | --- |
| [OLEF-200](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=dbfe78a7d0274ba478c0d60c4b) | T01 | 同一条 AI 生成视频重复占用两条轨道 | AI 生视频 → 生成结果会话 → Studio → Timeline | 1 张正文图，3 个附件 |
| [OLEF-201](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=0d58288f764ea7bb80c9c85b58) | T05、T09、T10 | 分割、粘贴和制作副本提示成功后当前时间轴未更新 | 新建会话 → 上传视频 → Studio → Timeline | 3 张正文图，8 个附件 |
| [OLEF-202](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=2b7e26774cbce0fc7b77a06d16) | T06 | 编辑后撤销不可用，删除后按 ⌘Z 未恢复片段 | 新建会话 → 上传视频 → Studio → Timeline | 2 张正文图，6 个附件 |
| [OLEF-203](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=d5d1788e0ce45c3ccb431f3cbe) | T14 | 重开工程后片段可见，时间轴无法继续编辑 | 最近会话 → 重开已编辑工程 → Studio → Timeline | 1 张正文图，5 个附件 |

T05、T09、T10 基于同一工程的操作成功提示与实时轨道未更新合并提交。撤销问题在独立删除对照工程也复现，重开后无法操作在前一已编辑工程上复现。
