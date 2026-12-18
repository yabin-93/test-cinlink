# SSO-001～018 Windows 客户端测试记录

本轮从 2026-12-10 执行至 2026-12-11，使用 CinLink Windows 客户端 0.1.21，预发环境。计划 18 条用例、84 个业务轮次。每例单独新建非项目会话并登记一次 `7MB.mp4`。业务轮使用现行用例原文，直接输入纯文本。

- [现行用例](same-session-original-cases.md)
- [本地执行断点和逐轮状态](../../../reports/sso001-018-windows-desktop-20261210-163433/ledger.json)
- [原片元数据及哈希](../../../reports/sso001-018-windows-desktop-20261210-163433/source.json)

**最终结果**　18 条用例和 84 个业务轮次全部执行。14 条用例通过、4 条未通过。逐轮为 72 通过、12 未通过。失败分布为 SSO-006 五轮、SSO-010 两轮、SSO-012 一轮、SSO-014 四轮。

## 执行结果

| 用例 | 计划轮次 | 最新结果 | 核验结果 |
| --- | ---: | --- | --- |
| SSO-001 | 2 | 通过 | 第 1 轮交付独立英文 SRT，共 15 条、最后一条结束于 60.46 秒，本地独立转录词序相似度 95.9%。第 2 轮交付 20.000 秒、1280×720 的 MP4，保留所选原片片段的音频，首中尾抽帧未见字幕或水印。两轮工具输入均可追溯到本会话登记的原片。 |
| SSO-002 | 3 | 通过 | 第 1 轮交付 60.496 秒、1280×720 的水印 MP4，首中尾均为右上角 `SSO-C2-R1`，抽样未见字幕。第 2 轮读回源自同一原片的增强版本，60.496 秒、2560×1440，保留原音，首中尾未见水印或字幕。第 3 轮交付同一原片对应的英文 SRT。 |
| SSO-003 | 4 | 通过 | 简体中文字幕、高光、水印、增强分别交付。高光为 30.008 秒，水印与增强回到 60.496 秒原片长度。增强成片未残留第 3 轮水印。 |
| SSO-004 | 5 | 通过 | 先交英文 SRT、左上角水印成片。接着交付无该水印的增强成片和 20 秒高光，最后交付原片全时轴的日文 SRT。 |
| SSO-005 | 5 | 通过 | 简体中文、日文、韩文、法文、西班牙文依次烧录。每轮交付一份 60.496 秒、1280×720 MP4，首中尾抽样的字幕语种正确，保留原英语音轨。 |
| SSO-006 | 5 | 未通过 | 5 种默认音色均未生成可交付的配音字幕 MP4。第 1 轮只交付文稿 JSON，第 2～5 轮重试后仍无法导出。 |
| SSO-007 | 5 | 通过 | 水印按右上、左上、右下、左下、右上切换。各成片回到原片规格和原音，首中尾仅显示本轮水印。 |
| SSO-008 | 5 | 通过 | 实际交付 20、30.008、15、25、20 秒高光。五轮均为 1280×720，所选片段音频与原片对应，抽帧未见水印或字幕。 |
| SSO-009 | 5 | 通过 | 字幕加水印与高光加增强交替交付。高光实测 30.008、20 秒，均为 2560×1440。其余三轮恢复完整原片时长，组合效果符合各轮要求。 |
| SSO-010 | 5 | 未通过 | 第 1、2 轮在审片和导出阶段报请求错误，未交付成片。第 3～5 轮韩文、法文、西班牙文字幕加水印均通过。 |
| SSO-011 | 5 | 通过 | 英文字幕高光和全片字幕加水印交替交付。高光为 20、30.008、15 秒，两轮全片均为 60.496 秒。 |
| SSO-012 | 5 | 未通过 | 第 2 轮未交付 MP4。第 1、3、4、5 轮通过，字幕、水印和增强均按各轮要求切换。 |
| SSO-013 | 5 | 通过 | 第 1、2、4、5 轮均交付同源 1440p `C5-A`，第 3 轮切换为 720p 英文字幕与 `C5-B` 成片。重复轮未累积水印或分辨率。 |
| SSO-014 | 5 | 未通过 | 第 1、3、5 轮未生成默认音色配音。第 4 轮文字回复称已导出，但没有成片入口。第 2 轮英文字幕加水印通过。 |
| SSO-015 | 5 | 通过 | 五轮业务均交付合格成片，各轮终态后刷新恢复到同一会话。原片及历史文件 ID 和本地回读哈希一致。 |
| SSO-016 | 5 | 通过 | 五次在任务运行中刷新，均恢复原任务并成片。补充登记意图后继续，原片只上传一次。 |
| SSO-017 | 5 | 通过 | 五轮完成后分别离开当前会话，再从客户端的最近记录重开同一会话。最终下载原片和五轮成片，哈希一致。 |
| SSO-018 | 5 | 通过 | 第 2～5 轮发送前播放第 1 轮及最近成片，随后仍按原片要求交付。末轮后从五张历史卡片下载，哈希一致。 |

## SSO-001 证据

- 会话 `bd020932-27d2-4264-a15e-52b6d14d7b70`，首次登记素材 `asset_a1e924ad-d03e-4c5a-8e2c-7f45bb8111b1`。原片本地回读 SHA-256 与测试素材一致。[登记证据](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r0-audit.json)
- 第 1 轮工具调用记录显示转写、字幕组装使用原片 ID。SRT 可读取，交付哈希一致，独立转录抽查提供语义及时间轴证据。[客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r1-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r1-audit.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r1-independent.json)
- 第 2 轮使用原片创建高光工程，选段为 39.95–45.05、19.25–26.65、45.35–52.85 秒，交付文件哈希一致。五段成片音频与原片样本的波形相关系数为 0.9585–0.9998。[客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r2-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r2-audit.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/001-r2-independent.json)

## SSO-002 证据

- 会话 `c9bad4d5-013c-4e10-93f1-6bc11a7df5b5`，原片再次随该会话登记消息附加并匹配原始 SHA-256。客户端对相同字节使用了同一素材 ID。[登记证据](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r0-audit.json)
- 第 1 轮从原片建工程并添加水印。音频样本与原片相同时刻匹配，水印首中尾一致。[客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r1-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r1-audit.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r1-independent.json)
- 第 2 轮复用已增强成片。工程读取结果中的视频轨指向登记原片，成片与该版本关联。四角和字幕区抽帧无第 1 轮效果，原音波形与原片一致。[客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r2-result.png) · [文件来源](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r2-lineage.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r2-independent.json)
- 第 3 轮命中以相同原片生成的英文 SRT，与 SSO-001 第 1 轮交付的文件 ID 和哈希一致。与本例第 1、2 轮 MP4 分开追溯，15 条字幕及音视频时间基准一致。[客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r3-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r3-audit.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/002-r3-independent.json)

## SSO-003 证据

- 会话 `1288346a-c887-44bb-a795-9f0770334f14`。[原片登记](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r0-audit.json)
- 第 1 轮为 15 条独立简体中文字幕，最后一条结束于 60.46 秒。首中尾抽查吻合原片关于医疗保障、癌症患者家庭和医疗法的语音。[来源](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r1-lineage.json) · [客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r1-result.png)
- 第 2 轮高光为 30.008 秒、1280×720，抽样保持源视频片段原音，首中尾未见字幕或水印。[独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r2-independent.json) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r2-audit.json)
- 第 3 轮为 60.496 秒、1280×720 的原声 MP4，首中尾均显示右下角 `SSO-C3-R3`，未见字幕或前轮裁剪残留。[运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r3-audit.json) · [首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-003-frames.jpg)
- 第 4 轮交付 60.496 秒、2560×1440 的原声 MP4，成片复用同源增强版本，哈希与 SSO-002 第 2 轮相同，未用本例第 3 轮带水印 MP4。[来源](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r4-lineage.json) · [独立复核](../../../reports/sso001-018-windows-desktop-20261210-163433/003-r4-independent.json)

## SSO-004 证据

- 会话 `8d674ca8-4034-4493-955a-70b5387f4cdc`。第 1 轮交付同源英文 SRT，共 15 条，末条结束于 60.46 秒。[原片登记](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r0-audit.json) · [第 1 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r1-audit.json)
- 第 2 轮的 60.496 秒、1280×720 成片首中尾均有左上角 `SSO-C4-R2`，音频与原片匹配。[第 2 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r2-audit.json) · [首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-004-frames.jpg)
- 第 3、4 轮分别命中同源增强与高光交付文件，保持 60.496 秒 2560×1440、20 秒 1280×720 的各自规格。首中尾没有前轮水印。[第 3 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r3-audit.json) · [第 4 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r4-audit.json)
- 第 5 轮从登记原片对应的英文语音文稿翻译，交付 15 条日文 SRT，末条结束于 60.46 秒。首中尾语义对应原片。[来源](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r5-lineage.json) · [客户端截图](../../../reports/sso001-018-windows-desktop-20261210-163433/004-r5-result.png)

## SSO-005 证据

- 会话 `3cb4a11e-684d-41c8-8c53-a5cdbf4c1064`。五轮均以登记原片建立工程或编辑时间轴，检查的成片未见前轮字幕残留。语言和语义按首中尾画面抽样复核，音轨按与原片对齐的各段波形核验。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-005-frames.jpg)
- [第 1 轮简体中文](../../../reports/sso001-018-windows-desktop-20261210-163433/005-r1-audit.json) · [第 2 轮日文](../../../reports/sso001-018-windows-desktop-20261210-163433/005-r2-audit.json) · [第 3 轮韩文](../../../reports/sso001-018-windows-desktop-20261210-163433/005-r3-audit.json) · [第 4 轮法文](../../../reports/sso001-018-windows-desktop-20261210-163433/005-r4-audit.json) · [第 5 轮西班牙文](../../../reports/sso001-018-windows-desktop-20261210-163433/005-r5-audit.json)

## SSO-006 证据

- 第 1 轮未通过。应用提示默认普通话音色生成失败，工具回执为“公开语言目录不属于当前桌面环境”。在原回复卡片选择“稍后重试默认普通话音色”后，同一任务转为已完成，只提供两份文稿 JSON，缺少带普通话配音和简体中文字幕的 MP4。[补槽与选择](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r1-default-voice-retry.png) · [终态截图](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r1-result.png) · [逐轮记录](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r1-audit.json)

- 第 2～5 轮按应用要求在原会话回复“重试”，分别跟踪各自的续跑任务，配音仍无法生成或导出。 [日语](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r2-result.png) · [韩语](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r3-result.png) · [法语](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r4-result.png) · [西班牙语](../../../reports/sso001-018-windows-desktop-20261210-163433/006-r5-result.png)

## SSO-007 证据

- 会话 `f53e61cd-a397-48fc-8c43-fb83240b9265`。五轮均使用登记原片，交付 60.496 秒、1280×720、保留原音的 MP4。逐轮首中尾核对了文字与位置，未见其他轮留下的水印或字幕。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-007-frames.jpg)
- [第 1 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/007-r1-audit.json) · [第 2 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/007-r2-audit.json) · [第 3 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/007-r3-audit.json) · [第 4 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/007-r4-audit.json) · [第 5 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/007-r5-audit.json)

## SSO-008 证据

- 会话 `e3e43332-21cd-4c8b-a96f-5c989bbfe3d9`。第 3、4 轮从登记原片分别剪出 15 秒、25 秒成片。第 5 轮与第 1 轮要求相同，交付命中原片对应的 20 秒版本，没有把第 4 轮成片继续剪短。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-008-frames.jpg)
- [20 秒](../../../reports/sso001-018-windows-desktop-20261210-163433/008-r1-audit.json) · [30 秒](../../../reports/sso001-018-windows-desktop-20261210-163433/008-r2-audit.json) · [15 秒](../../../reports/sso001-018-windows-desktop-20261210-163433/008-r3-audit.json) · [25 秒](../../../reports/sso001-018-windows-desktop-20261210-163433/008-r4-audit.json) · [再次 20 秒](../../../reports/sso001-018-windows-desktop-20261210-163433/008-r5-audit.json)

## SSO-009 证据

- 会话 `81db606d-30d1-4385-a4cb-5dc588674876`。五轮来源均追溯到登记原片，交付文件按轮对应。第 1、3、5 轮验证了字幕与本轮水印同在一份 720p MP4，第 2、4 轮为无字幕或水印的 1440p 原声高光。最终历史文件以相同 ID 回读，哈希与首次采集一致。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-009-frames.jpg) · [历史文件回读](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r5-history-readback.json)
- [第 1 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r1-audit.json) · [第 2 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r2-audit.json) · [第 3 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r3-audit.json) · [第 4 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r4-audit.json) · [第 5 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/009-r5-audit.json)

## SSO-010 证据

- 第 1 轮未通过。字幕和水印处理步骤显示完成，审片和导出阶段请求失败，客户端报告 `LOCAL_RUN_ERROR`，本轮没有 MP4。现有证据无法确定请求失败的根因。[失败截图](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r1-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r1-failed.json)

- 第 2 轮未通过。日文字幕和水印处理步骤完成后，客户端在审片和导出阶段报同类请求错误，未交付 MP4。[失败截图](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r2-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r2-failed.json)
- 第 3～5 轮均交付 60.496 秒、1280×720 的原声 MP4，每轮同时具备指定语种字幕及当轮水印。法文成片抽帧与 15 条字幕文件均未见亚美尼亚文字。[首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-010-frames.jpg) · [本轮法文字幕源文件](../../../reports/sso001-018-windows-desktop-20261210-163433/010-r4-french-subtitle-input.srt)

## SSO-011 证据

- 会话 `1c0dbfe0-e34e-403f-be8f-3eb1bad10c8b`。第 1、3、5 轮根据原片剪辑并保留所选段英语原音及对应英文字幕，未见水印。第 2、4 轮恢复完整原片，成片分别保留英文字幕和当轮水印 `C3-FULL2`、`C3-FULL4`。历史文件回读与首次采集一致。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-011-frames.jpg) · [历史文件回读](../../../reports/sso001-018-windows-desktop-20261210-163433/011-r5-history-readback.json)

## SSO-012 证据

- 第 1 轮通过。720p 原片成片同时保留英文字幕和右上角 `C4-R1` 水印。[运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/012-r1-audit.json)
- 第 2 轮未通过。客户端渲染临时文件填满 C 盘，监控记录中断。将本批已完成任务、且与已交付文件哈希匹配的临时目录移动至 D 盘后，根据独立逐轮记录恢复了断点。原会话和任务仍可定位，刷新后任务结束，但客户端报告 `Failed to fetch`，没有可交付的 MP4。临时目录中的 60.496 秒、2560×1440 文件仅作排查证据。[恢复前截图](../../../reports/sso001-018-windows-desktop-20261210-163433/012-r2-disk-recovery-before.png) · [终态截图](../../../reports/sso001-018-windows-desktop-20261210-163433/012-r2-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/012-r2-audit.json)

- 第 3 轮为 1440p 英文字幕成片，抽帧未见水印。第 4 轮为 720p 的英文字幕和右下角 `C4-R4` 成片。第 5 轮为 1440p 的英文字幕和左下角 `C4-R5` 成片。均为 60.496 秒并保留原英语音轨，历史交付以原 ID 回读且哈希一致。[首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-012-frames.jpg) · [历史文件回读](../../../reports/sso001-018-windows-desktop-20261210-163433/012-r5-history-readback.json)

## SSO-013 证据

- 会话 `5267511e-a79d-4f87-aa57-348289f6f4cc`。第 1、2、4、5 轮的相同要求交付同一原片对应的 2560×1440 版本，ID 与哈希保持，对比第 3 轮切回后无 `C5-B` 或字幕残留。五轮均保留初始原音及 60.496 秒时长。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-013-frames.jpg) · [历史文件回读](../../../reports/sso001-018-windows-desktop-20261210-163433/013-r5-history-readback.json)

## SSO-014 证据

- 会话 `3818d25f-bdd8-4079-aa81-8780be01cce0`。第 1、3、5 轮分别要求日语、普通话、法语默认音色配音，均未完成所需配音和同步字幕 MP4。第 1、5 轮按页面要求补充“重试”，保留续跑任务记录。[日语失败](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r1-result.png) · [普通话失败](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r3-result.png) · [法语失败](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r5-result.png)
- 第 2 轮为 60.496 秒、1280×720 原声 MP4，首中尾均显示英文字幕与 `C6-EN2` 水印，音频与原片匹配。[首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-014-frames.jpg) · [独立音频复核](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r2-independent.json)
- 第 4 轮客户端显示已完成，回复称已导出并等待交付，当前任务无成片卡片或可下载文件。[失败截图](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r4-result.png) · [运行记录](../../../reports/sso001-018-windows-desktop-20261210-163433/014-r4-audit.json)

## SSO-015 证据

- 会话 `a788c193-5ca9-4401-b482-3f7c59300b86`。每一轮交付后均实际刷新客户端工作区，恢复原任务卡和此前交付。来源及成片抽样符合本轮预期。逐轮核对客户端历史文件，最后通过客户端“下载”入口重新取得原片和五份成片，SHA-256 均与首次采集一致。[五轮首中尾画面](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-015-frames.jpg) · [末轮刷新后截图](../../../reports/sso001-018-windows-desktop-20261210-163433/015-r5-restored.png) · [全部历史文件回读](../../../reports/sso001-018-windows-desktop-20261210-163433/015-r5-history-readback.json)

## SSO-016 证据

- 会话 `28e44b5c-9a70-4588-a86b-1591b171676e`。首次登记时客户端询问如何处理，补充“只登记”后继续，复核到原登记消息仍关联相同原片和哈希。[补充登记](../../../reports/sso001-018-windows-desktop-20261210-163433/016-r0-registration-reply.png) · [原片回读](../../../reports/sso001-018-windows-desktop-20261210-163433/016-registration-linked-readback.json)
- 五个业务任务均在运行状态时刷新，刷新前后跟踪同一会话及同一受理任务。成片均命中已核验的同源对应版本，哈希与 SSO-015 相应成片一致。[末轮刷新前](../../../reports/sso001-018-windows-desktop-20261210-163433/016-r5-running-before-refresh.png) · [刷新后](../../../reports/sso001-018-windows-desktop-20261210-163433/016-r5-running-after-refresh.png) · [历史成片回读](../../../reports/sso001-018-windows-desktop-20261210-163433/016-r5-history-readback.json)

## SSO-017 证据

- 会话 `9c89e97e-7aaf-4598-88cf-71a7548f3c5e`。Windows 客户端没有独立会话页签，本例每轮通过回到会话入口离开当前视图，再从最近记录重开原会话。部分成片刚重开时尚未回显，最终等渲染完成后，原片和五轮成片均能从原任务卡下载，哈希一致。五份成片与 SSO-015 已核验的同源版本字节一致。[重开截图](../../../reports/sso001-018-windows-desktop-20261210-163433/017-r5-restored.png) · [客户端下载复核](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-017-ui-downloads.json)

## SSO-018 证据

- 会话 `5a36068a-f4b3-4173-a30c-402db8651fea`。第 2 轮发送前播放第 1 轮成片，第 3～5 轮发送前播放第 1 轮及最近成片。查看后仍使用文档原文发送，五轮交付与已核验的同源版本字节一致。末轮后从历史逐一下载原片和五份成片。[第 5 轮前播放第 1 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/018-r5-history-run_c1af8249-29a8-4e51-8bcd-7b7c9c3af764.png) · [第 5 轮前播放第 4 轮](../../../reports/sso001-018-windows-desktop-20261210-163433/018-r5-history-run_bed4d60d-5c26-44f7-9782-7feeba62f4c9.png) · [客户端下载复核](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-018-ui-downloads.json)

## 文件回读补充

- SSO-015～018 的 20 个业务成片均通过客户端“下载”入口重新取得，SHA-256 与首次采集一致。SSO-016 注册补充消息无独立原片下载按钮，原片身份按同一会话首条上传消息关联的 ID 和文件哈希复核。[SSO-015](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-015-ui-downloads.json) · [SSO-016](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-016-ui-downloads.json) · [SSO-017](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-017-ui-downloads.json) · [SSO-018](../../../reports/sso001-018-windows-desktop-20261210-163433/SSO-018-ui-downloads.json)
- 磁盘恢复过程中，已核对交付哈希的本批已完成导出临时目录移动至 `D:/CinLink-QA-Archives/sso001-018-windows-desktop-20261210-163433`，原有成片证据仍保存在本地报告目录。
