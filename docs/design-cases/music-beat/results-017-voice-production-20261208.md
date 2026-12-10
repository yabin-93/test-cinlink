# MBEAT-017 音乐踩点默认保留视频人声实测

2026-12-08 在 CinLink 生产环境执行现行 MBEAT-017，**通过**。首次生成提示词只给出音乐区间、画面顺序和踩点要求。产品直接生成，保留了视频原声。首次导出与编辑器静音配乐后的预览均可辨识原句「你好，机器人」。 [现行用例](cases.md#mbeat-017) · [生产会话](https://app.cinlink.ai/c/cef4c91a-f414-435d-8580-62d35f0e9050) · [结构化状态](execution-status-017-voice-production-20261208.json)

| 验收项 | 实测结果 | 证据 |
|---|---|---|
| 未指定原声处理 | 首次点击「开始创作」后直接进入分析、剪辑及导出流程，页面未提出原声处理澄清。 | [首次表单](../../../reports/mbeat-017-voice-production-20261208/017-form.png) · [流程状态](../../../reports/mbeat-017-voice-production-20261208/017-states.ndjson) |
| 首份 MP4 的画面和配乐 | 画面为 30.000 秒、24 fps、720 帧。首段语音素材在 0～8.000 秒完整出现，后续依次使用近景和动作两个视频素材，四处切点距对应 EDM 重拍约 6～35 毫秒。 | [首份 MP4](../../../reports/mbeat-017-voice-production-20261208/017-result.mp4) · [逐帧切点](../../../reports/mbeat-017-voice-production-20261208/017-video-check.txt) |
| 首份 MP4 的原声 | 本机离线识别在源片和首次导出开头均读出「你好机器人」。拟合并扣除背景音乐后，导出中的剩余信号与原句波形的相关系数约为 0.951，时序与开场源片一致。 | [导出前 8 秒音频](../../../reports/mbeat-017-voice-production-20261208/017-export-first-8s.wav) · [语音识别](../../../reports/mbeat-017-voice-production-20261208/017-local-speech-recognition.txt) · [波形比对](../../../reports/mbeat-017-voice-production-20261208/017-audio-check.txt) |
| 编辑器原声与配乐独立控制 | 时间轴显示「视频原声静音」和「背景音乐静音」两个独立控件。临时静音背景音乐后，首段视频原声仍为启用，从该预览采集的音频仍识别出完整原句。验证后恢复背景音乐。 | [配乐静音](../../../reports/mbeat-017-voice-production-20261208/017-editor-bgm-muted.png) · [隔离的编辑器原声音频](../../../reports/mbeat-017-voice-production-20261208/017-editor-isolated.wav) · [恢复后](../../../reports/mbeat-017-voice-production-20261208/017-editor-restored.png) |

首次导出的人声句段内，背景音乐的估算平均电平比人声高约 **8 dB**。原句仍能被本机离线识别，本次结果以原声保留、语句可辨及控件独立为验收依据。 [音频测量数据](../../../reports/mbeat-017-voice-production-20261208/017-audio-analysis.json)
