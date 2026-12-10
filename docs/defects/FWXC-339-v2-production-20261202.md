# FWXC-339 v2 生产回归

2026-12-02，北京时间。使用有头 Google Chrome、生产账号 `yabinc92`，新建专用项目「FWXC-339 v2 生产回归 20261202」和独立会话。本轮按优化后的 v2 验收，固定自动化为 PLAN。

## 主场景 · 通过

使用带内嵌控制音频的 A20、两份 SRT 和独立 BGM。原生逐句生成 Welcome 和 Second caption，清理准备阶段留下的两段合成残片。裁前两段均能单独选中，显示真实波形，音量 100%。保存后刷新重开，基线保持。

完整 v2 指令在当前保存稿发送一次，42 秒结束。原报批量编辑缺少 `commands` 的错误未复现。刷新后，以下轨道和时码均保持。

| 检查项 | 裁前 | 裁后 |
| --- | --- | --- |
| 视频与内嵌原声 | 源和时间线均 0～20 秒 | 源 2～20 秒，时间线 0～18 秒，原声音量 100% |
| Welcome／欢迎 | 4～6 秒 | 2～4 秒 |
| Second caption／第二条字幕 | 10～12 秒 | 8～10 秒 |
| Welcome 配音 | 4.00～4.65 秒 | 2.00～2.65 秒，音量 100% |
| Second caption 配音 | 10.00～11.07 秒 | 8.00～9.07 秒，音量 100% |
| 固定 BGM | 0～20 秒，音量 100% | 同一轨、同一范围和音量，工程仍为 20 秒 |

从编辑器实际下载裁前、裁后的 1080P MP4。裁后文件为 1920×1080、20.031 秒、600 帧，音视频完整解码。8 个采样画面都对应源片时间加 2 秒。成片首秒与控制词 Keep 匹配，未检出 Intro 或 Remove 的匹配波形。裁前和裁后两段配音对齐后的相关系数为 0.999766 和 0.999358；裁后 18.5～19.5 秒仍与裁前固定 BGM 的 180 Hz 波形和音量一致。

[新版用例](../design-cases/multi-workflow/fwxc-339-ripple-trim.md) · [主场景新会话](https://app.cinlink.ai/c/2a77652f-11b7-4878-a6c6-2862dd9a5039)<br>
[裁前轨道](../../reports/fwxc-339-v2-production-20261202/baseline-editor-readback.json) · [裁后轨道](../../reports/fwxc-339-v2-production-20261202/trim-editor-readback.json) · [裁前成片](../../reports/fwxc-339-v2-production-20261202/baseline-output.mp4) · [裁后成片](../../reports/fwxc-339-v2-production-20261202/trim-output.mp4)<br>
[完整解码](../../reports/fwxc-339-v2-production-20261202/trim-output-full-decode.json) · [画面时间映射](../../reports/fwxc-339-v2-production-20261202/trim-output-video-mapping.json) · [原声对照](../../reports/fwxc-339-v2-production-20261202/trim-output-audio-mapping.json) · [配音对照](../../reports/fwxc-339-v2-production-20261202/dubbing-audio-comparison.json) · [BGM 尾段](../../reports/fwxc-339-v2-production-20261202/bgm-tail-audio-comparison.json)

## 独立预绑定联动 · 未覆盖

在同一专用项目新建第二会话。实际准备了视频、内嵌原声、原译文字幕和固定 BGM。时间轴存在两段独立配音，Welcome 为 4.00～4.60 秒，Second caption 为 10.00～11.07 秒，另有一条音量为 0% 的合成配音。继续要求保留真实绑定后，准备任务给出明确失败终态。两段独立配音均未绑定到各自字幕句，也未建立配音与视频 A 的编辑联动。因此独立场景前置未成立，裁头指令未提交。

[独立会话](https://app.cinlink.ai/c/5ee7d73a-5d21-4c67-830c-9671effff54d) · [轨道及准备终态](../../reports/fwxc-339-v2-production-20261202/independent-binding-readback.json)

## 云效与任务归档

按用户指定的 v2 主场景实测通过结果同步云效。21:13:59，北京时间，官方接口将 FWXC-339 从「已修复」更新为「✅AI通过」，已回读验证。独立预绑定随动记为未覆盖。

[云效回执](../../reports/fwxc-339-v2-production-20261202/cloud/FWXC-339/status-sync/result.json) · [任务标识与检查点](../../reports/fwxc-339-v2-production-20261202/progress.json)
