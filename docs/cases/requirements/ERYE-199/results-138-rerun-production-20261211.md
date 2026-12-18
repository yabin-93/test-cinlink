# ERYE199-138 生产复测

2026-12-11，使用既有独立翻译配音测试工程及已登记的橙色视频素材 Q 执行。Q 和 Q2 是同一 4 秒素材的两个片段实例。**用例未通过**，复现了重叠拖放后固定片段换轨。 [测试会话](https://app.cinlink.ai/c/448ecd79-af3e-4a92-850c-1135e98a398d) · [用例定义](cases.md#erye199-138) · [云效用例 WLAX-1102](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=336515c1de034a273a7691a7d6) · [结构化结果](execution-status-138-rerun-production-20261211.json)

| 核验项 | 实际结果 |
| --- | --- |
| 拖放前 | Q 在目标轨的 8–12 秒，Q2 在另一条视频轨的 14–18 秒，视频轨共 3 条。 |
| 拖放后 | Q2 移到 10–14 秒并占用 Q 的原轨。Q 的范围仍是 8–12 秒，片段被移到新建轨。Q2 原轨移除，视频轨总数仍为 3 条。 |
| 两个源实例 | Q、Q2 各保留一个，源范围均为 0–4 秒。主视频、关联 BGM、其他声音及字幕保留。 |
| 撤销、重做和重开 | 撤销恢复 Q 与 Q2 的起止位置及原轨。重做及保存重开都保留本次错误落轨。 |

预期 Q 留在原轨道的 8–12 秒，Q2 到 10–14 秒并放入新建视频轨。按用例预期此次放置后视频轨应从 3 条增至 4 条。

[拖放前](../../../../reports/erye199-138-rerun-production-20261211/before-editor.png) · [拖向目标轨](../../../../reports/erye199-138-rerun-production-20261211/drag-onto-Q-drag-editor.png) · [释放后](../../../../reports/erye199-138-rerun-production-20261211/after-drop-editor.png) · [撤销后](../../../../reports/erye199-138-rerun-production-20261211/after-undo-editor.png) · [重做后](../../../../reports/erye199-138-rerun-production-20261211/after-redo-editor.png) · [保存重开](../../../../reports/erye199-138-rerun-production-20261211/after-reopen-editor.png)

为查看重叠区域的橙色视频，预览核验时临时隐藏覆盖在上方的主视频。时间轴 9.2 秒只呈现 Q 的源 1.2 秒，10.8 秒两实例的源时间分别为 2.8 秒和 0.8 秒，13.2 秒只呈现 Q2 的源 3.2 秒。两实例均可预览。结束后已恢复主视频可见性和 Q、Q2 的原轨与起止，刷新确认。 [单独预览 Q](../../../../reports/erye199-138-rerun-production-20261211/isolated-Q-editor.png) · [重叠处预览](../../../../reports/erye199-138-rerun-production-20261211/isolated-overlap-editor.png) · [单独预览 Q2](../../../../reports/erye199-138-rerun-production-20261211/isolated-Q2-editor.png) · [复位回读](../../../../reports/erye199-138-rerun-production-20261211/preview-fixture-reopened-editor.png)
