# ERYE-199 原声分割和换轨生产复测

2026-12-08，完成 ERYE199-095、098 的生产复测，2 通过。 本地 141 条为 108 通过、30 失败、3 阻塞、0 不适用、0 待执行。

本轮使用已核验的生产 QA 配音工程。译文和双语分别以五轨、六轨执行。只播放目标英文原声，保存操作前后的预览录音，核对频谱与切点前后能量，并恢复各轨启用状态。

| 用例 | 结果 | 实测表现 |
| --- | --- | --- |
| [ERYE199-095](#erye199-095) | 通过 | 四种变体都在约 3.83 秒只分割独立原声，原声源区间连续，切点前后隔离试听信号一致。其他轨不受影响，撤销、重做和刷新通过。 |
| [ERYE199-098](#erye199-098) | 通过 | 四种变体都将目标原声移到新的音频行，目标原声唯一，原语、角色、音量、启用和时码保持。其他轨不受影响，撤销、重做和刷新通过。 |

<a id="erye199-095"></a>

## ERYE199-095 独立英文原声分割与接缝试听

### T1 译文五轨 · 通过

原声独立试听录音与操作前一致。跨切点前后均检测到同一段英语信号，接缝时码连续。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.991。切点为 3.83 秒。

[生产会话](https://app.cinlink.ai/c/5c62db1d-45d2-4490-b34e-1950760a1ab3) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T1/saved/reopened.png)

### T2 双语五轨 · 通过

原声独立试听录音与操作前一致。跨切点前后均检测到同一段英语信号，接缝时码连续。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.997。切点为 3.83 秒。

[生产会话](https://app.cinlink.ai/c/c0ab7ae0-c06d-4c33-8ecc-fbf83ba52874) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/T2/saved/reopened.png)

### X1 译文六轨 · 通过

原声独立试听录音与操作前一致。跨切点前后均检测到同一段英语信号，接缝时码连续。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.998。切点为 3.83 秒。

[生产会话](https://app.cinlink.ai/c/5526db4e-f26b-4d27-8e83-3249a202e215) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X1/saved/reopened.png)

### X2 双语六轨 · 通过

原声独立试听录音与操作前一致。跨切点前后均检测到同一段英语信号，接缝时码连续。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.997。切点为 3.83 秒。

[生产会话](https://app.cinlink.ai/c/c0ab7ae0-c06d-4c33-8ecc-fbf83ba52874) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/095/X2/saved/reopened.png)


<a id="erye199-098"></a>

## ERYE199-098 独立英文原声纵向换轨

### T1 译文五轨 · 通过

原声独立试听录音与操作前一致。离开原轨后仍为唯一原声实例，位置、角色与音量保持。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.998。

[生产会话](https://app.cinlink.ai/c/5c62db1d-45d2-4490-b34e-1950760a1ab3) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T1/saved/reopened.png)

### T2 双语五轨 · 通过

原声独立试听录音与操作前一致。离开原轨后仍为唯一原声实例，位置、角色与音量保持。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.998。

[生产会话](https://app.cinlink.ai/c/c0ab7ae0-c06d-4c33-8ecc-fbf83ba52874) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/T2/saved/reopened.png)

### X1 译文六轨 · 通过

原声独立试听录音与操作前一致。离开原轨后仍为唯一原声实例，位置、角色与音量保持。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.987。

[生产会话](https://app.cinlink.ai/c/5526db4e-f26b-4d27-8e83-3249a202e215) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/final-saved/reopened.png) · [final-verified.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X1/final-verified.png)

### X2 双语六轨 · 通过

原声独立试听录音与操作前一致。离开原轨后仍为唯一原声实例，位置、角色与音量保持。原启用状态、撤销重做及刷新通过。

原声录音频谱与音量综合相似度 0.998。

[生产会话](https://app.cinlink.ai/c/c0ab7ae0-c06d-4c33-8ecc-fbf83ba52874) · [逐项核验](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/assessment.json) · [操作前录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/before.webm) · [操作后录音](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/after.webm) · [baseline.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/baseline.png) · [after-edit.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/after-edit.png) · [reopened.png](../../../../reports/erye199-095-098-pending-production-20261208-155414/098/X2/saved/reopened.png)
