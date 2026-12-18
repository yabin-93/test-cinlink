# ERYE199-138 新会话复测

2026-12-11，CinLink 生产环境，新建翻译配音会话并保存独立工程。复用 F20 原片、独立音频 D 和两个橙色视频片段实例。工程生成时另有一段约 0.4 秒的片尾图片，位于目标区间之外。 [新测试会话](https://app.cinlink.ai/c/e5af63a8-68c2-4413-acb6-e1754a259ab5) · [用例定义](cases.md#erye199-138) · [云效用例 WLAX-1102](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=336515c1de034a273a7691a7d6) · [结构化证据](execution-status-138-repeat-new-conversation-production-20261211.json)

用户确认轨道允许移动。本轮按现行用例，核对经过重叠拖放后由哪个片段占用新轨，以及视频轨道总数。 **按现行用例，复测未通过。**

| 项目 | 实测 |
| --- | --- |
| 基线 | Q 在原目标轨 8–12 秒，Q2 另轨 14–18 秒，共 3 条视频轨。 |
| 重叠拖放 | 将 Q2 落在 Q 所在轨的 10 秒位置。Q2 进入 Q 原轨，时间为 10–14 秒。 |
| 轨道归属与顺序 | Q 的 8–12 秒完整保留，归属变为新轨。Q2 原轨被移除，视频轨仍为 3 条，保留下来的轨道相对顺序一致。 |
| 其他内容 | Q/Q2 各保留一个实例，源范围均为 0–4 秒。主视频、关联 BGM、字幕、其他音频及片尾图片保持。 |
| 历史与持久化 | 撤销恢复基线，重做和保存重开保留实测落轨结果。 |

现行用例要求 Q2 放至新轨，Q 留在原轨，视频轨从 3 条增至 4 条。整轨拖动对照尝试两次均未观察到轨道换序，未据此判定整轨功能。重叠拖放的判断依据为拖放前后轨道标识与片段归属。

[拖放前](../../../../reports/erye199-138-repeat-production-20261211/before-editor.png) · [拖放后](../../../../reports/erye199-138-repeat-production-20261211/after-drop-editor.png) · [撤销](../../../../reports/erye199-138-repeat-production-20261211/after-undo-editor.png) · [重做](../../../../reports/erye199-138-repeat-production-20261211/after-redo-editor.png) · [保存重开](../../../../reports/erye199-138-repeat-production-20261211/after-reopen-editor.png)

预览时临时隐藏主视频，在 9.2 秒可单独查看 Q，10.8 秒可读取两个实例的源位置，13.2 秒可单独查看 Q2。操作结束后已恢复主视频可见性和 Q/Q2 的基线并重开确认。 [预览 Q](../../../../reports/erye199-138-repeat-production-20261211/isolated-Q-editor.png) · [重叠区](../../../../reports/erye199-138-repeat-production-20261211/isolated-overlap-editor.png) · [预览 Q2](../../../../reports/erye199-138-repeat-production-20261211/isolated-Q2-editor.png) · [复位回读](../../../../reports/erye199-138-repeat-production-20261211/fixture-reopened-editor.png)

## 云效同步

已把本轮复测结果作为评论 24986920 补充到 FWXC-833，拖放前、释放后、撤销和保存重开共 4 张截图已嵌入评论并回读确认。测试计划「重构-2:112-1」的 WLAX-1102 已关联该缺陷，云效回读确认关联缺陷数为 1。 [缺陷 FWXC-833](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d028ad54f78bf0030e155a6fd) · [用例 WLAX-1102](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=336515c1de034a273a7691a7d6)
