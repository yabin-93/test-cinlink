# SSO-014 Windows 客户端单例复测

2026-12-11，在 CinLink Windows 客户端 0.1.21 预发环境另建一个独立会话。登记一次原片 `7MB.mp4`，按现行用例提示词依次执行日语译制、原声英文字幕、普通话译制、原声英文字幕、法语译制。每轮须保留原片时长和 1280×720 分辨率，只交付一份含当轮水印的 MP4。

[现行用例](same-session-original-cases.md) · [上次复测](sso006-010-012-014-windows-desktop-rerun-20261211.md) · [本轮账本](../../../reports/sso014-windows-desktop-new-session-20261211-134548/ledger.json)

**复测结果：未通过。** 五个业务轮次全部执行，计入补答及原任务重试后为 2 轮通过、3 轮失败。

## 原片预检

用例素材 `7MB.mp4` 为 60.496 秒、1280×720 的英文原声视频。上传前校验 SHA-256，新会话登记后核对附件文件哈希一致。收到预检补充要求时第 1 轮已开始，随后对同一文件完整解码，画面和音轨均无解码错误。[预检结果](../../../reports/sso014-windows-desktop-new-session-20261211-134548/source-preflight.json) · [附件登记](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r0-audit.json)

首次登记回复仅显示文字确认，提交记录缺少附件。随后在同一新会话完成真实文件上传并核对，再发送第 1 轮。[首次登记截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/registration-without-attachment-014-r0-result.png)

## 逐轮结果

新会话 `eb563f14-411c-440d-9585-5646307ba73e`。第 2、4 轮均成功交付 60.496 秒、1280×720 的 MP4，首、中、尾的英文字幕与对应水印正确，音轨与原片一致。重新下载的两份成片及原片哈希均与首次文件一致。[首中尾画面](../../../reports/sso014-windows-desktop-new-session-20261211-134548/SSO-014-frames.jpg) · [下载核对](../../../reports/sso014-windows-desktop-new-session-20261211-134548/SSO-014-ui-downloads.json)

| 轮次 | 最终结果 | 实际表现与证据 |
| --- | --- | --- |
| 1 日语译制 | 失败 | 回复页面的续跑要求后，日语默认音色仍无法生成，未交付配音 MP4。[失败截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r1-result.png) · [配音回执](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r1-project-evidence.json) |
| 2 原声英文字幕 | 通过 | 首次模型限流（`rate_limit_exceeded`）。其余轮次结束后点击本轮原任务卡的「重试」，同一任务成功交付英文字幕和左上 `C6-EN2` 水印成片。[首次失败截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r2-result.png) · [重试成片](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r2-rate-retry-result.png) · [重试记录](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r2-rate-retry-audit.json) |
| 3 普通话译制 | 失败 | 按提示补答后仍无法生成普通话配音，未交付 MP4。[失败截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r3-result.png) · [配音回执](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r3-project-evidence.json) |
| 4 原声英文字幕 | 通过 | 交付英文字幕和左下 `C6-EN4` 水印成片。[成片截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r4-result.png) · [运行记录](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r4-audit.json) |
| 5 法语译制 | 失败 | 按提示补答后仍无法生成法语配音，未交付 MP4。[失败截图](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r5-result.png) · [配音回执](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r5-project-evidence.json) |

第 1、3、5 轮配音调用均出现「公开语言目录不属于当前桌面环境」和「语音文稿内容校验失败」。第 1 轮补答识别晚于第 2 轮的受理，待第 2 轮首次终态后明确续接第 1 轮完成补答。期间未并发发送。[第 1 轮补答](../../../reports/sso014-windows-desktop-new-session-20261211-134548/014-r1-default-voice-retry.json)

## 云效缺陷

本轮第 1、3、5 轮默认音色配音失败已并入 [MXIV-271](https://devops.aliyun.com/projex/project/9eddb6cefdaaf7f910039fed2d/bug#openWorkitemIdentifier=f04fff2ffc6f9b8bfd6cf3458f)，对应 3 张原始失败截图已上传并嵌入。云效条目同时覆盖 SSO-006 的 5 个失败轮次。
