# 首页长视频转短视频 · 2026-12-17 第三轮生产复测

LTS-007、013 均未通过，与[上一轮](results-lts-007-013-production-20261217-r2.md)一致。5 次拖放均命中弹窗「选择视频素材」，文件却全部进入首页输入框。两组通过文件选择框添加同一视频均成功。[本轮状态](execution-status-lts-007-013-production-20261217-r3.json)

## [LTS-007 从文件夹拖入视频](long-to-short-cases.md#lts-007) · 未通过

从框外将 7MB.mp4 拖到素材区中央，弹窗未添加视频，首页输入框出现一个视频。页面未跳转，剪辑数量可改为 3。

[空表单](../../../reports/lts-007-013-production-20261217-r3/007-before.png) · [拖放后](../../../reports/lts-007-013-production-20261217-r3/007-drop.png) · [落点与附件记录](../../../reports/lts-007-013-production-20261217-r3/007-drop.json) · [调整参数](../../../reports/lts-007-013-production-20261217-r3/007-settings.png) · [关闭弹窗后](../../../reports/lts-007-013-production-20261217-r3/007-home.png)

## [LTS-013 拖入图片或纯音频](long-to-short-cases.md#lts-013) · 未通过

图片和音频没有被当成可剪视频。两组在原弹窗换拖 7MB.mp4 后，视频都只进入首页输入框。改用弹窗文件选择框均能添加同一视频。

| 独立测试 | 首次拖入 | 同一弹窗再拖 7MB.mp4 | 文件选择框对照 | 关闭后首页 |
| --- | --- | --- | --- | --- |
| [空表单](../../../reports/lts-007-013-production-20261217-r3/013-image-before.png) | [11.png](../../../reports/lts-007-013-production-20261217-r3/013-image.png) | [弹窗为空](../../../reports/lts-007-013-production-20261217-r3/013-image-retry.png) · [记录](../../../reports/lts-007-013-production-20261217-r3/013-image-retry.json) | [成功添加](../../../reports/lts-007-013-production-20261217-r3/013-image-picker.png) | [11.png 和视频](../../../reports/lts-007-013-production-20261217-r3/013-image-home.png) |
| [空表单](../../../reports/lts-007-013-production-20261217-r3/013-audio-before.png) | [6.mp3](../../../reports/lts-007-013-production-20261217-r3/013-audio.png) | [弹窗为空](../../../reports/lts-007-013-production-20261217-r3/013-audio-retry.png) · [记录](../../../reports/lts-007-013-production-20261217-r3/013-audio-retry.json) | [成功添加](../../../reports/lts-007-013-production-20261217-r3/013-audio-picker.png) | [6.mp3 和视频](../../../reports/lts-007-013-production-20261217-r3/013-audio-home.png) |

本轮使用 Ego Lite 在生产首页模拟外部文件拖放，从素材框左侧外部移入并在中央释放。5 次均确认落点在框内，3 次拖入有效视频后均额外等待最多 3.5 秒检查弹窗是否显示文件名。未手动从 Windows 资源管理器拖入。全部测试素材通过浏览器全字节读取校验。已移除本轮首页附件，未点击创建或发送。

## 云效缺陷与截图清单

2026-12-17，LTS-007、013 合并提交 [FWXC-1091](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=876d675b9880dc4a4a5d514c30)，两条保留 Failed。云效回读为「🤔AI提缺陷」，负责人陈圣融，优先级中，严重程度 3-一般。FWXC-1068 和 FWXC-1063 涉及其他入口，本次未修改。

选用[第二轮](results-lts-007-013-production-20261217-r2.md)原图以完整展示首页附件。已验证 6 张图均嵌入正文，另附[第二、三轮拖放及文件选择记录](../../../reports/yunxiao/LTS-007-013-PROD-DROP-20261217/LTS-007-013-drop-evidence.json)，共 7 个附件。手动拖放结果尚未确认。

- [LTS-007 · 拖入视频后，素材区仍为空](../../../reports/lts-007-013-production-20261217-r2/007-drop.png)
- [LTS-007 · 关闭弹窗，首页输入框出现视频缩略图](../../../reports/lts-007-013-production-20261217-r2/007-home.png)
- [LTS-013 · 先拖图片再拖视频，首页输入框出现两个附件](../../../reports/lts-007-013-production-20261217-r2/013-image-home.png)
- [LTS-013 · 先拖音频再拖视频，弹窗仍未显示视频](../../../reports/lts-007-013-production-20261217-r2/013-audio-retry.png)
- [LTS-013 · 同一弹窗改用文件选择框，出现 7MB.mp4](../../../reports/lts-007-013-production-20261217-r2/013-audio-picker.png)
- [LTS-013 · 关闭弹窗，首页输入框保留音频和视频](../../../reports/lts-007-013-production-20261217-r2/013-audio-home.png)
