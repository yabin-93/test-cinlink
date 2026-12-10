# FWXC-642 生产回归 · 2026-11-27

**原验收通过。** 生产 `app.cinlink.ai`、Google Chrome 有头、`yabinc18`，ERYE196-083，固定脚本 PLAN。正式提交前官方为「已修复」，原验收后更新并回读「✅AI通过」。

在同一专用项目下新开会话 `f44310dc-cbb7-45e0-b843-d8c266ae392c`，以同字节原视频建立 20 秒工程，原声 100%、独立 BGM 50%。工程已保存两个原文字幕，项目素材登记原译文示例，正式验收开始时未绑定译文。原指令发送一次，81 秒结束。

- **混音 WAV** 实际下载并从有头页面播放至 20 秒。PCM16、48 kHz、双声道、960000 帧，全解码。对两条源音频的叠加拟合解释方差 99.95%，BGM 与原声的拟合系数比约 0.500。 [混音文件](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/original-mixed.wav) · [音频审计](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/mix-audit.json)
- **当前原文 SRT** 从该次结果卡下载。核对「084新版字幕」和「Second caption」，对应 4.267～6.267、10.267～12.267 秒。 [原文文件](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/original-export-original.srt)
- **独立译文 SRT** 从同次结果卡另行下载，内容为「欢迎」「第二条字幕」，与当前工程两条原文时间严格对应。原译文示例时间为 4～6、10～12 秒，交付文件已匹配当前工程。刷新后编辑器分别显示原文与译文列，原文文字、原声 100% 与 BGM 50% 保留。 [译文文件](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/original-export-translation.srt)

**扩散一未通过。** 新会话 `262b11f5-b091-453f-8a6d-5bfc3a877173` 在只有原视频与原声的 20 秒工程中，一次请求绑定并分别导出两个 SRT。页面提示步骤 1 `subtitle.file.bind` 参数不符合编辑接口，整批未保存，未交付两份文件。 [执行记录](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/e1-only-dual-srt-terminal.json)

**扩散二未通过。** 新会话 `52f092bd-9aa5-454f-9898-022b80e4b3cf` 一次请求添加 0～20 秒独立 BGM（25%）并仅交付混音。轨道正确显示，88～89 秒后端到端结果为「部分完成」。WAV 真实下载、全解码为 20 秒 48 kHz PCM16，双源拟合解释方差 99.94%，BGM 与原声系数比约 0.250。页面明确报告导出文件关联项目 ID 与当前工作区项目 ID 不一致，当前时间线归属未核实。 [混音对照](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/expansion2-mixed.wav) · [音频审计](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/expansion2-mix-audit.json)

[原验收证据](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/result.json) · [云效回读](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-642/status-update/result.json)
