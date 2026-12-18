# SSO-023～027 剪辑师多轮对话 · 生产复测

2026-12-11 起使用 Ego Lite 在 CinLink 生产 Web 执行。每例使用独立新会话，原片在本会话上传登记后逐轮提交[用例原文](editor-operation-cases.md)，未 @ 或附加前轮文件。

5 条用例，计划 25 个正式轮次，已提交 16 轮。12 通过、4 失败、9 阻塞、0 待复核、0 未完成、0 未执行。用例级结果为 2 条通过、3 条未通过、0 条阻塞、0 条待核验、0 条未执行。

原片为 7MB.mp4，60.495778 秒，1280×720，带英语原声。SHA-256 为 `9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96`。

## SSO-023 · 通过

[生产会话](https://app.cinlink.ai/c/1baa99f1-22bd-4f12-94cd-f057e41d97de) · [原片登记](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R0/accepted.png)

| 轮次 | 指定来源 | 结果 | 执行观察 | 证据 |
|---|---|---|---|---|
| R1 | F | Passed | 按原片建立高光工程，交付 30.016 秒 1280×720 MP4；五处语音匹配原英语音轨，成片画面未见新增字幕和水印。 实测 30.016 秒，1280×720，1 条音轨。 | [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R1/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R1/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R1/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R1/history-audit.json) |
| R2 | V1 | Passed | 任务显示选定上一版高光工程；成片 30.016 秒、1280×720，与第 1 轮五处语音完全匹配。抽查画面保留剪辑片段，简体中文字幕与原声内容及所在时间段一致。 实测 30.016 秒，1280×720，1 条音轨。 | [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R2/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R2/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R2/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R2/history-audit.json) |
| R3 | V1 | Passed | 任务以第 1 轮无字幕高光成片建立干净工程。英语原声与第 1 轮五处完全匹配，抽查成片仅见英文单语字幕，无第 2 轮中文字幕。添加轨道时出现一次不支持的设置，应用随后自动恢复并交付。 实测 30.016 秒，1280×720，1 条音轨。 | [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R3/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R3/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R3/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R3/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R3/history-audit.json) |
| R4 | V3 | Passed | 复制第 3 轮英字幕工程，保留片段、英文字幕和英语原声。首中末及另两处均见右上角 CLIENT-REVIEW。 实测 30.016 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R4/history-audit.json) |
| R5 | V3 | Passed | 任务明确选中第 3 轮不带审片水印的英文字幕成片，复制对应工程。成片实际为 2560×1440，片段、时长及五处英语原声音轨保留。抽查仍为同一英文字幕且无 CLIENT-REVIEW 水印。 实测 30.016 秒，2560×1440，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R5/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R5/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R5/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R5/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-023/R5/history-audit.json) |

## SSO-024 · 未通过

首次登记原片时应用跳回登录页。重新登录后，确认首页没有待发送请求，重新登记后开始正式轮次。

[生产会话](https://app.cinlink.ai/c/e3d21674-df84-4d2d-9730-0a632258958c) · [原片登记](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R0/accepted.png)

| 轮次 | 指定来源 | 结果 | 执行观察 | 证据 |
|---|---|---|---|---|
| R1 | F | Failed | 任务过程显示“复用原片高光文件”“已有文件可直接交付”。成片 SHA-256 与另一新会话 SSO-023 第 1 轮完全一致，确认复用了已有 30 秒产物。时长、画幅和原声符合要求，本轮从会话原片重新剪辑的分支未建立。 实测 30.016 秒，1280×720，1 条音轨。 | [失败过程截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/failure-trace.png) · [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R1/history-audit.json) |
| R2 | V1 | Blocked | 指定的 V1 未交付符合用例要求的版本。 |  |
| R3 | F | Passed | 按原片独立剪辑，20 秒版包含原片 46.593 和 51.071 秒处的语音，均超出第 1 轮 30 秒版的素材区间。英语原声保留，抽查无新增字幕或水印。 实测 20.011 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R3/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R3/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R3/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R3/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R3/history-audit.json) |
| R4 | V3 | Passed | 交付与第 3 轮同片段的 20 秒版，英语原声与上游五点完全相同。抽查仅有英文字幕并和两个选段的原话对应，未引入 30 秒版画面。 实测 20.011 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R4/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R4/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R4/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R4/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-024/R4/history-audit.json) |
| R5 | V2 | Blocked | 指定的 V2 未交付符合用例要求的版本。 |  |

## SSO-025 · 未通过

[生产会话](https://app.cinlink.ai/c/fa977b13-874d-40ec-89b1-6cad13fff70f) · [原片登记](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R0/accepted.png)

| 轮次 | 指定来源 | 结果 | 执行观察 | 证据 |
|---|---|---|---|---|
| R1 | F | Failed | 任务明确执行“核验并复用30秒高光文件”，成片哈希与 SSO-023 R1 完全一致。30 秒时长、原声和画幅符合要求，本会话未从原片建立新的无字幕母版。 实测 30.016 秒，1280×720，1 条音轨。 | [失败过程截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/failure-trace.png) · [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-025/R1/history-audit.json) |
| R2 | V1 | Blocked | 指定的 V1 未交付符合用例要求的版本。 |  |
| R3 | V1 | Blocked | 指定的 V1 未交付符合用例要求的版本。 |  |
| R4 | V1 | Blocked | 指定的 V1 未交付符合用例要求的版本。 |  |
| R5 | V2 | Blocked | 指定的 V2 未交付符合用例要求的版本。 |  |

## SSO-026 · 通过

[生产会话](https://app.cinlink.ai/c/fa1568bc-d8f4-4e90-867c-6dcd2894f882) · [原片登记](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R0/accepted.png)

| 轮次 | 指定来源 | 结果 | 执行观察 | 证据 |
|---|---|---|---|---|
| R1 | F | Passed | 从本会话登记的原片制作英文字幕母版。完整原片、英语原声和 720p 保留，抽查五处英文单语字幕与原声内容相符，未见新增水印。 实测 60.501 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R1/history-audit.json) |
| R2 | V1 | Passed | 复制第 1 轮完整英文字幕母版，画面、英文字幕和英语原声保留。首中末及另两处均见右上角 INTERNAL。 实测 60.501 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R2/history-audit.json) |
| R3 | V1 | Passed | 任务复制第 1 轮无水印字幕母版。抽查均为右上角 CLIENT，未见 INTERNAL。英文字幕、画面和完整英语原声保留。 实测 60.501 秒，1280×720，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R3/history-audit.json) |
| R4 | V1 | Passed | 从第 1 轮无水印英文字幕母版复制工程并升至 2560×1440，完整时长、英文字幕和英语原声保留。抽查未见 INTERNAL 或 CLIENT；等宽显示时字幕相对字号较母版小。 实测 60.501 秒，2560×1440，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R4/history-audit.json) |
| R5 | F | Passed | 从原片重建干净工程。1440p 成片复核完整时长与英语原声，抽查画面与原片匹配，未继承字幕、INTERNAL 或 CLIENT。 实测 60.501 秒，2560×1440，1 条音轨。 | [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/media-audit.json) · [对照抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/overlay-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-026/R5/history-audit.json) |

## SSO-027 · 未通过

[生产会话](https://app.cinlink.ai/c/b7f2ca2e-11f0-4831-8db1-a553746296e5) · [原片登记](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R0/accepted.png)

| 轮次 | 指定来源 | 结果 | 执行观察 | 证据 |
|---|---|---|---|---|
| R1 | F | Failed | 过程显示“交付已有原声高光”。其 SHA-256 与 SSO-024 R3 完全一致；成片参数符合要求，本轮未从原片建立独立的 20 秒提案。 实测 20.011 秒，1280×720，1 条音轨。 | [失败过程截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/failure-trace.png) · [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R1/history-audit.json) |
| R2 | F | Failed | 本轮要求重新从原片剪 30 秒独立提案，过程显示“已有文件可直接交付”。下载的文件 SHA-256 与 SSO-023 R1 一致，未建立本会话要求的新分支。 实测 30.016 秒，1280×720，1 条音轨。 | [失败过程截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/failure-trace.png) · [任务过程](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/latest-live.json) · [终态截图](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/terminal.png) · [成片抽帧](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/frames.jpg) · [媒体校验](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/media-audit.json) · [历史回读](../../../reports/sso023-027-ego-production-20261211-175125/SSO-027/R2/history-audit.json) |
| R3 | V2 | Blocked | 指定的 V2 未交付符合用例要求的版本。 |  |
| R4 | V1 | Blocked | 指定的 V1 未交付符合用例要求的版本。 |  |
| R5 | V4 | Blocked | 指定的 V4 未交付符合用例要求的版本。 |  |

## 失败归因

SSO-024 R1、SSO-025 R1、SSO-027 R2 交付了与 SSO-023 R1 同哈希的 30 秒高光。SSO-027 R1 交付了与 SSO-024 R3 同哈希的 20 秒高光。任务过程同时记录了复用已有文件或直接交付，未为目标会话建立提示词要求的剪辑版本。相关依赖轮次按用例规则阻塞。

16/16 份交付文件刷新后可回读，SHA-256 与首次下载相同。两个 1440p 无水印版本与各自指定的输入对应。

## 验收证据

通过交付卡下载成片并完整解码，核对实际分辨率、时长、原声音轨和画面。对有依赖的轮次，以指定导出作为音画对照基线，并结合本轮任务中的工程选择、字幕和水印状态判断。报告以可观察证据为准，工程版本号未显示时保留任务过程与成片对照。

[逐轮原始记录](../../../reports/sso023-027-ego-production-20261211-175125/ledger.json)
