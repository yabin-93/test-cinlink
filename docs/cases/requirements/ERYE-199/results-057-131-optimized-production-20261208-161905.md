# ERYE-199 标签页重开与时间轴吸附生产复测

2026-12-08，在生产环境执行优化后的 ERYE199-057、131，结果为 1 通过、1 失败。 本地 141 条为 109 通过、31 失败、1 阻塞、0 不适用、0 待执行。

分别在两条独立新建的生产测试会话中执行。057 使用 10 秒带原声且有时间码的 MP4。131 使用 30 fps 工程和两条独立音频轨。

| 用例 | 结果 | 实测表现 |
| --- | --- | --- |
| [ERYE199-057](#erye199-057) | 通过 | 5 秒分割并保存后关闭原测试标签页，新标签页打开同一工程后保留 0～5 秒和 5～10 秒两段，连续预览跨过切点。重新编辑静音并刷新后，静音和两段的时码均保持。 |
| [ERYE199-131](#erye199-131) | 失败 | 默认、放大、缩小三档均未出现吸附辅助线，放开后分别落在 6.067、6.067、6.100 秒。按 Alt 可以落在 6.033 秒，松开 Alt 再拖仍落在 6.033 秒。刷新后落点保持，参照及其他片段正常。 |

<a id="erye199-057"></a>

## ERYE199-057 · 通过

5 秒分割并保存后关闭原测试标签页，新标签页打开同一工程后保留 0～5 秒和 5～10 秒两段，连续预览跨过切点。重新编辑静音并刷新后，静音和两段的时码均保持。

实测跨过切点，两段的源时间连续。刷新后的 5 秒处预览仍能播放，视频元素保持静音。

[跨切点画面采样](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/04-preview.json) · [刷新后静音预览采样](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/06-preview.json) · [跨切点原声录音](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/04-playing-across-cut.webm)

[本轮生产会话](https://app.cinlink.ai/c/190f1bcc-8b15-4d6a-be9b-fe9940e16e54) · [原始结果](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/outcome.json) · [01-baseline.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/01-baseline.png) · [02-split-saved.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/02-split-saved.png) · [03-new-tab-reopened.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/03-new-tab-reopened.png) · [04-across-cut.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/04-across-cut.png) · [05-mute-saved.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/05-mute-saved.png) · [06-refreshed.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/057/06-refreshed.png)


<a id="erye199-131"></a>

## ERYE199-131 · 失败

默认、放大、缩小三档均未出现吸附辅助线，放开后分别落在 6.067、6.067、6.100 秒。按 Alt 可以落在 6.033 秒，松开 Alt 再拖仍落在 6.033 秒。刷新后落点保持，参照及其他片段正常。

| 操作 | 预期起点（秒） | 实测起点（秒） | 辅助线 | 判定 |
| --- | ---: | ---: | --- | --- |
| 默认缩放 | 6.000 | 6.067 | 无 | 失败 |
| 放大一档 | 6.000 | 6.067 | 无 | 失败 |
| 缩小一档 | 6.000 | 6.100 | 无 | 失败 |
| 按住 Alt | 6.033 | 6.033 | 无 | 通过 |
| 松开 Alt 再拖动 | 6.000 | 6.033 | 无 | 失败 |

[各档位及 Alt 逐项记录](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/trials.json)

[本轮生产会话](https://app.cinlink.ai/c/7180fec3-7162-4f3b-a031-e0d34b44d172) · [原始结果](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/outcome.json) · [default-drag.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/default-drag.png) · [default-failure.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/default-failure.png) · [larger-drag.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/larger-drag.png) · [larger-failure.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/larger-failure.png) · [smaller-drag.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/smaller-drag.png) · [smaller-failure.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/smaller-failure.png) · [alt-one-frame-drag.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/alt-one-frame-drag.png) · [alt-one-frame-released.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/alt-one-frame-released.png) · [alt-release-snap-drag.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/alt-release-snap-drag.png) · [alt-release-snap-failure.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/alt-release-snap-failure.png) · [reopened.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/saved/reopened.png) · [failure.png](../../../../reports/erye199-057-131-optimized-production-20261208-161905/131/failure.png)


2026-12-08，ERYE199-131 音频吸附异常已提交云效 FWXC-963，正文、4 张失败截图和 3 份补充附件均已回读核验。 [FWXC-963](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5256408f61e3ff81947404d029) · [本地缺陷记录](../../../defects/ERYE199-131-audio-snap-production-20261208.md)
