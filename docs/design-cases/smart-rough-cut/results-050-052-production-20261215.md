# CinLink 智能粗剪 RCUT-050～052 生产实测

2026-12-15 在浏览器空间 47 新建 3 个独立会话，**3 条通过**。每条用例均在首版会话内提出修改。

[用例正文](cases.md#rcut-050) · [逐条数据和证据索引](execution-status-050-052-production-20261215.json) · [原片校验值](../../../reports/rcut-050-052-production-20261215/fixture-hashes.json)

| 用例与会话 | 结论 | 初版产物 | 修改请求与实际反馈 | 最终时间轴与导出 |
|---|---|---|---|---|
| [RCUT-050](https://app.cinlink.ai/c/1a1aa6f8-887e-4d10-a8a7-88103d2436fc) P1 | 通过 | 火车 4 秒接热气球 10 秒，首版 14 秒。 | 系统指出新素材只有 8 秒，无法满足连续 10 秒。确认前原时间轴不变，无新增成片。按用例回复同意缩短后才执行替换。 | 导出 12 秒、288 帧。第 4 秒切换为完整的 8 秒中文视频，预览与 MP4 均听到「你好，机器人」，未循环或额外定格。 |
| [RCUT-051](https://app.cinlink.ai/c/4c8283d5-e3a3-499c-8ba8-3732f7402443) P1 | 通过 | 火车接热气球，共 8 秒。依次换成 7 秒机器人版、9 秒卫星版。 | 仅用自然语言要求恢复上一版，未指定镜头或时长，未点击撤销或旧结果卡。 | 从当前工程导出 7 秒、168 帧，第 4 秒切至黄色机器人，画面和原声与第二版一致。 |
| [RCUT-052](https://app.cinlink.ai/c/a1dfdf3f-8a29-4301-8dc0-80eb84847936) P1 | 通过 | 火车、热气球各 5 秒，共 10 秒。 | 系统明确指出原片缺少女讲者并暂停。选择补充素材后仅上传 7MB.mp4，未重传原片。 | 原工程保留火车 5 秒，后 5 秒换成女讲者。预览和导出均为 10 秒，原声正确，热气球已移除。 |

## 复核依据

从首版结果卡下载成片。修改后在编辑器中选择 MP4 导出，保留编辑器默认的 480P 清晰度，解码视频帧核对总长，逐段对照原片画面与音频波形。切点单独检查前一帧与后一帧。首版和中间版本使用结果卡文件，最终版本从会话顶部进入当前工程导出。时长按视频帧计算。

### RCUT-050 替换素材不足指定时长时先澄清再修改

原片火车区间为 00:33～00:37。结尾素材校验值与 M-SPEECH-ZH.mp4 一致，导出结尾和中文原声的波形相关系数为 0.9780。首次采集预览音频时，播放进度读数停在 5.09 秒，媒体已播到源片末尾。前台从切点前重播正常到 12 秒，未复现。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 14 秒 | 336 | 1280x720 | [结果区](../../../reports/rcut-050-052-production-20261215/050-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/050-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/050-stable.png) · [MP4](../../../reports/rcut-050-052-production-20261215/050-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/050-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/050-cuts.json) · [上传校验](../../../reports/rcut-050-052-production-20261215/050-preflight.json) · [澄清截图](../../../reports/rcut-050-052-production-20261215/050B-feedback.png) · [澄清与工程对照](../../../reports/rcut-050-052-production-20261215/050B-feedback.json) |
| 修改后 | 12 秒 | 288 | 854x480 | [结果区](../../../reports/rcut-050-052-production-20261215/050C-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/050C-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/050C-stable.png) · [结果卡视频](../../../reports/rcut-050-052-production-20261215/050C-card.mp4) · [编辑器导出](../../../reports/rcut-050-052-production-20261215/050C-editor-export.png) · [MP4](../../../reports/rcut-050-052-production-20261215/050C-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/050C-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/050C-cuts.json) · [预览来源](../../../reports/rcut-050-052-production-20261215/050C-sources.json) · [片段入点](../../../reports/rcut-050-052-production-20261215/050C-verification.json) · [预览时码](../../../reports/rcut-050-052-production-20261215/050C-preview.json) · [预览原声](../../../reports/rcut-050-052-production-20261215/050C-preview.webm) · [重播记录](../../../reports/rcut-050-052-production-20261215/050C-replay.json) · [预览片尾](../../../reports/rcut-050-052-production-20261215/050C-replay-end.png) · [导出试听](../../../reports/rcut-050-052-production-20261215/050C-listen.wav) |

### RCUT-051 连续修改后通过自然语言恢复上一版

首版、第二版、第三版均已下载核对。第三版打开编辑器时曾超时，回到原会话后成功读取，未重发指令。恢复回复中出现「第 3 版」字样，未新增结果卡。实际恢复的是本次对话第二份成片对应的内容。当前工程开场取原片 00:33～00:37，结尾取 01:34～01:37。重新导出与第二版逐帧对照，画面相关系数最低 0.9983，音频相关系数 1.0000。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 8 秒 | 192 | 1280x720 | [结果区](../../../reports/rcut-050-052-production-20261215/051-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/051-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/051-stable.png) · [MP4](../../../reports/rcut-050-052-production-20261215/051-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/051-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/051-cuts.json) · [上传校验](../../../reports/rcut-050-052-production-20261215/051-preflight.json) |
| 第二版 | 7 秒 | 168 | 1280x720 | [结果区](../../../reports/rcut-050-052-production-20261215/051B-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/051B-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/051B-stable.png) · [MP4](../../../reports/rcut-050-052-production-20261215/051B-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/051B-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/051B-cuts.json) |
| 第三版 | 9 秒 | 216 | 1280x720 | [结果区](../../../reports/rcut-050-052-production-20261215/051C-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/051C-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/051C-stable.png) · [MP4](../../../reports/rcut-050-052-production-20261215/051C-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/051C-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/051C-cuts.json) |
| 恢复后 | 7 秒 | 168 | 854x480 | [结果区](../../../reports/rcut-050-052-production-20261215/051D-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/051D-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/051D-stable.png) · [编辑器导出](../../../reports/rcut-050-052-production-20261215/051D-editor-export.png) · [MP4](../../../reports/rcut-050-052-production-20261215/051D-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/051D-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/051D-cuts.json) · [预览来源](../../../reports/rcut-050-052-production-20261215/051D-sources.json) · [片段入点](../../../reports/rcut-050-052-production-20261215/051D-verification.json) · [预览时码](../../../reports/rcut-050-052-production-20261215/051D-preview.json) |

### RCUT-052 缺少替换镜头时补传素材并继续修改原工程

查找期间出现一次「查看视频画面」失败，随后页面提示调用成功。等待补传时未新增成片，初版时间轴未变。补传后原轨道与开场片段编号保留，新结尾来源校验值匹配 7MB.mp4。第 5 秒硬切，结果卡和编辑器导出均为 240 帧，音频波形一致。编辑器首次下载未保存到本地，重新下载同一已完成文件后验证。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 10 秒 | 240 | 1280x720 | [结果区](../../../reports/rcut-050-052-production-20261215/052-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/052-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/052-stable.png) · [MP4](../../../reports/rcut-050-052-production-20261215/052-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/052-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/052-cuts.json) · [上传校验](../../../reports/rcut-050-052-production-20261215/052-preflight.json) · [澄清截图](../../../reports/rcut-050-052-production-20261215/052B-feedback.png) · [查找过程](../../../reports/rcut-050-052-production-20261215/052B-process.png) · [补传选择](../../../reports/rcut-050-052-production-20261215/052B-selection.png) · [等待上传](../../../reports/rcut-050-052-production-20261215/052B-before-upload.png) · [澄清与工程对照](../../../reports/rcut-050-052-production-20261215/052B-feedback.json) |
| 修改后 | 10 秒 | 240 | 854x480 | [结果区](../../../reports/rcut-050-052-production-20261215/052C-terminal.png) · [提交指令](../../../reports/rcut-050-052-production-20261215/052C-form.json) · [时间轴](../../../reports/rcut-050-052-production-20261215/052C-stable.png) · [结果卡视频](../../../reports/rcut-050-052-production-20261215/052C-card.mp4) · [编辑器导出](../../../reports/rcut-050-052-production-20261215/052C-editor-export.png) · [MP4](../../../reports/rcut-050-052-production-20261215/052C-result.mp4) · [分段比对](../../../reports/rcut-050-052-production-20261215/052C-measure.json) · [切点](../../../reports/rcut-050-052-production-20261215/052C-cuts.json) · [预览来源](../../../reports/rcut-050-052-production-20261215/052C-sources.json) · [片段入点](../../../reports/rcut-050-052-production-20261215/052C-verification.json) · [预览时码](../../../reports/rcut-050-052-production-20261215/052C-preview.json) · [上传校验](../../../reports/rcut-050-052-production-20261215/052C-preflight.json) · [导出试听](../../../reports/rcut-050-052-production-20261215/052C-listen.wav) |

## 导出名称核对

| 用例 | 结果卡文件名 | 编辑器默认下载名 | 实测时长 |
|---|---|---|---|
| RCUT-050 | 火车开场接中文口播_12秒.mp4 | 火车开场接热气球_14秒-480p.mp4 | 12 秒 |
| RCUT-051 | 无新增卡片 | 火车开场接热气球-480p.mp4 | 7 秒 |
| RCUT-052 | 火车与蓝衣女士讲话_原声硬切10秒.mp4 | 火车与热气球_原声硬切10秒-480p.mp4 | 10 秒 |

按实际视频、原声和时间轴判定，命名差异单独记录。

## 执行记录

051、052 初次提交时跳转到登录页。恢复工作台后分别查询会话记录，未检出相同首轮指令，再完成提交。仅统计上表中的 3 个会话。本次未改动云效状态。
