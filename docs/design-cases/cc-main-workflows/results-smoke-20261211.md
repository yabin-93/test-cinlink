# CinLink CC 主功能冒烟测试

2026 年 12 月 11 日在 [CinLink CC](https://app.cinlink.cc/) 的已登录浏览器中实跑首页 7 个主入口。每个入口在独立会话提交实际素材或提示词，检查会话反馈、下载和产物。MP4 以完整解码、抽帧及相关音轨核对为准。按本版本范围，验收到会话和文件交付为止。去口水词经过产品要求的 Studio 剪切确认。

**本轮 7 项主流程中，6 项交付通过，1 项在成片导出阶段阻塞。** 生视频通过一次原生重试恢复。图片增强、独立 SRT 下载和长变短首次输入拦截有单独的失败证据。

**补验更新** 去口水词原工程已通过 Studio 取回成片。三句有效对白完整保留，6 处口水词各有开头残留，复验未通过。 [补验报告](results-cut-rerun-20261211.md)

## 主流程结果

| 入口 | 验收结果 | 实测结果 | 证据 |
| --- | --- | --- | --- |
| AI 生图 | 通过 | 交付 1024×1024 PNG，可完整解码。浅灰背景中有蓝杯和黄色柠檬，无可见文字、水印或人物。 | [产物](../../../reports/cc-main-smoke-20261211/IMG-output-1.png) · [会话](../../../reports/cc-main-smoke-20261211/IMG-terminal.png) |
| AI 生视频 | 重试通过 | 5 秒、16:9、720P 首次提交在计划阶段失败。点击一次原生「重试」后，返回 5.04 秒、1280×720 MP4。抽帧见蓝球从左向右运动，画面连续。 | [首跑失败](../../../reports/cc-main-smoke-20261211/VID-terminal.png) · [重试会话](../../../reports/cc-main-smoke-20261211/VID-after-retry.png) · [产物](../../../reports/cc-main-smoke-20261211/VID-output-1.mp4) · [抽帧](../../../reports/cc-main-smoke-20261211/VID-output-1-frames.jpg) |
| 画质增强 | 视频路径通过 | 输入 640×360、5 秒、30fps 视频，返回 1280×720、5.00 秒、30fps MP4。人物和构图一致，解码后的原声音频哈希一致。画质判定覆盖放大规格和内容保真。 | [产物](../../../reports/cc-main-smoke-20261211/ENHV-output-1.mp4) · [抽帧](../../../reports/cc-main-smoke-20261211/ENHV-output-1-frames.jpg) · [原声音频哈希](../../../reports/cc-main-smoke-20261211/ENHV-audio-hashes.txt) |
| 添加字幕 | 成片通过 | 英文原片添加原文字幕，下载的 5.78 秒 MP4 烧录了全部三句英文，文字与源对白一致，首中末三个音频窗口与原声一致。 | [产物](../../../reports/cc-main-smoke-20261211/SUB-session-output.mp4) · [字幕抽帧](../../../reports/cc-main-smoke-20261211/SUB-session-output-frames.jpg) · [音频对比](../../../reports/cc-main-smoke-20261211/SUB-session-output-audio-match.json) |
| 翻译视频 | 通过 | 英语转简体中文，启用「翻译语音及字幕」「显示译文」。交付 5.78 秒 MP4，三句中文字幕意思正确，离线语音识别确认产物含中文配音并覆盖三句对白。输入为纯人声，背景音保留不在此例覆盖范围内。 | [产物](../../../reports/cc-main-smoke-20261211/TRN-session-output.mp4) · [字幕抽帧](../../../reports/cc-main-smoke-20261211/TRN-session-output-frames.jpg) · [离线配音识别记录](../../../reports/cc-main-smoke-20261211/TRN-session-output-asr.json) |
| 去口水词 | 阻塞 | 识别并确认剪切 6 处候选，共 1.72 秒。会话导出等待超过 10 分钟，卡片仍显示「等待渲染结果」，无法下载成片以核验实际剪切内容。 | [剪切确认](../../../reports/cc-main-smoke-20261211/CUT-after-confirm.png) · [导出等待截图](../../../reports/cc-main-smoke-20261211/CUT-export-final.png) |
| 长视频变短 | 修正输入后通过 | 300 秒原片输出 60.01 秒 MP4，按原序保留蒸汽火车、热气球和黄色机器人，并补入留声机。成片四段分别对应原片约 30–45、60–75、90–105、105–120 秒，抽样音频均与相应原声吻合。首次提示词冲突发生在提交前，保留 60 秒设置并删掉提示词中的原片时长后提交。 | [产物](../../../reports/cc-main-smoke-20261211/LONG-session-output.mp4) · [连续抽帧](../../../reports/cc-main-smoke-20261211/LONG-scenes.jpg) · [音频对比](../../../reports/cc-main-smoke-20261211/LONG-session-output-audio-match.json) |

## 素材

- [英文纯人声短片](../../../reports/cc-main-smoke-20261211/fixtures/english-speech.mp4)覆盖字幕和翻译。三句对白依次提到蓝杯、黄柠檬和绿笔记本。
- [带口水词短片](../../../reports/cc-main-smoke-20261211/fixtures/filler-speech.mp4)含同样三句有效对白，在相邻句之间各插入三个填充词。
- [360P 画质增强短片](../../../reports/cc-main-smoke-20261211/fixtures/enhance-360p.mp4)取自已有素材 `9s.mp4` 的前 5 秒。[工厂横幅原图](../../../reports/cc-main-smoke-20261211/fixtures/B-工厂.png)用于图片补充分支。
- [300 秒长片](../../../reports/cc-main-smoke-20261211/fixtures/04_300秒_20镜头_有人声.mp4)为已有 20 镜头素材，含原声。

## 已观察到的异常

| 问题 | 复现与影响 | 证据 |
| --- | --- | --- |
| 生视频首次计划生成失败 | 用 Vega 1.5 Pro、720P、16:9、5 秒提交蓝球视频生成，约 35 秒后显示「处理计划生成失败，尚未开始媒体处理」。一次原生重试成功。 | [提交设置](../../../reports/cc-main-smoke-20261211/VID-config.png) · [失败截图](../../../reports/cc-main-smoke-20261211/VID-terminal.png) |
| 图片画质增强补充分支未通过 | 上传原始 `B-工厂.png`（1719×720），在画质增强入口请求 2 倍放大并保留构图。约 39 秒后显示处理计划生成失败，未交付图片。 | [提交设置](../../../reports/cc-main-smoke-20261211/ENH-config.png) · [失败截图](../../../reports/cc-main-smoke-20261211/ENH-terminal.png) |
| 单独 SRT 下载未通过 | 添加字幕请求同时要求 SRT。会话显示 `[下载 SRT 字幕文件](english-speech.srt)` 字样，消息区域没有相应链接或下载控件，实际只下载到烧录字幕的 MP4。 | [会话截图](../../../reports/cc-main-smoke-20261211/SUB-terminal.png) · [会话链接核对](../../../reports/cc-main-smoke-20261211/SUB-links.json) |
| 长变短将原片时长误判为目标时长 | 在界面设 60 秒并输入「把五分钟视频剪成一条约 60 秒的精华视频」时，页面提示目标时长冲突并阻止发送。改成「请输出一条约 60 秒的精华视频」后成功提交。 | [拦截截图](../../../reports/cc-main-smoke-20261211/LONG-duration-guard.png) · [实际提交记录](../../../reports/cc-main-smoke-20261211/LONG-intent.json) |
