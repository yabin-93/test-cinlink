# SSO-014 Windows 客户端 0.1.22 复测

2026-12-11，在 CinLink Windows 0.1.22 预发客户端新建独立会话，按现行用例提示词串行执行日语译制、原声英文字幕、普通话译制、原声英文字幕、法语译制。每轮从本会话登记原片开始，交付完整 720p MP4，包含指定字幕、音轨及水印。

[现行用例](same-session-original-cases.md) · [0.1.21 上轮结果](sso014-windows-desktop-new-session-20261211.md) · [关联缺陷 MXIV-271](https://devops.aliyun.com/projex/project/9eddb6cefdaaf7f910039fed2d/bug#openWorkitemIdentifier=f04fff2ffc6f9b8bfd6cf3458f)

上传前核验 `7MB.mp4` 的 SHA-256、规格和完整解码。原片为 60.496 秒、1280×720 英语视频，视频及原英语音轨完整可读。[客户端版本](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/client-version.json) · [上传预检](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/source-preflight.json) · [本轮账本](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/ledger.json)

**本轮结果为通过，5/5。** 上轮第 1、3、5 轮未生成配音成片的问题，在 0.1.22 的本次执行中均未复现。

## 第 1 轮日语译制

交付 60.496 秒、1280×720 MP4。独立语音识别为日语，画面首、中、尾显示对应日文字幕和右上角 `C6-JA`。语音与字幕起点抽样相差约 0.01 秒。使用本会话登记原片，上轮无配音成片的现象未复现。[配音与交付记录](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r1-project-evidence.json) · [语音字幕对时](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r1-dub-sync.json)

## 逐轮结果

新会话 `cab6cb76-7b0e-4f7a-90c8-95b81bb93d48`。五轮均从登记原片开始，各交付一份 60.496 秒、1280×720 的 MP4。抽查首、中、尾均显示当轮指定的字幕与水印。[首中尾截图](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/SSO-014-frames.jpg)

| 轮次 | 音轨和字幕 | 水印 | 结果与证据 |
| --- | --- | --- | --- |
| 1 | 日语配音、日文字幕 | 右上 `C6-JA` | 通过。[同步核对](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r1-dub-sync.json) |
| 2 | 原英语音轨、英文字幕 | 左上 `C6-EN2` | 通过，原音样本对应。[音轨比对](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r2-independent.json) |
| 3 | 普通话配音、简体中文字幕 | 右下 `C6-ZH` | 通过。[同步核对](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r3-dub-sync.json) |
| 4 | 原英语音轨、英文字幕 | 左下 `C6-EN4` | 通过，原音样本对应。[音轨比对](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r4-independent.json) |
| 5 | 法语配音、法文字幕 | 右上 `C6-FR` | 通过。[同步核对](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/014-r5-dub-sync.json) |

三轮配音均独立识别出目标语言，首、中、尾抽样的字幕内容与话音对应。第 2、4 轮的原英语音轨在五个抽样时间点均与原片对应。五轮均直接交付，历史重新下载的原片和五份成片哈希一致。[逐轮验收汇总](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/review-summary.json) · [下载核验](../../../reports/sso014-windows-desktop-relaunch-20261211-154231/SSO-014-ui-downloads.json)

按各用例的最新执行记录，SSO-001～022 现为 22 条通过。[SSO-006 的 0.1.22 结果](sso006-windows-desktop-relaunch-20261211.md)
