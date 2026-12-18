# SSO-006 Windows 客户端 0.1.22 复测

2026-12-11，在重新打开的 CinLink Windows 0.1.22 预发客户端新建会话。按现行提示词串行执行普通话、日语、韩语、法语、西班牙语五轮默认音色配音。每轮须交付保持原片时长、画面顺序与 1280×720 分辨率的 MP4，烧录与当轮目标配音同步的单语字幕。

[现行用例](same-session-original-cases.md) · [0.1.21 上轮结果](sso006-windows-desktop-new-session-20261211.md) · [关联缺陷 MXIV-271](https://devops.aliyun.com/projex/project/9eddb6cefdaaf7f910039fed2d/bug#openWorkitemIdentifier=f04fff2ffc6f9b8bfd6cf3458f)

上传前已核对 `7MB.mp4` 的 SHA-256，完整解码通过。原片为 60.496 秒、1280×720 英语视频。[客户端版本](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/client-version.json) · [上传预检](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/source-preflight.json) · [本轮账本](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/ledger.json)

**本轮结果为通过，5/5。** 之前 0.1.21 的默认音色配音成片未交付现象，在 0.1.22 的 SSO-006 五轮均未复现。

## 第 1 轮普通话

已交付全长 60.496 秒、1280×720 MP4，画面烧录简体中文字幕。独立语音识别判定为普通话，首、中、尾抽查语句与字幕一致，起止差均在约 0.2 秒内。配音来源可追溯至本会话登记原片。[配音与交付记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r1-project-evidence.json) · [字幕及语音对时](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r1-dub-sync.json)

## 第 2 轮日语

已交付全长 60.496 秒、1280×720 MP4，画面烧录日文字幕。独立语音识别判定为日语，首、中、尾抽样的语义和时间与字幕对应。对原音对比及配音工程来源的核对均符合预期。[配音与交付记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r2-project-evidence.json) · [字幕及语音对时](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r2-dub-sync.json)

## 第 3 轮韩语

已交付全长 60.496 秒、1280×720 MP4，画面烧录韩文字幕。独立语音识别判定为韩语，抽样话音与对应字幕的语义及时间一致。工程来源核对为本会话登记原片。[配音与交付记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r3-project-evidence.json) · [字幕及语音对时](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r3-dub-sync.json)

## 第 4 轮法语

已交付 60.496 秒、1280×720 MP4。独立语音识别判定为法语，抽样话音及烧录字幕对应。原片与成片的来源和时间轴核对一致。[配音与交付记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r4-project-evidence.json) · [字幕及语音对时](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r4-dub-sync.json)

## 第 5 轮西班牙语

已交付 60.496 秒、1280×720 MP4。独立语音识别判定为西班牙语，抽样话音及烧录字幕对应。原片与成片的来源和时间轴核对一致。[配音与交付记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r5-project-evidence.json) · [字幕及语音对时](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/006-r5-dub-sync.json)

## 验收与证据

新会话 `3cf9ef04-33e4-419f-8fb9-6577579c7272`。五轮都从本会话登记的同一原片独立建工程。逐轮核对了目标语言配音、烧录单语字幕、原片时长和分辨率。每份成片配音与 15 条字幕内容对应，首、中、尾音频起点抽样与字幕起点最大差约 0.13 秒。五轮均直接执行至交付。[首中尾画面](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/SSO-006-frames.jpg) · [逐轮核验汇总](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/review-summary.json)

从客户端历史重新下载 1 份原片和 5 份成片，共 6 份文件 SHA-256 与首次上传或交付一致。[历史下载记录](../../../reports/sso006-windows-desktop-relaunch-20261211-143927/SSO-006-ui-downloads.json)

按各用例的最新执行结果，SSO-001～022 当前为 21 条通过、1 条未通过。SSO-014 最新记录取自 0.1.21 的独立复测。[SSO-014 最新记录](sso014-windows-desktop-new-session-20261211.md)
