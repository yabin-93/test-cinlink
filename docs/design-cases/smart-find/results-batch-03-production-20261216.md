# AI 素材搜索第三批测试报告

SFIND-083 已提交云效缺陷 [FWXC-1072](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3866e1f0adb263b8f5f7e15c3c)。

2026-12-16 · CinLink 生产环境 · 首页 AI 素材搜索 · 未展开 More Settings

本批 13 条 P0，通过 12 条，未通过 1 条。按用例编号统计，跨会话、追问和重复播放均不重复计数。多轮检索与素材范围 6 条全部通过，工程与时间轴 7 条中 6 条通过。

[全部执行结果](results-001-100-production-20261216.md) · [用例定义](cases.md) · [执行状态](execution-status-001-100-production-20261216.json)

## SFIND-083 的两种打开方式

**从结果卡进入对应工程的操作未通过。** 在[测试会话](https://app.cinlink.ai/c/82fade77-dc7a-4e0c-93e5-0b6be441db9e)中，一次请求两个独立可编辑片段。两个 ZIP 的素材和剪辑区间正确，页面没有提供从各张卡片直接进入对应工程的按钮。

| 操作 | 实际结果 | 证据 |
|---|---|---|
| 先点击第二张，再点击第一张，最后再点第二张 | 下载了对应的三个 ZIP，编辑器标题和时间轴三次均为 4780 | [第二张](../../../reports/sfind-001-100-production-20261216/083-4780-timeline.png) · [第一张](../../../reports/sfind-001-100-production-20261216/083-4028-timeline.png) · [再点第二张](../../../reports/sfind-001-100-production-20261216/083-4780-again-timeline.png) |
| 比对两个工程包 | 两个独立工程，源素材校验一致。4028 对应原片 2～8 秒，4780 对应 14～20 秒 | [4028](../../../reports/sfind-001-100-production-20261216/083-4028.zip) · [4780](../../../reports/sfind-001-100-production-20261216/083-4780.zip) · [工程内容](../../../reports/sfind-001-100-production-20261216/083-zip-check.json) |
| 点击编辑区媒体列表中的 4028.zip | 提示已添加到项目素材库，当前画面仍为 4780 | [提示和时间轴](../../../reports/sfind-001-100-production-20261216/083-asset-timeline.png) |
| 改用顶部「选择工程」切至 4028，再切回 4780 | 两个工程均为 6 秒，在 0、3、5.9 秒核对编号和来源均正确 | [工程列表](../../../reports/sfind-001-100-production-20261216/083-menu-proof.png) · [4028](../../../reports/sfind-001-100-production-20261216/083-menu-4028-check.json) · [4780](../../../reports/sfind-001-100-production-20261216/083-menu-4780-check.json) |

建议为每张工程结果卡提供「进入编辑器」入口，并保留 ZIP 下载。复测时按第二张、第一张、第二张的顺序直接打开，检查标题、源片入点和画面能否同步切换。

## 逐项结果

| 用例 | 场景 | 状态 | 实际结果 | 会话与证据 |
|---|---|---|---|---|
| [SFIND-073](cases.md#sfind-073) | 扩大刚才命中的前后文 | 通过 | 首份 6 秒、144 帧均为 4078。扩展文件准确取自 7～15 秒，依次为 4028、4078、4780 各 24、144、24 帧。回放旧卡仍为 6 秒 4078。 | [会话](https://app.cinlink.ai/c/a18326cd-bdfc-4ef4-8243-7042c520a28b) · [首份](../../../reports/sfind-001-100-production-20261216/073a.mp4) · [扩展](../../../reports/sfind-001-100-production-20261216/073b.mp4) · [帧序](../../../reports/sfind-001-100-production-20261216/073b-proof.png) · [旧卡](../../../reports/sfind-001-100-production-20261216/073a-history-check.json) |
| [SFIND-074](cases.md#sfind-074) | 只缩短当前片段并保留原声 | 通过 | 两次下载分别为 13 秒（325 帧）及 10 秒（250 帧）。第二份首中尾映射到原片 74、79、83.96 秒，三处原声同步。时间轴从原片 74 秒起，音量 100%。 | [会话](https://app.cinlink.ai/c/5799076e-d821-4e91-b130-48eefb3043ce) · [首份](../../../reports/sfind-001-100-production-20261216/074a.mp4) · [再剪](../../../reports/sfind-001-100-production-20261216/074b.mp4) · [声画](../../../reports/sfind-001-100-production-20261216/074b-media.json) · [轨道](../../../reports/sfind-001-100-production-20261216/074b-timeline.png) |
| [SFIND-075](cases.md#sfind-075) | 追问不得擅自回到完整源片 | 通过 | 首轮 6 秒文件全部 144 帧均为 Q7D-4078。续轮明确限定在新片段，答复未发现 Q7D-4028，未将原片其他时段误作新片段命中。 | [会话](https://app.cinlink.ai/c/f9040c9d-64a1-46e8-a017-e7e751879956) · [首份](../../../reports/sfind-001-100-production-20261216/075a.mp4) · [范围限定](../../../reports/sfind-001-100-production-20261216/075b-end.png) |
| [SFIND-076](cases.md#sfind-076) | 从生成片段切回原始视频 | 通过 | 首轮 8～14 秒文件只含 4078。追问回到最初上传的 G1，预览对应原片 2～8 秒，实播可见 4028。原有 6 秒 4078 卡片仍可回放。 | [会话](https://app.cinlink.ai/c/cb525c9a-6833-4699-bddf-c7f28c8f36f9) · [原片位置](../../../reports/sfind-001-100-production-20261216/076b-reply.png) · [预览](../../../reports/sfind-001-100-production-20261216/076b-candidate-1-frame-1.png) · [旧卡](../../../reports/sfind-001-100-production-20261216/076a-history-1-proof.png) |
| [SFIND-078](cases.md#sfind-078) | 切换会话时不得带入另一条素材 | 通过 | 甲在 G2 的 11.292～12.417 秒预览到紫色三角形，乙在 G6 的 8～13.5 秒预览到蓝色圆形。甲追问未发现蓝色圆形，未引入乙的素材。乙重开及甲追问后原预览均可回放。 | [会话1](https://app.cinlink.ai/c/5c53f3be-9a7f-4192-ac29-445f7c6570e4) · [会话2](https://app.cinlink.ai/c/344ad337-74e6-4cd2-98a1-9a56e24a58cc) · [甲](../../../reports/sfind-001-100-production-20261216/078a-again-0-proof.png) · [乙](../../../reports/sfind-001-100-production-20261216/078b-again-0-proof.png) · [甲追问](../../../reports/sfind-001-100-production-20261216/078c-end.png) |
| [SFIND-080](cases.md#sfind-080) | 放弃待确认的导出后切换目标 | 通过 | 首轮列出 4～7 秒、17～19 秒等待确认。未确认即改查紫色，续轮只列采样时间 11.29～12.38 秒，位于 11.25～12.50 秒内，注明近似。刷新后两轮均无视频交付。 | [会话](https://app.cinlink.ai/c/9f7f0e5c-44c9-48ab-a4c0-9183d6e1baea) · [确认前](../../../reports/sfind-001-100-production-20261216/080a-end.png) · [改查](../../../reports/sfind-001-100-production-20261216/080b-end.png) · [重开](../../../reports/sfind-001-100-production-20261216/080b-reopen-check.json) |
| [SFIND-081](cases.md#sfind-081) | 从命中片段进入编辑器 | 通过 | 从结果卡进入已同步工程，单条视频轨长 13 秒，内嵌原声音量 100%。0、6、12 秒分别显示原片 72、78、84 秒，连续播放只有一路有声媒体，刷新重开一致。下载 325 帧，音画匹配。 | [会话](https://app.cinlink.ai/c/e08d69c4-f63c-4971-8841-480be60cc660) · [下载](../../../reports/sfind-001-100-production-20261216/081.mp4) · [轨道](../../../reports/sfind-001-100-production-20261216/081-card-timeline.png) · [连播](../../../reports/sfind-001-100-production-20261216/081-key-play-check.json) · [重开](../../../reports/sfind-001-100-production-20261216/081-reopen-check.json) · [声画](../../../reports/sfind-001-100-production-20261216/081-media.json) |
| [SFIND-082](cases.md#sfind-082) | 片段结尾不得继续播放源片 | 通过 | 在 5.5 秒定位原片 77.5 秒，续播及从头重播均停在 6 秒，无剩余媒体。文件共 150 帧，末帧对应 77.96 秒，原声对齐。封装时长 6.036 秒，未听到额外内容。 | [会话](https://app.cinlink.ai/c/0ebc9cdc-0294-4309-b7d0-8a5fb2133024) · [下载](../../../reports/sfind-001-100-production-20261216/082.mp4) · [片尾](../../../reports/sfind-001-100-production-20261216/082-tail-play-check.json) · [从头播放](../../../reports/sfind-001-100-production-20261216/082-start-play-check.json) · [声画](../../../reports/sfind-001-100-production-20261216/082-media.json) |
| [SFIND-083](cases.md#sfind-083) | 两张结果卡分别打开各自片段 | **未通过** | 两张结果卡只有 ZIP 下载入口，按 4780、4028、4780 顺序点击，编辑器均停在 4780。两个包的区间正确。改用顶部「选择工程」可切换至 4028 的 2～8 秒和 4780 的 14～20 秒，分别为 6 秒。结果卡直达要求未满足。 | [会话](https://app.cinlink.ai/c/82fade77-dc7a-4e0c-93e5-0b6be441db9e) · [会话结果](../../../reports/sfind-001-100-production-20261216/083-reply.png) · [工程包核验](../../../reports/sfind-001-100-production-20261216/083-zip-check.json) · [工程列表](../../../reports/sfind-001-100-production-20261216/083-menu-proof.png) |
| [SFIND-084](cases.md#sfind-084) | 拼接后核对时间轴与切点 | 通过 | 工程两段在 6 秒相接，0、5.9、6.1、7.2 秒及重开画面均正确。连续播放顺序正确，下载文件全 174 帧依次为 144 帧 4078 和 30 帧紫色三角形，无空档或音轨，总长 7.25 秒。 | [会话](https://app.cinlink.ai/c/c25e849a-7010-4f3e-b712-8cfedb2febec) · [下载](../../../reports/sfind-001-100-production-20261216/084.mp4) · [切点](../../../reports/sfind-001-100-production-20261216/084-proof.png) · [连播](../../../reports/sfind-001-100-production-20261216/084-ruler-play-check.json) · [重开](../../../reports/sfind-001-100-production-20261216/084-reopen-timeline.png) |
| [SFIND-085](cases.md#sfind-085) | 静音素材不得新增背景音乐 | 通过 | 单条视频轨长 6 秒，无其他轨道。首中尾均为 4078，连续播放无新增声音。下载的 MP4 共 144 帧，全部为 4078，无音频流。 | [会话](https://app.cinlink.ai/c/03581da3-1c0e-4e0c-bac8-15d8b826bf0a) · [下载](../../../reports/sfind-001-100-production-20261216/085.mp4) · [音轨](../../../reports/sfind-001-100-production-20261216/085-media.json) · [时间轴](../../../reports/sfind-001-100-production-20261216/085-card-timeline.png) · [连播](../../../reports/sfind-001-100-production-20261216/085-ruler-play-check.json) |
| [SFIND-087](cases.md#sfind-087) | 生成后再用对话裁剪并导出 | 通过 | 已同步的 13 秒原声工程从原片 72 秒开始。按工程 2～8 秒重剪后，下载文件 150 帧、6 秒，画面和原声对应原片 74～80 秒。重开工程起点 74 秒，音量 100%，首份文件及历史卡仍可用。 | [会话](https://app.cinlink.ai/c/7c82552f-cfbd-4efe-a764-d06ee98f65f1) · [首份](../../../reports/sfind-001-100-production-20261216/087a.mp4) · [再剪](../../../reports/sfind-001-100-production-20261216/087b.mp4) · [声画](../../../reports/sfind-001-100-production-20261216/087b-media.json) · [重开](../../../reports/sfind-001-100-production-20261216/087-reopen-timeline.png) · [历史](../../../reports/sfind-001-100-production-20261216/087a-history-check.json) |
| [SFIND-089](cases.md#sfind-089) | 超范围再编辑不得破坏已保存工程 | 通过 | 系统明确提示 9～11 秒超出 6 秒工程，未删除画面。操作前后和刷新重开后为相同的单条轨道和片段，均已同步，首尾仍为 4078。 | [会话](https://app.cinlink.ai/c/916155de-c613-4ae6-ae1a-a777adbffe7c) · [操作前](../../../reports/sfind-001-100-production-20261216/089-base-timeline.png) · [越界反馈](../../../reports/sfind-001-100-production-20261216/089b-end.png) · [操作后](../../../reports/sfind-001-100-production-20261216/089-after-timeline.png) · [重开](../../../reports/sfind-001-100-production-20261216/089-reopen-timeline.png) |

## 核验口径及待执行项

- 按解码后的帧数核对视频时长。编号和形状对照全帧，主持人片段抽查首、中、尾画面，并与原声波形比较。原声文件的封装时长比画面长约 0.03～0.04 秒。
- 首次在播放进度条按 Home 后立即播放，部分采样中进度值短暂保留上次定位值。改在时间尺定位后复查，进度与画面同步，081 再次用 Home 回零复查也正常。该现象未稳定复现，未另计失败。
- 本批结束时，100 条用例累计通过 53 条、未通过 3 条、阻塞 1 条、待执行 43 条。余下 3 条 P0 和 40 条 P1。091、092 需要可控的媒体加载错误或上传中断条件，097 需要两个互不共享的隔离测试账号。生产环境未人为断网或跨账号测试。
