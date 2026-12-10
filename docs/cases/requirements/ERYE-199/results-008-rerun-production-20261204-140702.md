# ERYE199-008 素材登记与放入生产复测

2026-12-04 · **通过** · [新建生产测试项目](https://app.cinlink.ai/project/6853754f-3f36-4a4e-ac1f-da57d6c786e5/analysis)

## 前置与操作

1. 分别在三个独立会话使用 Agent 准备空白工程，通过工程列表明确选中对应工程。登记、拖入与撤销均在编辑器界面执行。
2. 各登记一种对应素材，等待素材卡片出现，确认时间轴仍为空。
3. 明确拖入时间轴，验证素材进入对应轨道。
4. 撤销此次放入，核对时间轴恢复空白且素材仍在库中，再刷新复核。

| 素材 | 结果 | 实测 | 证据 |
|---|---|---|---|
| 视频 | 通过 | 素材登记后时间轴保持空白；拖入的素材进入对应轨道。一次撤销只移除片段，登记卡片保留，重开同一工程后状态一致。 | [实测截图](../../../../reports/erye199-008-rerun-production-20261204-140702/video/reopened-settled.png) · [空白工程](../../../../reports/erye199-008-rerun-production-20261204-140702/video/blank-before.png) · [登记](../../../../reports/erye199-008-rerun-production-20261204-140702/video/registered.png) · [拖入](../../../../reports/erye199-008-rerun-production-20261204-140702/video/placed.png) · [撤销](../../../../reports/erye199-008-rerun-production-20261204-140702/video/undo.png) · [重开核验](../../../../reports/erye199-008-rerun-production-20261204-140702/video/reopened-settled.json) · [执行记录](../../../../reports/erye199-008-rerun-production-20261204-140702/video/outcome.json) · [会话](https://app.cinlink.ai/c/67d76bd8-0fd9-4aec-a9bd-2e7bbf9a7971) |
| 音频 | 通过 | 素材登记后时间轴保持空白；拖入的素材进入对应轨道。一次撤销只移除片段，登记卡片保留，重开同一工程后状态一致。 | [实测截图](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/reopened-settled.png) · [空白工程](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/blank-before.png) · [登记](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/registered.png) · [拖入](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/placed.png) · [撤销](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/undo.png) · [重开核验](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/reopened-settled.json) · [执行记录](../../../../reports/erye199-008-rerun-production-20261204-140702/audio/outcome.json) · [会话](https://app.cinlink.ai/c/004a717d-6a07-4841-94f3-5ee4ef5396f0) |
| 图片 | 通过 | 素材登记后时间轴保持空白；拖入的素材进入对应轨道。一次撤销只移除片段，登记卡片保留，重开同一工程后状态一致。 | [实测截图](../../../../reports/erye199-008-rerun-production-20261204-140702/image/reopened-settled.png) · [空白工程](../../../../reports/erye199-008-rerun-production-20261204-140702/image/blank-before.png) · [登记](../../../../reports/erye199-008-rerun-production-20261204-140702/image/registered.png) · [拖入](../../../../reports/erye199-008-rerun-production-20261204-140702/image/placed.png) · [撤销](../../../../reports/erye199-008-rerun-production-20261204-140702/image/undo.png) · [重开核验](../../../../reports/erye199-008-rerun-production-20261204-140702/image/reopened-settled.json) · [执行记录](../../../../reports/erye199-008-rerun-production-20261204-140702/image/outcome.json) · [会话](https://app.cinlink.ai/c/88750e8d-24a3-4cd8-8fb2-1e000f473cd8) |

当前 141 条用例为 76 通过、30 失败、12 阻塞、21 不适用、2 待执行。
