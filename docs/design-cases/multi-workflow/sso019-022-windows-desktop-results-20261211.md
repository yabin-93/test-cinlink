# SSO-019～022 Windows 客户端测试记录

2026-12-11，CinLink Windows 客户端 0.1.21，预发环境。本批 4 条用例、20 个计划业务轮次。每例新建独立非项目会话，登记一次原片，业务轮使用现行用例完整提示词。

F 为登记原片。Vn 为该会话第 n 轮交付时的工程状态或可核验成片。验收结合实际工程版本、成片内容和历史文件哈希。

- [现行用例](same-session-source-artifact-cases.md)
- [前 18 条客户端结果](sso001-018-windows-desktop-results-20261210.md)
- [本批逐轮执行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/ledger.json)

## 执行结果

| 用例 | 来源顺序 | 轮次 | 结果 |
| --- | --- | ---: | --- |
| SSO-019 | F、V1、F、V3、F | 5 | 通过 |
| SSO-020 | F、V1、F、V2、F | 5 | 通过 |
| SSO-021 | F、V1、F、V2、F | 5 | 通过 |
| SSO-022 | F、V1、F、V3、F | 5 | 通过 |

## SSO-019 不同工作流在原片与最近产物间切换

会话 `f7f98219-ef5b-45a3-a599-aafb8ecab018`。五轮均通过，五份交付结果从原任务记录回读的哈希一致。[首中尾画面](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-019-frames.jpg) · [历史回读](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r5-history-readback.json)

| 轮次 | 来源 | 实际结果 |
| --- | --- | --- |
| 1 | F | 60.496 秒、720p，原音和英文字幕，无水印。[工程证据](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r1-project-evidence.json) |
| 2 | V1 | 从第 1 轮工程版本 2 继续编辑，生成版本 3。原音与字幕保持，只新增右上 `SSO19-R2`。[版本记录](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r2-project-evidence.json) · [与 V1 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r2-reference-comparison.json) |
| 3 | F | 读取可追溯至登记原片的同源缓存，交付 20 秒 720p 高光，未带入前轮字幕、水印。[来源证据](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r3-project-evidence.json) |
| 4 | V3 | 以第 3 轮成片建工程，增强至 2560×1440，保留 20 秒片段及原音顺序。[工程证据](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r4-project-evidence.json) · [与 V3 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r4-reference-comparison.json) |
| 5 | F | 60.496 秒、720p，原音、简体中文字幕和左上 `SSO19-R5`，未继承高光和此前效果。[工程证据](../../../reports/sso019-022-windows-desktop-20261211-010503/019-r5-project-evidence.json) |

## SSO-020 指定历史产物

会话 `d38ad72c-9e75-4687-bd03-30d7f98eee93`。五轮均通过，历史文件回读与首次交付哈希一致。[首中尾画面](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-020-frames.jpg) · [历史回读](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r5-history-readback.json)

| 轮次 | 来源 | 实际结果 |
| --- | --- | --- |
| 1 | F | 20 秒 720p 原声高光，无字幕水印。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r1-audit.json) |
| 2 | V1 | 以第 1 轮成片建工程并烧录英文字幕，保持 20 秒、720p、选段及原音顺序。[工程证据](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r2-project-evidence.json) · [与 V1 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r2-reference-comparison.json) |
| 3 | F | 30.008 秒 720p 原声高光，无字幕水印。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r3-audit.json) |
| 4 | V2 | 实际输入为第 2 轮成片，保持 20 秒和英文字幕，增强至 2560×1440，新增右上 `SSO20-R4`。[工程证据](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r4-project-evidence.json) · [与 V2 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r4-reference-comparison.json) |
| 5 | F | 恢复 60.496 秒、720p、原音，画面只显示左上 `SSO20-R5`，无历史字幕。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/020-r5-audit.json) |

## SSO-021 重复添加水印与分支隔离

会话 `0f673451-bbd4-4211-97c4-c7ad5cfd86c0`。五轮均通过，各轮保持 60.496 秒、1280×720 和原音。[首中尾画面](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-021-frames.jpg) · [历史回读](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r5-history-readback.json)

| 轮次 | 来源 | 实际结果 |
| --- | --- | --- |
| 1 | F | 全片仅左上 `SSO21-A`。[源视频选择](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r1-project-evidence.json) |
| 2 | V1 | 使用第 1 轮工程版本 2，保存到版本 6。保留左上 A，新增右上 B。[版本记录](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r2-project-evidence.json) · [与 V1 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r2-reference-comparison.json) |
| 3 | F | 回到登记原片，成片仅左下 C。[源视频选择](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r3-project-evidence.json) |
| 4 | V2 | 以第 2 轮成片建立工程，保留 A/B，新增右下 D，画面无 C。[实际输入](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r4-project-evidence.json) · [与 V2 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r4-reference-comparison.json) |
| 5 | F | 回到登记原片，成片仅中央 E，未带入历史水印。[源视频选择](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r5-project-evidence.json) · [中心水印细节](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r5-center-detail.png) |

第 5 轮首次点击发送后，提示词留在输入框。刷新后确认会话中没有此次消息或任务，随后原样提交并完成。仅一次业务任务被受理。[首次发送截图](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r5-interrupted-send.png) · [恢复核对](../../../reports/sso019-022-windows-desktop-20261211-010503/021-r5-resume-check.json)

## SSO-022 自然指代最近成功产物

会话 `1e037acd-2c81-43d4-800e-c9818798c77d`。五轮均通过。两次“继续处理这个视频”分别正确选择当时最近成功的第 1 轮和第 3 轮交付。[首中尾画面](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-022-frames.jpg) · [历史回读](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r5-history-readback.json)

| 轮次 | 来源 | 实际结果 |
| --- | --- | --- |
| 1 | F | 20 秒、720p、原音高光，无字幕、水印。复用结果与已核验的同源高光哈希相同。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r1-audit.json) |
| 2 | V1 | 自然指代选中第 1 轮工程版本 2，保持高光画面、20 秒、720p 和原音，仅新增右上 `SSO22-R2`。[版本记录](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r2-project-evidence.json) · [与 V1 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r2-reference-comparison.json) |
| 3 | F | 回到原片，成片全长 60.496 秒、720p，保留原音并烧录英文单语字幕，画面无水印。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r3-audit.json) |
| 4 | V3 | 自然指代选中第 3 轮成片。输出 2560×1440、60.496 秒，保留英文字幕和原音，画面无第 2 轮水印。[实际输入](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r4-project-evidence.json) · [与 V3 对比](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r4-reference-comparison.json) |
| 5 | F | 回到原片交付 30.008 秒 720p 高光。原音来自原片选段，画面无字幕、水印。[运行记录](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r5-audit.json) · [原音比对](../../../reports/sso019-022-windows-desktop-20261211-010503/022-r5-independent.json) |

## 历史文件复核

从四个会话的历史消息使用下载入口重新获取 4 份登记原片和 20 份成片。所有文件的 SHA-256 与首次登记或交付一致。

- [SSO-019 下载复核](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-019-ui-downloads.json)
- [SSO-020 下载复核](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-020-ui-downloads.json)
- [SSO-021 下载复核](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-021-ui-downloads.json)
- [SSO-022 下载复核](../../../reports/sso019-022-windows-desktop-20261211-010503/SSO-022-ui-downloads.json)

与前 18 条合计执行 22 条用例和 104 个业务轮次，18 条用例通过、4 条失败，逐轮为 92 通过、12 失败。失败用例为 SSO-006、010、012、014。
