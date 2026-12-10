# FWXC-776 · AI 生视频初始化及交付生产复测

## 2026-11-30 生产复测

**FWXC-776 原场景执行通过。**

在 CinLink 生产环境使用 Ego Lite，打开独立空白会话，点击「AI 生视频」。每轮确认 5 秒、720P 和指定画幅，无附件，分别仅提交一次。各轮等待任务终态，再核对下载文件和结果卡对应的编辑器。

预期任务完成并交付 5 秒红杯视频。画面为固定镜头、红杯、木桌和浅灰背景，进入本轮产物对应工程后可预览首尾并重入，原回归另查刷新后工程。

### 原回归

- 参数「生成时长：5 秒、视频比例：16:9、分辨率：720P」。
- 提示词「固定镜头拍摄一只红色杯子放在木桌上，背景为浅灰色墙面。」

页面终态「生成固定镜头的红色杯子场景视频并交付。 杯子场景视频生成 生成视频交付 已完成总耗时 92s 正在加载视频… 1280 × 720 已生成红色杯子场景视频。」

运行标识 `run_dd3988ad-dc89-4bc9-91d5-85d9b1306d3f`。

下载并完整解码 MP4，5.040 秒、1280×720、24 fps，存在音频流。

查看下载文件的 0.5 秒和 4.4 秒抽帧，两处均为木桌上的红杯和浅灰背景。

结果卡和编辑器引用同一视频。0.5 秒、4.4 秒预览及播放推进已核对，返回后再次进入保持。刷新后同一会话仍显示红杯画面、同样的分辨率与单轨时码。

刷新前后预览地址的文件标识不同，刷新结果以会话、实际画面和时间线回读核对。首次打开及退出重入时与结果卡使用同一素材标识。

[本轮生产会话](https://app.cinlink.ai/c/ec302907-b3a1-44a3-a870-8aa22a745180)

**执行通过。**

### 扩展一，改写同一场景

- 参数「生成时长：5 秒、视频比例：16:9、分辨率：720P」。
- 提示词「镜头保持不动，画面中央是一只放在木桌上的红色杯子，后方是一面浅灰色墙。」

页面终态「生成固定镜头的红色杯子视频并交付。 生成杯子静物视频 成片交付 已完成总耗时 94s 1280 × 720 视频已生成。」

运行标识 `run_073b639b-8854-4e35-939b-307417df60d0`。

下载并完整解码 MP4，5.040 秒、1280×720、24 fps，存在音频流。

查看下载文件的 0.5 秒和 4.4 秒抽帧，两处均为木桌上的红杯和浅灰背景。

结果卡和编辑器引用同一视频。0.5 秒、4.4 秒预览及播放推进已核对，返回后再次进入保持。

[本轮生产会话](https://app.cinlink.ai/c/3644633d-9631-4cc9-bbd9-604916114ab9)

**执行通过。**

### 扩展二，9:16 竖版

- 参数「生成时长：5 秒、视频比例：9:16、分辨率：720P」。
- 提示词「用固定机位拍一只放在木桌中央的红色杯子，背景为浅灰色墙，保持杯子完整入镜。」

页面终态「我将生成固定机位的红色杯子视频并交付成片。 生成杯子场景视频 成片交付 已完成总耗时 114s 正在加载视频… 720 × 1280 红色杯子场景视频已生成。」

运行标识 `run_32cc5508-5785-4620-a0a9-c44630fbea99`。

下载并完整解码 MP4，5.040 秒、720×1280、24 fps，存在音频流。

查看下载文件的 0.5 秒和 4.4 秒抽帧，两处均为木桌上的红杯和浅灰背景。

结果卡和编辑器引用同一视频。0.5 秒、4.4 秒预览及播放推进已核对，返回后再次进入保持。

[本轮生产会话](https://app.cinlink.ai/c/086f4790-eaf3-4198-943b-b940df9005ae)

**执行通过。**

ERYE199-076 已有固定自动化为 AUTO。

## 证据

- [原回归，提交前参数](../../reports/fwxc-776-ego-prod-20261130/cloud-evidence/original-before.png)
- [原回归，生产交付卡片](../../reports/fwxc-776-ego-prod-20261130/original-result-ready.png)
- [原回归，实际编辑器内的生成画面](../../reports/fwxc-776-ego-prod-20261130/original-editor-first.png)
- [原回归，刷新后同一工程](../../reports/fwxc-776-ego-prod-20261130/original-editor-refreshed.png)
- [原回归，实际下载文件抽帧](../../reports/fwxc-776-ego-prod-20261130/original-frame-0.5.png)
- [扩展一，改写同一场景，提交前参数](../../reports/fwxc-776-ego-prod-20261130/cloud-evidence/wording-before.png)
- [扩展一，改写同一场景，生产交付卡片](../../reports/fwxc-776-ego-prod-20261130/wording-result-ready.png)
- [扩展一，改写同一场景，实际编辑器内的生成画面](../../reports/fwxc-776-ego-prod-20261130/wording-editor-first.png)
- [扩展一，改写同一场景，实际下载文件抽帧](../../reports/fwxc-776-ego-prod-20261130/wording-frame-0.5.png)
- [扩展二，9:16 竖版，提交前参数](../../reports/fwxc-776-ego-prod-20261130/cloud-evidence/portrait-before.png)
- [扩展二，9:16 竖版，生产交付卡片](../../reports/fwxc-776-ego-prod-20261130/portrait-result-ready.png)
- [扩展二，9:16 竖版，实际编辑器内的生成画面](../../reports/fwxc-776-ego-prod-20261130/portrait-editor-first.png)
- [扩展二，9:16 竖版，实际下载文件抽帧](../../reports/fwxc-776-ego-prod-20261130/portrait-frame-0.5.png)
- [原场景实际视频](../../reports/fwxc-776-ego-prod-20261130/original-product.mp4)
- [原场景解码核验](../../reports/fwxc-776-ego-prod-20261130/original-audit.json)
- [原场景工程核验](../../reports/fwxc-776-ego-prod-20261130/original-verification.json)
- [改写实际视频](../../reports/fwxc-776-ego-prod-20261130/wording-product.mp4)
- [改写解码核验](../../reports/fwxc-776-ego-prod-20261130/wording-audit.json)
- [改写工程核验](../../reports/fwxc-776-ego-prod-20261130/wording-verification.json)
- [竖版实际视频](../../reports/fwxc-776-ego-prod-20261130/portrait-product.mp4)
- [竖版解码核验](../../reports/fwxc-776-ego-prod-20261130/portrait-audit.json)
- [竖版工程核验](../../reports/fwxc-776-ego-prod-20261130/portrait-verification.json)

## 云效

云效评论 24658320 和 13 张截图已回读。原单当前状态「🤔AI提缺陷」。云效工作流拒绝直接流转至「✅AI通过」。 [FWXC-776](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dcd3b6dae6f10a4abb5d9d192c)
