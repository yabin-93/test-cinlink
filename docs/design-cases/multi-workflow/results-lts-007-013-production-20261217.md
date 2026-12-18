# 首页长视频转短视频 · LTS-007、013 生产复测

2026-12-17，生产 Web [CinLink 首页](https://app.cinlink.ai/home)，Ego Lite 有头浏览器。两条均未通过，复现同一现象。其余 83 条沿用[上次结果](results-lts-production-20261216.md)，累计 39 通过、43 失败、3 阻塞。[本轮状态](execution-status-lts-007-013-production-20261217.json)

## [LTS-007 从文件夹拖入视频](long-to-short-cases.md#lts-007) · 未通过

1. 从首页「热门工具」打开「长视频转短视频」，确认[视频素材区为空](../../../reports/lts-007-013-production-20261217/007-before.png)。
2. 将 7MB.mp4 拖到「选择视频素材 / or drag and drop」中央。预期弹窗仅增加该视频一次，实际[弹窗仍为空](../../../reports/lts-007-013-production-20261217/007-drop.png)，[拖放记录](../../../reports/lts-007-013-production-20261217/007-drop.json)显示首页输入框已有该视频。
3. 页面没有跳转，剪辑数量能[从 Auto 改为 3](../../../reports/lts-007-013-production-20261217/007-settings.png)。关闭弹窗后，[首页输入框出现视频缩略图](../../../reports/lts-007-013-production-20261217/007-home.png)。

## [LTS-013 拖入图片或纯音频](long-to-short-cases.md#lts-013) · 未通过

每组从空表单和无附件的首页输入框开始。拖入图片或音频后，在同一弹窗原位置再拖入有效视频 7MB.mp4。两种文件均未被列为可剪视频，但都进入了首页输入框。两组换回有效视频后，弹窗仍为空，首页输入框各多出一个视频。

| 独立操作 | 拖入无效文件 | 同一弹窗再拖视频 | 关闭后查看首页 |
| --- | --- | --- | --- |
| [空表单一](../../../reports/lts-007-013-production-20261217/013-image-before.png) | [11.png](../../../reports/lts-007-013-production-20261217/013-image.png) | [未显示视频](../../../reports/lts-007-013-production-20261217/013-image-retry.png) · [落点和附件](../../../reports/lts-007-013-production-20261217/013-image-retry.json) | [图片和视频](../../../reports/lts-007-013-production-20261217/013-image-home.png) |
| [空表单二](../../../reports/lts-007-013-production-20261217/013-audio-before.png) | [6.mp3](../../../reports/lts-007-013-production-20261217/013-audio.png) | [未显示视频](../../../reports/lts-007-013-production-20261217/013-audio-retry.png) · [落点和附件](../../../reports/lts-007-013-production-20261217/013-audio-retry.json) | [音频和视频](../../../reports/lts-007-013-production-20261217/013-audio-home.png) |

**对照结果**　在音频组关闭弹窗前，直接通过弹窗的文件选择框选取同一份 7MB.mp4，[弹窗成功显示视频文件名](../../../reports/lts-007-013-production-20261217/013-picker.png)。文件选择可以继续使用，拖放恢复步骤仍未通过。

## 执行范围

三份真实文件均通过浏览器全字节读取校验。使用浏览器模拟外部文件拖放，5 次 drop 事件均命中「选择视频素材」，未用 Windows 资源管理器手动拖放。[证据目录](../../../reports/lts-007-013-production-20261217/)包含截图及同名事件记录。已移除本轮首页附件，未点击创建或发送。未变更用例定义或云效状态。
