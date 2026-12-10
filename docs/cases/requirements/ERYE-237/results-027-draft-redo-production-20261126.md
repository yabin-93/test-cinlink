# ERYE237-027 新草稿截断重做生产验证

2026-11-26，生产 app.cinlink.ai，有头 ego-browser，测试账号 yabinc18。执行版本 `2026-11-26-annotation-stage-boundaries-v2` 的 UI 主用例。固定自动化 PLAN。 [用例设计](cases.md#erye237-027)

**执行通过。** 复用授权的人像源图 V1 和同工程已保存的成品 V2，验证前记录两个版本的画布像素、保存列表及在途任务状态。用例开始时草稿为空，撤销与重做均不可用。

| 步骤 | 实际结果 |
|---|---|
| 在 V1 右上从 `(0.83,0.17)` 到 `(0.90,0.17)` 画第一笔红色 8 源像素线，再点击撤销 | 第一笔消失，画布像素恢复到原图，重做可用。 |
| 在同一草稿左上从 `(0.10,0.10)` 到 `(0.30,0.10)` 画第二笔红色 8 源像素线 | 草稿只有第二笔，第一笔没有恢复，旧重做立即禁用。 |
| 返回图片工具，在确认框放弃草稿。通过左侧历史先打开 V1，再打开 V2 | 两版均可打开，画布像素分别与各自基线完全一致。保存列表仍为 4 张，保存版本头未变，未新增生成任务。 |

会话 `5734cfc4-4e88-412c-96e0-e0c2cc858c42`。本轮范围为 UI 主用例，Agent 与 Technical 附加分支保持各自登记状态。 [旧版执行报告](results-current-ego-prod-20261125.md)

[撤销后重做可用](../../../../reports/erye237-027-draft-redo-prod-20261126/04-undo-redo-available.png) · [第二笔截断重做](../../../../reports/erye237-027-draft-redo-prod-20261126/05-second-stroke-redo-disabled.png) · [放弃确认](../../../../reports/erye237-027-draft-redo-prod-20261126/06-discard-confirmation.png) · [历史重开成品](../../../../reports/erye237-027-draft-redo-prod-20261126/08-v2-history-reopened.png) · [执行审计](../../../../reports/erye237-027-draft-redo-prod-20261126/result.json)
