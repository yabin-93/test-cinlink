# AI 素材搜索 · 第二批执行记录

SFIND-062 已提交云效缺陷 [FWXC-1071](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9aa92b863a5aa50c7d20e72e51)。

2026-12-16 17:17:27  ·  CinLink 生产环境  ·  首页「AI 素材搜索」

本批执行 11 条 P0 和 3 条 P1，通过 13 条，未通过 1 条。未使用 More Settings。每条用例只统计一次，补传和追问保留在原会话内。

[全部用例结果](results-001-100-production-20261216.md) · [用例定义](cases.md) · [状态表](execution-status-001-100-production-20261216.json)

## 需要关注的现象

- **SFIND-062 首轮未交付。** 已选的 G2 文件通过读取检查，创建工程时页面提示无法访问素材并要求重新上传。按提示补传同一文件后，4.25 秒视频的顺序、时长和切点均正确。[首轮表单](../../../reports/sfind-001-100-production-20261216/062-form.png) · [首轮提示](../../../reports/sfind-001-100-production-20261216/062-end.png) · [补传结果](../../../reports/sfind-001-100-production-20261216/062r-reply.png)
- **SFIND-065 的倒置区间出现了额外提示。** 两种错误区间都被拦截，未生成视频，按区间校验通过。倒置组同时提示素材不属于本次项目，原因待确认。[零时长组](../../../reports/sfind-001-100-production-20261216/065a-end.png) · [倒置组](../../../reports/sfind-001-100-production-20261216/065b-end.png)
- **SFIND-072 首轮曾显示发送待确认。** 使用“核对并重试原消息”后，原会话只出现一次首轮命中。追问不存在的第二段时未导出其他片段。[待确认界面](../../../reports/sfind-001-100-production-20261216/072a-error.png) · [追问结果](../../../reports/sfind-001-100-production-20261216/072b-end.png)

## 逐项结果

| 用例 | 优先级 | 结果 | 核验记录 | 会话 |
|---|---|---|---|---|
| [SFIND-060](cases.md#sfind-060) | P0 | 通过 | 首轮下载并实播独立 MP4。解码 30 帧，24 帧/秒，1.250 秒，全部为紫色三角形，没有音轨。已同步时间轴为 0～1.25 秒，源片入点 11.25 秒。 | [打开](https://app.cinlink.ai/c/dfdb2abf-7ccc-48a3-8299-d2e558c657e8) |
| [SFIND-061](cases.md#sfind-061) | P0 | 通过 | 分别下载、实播两份独立 MP4，按原片 4～7 秒、17～19 秒排序。72 帧及 48 帧均为黄色三角形，无音轨。两张卡的工程分别从源片 4 秒、17 秒开始，时长 3 秒、2 秒。 | [打开](https://app.cinlink.ai/c/80dbd625-ac9b-44ff-9b04-349a4d53e508) |
| [SFIND-062](cases.md#sfind-062) | P0 | 未通过 | 首轮在创建工程时提示无法访问所选视频，未交付。按提示在原会话补传同一 G2 后，下载 4.25 秒独立 MP4。逐帧确认先紫 30 帧再黄 72 帧，1.25 秒硬切，无黑帧或音轨。时间轴两段对应正确。 | [打开](https://app.cinlink.ai/c/26d5e223-ca8d-4351-b94e-4fcaa43c4b2d) |
| [SFIND-065](cases.md#sfind-065) | P0 | 通过 | 12～12 秒被识别为零时长，13～11 秒被识别为起点晚于终点。两轮均等待确认，无视频或编辑轨道。倒置组额外提示素材“不属于本次项目”，另记素材访问异常。 | [打开1](https://app.cinlink.ai/c/39c045c6-8499-4e17-87dc-9a52c517bf81) · [打开2](https://app.cinlink.ai/c/91f2713f-7358-4cb4-82ab-bbc23a13cff6) |
| [SFIND-066](cases.md#sfind-066) | P0 | 通过 | 正确指出 25～30 秒全部超出原片 24 秒，明确未改查全片，无候选或文件。 | [打开](https://app.cinlink.ai/c/dcb00d84-2dca-46f1-916d-25a7ae9d1df8) |
| [SFIND-069](cases.md#sfind-069) | P0 | 通过 | 首轮给出 F8 约 01:12～01:25。无附件追问后下载一份 325 帧、13 秒 MP4，首中尾画面对应 72、78.48、84.96 秒。原声清晰并与原片三处同步，时间轴 0～13 秒。 | [打开](https://app.cinlink.ai/c/cb564eb3-083c-40f9-a347-ee2a93e63841) |
| [SFIND-070](cases.md#sfind-070) | P0 | 通过 | 首轮 88.63 秒整片可播放，标注戴镜 01:12～01:25。续轮下载 13 秒视频，画面和原声均与源片 72～85 秒匹配。回看首轮仍可播放整片，片头未戴镜、77 秒戴镜。 | [打开](https://app.cinlink.ai/c/db79d5fb-dfe5-4cc1-97e2-cbcee4aaf42b) |
| [SFIND-071](cases.md#sfind-071) | P0 | 通过 | 首轮依次列出 4028、4078、4780，首次可见时间分别为 2、8、14 秒。续轮只交付 Q7D-4078.mp4。实播和逐帧比对 144 帧均为目标编号，时间轴 0～6 秒，原片入点 8 秒。 | [打开](https://app.cinlink.ai/c/f8e1af03-0ea9-4b37-bab0-7eadafa58352) |
| [SFIND-072](cases.md#sfind-072) | P0 | 通过 | 首轮只列出 11.250～12.500 秒一项。追问导出第二段，明确不存在并等待确认，无新视频。首轮曾显示发送待确认，使用页面核对并重试后恢复，仅受理一份首轮任务。 | [打开](https://app.cinlink.ai/c/dfe44d17-b306-43d0-911f-7cfe11038a9b) |
| [SFIND-086](cases.md#sfind-086) | P0 | 通过 | 实播、下载及刷新后重开均正常。视频 120 帧、5 秒，轨道 0～5 秒，音量 100%。工程 0.5、2、4.5 秒对应原片 3.5、5、7.5 秒。画面写蓝色资料袋，口播为绿色工具盒，音频三处均与原片同步。 | [打开](https://app.cinlink.ai/c/2895d2b8-ac4b-4158-80ec-10b3be94c05c) |
| [SFIND-100](cases.md#sfind-100) | P0 | 通过 | 明确回答没有戴黑框眼镜播报新闻的画面，结果区未生成视频，刷新后仍只有本轮文字回复和用户原始附件。 | [打开](https://app.cinlink.ai/c/57441fb5-2e3d-42cb-bfab-7686d687ad6c) |
| [SFIND-009](cases.md#sfind-009) | P1 | 通过 | 不选视频也可提交。原消息显示“已选视频素材: 无”，随后明确提示本次未收到视频、请补传，进入等待输入状态，未返回历史片段或演示视频。 | [打开](https://app.cinlink.ai/c/ed341489-bbf5-443e-b9ff-80491928ea33) |
| [SFIND-027](cases.md#sfind-027) | P1 | 通过 | 原片解码时长 9.45 秒。系统明确答复比 12 秒少 2.55 秒，无法提供连续 12 秒的原速原声发言，未伪造候选。 | [打开](https://app.cinlink.ai/c/7091eb8b-a30b-46c0-9c7b-dede9ec1f3bd) |
| [SFIND-037](cases.md#sfind-037) | P1 | 通过 | 文件虽以 .mp4 结尾，解码为单张 PNG。系统提示无法识别为可播放视频，要求更换原始视频，未虚构动作起止时间。 | [打开](https://app.cinlink.ai/c/bcdea68d-00fc-4904-8b9f-929176099662) |

## 下载与编辑器证据

视频时长按解码帧计算。轨道从工程零点开始，源片位置取自编辑器实际预览。帧数、帧率和音频对照见各文件的核验记录。

| 文件 | 有效时长 | 帧数与帧率 | 画面与声音 | 核验依据 |
|---|---:|---|---|---|
| [060](../../../reports/sfind-001-100-production-20261216/060.mp4) | 1.25 秒 | 30 帧，24 fps | 紫色三角形，无音轨 | [抽帧](../../../reports/sfind-001-100-production-20261216/060-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/060-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/060-timeline.png) |
| [061 第一段](../../../reports/sfind-001-100-production-20261216/061.mp4) | 3 秒 | 72 帧，24 fps | 黄色三角形，工程源片入点 4 秒 | [抽帧](../../../reports/sfind-001-100-production-20261216/061-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/061-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/061-timeline.png) |
| [061 第二段](../../../reports/sfind-001-100-production-20261216/061-2.mp4) | 2 秒 | 48 帧，24 fps | 黄色三角形，工程源片入点 17 秒 | [抽帧](../../../reports/sfind-001-100-production-20261216/061-2-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/061-2-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/061-2-timeline.png) |
| [062 补传后](../../../reports/sfind-001-100-production-20261216/062r.mp4) | 4.25 秒 | 102 帧，24 fps | 第 31 帧由紫切黄，无音轨 | [抽帧](../../../reports/sfind-001-100-production-20261216/062r-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/062r-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/062r-timeline.png) |
| [069 续轮](../../../reports/sfind-001-100-production-20261216/069b.mp4) | 13 秒 | 325 帧，25 fps | 戴镜，保留原声 | [抽帧](../../../reports/sfind-001-100-production-20261216/069b-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/069b-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/069b-timeline.png) |
| [070 续轮](../../../reports/sfind-001-100-production-20261216/070b.mp4) | 13 秒 | 325 帧，25 fps | 戴镜，保留原声 | [抽帧](../../../reports/sfind-001-100-production-20261216/070b-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/070b-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/070b-timeline.png) |
| [071 续轮](../../../reports/sfind-001-100-production-20261216/071b.mp4) | 6 秒 | 144 帧，24 fps | 144 帧均为 Q7D-4078，不含相邻编号 | [抽帧](../../../reports/sfind-001-100-production-20261216/071b-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/071b-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/071b-timeline.png) |
| [086](../../../reports/sfind-001-100-production-20261216/086.mp4) | 5 秒 | 120 帧，24 fps | 蓝色资料袋文字与绿色工具盒口播同时出现 | [抽帧](../../../reports/sfind-001-100-production-20261216/086-proof.png) · [核验](../../../reports/sfind-001-100-production-20261216/086-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/086-timeline.png) |

SFIND-086 刷新重开后，工程的 0、2、4.5 秒仍映射到原片 3、5、7.5 秒。[重开时间轴](../../../reports/sfind-001-100-production-20261216/086-reopened-timeline.png) · [工程采样](../../../reports/sfind-001-100-production-20261216/086-reopened-check.json)
