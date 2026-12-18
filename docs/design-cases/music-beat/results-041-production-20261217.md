# MBEAT-041 · 画质增强新会话复测

2026-12-17 14:57:14（北京时间） · 生产环境 · **暂缓，等待交付** · 暂无成片评分

[新会话](https://app.cinlink.ai/c/8d38b231-a1d5-456a-b4db-d52c76671c60) · [用例](cases.md#mbeat-041) · [执行状态](execution-status-041-production-20261217.json) · [上轮复查](results-delivery-041-production-20261216.md)

新会话已提交 21 分 1 秒，仍显示「合成画面并编码」，尚无可下载的增强 MP4。 任务未取消，未重复提交。[会话记录](../../../reports/mbeat-041-production-20261217/latest.json) · [最新进度](../../../reports/mbeat-041-production-20261217/latest.png) · [过程记录](../../../reports/mbeat-041-production-20261217/poll.jsonl)

## 复现条件

14:36:13 新开「画质增强」，从默认的 1080p 切换至 4K，仅上传 017-人声首版.mp4。原片实测 1920×1080、30 fps、900 帧、30 秒，浏览器完整读取 20,927,605 字节。[源片核验](../../../reports/mbeat-041-production-20261217/source.json) · [附件预检](../../../reports/mbeat-041-production-20261217/bytes.json) · [提交表单](../../../reports/mbeat-041-production-20261217/form.png) · [已受理](../../../reports/mbeat-041-production-20261217/accepted.png)

> 将这条视频的画质增强 2 倍，保留完整时长、原帧率、全部换镜和原音，交付一个 MP4。

任务编号为 `run_048eeea3-b263-466d-beb2-6b6b23aaf8f5`。重新进入后仍显示同一任务。[重入记录](../../../reports/mbeat-041-production-20261217/reentered.json)

## 编辑器和时间轴

原片一条视频轨带内嵌原音，重开轨道一致，三处画面与源片对应。 时间轴显示 0–30.04 秒，源音频解码时长 30.036 秒，音量 100%。播放期间预览未静音，播放位置推进并有音频解码。[首次轨道](../../../reports/mbeat-041-production-20261217/encoding-timeline.json) · [重开轨道](../../../reports/mbeat-041-production-20261217/reentered-timeline.json) · [重开截图](../../../reports/mbeat-041-production-20261217/reentered-timeline.png) · [播放记录](../../../reports/mbeat-041-production-20261217/playback.json)

| 定位 | 对应画面 | 首次预览 | 重开预览 | 两次与原片的灰度相关系数 |
|---|---|---|---|---|
| 2 秒 | 红球 | [查看](../../../reports/mbeat-041-production-20261217/live-preview-2.png) | [查看](../../../reports/mbeat-041-production-20261217/reentry-preview-2.png) | 0.9842 |
| 12 秒 | 人物近景 | [查看](../../../reports/mbeat-041-production-20261217/live-preview-12.png) | [查看](../../../reports/mbeat-041-production-20261217/reentry-preview-12.png) | 0.9919 |
| 27 秒 | 动作镜头 | [查看](../../../reports/mbeat-041-production-20261217/live-preview-27.png) | [查看](../../../reports/mbeat-041-production-20261217/reentry-preview-27.png) | 0.9953 |

分别截取预览区域缩至 128×72，对比原片三处画面。[首次比对](../../../reports/mbeat-041-production-20261217/live-compare.json) · [重开比对](../../../reports/mbeat-041-production-20261217/reentry-compare.json)

## 仍待验收

上述预览来自上传的原片。增强 MP4 交付后还需核对 3840×2160、30 fps、900 帧，逐帧检查 8.00 秒和 18.30 秒换镜，比较 1.00–2.75 秒的「你好，机器人。」及首中末配乐，并从结果卡重入编辑器。当前没有给成片打分，也未改动云效计划或缺陷。
