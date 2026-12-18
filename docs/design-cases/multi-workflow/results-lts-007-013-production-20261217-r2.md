# 首页长视频转短视频 · 2026-12-17 第二轮生产复测

LTS-007、013 均未通过，与[上一轮](results-lts-007-013-production-20261217.md)一致。5 次拖放均命中弹窗「选择视频素材」，文件却全部进入首页输入框。两组通过文件选择框添加同一视频均成功。[本轮状态](execution-status-lts-007-013-production-20261217-r2.json)

## [LTS-007 从文件夹拖入视频](long-to-short-cases.md#lts-007) · 未通过

7MB.mp4 拖到提示文字处后只出现在首页输入框。弹窗为空，仍能将剪辑数量改为 3，页面未跳转。

[空表单](../../../reports/lts-007-013-production-20261217-r2/007-before.png) · [拖放后](../../../reports/lts-007-013-production-20261217-r2/007-drop.png) · [落点与附件记录](../../../reports/lts-007-013-production-20261217-r2/007-drop.json) · [调整参数](../../../reports/lts-007-013-production-20261217-r2/007-settings.png) · [关闭弹窗后](../../../reports/lts-007-013-production-20261217-r2/007-home.png)

## [LTS-013 拖入图片或纯音频](long-to-short-cases.md#lts-013) · 未通过

图片和音频分别拖入后未被当作视频。两组在同一弹窗换拖 MP4 都进入首页输入框，改用文件选择框均成功添加。

| 独立测试 | 首次拖入 | 同一弹窗再拖 7MB.mp4 | 文件选择框对照 | 关闭后首页 |
| --- | --- | --- | --- | --- |
| [空表单](../../../reports/lts-007-013-production-20261217-r2/013-image-before.png) | [11.png](../../../reports/lts-007-013-production-20261217-r2/013-image.png) | [弹窗为空](../../../reports/lts-007-013-production-20261217-r2/013-image-retry.png) · [记录](../../../reports/lts-007-013-production-20261217-r2/013-image-retry.json) | [成功添加](../../../reports/lts-007-013-production-20261217-r2/013-image-picker.png) | [11.png 和视频](../../../reports/lts-007-013-production-20261217-r2/013-image-home.png) |
| [空表单](../../../reports/lts-007-013-production-20261217-r2/013-audio-before.png) | [6.mp3](../../../reports/lts-007-013-production-20261217-r2/013-audio.png) | [弹窗为空](../../../reports/lts-007-013-production-20261217-r2/013-audio-retry.png) · [记录](../../../reports/lts-007-013-production-20261217-r2/013-audio-retry.json) | [成功添加](../../../reports/lts-007-013-production-20261217-r2/013-audio-picker.png) | [6.mp3 和视频](../../../reports/lts-007-013-production-20261217-r2/013-audio-home.png) |

本轮使用 Ego Lite 在生产首页模拟外部文件拖放，沿素材框移动后在「or drag and drop」提示文字附近释放。未手动从 Windows 资源管理器拖入。全部测试素材通过浏览器全字节读取校验。已移除本轮首页附件，未点击创建或发送。
