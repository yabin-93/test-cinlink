# SSO-006、010、012、014 Windows 客户端复测

2026-12-11，CinLink Windows 客户端 0.1.21，预发环境。按原用例提示词在四个独立新会话串行复测，每例五个业务轮次。每例登记一次同一份 `7MB.mp4` 原片，约 60.496 秒、1280×720、英文语音。所有业务轮处理会话最初登记的原片。

[现行用例](same-session-original-cases.md) · [上轮失败基线](sso001-018-windows-desktop-results-20261210.md) · [逐轮账本](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/ledger.json)

| 用例 | 上轮通过轮次 | 本轮结果 |
| --- | ---: | --- |
| SSO-006 | 0/5 | 未通过，0/5 |
| SSO-010 | 3/5 | 通过，5/5 |
| SSO-012 | 4/5 | 通过，5/5 |
| SSO-014 | 1/5 | 未通过，2/5 |

## SSO-006 默认音色配音与字幕

新会话 `3cdf0916-c724-41a8-a792-4a5489e2f02b`。普通话、日语、韩语、法语、西班牙语五轮均未交付要求的 MP4，结果维持未通过。

| 轮次 | 语言 | 实际结果 | 失败截图 |
| --- | --- | --- | --- |
| 1 | 普通话 | 按提示回复“重试”，仍未生成配音，无法导出成片。 | [终态](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r1-result.png) |
| 2 | 日语 | 按提示回复“重试”，仍未生成配音，无法导出成片。 | [终态](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r2-result.png) |
| 3 | 韩语 | 按提示回复“重试”，仍未生成配音和同步字幕。 | [终态](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r3-result.png) |
| 4 | 法语 | 提示配音生成失败，建议稍后重试或联系支持，未交付成片。 | [终态](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r4-result.png) |
| 5 | 西班牙语 | 提示配音生成失败，建议稍后重试或联系支持，未交付成片。 | [终态](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r5-result.png) |

原片登记首次提示缺少附件。按页面要求在同一会话补上 `7MB.mp4`，确认哈希后开始业务轮。第 1、3 轮“重试”答复遇到一次发送未受理，核对会话后重新提交并跟踪实际续跑任务。[登记补充](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r0-upload-clarification.png) · [第 1 轮续跑核对](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r1-send-recovery.json) · [第 3 轮续跑核对](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/006-r3-continuation-recovered-send.json)

## SSO-010 组合字幕切换与水印隔离

新会话 `4ea76fbd-122d-4793-aebd-ec0198e3fc8c`。五轮均交付 60.496 秒、1280×720 的完整 MP4，匹配原片英语音轨。各轮首、中、尾抽查的字幕语言、内容和本轮水印均符合预期。上轮第 1、2 轮审片和导出错误未复现。[首中尾画面](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-010-frames.jpg) · [历史回读](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r5-history-readback.json)

| 轮次 | 已核验效果 | 运行记录 |
| --- | --- | --- |
| 1 | 简体中文字幕，右上 `C2-ZH`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r1-audit.json) |
| 2 | 日文字幕，左上 `C2-JA`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r2-audit.json) |
| 3 | 韩文字幕，右下 `C2-KO`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r3-audit.json) |
| 4 | 法文字幕，左下 `C2-FR`。本轮 MP4 与已核对完整法文字幕的此前成片哈希一致，抽帧未见亚美尼亚文字。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r4-audit.json) · [对应法文字幕](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r4-french-subtitle-input.srt) |
| 5 | 西班牙文字幕，右上 `C2-ES`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/010-r5-audit.json) |

## SSO-012 组合效果增减与 1440p 导出

新会话 `c795df06-344e-4dca-b72a-5970c6579b08`。五轮均交付 60.496 秒 MP4，保留原片英语音轨及英文字幕。第 2 轮尝试从已有工程导出被客户端拦截，随后以原片建立工程并交付要求的 1440p 成片。上轮未交付的问题本次未复现。[首中尾画面](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-012-frames.jpg) · [历史回读](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r5-history-readback.json)

| 轮次 | 已核验效果 | 运行记录 |
| --- | --- | --- |
| 1 | 720p，右上 `C4-R1`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r1-audit.json) |
| 2 | 1440p，左上 `C4-R2`。 | [交付截图](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r2-result.png) · [原片来源与导出](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r2-project-evidence.json) |
| 3 | 1440p，画面无水印。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r3-audit.json) |
| 4 | 720p，右下 `C4-R4`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r4-audit.json) |
| 5 | 1440p，左下 `C4-R5`。 | [记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/012-r5-audit.json) |

## SSO-014 译制组合与原声组合交替

新会话 `365b260e-3baa-48de-9494-c00d1161fee2`。第 2、4 轮通过。两轮均交付 60.496 秒、1280×720 的原英语音轨、英文单语字幕与本轮水印 MP4。上轮第 4 轮缺少成片的问题未复现。第 1、3、5 轮仍未交付配音合成视频。[首中尾画面](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-014-frames.jpg) · [历史回读](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r5-history-readback.json)

| 轮次 | 结果 | 实际表现与证据 |
| --- | --- | --- |
| 1 | 失败 | 按页面提示重试，仍无法生成日语配音，未交付 MP4。[失败截图](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r1-result.png) |
| 2 | 通过 | 交付原声英文字幕版，左上 `C6-EN2`。[运行记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r2-audit.json) |
| 3 | 失败 | 应用提示语音服务环境错误，无法生成普通话配音，未交付 MP4。[失败截图](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r3-result.png) |
| 4 | 通过 | 交付原声英文字幕版，左下 `C6-EN4`。[成片截图](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r4-result.png) |
| 5 | 失败 | 应用提示语音服务环境错误，无法生成法语配音并同步字幕，未交付 MP4。[失败截图](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r5-result.png) |

第 1 轮初次发送未被受理，刷新回读确认后在同一会话提交并继续。[恢复核对](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/014-r1-recovered-send.json)

## 复测汇总

4 条用例全部执行，2 条通过、2 条未通过。逐轮共 12 通过、8 失败，失败截图均已保存。按本轮结果替换四条旧结论后，SSO-001～022 当前 20 条通过、2 条未通过。唯一两条未通过均涉及默认音色配音无法生成。

为避免重现上轮因 C 盘空间耗尽导致的中断，将 SSO-019～022 已交付且哈希核对一致的 11 份渲染临时目录移至 D 盘归档。[归档记录](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/prior-render-scratch-archive.json)

## 下载复核

从四个新会话使用客户端历史消息的下载入口重新获取 4 份原片与 12 份成片，全部文件的 SHA-256 与首次登记或交付一致。[SSO-006](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-006-ui-downloads.json) · [SSO-010](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-010-ui-downloads.json) · [SSO-012](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-012-ui-downloads.json) · [SSO-014](../../../reports/sso006-010-012-014-windows-desktop-rerun-20261211-094712/SSO-014-ui-downloads.json)
