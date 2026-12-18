# CinLink 智能粗剪 RCUT-045～049 生产实测

2026-12-15 在浏览器空间 46 新建 5 个独立会话，**5 条通过**。每条用例均在首版会话内提出修改。

[用例正文](cases.md#rcut-045) · [逐条数据和证据索引](execution-status-045-049-production-20261215.json) · [原片校验值](../../../reports/rcut-045-049-production-20261215/fixture-hashes.json)

| 用例与会话 | 结论 | 初版产物 | 修改请求与实际反馈 | 最终时间轴与导出 |
|---|---|---|---|---|
| [RCUT-045](https://app.cinlink.ai/c/44a30cac-1c07-4285-af33-8a301db38d54) P0 | 通过 | 火车、热气球、黄色机器人各 3 秒，首版共 9 秒。 | 删除中间的热气球后，机器人自动前移，未手动调整。 | 火车和机器人紧接，3 秒处硬切，共 6 秒、144 帧，原声同步。 |
| [RCUT-046](https://app.cinlink.ai/c/af47b6ed-f24c-42fd-b742-1bc0c086a5d2) P0 | 通过 | 火车、热气球各 3 秒，首版共 6 秒。 | 补传 7MB.mp4，插入女讲者前 4 秒，热气球从第 3 秒顺延到第 7 秒。 | 三段可分别选中，3 秒和 7 秒硬切，导出 10 秒、240 帧，三段原声正确。 |
| [RCUT-047](https://app.cinlink.ai/c/8c2abb9d-0c54-460d-8681-778df58b8640) P0 | 通过 | 首版火车、热气球各 5 秒，合计 10 秒。 | 手动裁短火车至 3 秒并将热气球移到第 3 秒。保存后只要求 AI 更换结尾。 | 手动裁剪保留。火车 3 秒接机器人 5 秒，导出共 8 秒，切点与已保存版本一致。 |
| [RCUT-048](https://app.cinlink.ai/c/2c4c3ac4-2d26-4ec3-b0be-053fa4c632fe) P0 | 通过 | 火车与热气球各 4 秒，首版 8 秒。 | 添加时允许发送，提交后明确指出文件只有 16 字节、无法读取，等待重传。未生成替换成片。 | 原卡可打开，两段编号与边界未变。重导仍为 8 秒，第 4 秒切换，原声保留。 |
| [RCUT-049](https://app.cinlink.ai/c/cab1af02-6db0-4a4e-8201-9611a3bc945d) P0 | 通过 | 火车、热气球各 4 秒，首版共 8 秒。 | AI 将结尾换为 3 秒机器人。保存后刷新并离开，再从会话列表重开顶部编辑器。 | 重开后 4 秒火车接 3 秒机器人，导出 7 秒、168 帧，未回退或重复生成。 |

## 复核依据

从首版结果卡下载成片。修改后在编辑器中选择 MP4 导出，保留编辑器默认的 480P 清晰度，解码视频帧核对总长，逐段对照原片画面与音频波形。切点单独检查前一帧与后一帧。下表的分辨率分别对应首版结果卡和最终编辑器导出。时长按视频帧计算。

### RCUT-045 删除不满意的中间片段并自动衔接首尾

首尾片段编号未变，原片入点分别为 00:33 和 01:34。预览 2.85 秒为火车，3.14 秒为机器人。切点相邻帧与对应原片吻合，未发现黑帧、空隙或热气球残留。两段原声与源片的波形相关系数均为 0.9999。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 9 秒 | 216 | 1280x720 | [结果区](../../../reports/rcut-045-049-production-20261215/045-terminal.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/045-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/045-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/045-stable.png) · [MP4](../../../reports/rcut-045-049-production-20261215/045-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/045-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/045-cuts.json) |
| 修改后 | 6 秒 | 144 | 854x480 | [结果区](../../../reports/rcut-045-049-production-20261215/045B-terminal.png) · [更改记录](../../../reports/rcut-045-049-production-20261215/045B-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/045B-stable.png) · [结果卡视频](../../../reports/rcut-045-049-production-20261215/045B-card.mp4) · [编辑器导出](../../../reports/rcut-045-049-production-20261215/045B-editor-export.png) · [MP4](../../../reports/rcut-045-049-production-20261215/045B-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/045B-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/045B-cuts.json) · [预览来源](../../../reports/rcut-045-049-production-20261215/045B-sources.json) · [片段入点](../../../reports/rcut-045-049-production-20261215/045B-verification.json) · [切点前](../../../reports/rcut-045-049-production-20261215/045B-preview-2.85.png) · [切点后](../../../reports/rcut-045-049-production-20261215/045B-preview-3.15.png) · [预览时码](../../../reports/rcut-045-049-production-20261215/045B-preview.json) |

### RCUT-046 在已有粗剪中间插入新素材并顺延结尾

首尾片段编号保持，原片入点仍为 00:33 和 01:04。插入段文件校验值与 7MB.mp4 一致，入点为 0 秒。试听两个切点可听到原片中文旁白切到女讲者英文原声，再切回原片中文旁白。三段音频与源片的波形相关系数均为 0.9999。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 6 秒 | 144 | 1280x720 | [结果区](../../../reports/rcut-045-049-production-20261215/046-terminal.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/046-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/046-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/046-stable.png) · [MP4](../../../reports/rcut-045-049-production-20261215/046-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/046-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/046-cuts.json) |
| 修改后 | 10 秒 | 240 | 854x480 | [结果区](../../../reports/rcut-045-049-production-20261215/046B-terminal.png) · [插入段](../../../reports/rcut-045-049-production-20261215/046B-preview-4.5.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/046B-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/046B-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/046B-stable.png) · [结果卡视频](../../../reports/rcut-045-049-production-20261215/046B-card.mp4) · [编辑器导出](../../../reports/rcut-045-049-production-20261215/046B-editor-export.png) · [MP4](../../../reports/rcut-045-049-production-20261215/046B-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/046B-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/046B-cuts.json) · [预览来源](../../../reports/rcut-045-049-production-20261215/046B-sources.json) · [片段入点](../../../reports/rcut-045-049-production-20261215/046B-verification.json) · [逐段选择](../../../reports/rcut-045-049-production-20261215/046B-selected.json) · [预览时码](../../../reports/rcut-045-049-production-20261215/046B-preview.json) |

### RCUT-047 手动裁短开场后让 AI 只修改结尾

手动编辑后显示已同步，续改时未重述开场时长。机器人源区间为 01:34～01:39，开场仍为 00:33～00:36。两段原声与源片的波形相关系数均为 0.9999，预览及导出未恢复被剪掉的 2 秒。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 10 秒 | 240 | 1280x720 | [结果区](../../../reports/rcut-045-049-production-20261215/047-terminal.png) · [手动修剪后预览](../../../reports/rcut-045-049-production-20261215/047-manual-preview-5.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/047-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/047-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/047-stable.png) · [MP4](../../../reports/rcut-045-049-production-20261215/047-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/047-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/047-cuts.json) · [手动修剪](../../../reports/rcut-045-049-production-20261215/047-manual-stable.png) |
| 修改后 | 8 秒 | 192 | 854x480 | [结果区](../../../reports/rcut-045-049-production-20261215/047B-terminal.png) · [更改记录](../../../reports/rcut-045-049-production-20261215/047B-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/047B-stable.png) · [结果卡视频](../../../reports/rcut-045-049-production-20261215/047B-card.mp4) · [编辑器导出](../../../reports/rcut-045-049-production-20261215/047B-editor-export.png) · [MP4](../../../reports/rcut-045-049-production-20261215/047B-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/047B-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/047B-cuts.json) · [预览来源](../../../reports/rcut-045-049-production-20261215/047B-sources.json) · [片段入点](../../../reports/rcut-045-049-production-20261215/047B-verification.json) · [预览时码](../../../reports/rcut-045-049-production-20261215/047B-preview.json) |

### RCUT-048 补传损坏视频替换结尾时保护原工程

使用不可解码的 M-BAD-TRUNCATED.mp4。系统要求重新上传完整可播放的 MP4，未宣称替换成功。未补传其他素材。重开后原片入点仍为 00:33 和 01:04。原结果卡与重导均为 192 帧，逐帧画面相关系数最低 0.9983，音频相关系数 1.0000。按本条预期，允许在会话中提示错误。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 8 秒 | 192 | 1280x720 | [结果区](../../../reports/rcut-045-049-production-20261215/048-terminal.png) · [原始文件校验](../../../reports/rcut-045-049-production-20261215/048-corrupt.json) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/048-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/048-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/048-stable.png) · [MP4](../../../reports/rcut-045-049-production-20261215/048-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/048-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/048-cuts.json) |
| 原工程重导 | 8 秒 | 192 | 854x480 | [结果区](../../../reports/rcut-045-049-production-20261215/048B-terminal.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/048B-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/048B-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/048B-stable.png) · [编辑器导出](../../../reports/rcut-045-049-production-20261215/048B-editor-export.png) · [MP4](../../../reports/rcut-045-049-production-20261215/048B-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/048B-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/048B-cuts.json) · [预览来源](../../../reports/rcut-045-049-production-20261215/048B-sources.json) · [片段入点](../../../reports/rcut-045-049-production-20261215/048B-verification.json) · [添加附件](../../../reports/rcut-045-049-production-20261215/048B-attachment.png) · [反馈](../../../reports/rcut-045-049-production-20261215/048B-feedback.png) · [原工程复核](../../../reports/rcut-045-049-production-20261215/048B-original-readback.json) · [预览时码](../../../reports/rcut-045-049-production-20261215/048B-preview.json) |

### RCUT-049 AI 修改完成后刷新并重开最新工程导出

刷新前后同一会话中的任务编号、结果卡、时间轴片段编号和边界一致。开场与结尾分别取自原片 00:33～00:37 和 01:34～01:37，导出与预览的画面和声音相符。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 8 秒 | 192 | 1280x720 | [结果区](../../../reports/rcut-045-049-production-20261215/049-terminal.png) · [已提交的附件](../../../reports/rcut-045-049-production-20261215/049-preflight.json) · [更改记录](../../../reports/rcut-045-049-production-20261215/049-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/049-stable.png) · [MP4](../../../reports/rcut-045-049-production-20261215/049-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/049-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/049-cuts.json) |
| 修改后 | 7 秒 | 168 | 854x480 | [结果区](../../../reports/rcut-045-049-production-20261215/049B-terminal.png) · [更改记录](../../../reports/rcut-045-049-production-20261215/049B-form.json) · [时间轴](../../../reports/rcut-045-049-production-20261215/049B-stable.png) · [结果卡视频](../../../reports/rcut-045-049-production-20261215/049B-card.mp4) · [编辑器导出](../../../reports/rcut-045-049-production-20261215/049B-editor-export.png) · [MP4](../../../reports/rcut-045-049-production-20261215/049B-result.mp4) · [分段比对](../../../reports/rcut-045-049-production-20261215/049B-measure.json) · [切点](../../../reports/rcut-045-049-production-20261215/049B-cuts.json) · [预览来源](../../../reports/rcut-045-049-production-20261215/049B-sources.json) · [片段入点](../../../reports/rcut-045-049-production-20261215/049B-verification.json) · [刷新前](../../../reports/rcut-045-049-production-20261215/049B-before-refresh.png) · [重开后](../../../reports/rcut-045-049-production-20261215/049B-restored.png) · [恢复比对](../../../reports/rcut-045-049-production-20261215/049B-restored.json) · [预览时码](../../../reports/rcut-045-049-production-20261215/049B-preview.json) |

## 导出名称核对

| 用例 | 结果卡文件名 | 编辑器默认下载名 | 实测时长 |
|---|---|---|---|
| RCUT-045 | 火车·黄色机器人_6秒原声硬切.mp4 | 火车·热气球·黄色机器人_9秒原声硬切-480p.mp4 | 6 秒 |
| RCUT-046 | 火车-7MB-热气球_原速原声硬切10秒.mp4 | 火车-7MB-热气球_原速原声硬切10秒-480p.mp4 | 10 秒 |
| RCUT-047 | 火车开场接黄色机器人_8秒.mp4 | 火车开场接热气球_10秒-480p.mp4 | 8 秒 |
| RCUT-048 | 火车与热气球_原声硬切8秒.mp4 | 火车与热气球_原声硬切8秒-480p.mp4 | 8 秒 |
| RCUT-049 | 火车接黄色机器人_原声硬切.mp4 | 火车接热气球_8秒原声硬切-480p.mp4 | 7 秒 |

048 的下载名对应保留的原工程。其他用例按实际视频、原声和时间轴判定，命名差异单独记录。

## 执行记录

046、047、048 初次提交时跳转到登录页。恢复工作台后分别查询会话记录，未检出相同首轮指令，再完成提交。仅统计上表中的 5 个会话。本次未改动云效状态。
