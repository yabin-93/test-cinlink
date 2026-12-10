# ERYE199-031～033 新版生产复测

2026-12-08 · CinLink 生产环境 · **2 条通过、1 条失败**

使用新建测试项目和三个独立工程。A、B 原片每帧可辨识，播放声源通过不同频率的测试音核对。 [新版用例](cases.md#erye199-031) · [生产项目](https://app.cinlink.ai/project/8ee3c533-1cb7-40a1-9eed-50a59315c9eb/analysis)

| 用例 | 结果 | 实测 |
|---|---|---|
| [ERYE199-031](#erye199-031) | 失败 | 暂停在 5 秒点击「上一帧」，两次都显示 A 148。素材共 150 帧且从 0 编号，末帧为 A 149。直接将播放进度定位到 4.97 秒可显示 A 149。5 秒显示 B 000，下一帧显示 B 001。播放抽样中的画面和原声按 A→B 切换。 |
| [ERYE199-032](#erye199-032) | 通过 | 三次同轨拖动后，B 为 0～5 秒、A 为 5～10 秒，两段均使用完整源文件、1 倍速。4.5 秒和 5.5 秒分别为 B、A 的画面及原声，刷新后换序保持，总时长为 10 秒。 |
| [ERYE199-033](#erye199-033) | 通过 | 两段独立音频基线均为 50%。B 调至 0% 后，A 仍为 50%，B 区间的抽样播放为静音，视频画面可见。刷新后音量保持 50%／0%，将 B 恢复至 50% 后，两段声音在 5 秒切点前后依次播放。 |

<a id="erye199-031"></a>
## ERYE199-031

1. 新建工程，将画面有逐帧编号、带不同测试音的 A、B 放在同一视频轨。A 为 0～5 秒，B 为 5～10 秒，两段均为 30 fps、原声启用。
2. 在 5 秒暂停，打开「更多播放控制」，依次点「上一帧」「下一帧」「下一帧」。预期依次显示 A 149、B 000、B 001。实际为 A 148、B 000、B 001。
3. 刷新并重开同一工程，再从 5 秒点「上一帧」，仍显示 A 148。使用预览进度定位到 4.97 秒显示 A 149。用源文件倒数两帧逐一对照。
4. 连续播放跨越切点，采样验证切点前为 A 的 523 Hz 测试音、切点后为 B 的 881 Hz 测试音，并核对两段预览画面。

[失败截图对照](../../../../reports/erye199-031-033-current-production-20261208-102616/031/failure-frame-comparison.png) · [复测错误末帧](../../../../reports/erye199-031-033-current-production-20261208-102616/031/retest-native-previous.png) · [直接定位对照](../../../../reports/erye199-031-033-current-production-20261208-102616/031/retest-4p97-slider.png) · [原片末帧](../../../../reports/erye199-031-033-current-production-20261208-102616/031/source-A-149.png) · [播放声画采样](../../../../reports/erye199-031-033-current-production-20261208-102616/031/cutpoint-playback-confirmed.json) · [逐帧复现数据](../../../../reports/erye199-031-033-current-production-20261208-102616/031/precision-recheck.json) · [核验记录](../../../../reports/erye199-031-033-current-production-20261208-102616/031/verified.json) · [原片 A](../../../../reports/erye199-031-033-current-production-20261208-102616/media/A.mp4) · [生产会话](https://app.cinlink.ai/c/05642f0c-8b0e-454e-b8c1-dacf4f8f76f2)

<a id="erye199-032"></a>
## ERYE199-032

1. 另建工程并复用 A 与 B 测试素材。先沿同一视频轨把 B 从 5～10 秒拖到 12～17 秒，核对 A 保持 0～5 秒。
2. 把 A 拖到 5～10 秒，再把 B 拖至 0～5 秒。使用时间线标签确认每次落点。
3. 核对 4.5 秒与 5.5 秒的画面及声源，保存刷新后复查两段和 10 秒总时长。

[B 移至 12 秒](../../../../reports/erye199-031-033-current-production-20261208-102616/032/move-1.png) · [A 移至 5 秒](../../../../reports/erye199-031-033-current-production-20261208-102616/032/move-2.png) · [B 移至 0 秒](../../../../reports/erye199-031-033-current-production-20261208-102616/032/move-3.png) · [刷新后 B](../../../../reports/erye199-031-033-current-production-20261208-102616/032/reopened-B.png) · [刷新后 A](../../../../reports/erye199-031-033-current-production-20261208-102616/032/reopened-A.png) · [三次拖动时码](../../../../reports/erye199-031-033-current-production-20261208-102616/032/moves.json) · [刷新后声画采样](../../../../reports/erye199-031-033-current-production-20261208-102616/032/reopened-playback.json) · [核验记录](../../../../reports/erye199-031-033-current-production-20261208-102616/032/verified.json) · [生产会话](https://app.cinlink.ai/c/831ff76a-bc80-4877-98d2-2e80943a544c)

<a id="erye199-033"></a>
## ERYE199-033

1. 新建 10 秒视频工程并静音视频原声，两段独立 WAV 放在同一独立音轨，A 为 0～5 秒，B 为 5～10 秒，音量均为 50%。
2. 播放越过 5 秒，检查 A 的 347 Hz 与 B 的 1187 Hz 测试音。只拖 B 音量线至 0%，在切点两侧采样播放。
3. 刷新并重开，核对音量、音轨范围及视频画面。将 B 音量线恢复至 50%，播放跨越 5 秒并试听。

[初始音轨](../../../../reports/erye199-031-033-current-production-20261208-102616/033/baseline-video.png) · [后段音量 0%](../../../../reports/erye199-031-033-current-production-20261208-102616/033/volume-drag-0.png) · [静音时视频画面](../../../../reports/erye199-031-033-current-production-20261208-102616/033/zero-video-5p5.png) · [刷新后音量](../../../../reports/erye199-031-033-current-production-20261208-102616/033/zero-reopened.png) · [恢复音量](../../../../reports/erye199-031-033-current-production-20261208-102616/033/volume-drag-50.png) · [刷新后音频采样](../../../../reports/erye199-031-033-current-production-20261208-102616/033/zero-reopened-playback.json) · [恢复后音频采样](../../../../reports/erye199-031-033-current-production-20261208-102616/033/restored-playback.json) · [核验记录](../../../../reports/erye199-031-033-current-production-20261208-102616/033/verified.json) · [生产会话](https://app.cinlink.ai/c/fc4c6c6f-ae82-4399-9644-a67c2ebcafea)

031 已同步云效，正文及两张内嵌截图回读通过。 [FWXC-948](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7552bfff24b8439efc7a061de3) · [本地缺陷记录](../../../defects/ERYE199-031-previous-frame-at-cut-production-20261208.md)
