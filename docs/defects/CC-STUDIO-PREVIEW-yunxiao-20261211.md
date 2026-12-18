# CC Studio 视频预览缺陷提交

2026-12-11 在 `cinlink.cc-web` 指定视图提交 3 条缺陷。逐条回读了功能入口、复现步骤、状态及附件；状态均是「🤔AI提缺陷」。 [缺陷视图](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#viewIdentifier=1dedc5afd44979211cad516f) · [云效回执](../../reports/cc-ai-video-preview-20261211/yunxiao/submission-verified.json) · [测试报告](../design-cases/cc-main-workflows/results-ai-video-preview-20261211.md)

| 云效缺陷 | 本地用例 | 现象 | 功能入口 | 已回读证据 |
| --- | --- | --- | --- | --- |
| [OLEF-197](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=baa16f80165a891802714af9b7) | P06 | 全屏按钮不生效 | AI 生视频或画质增强 → 成片会话 → Studio → Preview → Enter fullscreen | 2 张正文图，6 个附件 |
| [OLEF-198](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=75ba2d88148c0cc1133fc1ba58) | P09 | 倒放、停止后按空格偶发卡住 | AI 生视频或画质增强 → 成片会话 → Studio → Preview → J、K、空格 | 2 张正文图，8 个附件 |
| [OLEF-199](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=d8012fad6b56bceb243935cff4) | P10 | 音量浮层遮挡播放 | 画质增强 → 有声成片会话 → Studio → Preview → 悬停音量图标 | 1 张正文图，5 个附件 |

P09 原测试在蓝球和有声增强素材上均出现播放位置停滞；补测也出现正常播放，云效描述按间歇问题记录。主样本、对照样本、截图和时间读数均归档至对应工作项。
