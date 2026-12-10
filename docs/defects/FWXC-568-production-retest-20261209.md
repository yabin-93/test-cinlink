# FWXC-568 生产重测｜2026-12-09

**按现行口径复核通过。** 六段独立配音按时间线与波纹删除同步，49 条字幕减为 38 条，配音从六段变为五段。工程为 15 秒，刷新重开和实际成片验收均通过。本次复核沿用已有生产实测证据。 [现行用例](../cases/requirements/ERYE-196/case-fwxc-568-ripple-delete.md)

历史用例 ERYE196-017 检查 5～10 秒中段波纹删除后的关联同步。按 FWXC-568 原单执行。使用生产有头 Google Chrome、账号 `yabinc92`、专用测试项目 `402a2ea6-080c-4b90-b37a-bd66361a4dfb` 下的新会话。开始前官方 OpenAPI 回读为陈亚宾创建、状态「已修复」。 [云效原单](https://devops.aliyun.com/projex/bug/FWXC-568) · [原缺陷](ERYE196-017-ripple-sync-prod-20261113.md) · [新会话](https://app.cinlink.ai/c/4d9595a4-8b8d-42ae-857f-f28fd47ebc90)

沿用历史同字节 20 秒原视频和原 BGM，上传 49 条原文 SRT。准备请求一次，目标是原片、原声、BGM 在 5 秒及 10 秒切开，并保留 49 条原文与六段真实英文配音，以便执行原删除指令。 [素材指纹](../../reports/fwxc-568-production-20261209-141529/input-sha256.txt) · [准备指令](../../reports/fwxc-568-production-20261209-141529/prepare-prompt.txt) · [原删除指令](../../reports/fwxc-568-production-20261209-141529/original-prompt.txt)

## 原场景前置

准备任务 369 秒完成到确认点。应用说明六段配音已生成并可分别编辑，仍未建立与源视频的关联。选择「保留关联要求，暂不以当前工程作为完成结果」，45 秒后任务结束，保留 20 秒三段保存稿。页面显示视频、原声和 BGM 均按原预期切为三段，六段配音起止符合准备指令，49 条原文和词级时间逐条与输入 SRT 一致。按当时的绑定规则，准备阶段曾判为 Blocked。 [前置澄清](../../reports/fwxc-568-production-20261209-141529/prepare-clarification.jpg) · [保存稿](../../reports/fwxc-568-production-20261209-141529/prepare-terminal.jpg) · [字幕比对](../../reports/fwxc-568-production-20261209-141529/before-subtitle-match.json)

## 5～10 秒波纹删除实测

在本轮三段保存稿中只选中 5.00～10.00 秒视频中段。提交前官方再次回读「已修复」。按原文提交一次「删除这个5～10秒片段，采用波纹删除，后续片段前移5秒，关联内容同步」。本次实测使用六段独立可编辑配音。 [唯一选中与草稿](../../reports/fwxc-568-production-20261209-141529/delete-draft.jpg) · [受理回读](../../reports/fwxc-568-production-20261209-141529/delete-accepted.txt)

**按现行用例通过。** 删除 87 秒完成，刷新并重开同一工程后保留 15.00 秒结果。视频（含原声波形）和 BGM 均由三段变为 0～5、5～15 秒。以下是各轨实测：

| 核对项 | 刷新后的实测 |
| --- | --- |
| 原文字幕 | 49 → 38 条。前段 12 条保持，删除区内 11 条移除，后段 25 条全部前移 5 秒。跨 10 秒切点的 `opinions` 从 9.66～10.16 秒裁到并前移至 5.00～5.16 秒。38 条保留文字及词级时码逐条匹配。 |
| 六段配音 | 6 → 5 段。0.16～4.20 秒段保持，5.00～7.68 秒段移除，跨切点的 8.60～12.48 秒段只保留切点后范围并移至 5.00～7.48 秒。其余三段前移至 7.52～11.52、11.56～12.08、12.96～14.96 秒。 |
| 实际导出 | 720P/30fps H.264 + AAC。视频流 450 帧、15.00 秒，MP4 容器时长 15.04 秒；完整音视频解码退出码 0，AAC 有非静音混音。接缝前输出 4.80 秒对应原 4.80 秒，接缝后输出 5.20、13.10 秒分别对应原 10.20、18.10 秒。实片抽帧显示对应后段字幕。 |

[任务终态](../../reports/fwxc-568-production-20261209-141529/delete-terminal.txt) · [刷新截图](../../reports/fwxc-568-production-20261209-141529/delete-after-refresh.jpg) · [轨道核验](../../reports/fwxc-568-production-20261209-141529/track-ripple-audit.json) · [词级比对](../../reports/fwxc-568-production-20261209-141529/after-subtitle-match.json) · [实际 MP4](../../reports/fwxc-568-production-20261209-141529/actual-ripple-15s.mp4) · [解码日志](../../reports/fwxc-568-production-20261209-141529/actual-ripple-decode.log) · [源帧映射](../../reports/fwxc-568-production-20261209-141529/source-frame-mapping.json) · [接缝后抽帧](../../reports/fwxc-568-production-20261209-141529/after-join.png)

用户确认以六段独立配音的实际时码和裁切为准。原现象「字幕和配音留在原时段」未复现，生产实测已覆盖现行原验收。另一独立扩散及人工音质听审未执行。此前绑定前置的阻塞保留为旧口径记录。固定自动化为 PLAN。 [执行状态](../cases/requirements/ERYE-196/execution-status-fwxc-568-production-20261209.json)

云效已通过官方 OpenAPI 从「已修复」更新为「✅AI通过」并回读确认。 [状态回执](../../reports/fwxc-568-production-20261209-141529/cloud/reviewed-status/receipt.json)
