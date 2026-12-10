# FWXC-570 生产回归｜2026-12-09

按原缺陷验收。历史编号 ERYE196-019 指复制视频及关联字幕配音，现行同号用例为正常与损坏视频导入对照。本次操作范围为 FWXC-570 原单。 [云效原单](https://devops.aliyun.com/projex/bug/FWXC-570) · [原场景](ERYE196-019-copy-linked-prod-20261113.md) · [历史用例定义](../cases/requirements/ERYE-196/retired-cases-001-165-20261127.md#erye196-019)

使用生产有头 Google Chrome，账号 `yabinc92`，测试项目 `402a2ea6-080c-4b90-b37a-bd66361a4dfb`。新建独立会话后上传 20 秒原片、49 条 SRT 和独立 BGM。原片与历史素材 SHA-256 一致，1280×720、30 fps，音视频完整解码成功。 [生产会话](https://app.cinlink.ai/c/69a24b1f-cc18-40b7-9dbb-045bf640df2d) · [输入指纹](../../reports/fwxc-570-production-20261209-135536/input-sha256.txt) · [解码日志](../../reports/fwxc-570-production-20261209-135536/video-source-decode.log)

本轮只提交一次工程准备，提示词包含原六段英文台词及起止。页面显示原片和背景音乐均在 0～20 秒，配音分别位于 0.16～4.20、5.00～7.68、8.60～12.48、12.52～16.52、16.56～17.08、17.96～19.96 秒。应用报告已导入 49 条原文，时间线实际呈现 8 个可选字幕块。配音生成与入轨完成后，应用明确报告六段未与源视频建立关联。待确认表单选择「必须完成源视频关联」，在原准备任务内继续。 [准备指令](../../reports/fwxc-570-production-20261209-135536/prepare-prompt.txt) · [前置与补槽](../../reports/fwxc-570-production-20261209-135536/prepare-clarification.jpg)

## 实测结论

**原验收 Blocked，阻塞在配音与源视频的关联。** 前置任务 356 秒后要求确认，选择「必须完成源视频关联」后 63 秒结束。应用确认保留现有工程，仍无法建立关联。原生时间线上可多选视频和配音，所检查的工具栏和配音片段菜单未提供建立该关联的操作。刷新并从会话的「视频编辑器」重开，0～20 秒原片、独立 BGM、8 个显示字幕块和六段可编辑配音均保持。块内 49 条原文及对应时码逐条与输入 SRT 一致。 [补槽终态](../../reports/fwxc-570-production-20261209-135536/prepare-terminal.txt) · [字幕比对](../../reports/fwxc-570-production-20261209-135536/subtitle-match.json) · [配音面板](../../reports/fwxc-570-production-20261209-135536/dubbing-panel.jpg) · [原生多选](../../reports/fwxc-570-production-20261209-135536/native-multiselect.jpg) · [刷新重开](../../reports/fwxc-570-production-20261209-135536/reopened-baseline.jpg)

正式复制时须选中唯一 0～20 秒源视频，沿原指令追加到 20～40 秒，并验证关联字幕和配音可独立编辑、独立 BGM 仍在原处。因真实关联前置缺失，正式复制提交 0 次。20～40 秒副本、修改副本字幕的隔离性，以及需相同关联基线的两条扩散均未执行。 [准备好的复制指令](../../reports/fwxc-570-production-20261209-135536/copy-original-prompt.txt)

云效在执行前、结束后均回读为「已修复」，状态写入 0 次。历史用例的固定自动化为 PLAN。 [独立执行状态](../cases/requirements/ERYE-196/execution-status-fwxc-570-production-20261209.json)
