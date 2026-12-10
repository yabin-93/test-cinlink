# CinLink 音频处理分批执行结果

2026-12-09，在 CinLink Web 生产环境使用测试账号 yabinc92 执行 APROC-001～020。证据最后回读时间为北京时间 15:41。

共 20 条发起执行或完成表单验收。通过 **12** 条、未通过 **8** 条。

[用例正文](cases.md) · [结构化执行状态](execution-status-production-20261209.json) · [原始证据目录](../../../reports/audio-processing-editor-production-20261209)

## 编辑页与时间轴

- **视频降噪。** 结果卡进入原工程，视频和降噪音轨从 0 秒开始，显示 8.00 秒和约 7.99 秒。抽查 0.50、1.50、4.00、7.50 秒，时间轴定位及刷新重开可复现。首份 MP4 与编辑器重导 MP4 的两个声道均为全零，原片口播丢失。 [视频时间轴](../../../reports/audio-processing-editor-production-20261209/008-editor-reload.png) · [重导测量](../../../reports/audio-processing-editor-production-20261209/008-editor-export-metrics.json)
- **纯音频降噪。** 一条「原声」轨包含降噪片段及末尾原始素材片段，刷新后两段均显示真实波形。首份 WAV 与重导 WAV 的字节相同，最后约 12 ms 的 RMS 为 −38.33 dBFS，原样本同一窗口为 −38.31 dBFS。 [纯音频时间轴](../../../reports/audio-processing-editor-production-20261209/010-editor-reload-settled.png) · [末尾波形测量](../../../reports/audio-processing-editor-production-20261209/010-tail-samples.json)

## 第一批｜核心处理与编辑器

8 条，通过 2，未通过 6。

| 用例 | 状态 | 实际结果及证据 |
|---|---|---|
| APROC-002 | 通过 | 交付 8.000 秒 WAV。3.50～7.50 秒底噪 RMS 由 −35.30 降至 −90.31 dBFS，无削波，离线识别读出完整原句「你好，机器人」。 [会话](https://app.cinlink.ai/c/4b98e5a9-58b6-4d6c-b4a2-abd4b7dc2c15) · [证据 1](../../../reports/audio-processing-editor-production-20261209/002-result.wav) · [证据 2](../../../reports/audio-processing-editor-production-20261209/002-result-metrics.json) · [证据 3](../../../reports/audio-processing-editor-production-20261209/002-asr.txt) |
| APROC-003 | 未通过 | 任务运行 672 秒后明确提示「人声分离处理超时」，没有进入合成和导出，未交付去配乐视频。 [会话](https://app.cinlink.ai/c/648d0652-5612-42e6-81d3-ba237b0e3675) · [证据 1](../../../reports/audio-processing-editor-production-20261209/003-final-observation.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/003-observed.png) |
| APROC-004 | 未通过 | 会话明确表示无法针对发闷人声做清晰度增强，仅可替代为音量调整。按原用例保留人声增强要求并停止替代处理，无增强产物。 [会话](https://app.cinlink.ai/c/a32f3879-ff44-442f-b938-33fe6a1fd6ff) · [证据 1](../../../reports/audio-processing-editor-production-20261209/004-observed.txt) · [证据 2](../../../reports/audio-processing-editor-production-20261209/004-clarification.txt) · [证据 3](../../../reports/audio-processing-editor-production-20261209/004-response.json) |
| APROC-005 | 通过 | 交付 16.000 秒 WAV，两次原句的 RMS 差从 12.00 dB 降到 2.10 dB，句段零位移且无削波。编辑页两段分别占 0～8 秒和 8～16 秒，无重叠。 [会话](https://app.cinlink.ai/c/da6218fc-5886-4b64-b663-d5d36132740f) · [证据 1](../../../reports/audio-processing-editor-production-20261209/005-result.wav) · [证据 2](../../../reports/audio-processing-editor-production-20261209/005-result-metrics.json) · [证据 3](../../../reports/audio-processing-editor-production-20261209/005-verified-timeline.json) |
| APROC-006 | 未通过 | 任务运行 688 秒后明确提示「人声分离超时」，增强、均衡和导出未执行，无四项联合处理产物。 [会话](https://app.cinlink.ai/c/4650fb9c-2d63-40ad-b0e1-7529f5739213) · [证据 1](../../../reports/audio-processing-editor-production-20261209/006-final-observation.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/006-observed.png) |
| APROC-007 | 未通过 | 下载的 MP4 可解码，保留源视频流和分辨率，两个 AAC 声道均全程为零，原句未交付。 [会话](https://app.cinlink.ai/c/7b2f8ebb-ef7b-4c87-bee0-d1eb73d20e84) · [证据 1](../../../reports/audio-processing-editor-production-20261209/007-result.mp4) · [证据 2](../../../reports/audio-processing-editor-production-20261209/007-result-metrics.json) · [证据 3](../../../reports/audio-processing-editor-production-20261209/007-observed.png) |
| APROC-008 | 未通过 | 从结果卡重开可编辑工程。画面轨为 00:00.00～00:08.00，原声轨显示降噪波形，四处定位、静音恢复和刷新回读均正常。编辑器重新导出的 MP4 依然全程静音。 [会话](https://app.cinlink.ai/c/7b2f8ebb-ef7b-4c87-bee0-d1eb73d20e84) · [证据 1](../../../reports/audio-processing-editor-production-20261209/008-editor-check.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/008-editor-reload.png) · [证据 3](../../../reports/audio-processing-editor-production-20261209/008-editor-export.mp4) · [证据 4](../../../reports/audio-processing-editor-production-20261209/008-editor-export-metrics.json) |
| APROC-010 | 未通过 | 刷新后仍可见一条原声轨，处理片段后多出 00:07.99～00:08.00 的未降噪 AP-Noisy.wav 短尾。重新导出的 8 秒 WAV 与首次 WAV 的 SHA-256 一致，最后约 12 ms 的噪声与原素材高度相关。 [会话](https://app.cinlink.ai/c/4b98e5a9-58b6-4d6c-b4a2-abd4b7dc2c15) · [证据 1](../../../reports/audio-processing-editor-production-20261209/010-editor-reload-settled.png) · [证据 2](../../../reports/audio-processing-editor-production-20261209/010-editor-reload-settled.json) · [证据 3](../../../reports/audio-processing-editor-production-20261209/010-editor-export.wav) · [证据 4](../../../reports/audio-processing-editor-production-20261209/010-tail-samples.json) |

## 第二批｜表单、替换及 P0 边界

5 条，通过 5，未通过 0。

| 用例 | 状态 | 实际结果及证据 |
|---|---|---|
| APROC-001 | 通过 | 案例可播放和暂停。四项可同时勾选，取消回到首页，重开时素材为空、四项均恢复为未选。 [证据 1](../../../reports/audio-processing-editor-production-20261209/001-receipt.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/001-reopened.png) |
| APROC-009 | 通过 | 替换后仅使用 M-SPEECH-ZH.mp4。导出画面流一致，约 8 秒，原句时序未偏移，人声实测降低 6.05 dB。编辑页视频片段覆盖 0～8 秒。 [会话](https://app.cinlink.ai/c/ea19276d-95f9-49cb-ad4d-334019f1c0cf) · [证据 1](../../../reports/audio-processing-editor-production-20261209/009-before-replace.png) · [证据 2](../../../reports/audio-processing-editor-production-20261209/009-form.png) · [证据 3](../../../reports/audio-processing-editor-production-20261209/009-result.mp4) · [证据 4](../../../reports/audio-processing-editor-production-20261209/009-result-metrics.json) · [证据 5](../../../reports/audio-processing-editor-production-20261209/009-verified-timeline.json) |
| APROC-011 | 通过 | 空素材表单可以提交，进入会话后明确提示补传音频，无处理产物。 [会话](https://app.cinlink.ai/c/7899a4d4-efce-49de-bfc4-ea7dc6449a56) · [证据 1](../../../reports/audio-processing-editor-production-20261209/011-observed.txt) |
| APROC-016 | 通过 | 明确提示视频没有可提取的原声，并建议上传有原声的视频或对应音频，无结果卡。 [会话](https://app.cinlink.ai/c/972b8e55-580a-4ccd-89bd-82dfd3440df4) · [证据 1](../../../reports/audio-processing-editor-production-20261209/016-observed.txt) |
| APROC-020 | 通过 | 双击路径在第一次点击后关闭表单，第二击失去目标。回读只有一条本次请求及一份可解码 8 秒 WAV。 [会话](https://app.cinlink.ai/c/6e7cb8e1-3d2d-4ed8-98f2-398cbe02cc4a) · [证据 1](../../../reports/audio-processing-editor-production-20261209/020-receipt.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/020-observed.txt) · [证据 3](../../../reports/audio-processing-editor-production-20261209/020-result.wav) |

## 第三批｜反向及恢复

7 条，通过 5，未通过 2。

| 用例 | 状态 | 实际结果及证据 |
|---|---|---|
| APROC-012 | 未通过 | 已选择 WAV。清空要求且四项均未勾选时，「开始创作」禁用，无新任务，但界面未提示需要选处理方式或补充目标。 [证据 1](../../../reports/audio-processing-editor-production-20261209/012-receipt.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/012-after-submit.png) |
| APROC-013 | 通过 | 明确指出保留混音与人声分离冲突，给出三个处理选项，在澄清前未交付结果。 [会话](https://app.cinlink.ai/c/dba569fc-c3be-474a-9490-2d774d8af698) · [证据 1](../../../reports/audio-processing-editor-production-20261209/013-observed.txt) |
| APROC-014 | 通过 | PNG 在测试文件选择路径可进入槽位。提交后明确指出图片无音轨，要求改传音视频，无虚假结果。 [会话](https://app.cinlink.ai/c/d0644761-dbcd-4238-9fbf-eed6eb41179d) · [证据 1](../../../reports/audio-processing-editor-production-20261209/014-form.png) · [证据 2](../../../reports/audio-processing-editor-production-20261209/014-observed.txt) |
| APROC-015 | 未通过 | 损坏 MP4 提交后只显示「发送待确认」及原消息重试，未提示无法解码或更换损坏文件。重新打开卡片可选入正常 V，无需重发损坏文件。 [会话](https://app.cinlink.ai/c/731fa8bf-6af1-4301-b4da-2a5c9537876d) · [证据 1](../../../reports/audio-processing-editor-production-20261209/015-observed.txt) · [证据 2](../../../reports/audio-processing-editor-production-20261209/015-replacement.png) |
| APROC-017 | 通过 | 原会话在约 100 秒后明确提示「原片中未检测到可辨认的人声，因此无法提取人声音频」。无伪造的语音结果。 [会话](https://app.cinlink.ai/c/0aa5011a-4c2b-4bf2-b266-eecd661d4973) · [证据 1](../../../reports/audio-processing-editor-production-20261209/017-final-observation.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/017-final-observation.png) |
| APROC-018 | 通过 | 准确提示全程无可处理的可听人声，未执行人声增强或音量调整，无产物。 [会话](https://app.cinlink.ai/c/c730da44-7de7-494b-a984-aed998d3df9f) · [证据 1](../../../reports/audio-processing-editor-production-20261209/018-observed.txt) |
| APROC-019 | 通过 | 回复确认没有持续底噪后，系统明确保留原音频。返回的 WAV 与源片 SHA-256 一致。 [会话](https://app.cinlink.ai/c/a64e7b28-e49e-431d-bb37-e8a80974aa89) · [证据 1](../../../reports/audio-processing-editor-production-20261209/019-final-observation.json) · [证据 2](../../../reports/audio-processing-editor-production-20261209/019-response.json) · [证据 3](../../../reports/audio-processing-editor-production-20261209/019-returned-original.wav) |
