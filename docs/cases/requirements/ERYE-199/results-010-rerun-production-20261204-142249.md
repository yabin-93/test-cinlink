# ERYE199-010 视频重叠放置生产复测

2026-12-04 · CinLink 生产环境 · **通过**

把 B 拖入原视频轨 5 秒处后，应用新建视频轨，B 位于 5～15 秒，A 原轨和 0～10 秒源范围完整保留。刷新重开后结果一致。

## 本轮验收口径

采用已确认的 R6 占用规则。将新视频拖进已有片段的时段时，自动建立同类型轨，原片保留完整。现行 010 表格仍载有旧的同轨覆盖预期，历史判定见既有记录。 [R6 与历史口径说明](remote-design-history-before-merge-20261125.md#erye199-editor-existing-feature-gaps)

## 前置与操作

1. 在新测试项目的独立会话中建立可编辑工程，将 10 秒片段 A 完整保存为原轨 0～10 秒。
2. 在媒体面板登记另一段 10 秒视频 B，将媒体卡片拖进 A 所在视频轨的 5 秒处。
3. 对照 A/B 的素材来源、落轨、时间轴范围和源范围，刷新重开同一工程再次比对。

[A 原轨基线](../../../../reports/erye199-010-rerun-production-20261204-142249/010/baseline.png) · [B 登记后](../../../../reports/erye199-010-rerun-production-20261204-142249/010/media-registered.png) · [拖入前](../../../../reports/erye199-010-rerun-production-20261204-142249/010/before-drop.png) · [实际放置](../../../../reports/erye199-010-rerun-production-20261204-142249/010/actual-drop.png) · [刷新重开](../../../../reports/erye199-010-rerun-production-20261204-142249/010/reopened.png) · [落轨数据](../../../../reports/erye199-010-rerun-production-20261204-142249/010/placement.json) · [持久化对照](../../../../reports/erye199-010-rerun-production-20261204-142249/010/reopen-state.json) · [执行结果](../../../../reports/erye199-010-rerun-production-20261204-142249/010/outcome.json)

[生产会话](https://app.cinlink.ai/c/23e49030-e3c1-47ae-bf1f-8e7af15f3e1f)


当前 141 条用例为 77 通过、29 失败、12 阻塞、21 不适用、2 待执行。
