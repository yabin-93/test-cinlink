# SSO-006 Windows 客户端单例复测

2026-12-11，在 CinLink Windows 客户端 0.1.21 预发环境另建一个新会话。上传一次原片 `7MB.mp4`，提交五条现行用例提示词。每轮要求使用对应语言的产品默认音色配音、烧录对应单语字幕并交付完整 720p MP4，保持原画面顺序。

[现行用例](same-session-original-cases.md) · [上次复测](sso006-010-012-014-windows-desktop-rerun-20261211.md) · [本轮账本](../../../reports/sso006-windows-desktop-new-session-20261211-115738/ledger.json)

**复测结果：未通过。** 五个业务轮次全部执行，0 通过、5 失败。

会话 `37e87bb5-6a09-4c8d-b17d-d16ff4cbb37c`。原片从会话历史下载，SHA-256 与本地登记素材一致。[原片下载复核](../../../reports/sso006-windows-desktop-new-session-20261211-115738/SSO-006-ui-downloads.json)

| 轮次 | 配音语言 | 实际结果 | 证据 |
| --- | --- | --- | --- |
| 1 | 普通话 | 按页面提示回复“重试”后配音仍未生成，无成片交付。 | [失败截图](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r1-result.png) · [配音回执](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r1-project-evidence.json) |
| 2 | 日语 | 按页面提示回复“重试”后配音仍未生成，无成片交付。 | [失败截图](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r2-result.png) · [配音回执](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r2-project-evidence.json) |
| 3 | 韩语 | 按页面提示回复“重试”后配音仍未生成，无成片交付。 | [失败截图](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r3-result.png) · [配音回执](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r3-project-evidence.json) |
| 4 | 法语 | 按页面提示回复“重试”后配音仍未生成，无成片交付。 | [失败截图](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r4-result.png) · [配音回执](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r4-project-evidence.json) |
| 5 | 西班牙语 | 按页面提示回复“重试”后配音仍未生成，无成片交付。 | [失败截图](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r5-result.png) · [配音回执](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r5-project-evidence.json) |

五轮配音调用均返回过「公开语言目录不属于当前桌面环境」。普通话、法语和西班牙语部分调用还返回「语音文稿内容校验失败」。第 4 轮的首次重试答复未被受理，经会话回读确认后重新提交并收到续跑结果。[发送恢复](../../../reports/sso006-windows-desktop-new-session-20261211-115738/006-r4-continuation-recovered-send.json)

## 云效缺陷

本轮 5 个默认音色配音失败已并入 [MXIV-271](https://devops.aliyun.com/projex/project/9eddb6cefdaaf7f910039fed2d/bug#openWorkitemIdentifier=f04fff2ffc6f9b8bfd6cf3458f)，对应 5 张原始失败截图已上传并嵌入。同一缺陷还包含 SSO-014 的 3 个配音失败轮次。
