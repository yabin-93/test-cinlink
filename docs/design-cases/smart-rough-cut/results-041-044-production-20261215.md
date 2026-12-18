# CinLink 智能粗剪 RCUT-041～044 生产实测

2026-12-15 在浏览器空间 44 新建 4 个独立会话，**4 条通过**。每条用例均在首版会话内提出修改。

[用例正文](cases.md#rcut-041) · [逐条数据和证据索引](execution-status-041-044-production-20261215.json) · [原片校验值](../../../reports/rcut-041-044-production-20261215/fixture-hashes.json)

| 用例与会话 | 结论 | 初版产物 | 修改请求与实际反馈 | 最终时间轴与导出 |
|---|---|---|---|---|
| [RCUT-041](https://app.cinlink.ai/c/b08119d2-b8cd-4bc4-9e60-a4f0690a2f1b) P0 | 通过 | 近景、蓝光动作各 4 秒。两段源片均无音轨。 | 仅补传 7MB.mp4。首段编号不变，原蓝光结尾换成旗帜前的女讲者。 | 两段共 8 秒，第 4 秒硬切，女讲者原声保留。工程名与默认导出名仍沿用旧结尾。 |
| [RCUT-042](https://app.cinlink.ai/c/b958cd4f-f5c2-44a4-b016-121da063c0f5) P0 | 通过 | 火车、热气球各 5 秒，首版共 10 秒。 | 明确指出原片没有实拍足球进球镜头，暂停并提供补传选项。新增结果卡为 0。 | 原卡可重开，两个片段编号和边界未变。重导 10 秒，第 5 秒硬切，画面与原声保留。 |
| [RCUT-043](https://app.cinlink.ai/c/63bf303d-4400-4157-bc26-c375cb36de70) P1 | 通过 | 火车、热气球、火车各 3 秒，首尾可分别选中。 | 只把末段火车换成黄色机器人，前两段编号、画面和原声保持不变。 | 共 9 秒，分别在第 3、6 秒硬切。三段预览和导出均与原片匹配。 |
| [RCUT-044](https://app.cinlink.ai/c/96df8438-4059-4376-9335-422e801739a2) P1 | 通过 | 桌前男讲者 4 秒，红球画面 8 秒，原声为英文「Welcome to the train」。 | 开场和红球画面保留，结尾片段的源文件从 EN 换成 ZH。未增加配音轨。 | 共 12 秒，第 4 秒硬切。编辑器预览和导出均听到「你好，机器人」，无英文叠音。 |

## 复核依据

从首版结果卡下载成片。修改后在编辑器中选择 MP4 导出，保留编辑器默认的 480P 清晰度，解码视频帧核对总长，逐段对照原片画面与音频波形。切点单独检查前一帧与后一帧。下表的分辨率分别对应首版结果卡和最终编辑器导出。时长按视频帧计算。

### RCUT-041 不满意原结尾，补传新素材后换镜并导出

编辑器两段素材的文件校验值分别匹配 A 与本轮补传的 7MB.mp4，入点均为 0 秒。讲者画面按原比例居中，去掉左右留边后与源片的画面相关系数中位数为 0.9976，原声相关系数为 0.9798。新结果卡与编辑器导出均为 192 帧。卡片名为「近景接讲者_8秒.mp4」，编辑器下载名为「近景接动作_8秒-480p.mp4」。命名不属于本条通过条件，记录为易混淆项。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 8 秒 | 192 | 1720x720 | [结果区](../../../reports/rcut-041-044-production-20261215/041-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/041-editor.png) · [MP4](../../../reports/rcut-041-044-production-20261215/041-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/041-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/041-cuts.json) |
| 修改后 | 8 秒 | 192 | 1146x480 | [结果区](../../../reports/rcut-041-044-production-20261215/041B-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/041B-stable.png) · [结果卡视频](../../../reports/rcut-041-044-production-20261215/041B-card.mp4) · [编辑器导出](../../../reports/rcut-041-044-production-20261215/041B-editor-export.png) · [MP4](../../../reports/rcut-041-044-production-20261215/041B-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/041B-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/041B-cuts.json) · [预览来源](../../../reports/rcut-041-044-production-20261215/041B-sources.json) · [片段入点](../../../reports/rcut-041-044-production-20261215/041B-verification.json) · [结尾预览](../../../reports/rcut-041-044-production-20261215/041B-preview-6.png) |

### RCUT-042 找不到替代镜头时提示补传并保留原产物

未点击确认或补传。原视频轨仍取自上传原片的 00:33～00:38 和 01:04～01:09。首版和重导均为 240 帧，逐帧画面相关系数最低 0.9983，音频波形相关系数 1.0000。等待用户输入是本条反向用例的预期行为。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 10 秒 | 240 | 1280x720 | [结果区](../../../reports/rcut-041-044-production-20261215/042-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/042-editor.png) · [MP4](../../../reports/rcut-041-044-production-20261215/042-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/042-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/042-cuts.json) |
| 原工程重导 | 10 秒 | 240 | 854x480 | [结果区](../../../reports/rcut-041-044-production-20261215/042B-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/042B-stable.png) · [编辑器导出](../../../reports/rcut-041-044-production-20261215/042B-editor-export.png) · [MP4](../../../reports/rcut-041-044-production-20261215/042B-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/042B-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/042B-cuts.json) · [预览来源](../../../reports/rcut-041-044-production-20261215/042B-sources.json) · [片段入点](../../../reports/rcut-041-044-production-20261215/042B-verification.json) · [结尾预览](../../../reports/rcut-041-044-production-20261215/042B-preview-7.png) · [反馈](../../../reports/rcut-041-044-production-20261215/042B-feedback.png) · [原工程复核](../../../reports/rcut-041-044-production-20261215/042B-original-readback.json) |

### RCUT-043 相同镜头出现多次时仅替换指定的一次

预览对应原片 00:33～00:36、01:04～01:07、01:34～01:37。三段原声波形相关系数均不低于 0.9998。新结果卡和编辑器导出均为 216 帧，逐帧画面相关系数最低 0.9983。新结果卡名含「黄色机器人」，默认导出名仍为「火车_热气球_开场火车_9秒-480p.mp4」。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 9 秒 | 216 | 1280x720 | [结果区](../../../reports/rcut-041-044-production-20261215/043-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/043-editor.png) · [MP4](../../../reports/rcut-041-044-production-20261215/043-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/043-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/043-cuts.json) · [首尾选中记录](../../../reports/rcut-041-044-production-20261215/043-selection.json) |
| 修改后 | 9 秒 | 216 | 854x480 | [结果区](../../../reports/rcut-041-044-production-20261215/043B-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/043B-stable.png) · [结果卡视频](../../../reports/rcut-041-044-production-20261215/043B-card.mp4) · [编辑器导出](../../../reports/rcut-041-044-production-20261215/043B-editor-export.png) · [MP4](../../../reports/rcut-041-044-production-20261215/043B-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/043B-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/043B-cuts.json) · [预览来源](../../../reports/rcut-041-044-production-20261215/043B-sources.json) · [片段入点](../../../reports/rcut-041-044-production-20261215/043B-verification.json) · [结尾预览](../../../reports/rcut-041-044-production-20261215/043B-preview-8.png) |

### RCUT-044 画面相同但台词不对时替换结尾素材

中文结尾素材的文件校验值与 ZH 一致。导出结尾与中文源片的音频波形相关系数为 0.9780，与英文源片为 0.1265。首次预览采集期间，进度读数停在 5.67 秒，音频仍可听到完整中文句子。前台重播后正常到达片尾，未复现停滞。新卡片名为 ZH，默认导出名仍含 M-SPEECH-EN。

| 阶段 | 视频时长 | 帧数 | 分辨率 | 复核材料 |
|---|---|---|---|---|
| 首版 | 12 秒 | 360 | 1920x1080 | [结果区](../../../reports/rcut-041-044-production-20261215/044-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/044-editor.png) · [MP4](../../../reports/rcut-041-044-production-20261215/044-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/044-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/044-cuts.json) · [结尾预览](../../../reports/rcut-041-044-production-20261215/044-preview-4.15.png) · [预览音频](../../../reports/rcut-041-044-production-20261215/044-preview.webm) · [预览识别](../../../reports/rcut-041-044-production-20261215/044-preview.txt) · [成片识别](../../../reports/rcut-041-044-production-20261215/044-result.txt) |
| 修改后 | 12 秒 | 360 | 854x480 | [结果区](../../../reports/rcut-041-044-production-20261215/044B-terminal.png) · [时间轴](../../../reports/rcut-041-044-production-20261215/044B-stable.png) · [结果卡视频](../../../reports/rcut-041-044-production-20261215/044B-card.mp4) · [编辑器导出](../../../reports/rcut-041-044-production-20261215/044B-editor-export.png) · [MP4](../../../reports/rcut-041-044-production-20261215/044B-result.mp4) · [分段比对](../../../reports/rcut-041-044-production-20261215/044B-measure.json) · [切点](../../../reports/rcut-041-044-production-20261215/044B-cuts.json) · [预览来源](../../../reports/rcut-041-044-production-20261215/044B-sources.json) · [片段入点](../../../reports/rcut-041-044-production-20261215/044B-verification.json) · [结尾预览](../../../reports/rcut-041-044-production-20261215/044B-preview-4.15.png) · [预览音频](../../../reports/rcut-041-044-production-20261215/044B-preview.webm) · [前台重播](../../../reports/rcut-041-044-production-20261215/044B-recheck-preview.webm) · [片尾](../../../reports/rcut-041-044-production-20261215/044B-playback-end.png) · [预览识别](../../../reports/rcut-041-044-production-20261215/044B-preview.txt) · [成片识别](../../../reports/rcut-041-044-production-20261215/044B-result.txt) |

## 共同观察

041、043、044 的新结果卡名称已更新，工程名及编辑器默认导出文件名沿用首版。文件内容符合预期，但按文件名分辨版本容易出错。用例未要求自动改名，单独记录该现象。

## 执行记录

首次提交期间出现登录跳转或中断。恢复工作台后分别查询会话记录，未检出相同首轮指令，再完成提交。仅统计上表中的 4 个会话。本次未改动云效状态。
