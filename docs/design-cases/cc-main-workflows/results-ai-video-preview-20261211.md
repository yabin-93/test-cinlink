# CC Studio 视频预览实测

2026 年 12 月 11 日在 CinLink CC Studio 实测 **10 项，7 项通过、3 项未通过**。主样本为 AI 生视频交付的 5.04 秒蓝球 MP4，有声对照为此前画质增强后的 5 秒原声 MP4。测试针对预览操作及预览截帧文件。

| 用例 | 结果 | 实测 |
| --- | --- | --- |
| P01 播放与暂停 | 通过 | 从 0 秒开始播放，进度前进，暂停后连续观察约半秒位置保持。 [记录](../../../reports/cc-ai-video-preview-20261211/P01-play-pause.json) |
| P02 进度条点击与拖动 | 通过 | 点击定位到 1.31 秒，拖动至 3.92 秒；跳到末尾和开头分别定位到 5.04 秒和 0 秒。 [记录](../../../reports/cc-ai-video-preview-20261211/P02-scrub.json) |
| P03 跳到指定帧 | 通过 | 第 30、60 帧对应预览 1.00、2.00 秒；输入 99999 帧后定位到最后一帧。 [记录](../../../reports/cc-ai-video-preview-20261211/P03-frame-jump.json) |
| P04 倍速 | 通过 | 实测 0.5×、1×、2× 对应约 0.54×、1.01×、2.01×。 [记录](../../../reports/cc-ai-video-preview-20261211/P04-speed.json) |
| P05 循环 | 通过 | 关闭循环时播到 5.04 秒停止。开启后从末尾回到约 0.59 秒并继续播放。 [记录](../../../reports/cc-ai-video-preview-20261211/P05-loop.json) |
| P06 全屏 | 未通过 | 点击「Enter fullscreen」后，全屏状态和预览尺寸均未改变。蓝球样本试两次，有声样本也复现。 [主样本复核](../../../reports/cc-ai-video-preview-20261211/P06-fullscreen-readback.json) · [有声样本复核](../../../reports/cc-ai-video-preview-20261211/P06-fullscreen-audio-control.json) |
| P07 当前帧下载 | 重试通过 | 1.042 秒和 3.971 秒各取回一张 1280×720 PNG，对照原 MP4 取样，蓝球在画面中的位置吻合。第二个时刻首试未捕获浏览器下载，同一时点重试成功。 [第一个时刻](../../../reports/cc-ai-video-preview-20261211/P07-capture-early.png) · [第二个时刻](../../../reports/cc-ai-video-preview-20261211/P07-capture-late.png) · [对照记录](../../../reports/cc-ai-video-preview-20261211/P07-capture-audit.json) |
| P08 静音与音量控件 | 控件通过 | 有声样本在播放中可切换静音和恢复，播放位置持续前进。音量滑杆数值从 100 调到 0，再恢复为 100。实测覆盖控件、音量数值与播放状态。 [静音切换](../../../reports/cc-ai-video-preview-20261211/P08-mute.json) · [滑杆数值](../../../reports/cc-ai-video-preview-20261211/P08-volume-layout.json) |
| P09 播放快捷键 | 未通过 | 正常前进与暂停可由空格切换，`J`、`K`、`L` 分别能触发倒放、停止和正放。`J` 倒放后按 `K` 停止，再按空格，界面显示正在播放，观察约 0.7 秒位置只移动约一帧。两条素材均复现。 [蓝球复核](../../../reports/cc-ai-video-preview-20261211/P09-keyboard-recheck.json) · [有声复核](../../../reports/cc-ai-video-preview-20261211/P09-keyboard-audio-control.json) |
| P10 音量浮层遮挡 | 未通过 | 在有声样本悬停音量图标，音量滑杆展开后覆盖播放按钮中心。点击播放控件时命中 `Preview volume` 输入，影响鼠标操作。 [浮层截图](../../../reports/cc-ai-video-preview-20261211/P08-volume-menu.png) · [命中检测](../../../reports/cc-ai-video-preview-20261211/P10-volume-overlap.json) |

静音验收使用有原声音轨的对照文件，结论限于 Studio 控件及数值，实际扬声器的输出未独立采样。全屏与快捷键结论来自本轮浏览器会话。 [蓝球原片](../../../reports/cc-main-smoke-20261211/VID-output-1.mp4) · [有声对照](../../../reports/cc-main-smoke-20261211/ENHV-output-1.mp4)

## 云效缺陷

P06、P09、P10 已分别提交为 OLEF-197、OLEF-198、OLEF-199。三条均写明从功能卡、成片会话到 Studio Preview 的具体入口。 [提交记录](../../defects/CC-STUDIO-PREVIEW-yunxiao-20261211.md)
