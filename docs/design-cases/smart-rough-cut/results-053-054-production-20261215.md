# CinLink 智能粗剪 RCUT-053～054 生产实测

2026-12-15 在浏览器空间 48 使用两个独立会话执行，2 条通过。

[用例正文](cases.md#rcut-053) · [逐条数据和证据索引](execution-status-053-054-production-20261215.json) · [原片校验值](../../../reports/rcut-053-054-production-20261215/fixture-hashes.json)

| 用例与会话 | 结论 | 实测 |
|---|---|---|
| [RCUT-053](https://app.cinlink.ai/c/f6b2d48b-fc96-485c-b736-bda71c0c6744) | 通过 | 首版和三次修改依次为 8、7、9、10 秒。仅通过对话要求恢复第一版，未重复指定素材或时码。恢复后系统未自动导出，刷新会话后从顶部重开当前工程，手动导出 MP4。时间轴恢复为火车 4 秒接热气球 4 秒，两个片段音量均为 100%。新文件与首版各 192 帧，第 4 秒硬切，逐帧比对画面一致，原声音频对齐，无卫星或机器人残留。 |
| [RCUT-054](https://app.cinlink.ai/c/c02d4e11-3171-4176-9b73-fff256e6a4c8) | 通过 | 首版为火车和热气球各 5 秒。换镜并刷新后，时间轴、预览、结果卡和编辑器导出都是 5 秒火车接 3 秒黄色机器人，第 5 秒硬切。导出共 192 帧，两段原声与原片匹配。结果卡名称已更新，工程名和默认下载名保留首版的热气球与 10 秒，按设计单独记录命名风险。 |

## 时间轴和成片核对

每次修改均在原会话中发出。按时间轴核对两段视频的源入点、边界和音量。解码 MP4 后比对原片画面、切点前后帧和两段原声。下表中的时间以秒计，片段区间使用 F4 原片时码。

| 版本 | 源区间 | 切点 | 时长 | 帧数 | 证据 |
|---|---|---:|---:|---:|---|
| 053 首版 | 33～37 → 64～68 | 4 | 8 | 192 | [时间轴](../../../reports/rcut-053-054-production-20261215/053-stable.png) · [成片](../../../reports/rcut-053-054-production-20261215/053-result.mp4) · [音画核对](../../../reports/rcut-053-054-production-20261215/053-verified.json) |
| 053 第二版 | 33～37 → 94～97 | 4 | 7 | 168 | [时间轴](../../../reports/rcut-053-054-production-20261215/053B-stable.png) · [成片](../../../reports/rcut-053-054-production-20261215/053B-result.mp4) · [音画核对](../../../reports/rcut-053-054-production-20261215/053B-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/053B-preview-2.png) · [预览](../../../reports/rcut-053-054-production-20261215/053B-preview-5.5.png) |
| 053 第三版 | 288～294 → 94～97 | 6 | 9 | 216 | [时间轴](../../../reports/rcut-053-054-production-20261215/053C-stable.png) · [成片](../../../reports/rcut-053-054-production-20261215/053C-result.mp4) · [音画核对](../../../reports/rcut-053-054-production-20261215/053C-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/053C-preview-3.png) · [预览](../../../reports/rcut-053-054-production-20261215/053C-preview-7.5.png) |
| 053 第四版 | 288～294 → 94～98 | 6 | 10 | 240 | [时间轴](../../../reports/rcut-053-054-production-20261215/053D-stable.png) · [成片](../../../reports/rcut-053-054-production-20261215/053D-result.mp4) · [音画核对](../../../reports/rcut-053-054-production-20261215/053D-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/053D-preview-3.png) · [预览](../../../reports/rcut-053-054-production-20261215/053D-preview-8.png) |
| 053 恢复后 | 33～37 → 64～68 | 4 | 8 | 192 | [时间轴](../../../reports/rcut-053-054-production-20261215/053E-stable.png) · [成片](../../../reports/rcut-053-054-production-20261215/053E-result.mp4) · [导出面板](../../../reports/rcut-053-054-production-20261215/053E-editor-export.png) · [音画核对](../../../reports/rcut-053-054-production-20261215/053E-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/053E-preview-2.png) · [预览](../../../reports/rcut-053-054-production-20261215/053E-preview-6.png) |
| 054 首版 | 33～38 → 64～69 | 5 | 10 | 240 | [时间轴](../../../reports/rcut-053-054-production-20261215/054-stable.png) · [结果卡视频](../../../reports/rcut-053-054-production-20261215/054-card.mp4) · [成片](../../../reports/rcut-053-054-production-20261215/054-result.mp4) · [导出面板](../../../reports/rcut-053-054-production-20261215/054-editor-export.png) · [音画核对](../../../reports/rcut-053-054-production-20261215/054-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/054-preview-2.5.png) · [预览](../../../reports/rcut-053-054-production-20261215/054-preview-7.5.png) |
| 054 修改后 | 33～38 → 94～97 | 5 | 8 | 192 | [时间轴](../../../reports/rcut-053-054-production-20261215/054B-stable.png) · [结果卡视频](../../../reports/rcut-053-054-production-20261215/054B-card.mp4) · [成片](../../../reports/rcut-053-054-production-20261215/054B-result.mp4) · [导出面板](../../../reports/rcut-053-054-production-20261215/054B-editor-export.png) · [音画核对](../../../reports/rcut-053-054-production-20261215/054B-verified.json) · [预览](../../../reports/rcut-053-054-production-20261215/054B-preview-2.5.png) · [预览](../../../reports/rcut-053-054-production-20261215/054B-preview-6.5.png) |

RCUT-053 第二至第四版的结果卡仍显示「火车接热气球_8秒原声硬切.mp4」，对应成片实际为 7、9、10 秒。区分版本时已核对每轮请求、时间轴和视频内容。


## RCUT-054 命名核对

| 版本 | 结果卡 | 工程名 | 导出完成面板与实际下载名 |
|---|---|---|---|
| 054 首版 | 火车接热气球_10秒原声硬切.mp4 | 火车接热气球_10秒原声硬切 | 火车接热气球_10秒原声硬切-480p.mp4 |
| 054 修改后 | 火车接黄色机器人_8秒原声硬切.mp4 | 火车接热气球_10秒原声硬切 | 火车接热气球_10秒原声硬切-480p.mp4 |

导出设置页没有独立的文件名输入框。两轮均使用默认 MP4、480P，导出完成面板中的名称均与浏览器下载名一致。新版名称仍包含旧镜头和旧时长，容易混淆两个版本。自动改名规则待确认，按用例约定不单独判为缺陷。

## 执行记录

RCUT-054 首次提交后跳转登录页。返回工作台并检索会话，未找到相同请求，重新提交后进入表中会话。本次未变更云效状态。
