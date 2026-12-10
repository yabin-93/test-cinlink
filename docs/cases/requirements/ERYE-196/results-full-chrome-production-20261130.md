# ERYE-196 Chrome 生产全量回归

2026-11-30，Chrome 直连 CinLink 生产环境。[本轮测试项目](https://app.cinlink.ai/?project_id=2038b8c1-8f49-4ae2-a1ae-aebdc6e5a488)。范围为现行 ERYE196-001～032，027 按范围决定暂缓。

本轮状态为 10 条通过、5 条失败、1 条阻塞、5 条待执行、1 条暂缓、10 条已启动待核验。32 条固定自动化状态均为 PLAN。

已确认的 5 条失败见[缺陷报告](../../../defects/ERYE196-confirmed-failures-production-20261201.md)。

| 用例 | 本轮结果 | 固定自动化 | 实测观察 | 会话 |
|---|---|---|---|---|
| [ERYE196-001](cases.md#erye196-001) | 失败 | PLAN | 原文字幕任务 74 秒完成，返回 5 段 SRT 并打开可编辑 20 秒工程。预览从 0.82 秒播放至 20.00 秒，原声未静音。固定字符数 60，保存第一条为 Subtitle save check 后，刷新仍与下一条拼为 Subtitle save checkdown the entirety of our nation's healthcare law.，该行由 0.14～3.91 秒变为 0.14～7.68 秒，当前列表 7→6 条。 | [打开](https://app.cinlink.ai/c/46ac3ed7-83fb-4b44-b9b6-2e8ca726730e) |
| [ERYE196-002](cases.md#erye196-002) | 通过 | PLAN | 20 秒保存稿固定字符数 6。移动到约 5 秒和 15 秒，15.01 秒预览与时间线 00:15:00 在帧精度内一致。缩放 1→1.5→1 及媒体/字幕切换保持该位置；以时间线为独立基线，分屏读取 34 条字幕，刷新前后文字、时码、顺序和总数逐条一致。原声由视频片段保留，音量 100%。 | [打开](https://app.cinlink.ai/c/46ac3ed7-83fb-4b44-b9b6-2e8ca726730e) |
| [ERYE196-003](cases.md#erye196-003) | 阻塞 | PLAN | 准备三份独立 20 秒稿。三组中文及同文对照均落在标为原文字幕的轨道，未建立可辨识的独立译文通道。按通道定位的正式步骤需正确基线。 | [打开](https://app.cinlink.ai/c/d7cfd8c5-7106-47fe-a92a-fc7826cb59f5) |
| [ERYE196-004](cases.md#erye196-004) | 通过 | PLAN | A 先澄清同文目标，选 10～12 秒后仅该条改 Ready。B 先澄清两个矛盾起止，选择 5～7 秒后只应用这组时间。C 先要求说明步长，确认 0.5 秒后变为 4.50～6.50 秒。三组刷新核对目标和对照均正确。 | [打开](https://app.cinlink.ai/c/8828edad-7163-4b05-8743-7d8ec87490c7) |
| [ERYE196-005](cases.md#erye196-005) | 已启动待核验 | PLAN | Chrome 恢复后，B 准备指令已实际受理。当前编辑区可见 20 秒 005 对照 B 及 4～6 秒 B 固定。A 的 4～6 秒 Welcome 已确认。选择工程面板加载和操作超时，正式并发切换步骤待续跑。 | [打开](https://app.cinlink.ai/c/daa5ac39-9f96-42e4-8db2-bfe5cf320be9) |
| [ERYE196-006](cases.md#erye196-006) | 通过 | PLAN | 主片 5 秒分割，源 4.90/5.10 秒连续；追加稿在 24 秒分割，B 源 3.90/4.10 秒连续。0/20 秒分割及裁头 21 秒明确拒绝。1 倍缩放、40 像素/秒下可裁至 0.13 秒，继续缩短吸附 0.08 秒，等保存后刷新重开仍为 0.08 秒。 | [打开](https://app.cinlink.ai/c/abaf9718-03b2-411e-88d1-e437ce3ea9cc) |
| [ERYE196-007](cases.md#erye196-007) | 通过 | PLAN | 原生分割后裁右段，工程 19 秒；时间线 6 秒对应源 7 秒。移除后仅保留 0～4 秒，素材库中的源文件仍可播放至 20 秒。一次原生撤销后刷新重开，恢复 0～4 秒与 4～19 秒两段，原声保持。 | [打开](https://app.cinlink.ai/c/23a65f3e-4be8-4fa7-bb6f-4867a1a5817b) |
| [ERYE196-008](cases.md#erye196-008) | 已启动待核验 | PLAN | B 组实测 6、60、100 时分别为 34、6、5 条，拼合全文相同。端点保持 6 和 100，已恢复成原设置 6。A 组改时及双 SRT 尚待执行。 | [打开](https://app.cinlink.ai/c/46ac3ed7-83fb-4b44-b9b6-2e8ca726730e) |
| [ERYE196-009](cases.md#erye196-009) | 已启动待核验 | PLAN | A 导入两条原文字幕，新增/删除 7～9 秒 Added caption 正常，其他字幕保持。B 组真实烧录稿 23a65f3e 明确提示无可编辑字幕，确认未修改烧录文字。A 的跨刷新核对待补。 | [打开](https://app.cinlink.ai/c/ab826c0e-da15-4a58-9b67-b0f8b8a7aced) |
| [ERYE196-010](cases.md#erye196-010) | 已启动待核验 | PLAN | 4～6 秒 Welcome 及 10～12 秒 Second caption 基线已准备。单条字号 24 和黄色修改已正式受理，实际效果、撤销及特殊字符分支待核验。 | [打开](https://app.cinlink.ai/c/8828edad-7163-4b05-8743-7d8ec87490c7) |
| [ERYE196-011](cases.md#erye196-011) | 已启动待核验 | PLAN | A 组保存的 BGM 为 50%，原声 100%。预览推进，静音只切 BGM，解除后刷新仍 50%。B 组实际 100%→50%→25%→50%→100%，刷新后仍为 100%。待补同区间混音的声音组成比对。 | [打开](https://app.cinlink.ai/c/7ca81964-c6fe-4023-8ea8-1128b695e8fd) |
| [ERYE196-012](cases.md#erye196-012) | 已启动待核验 | PLAN | 20 秒保存稿有 5 个可编辑配音片段，前两段 0.16～7.68、8.60～11.52 秒，匹配可编辑中文文案，原声静音。第一段实际预览推进。同一保存稿已交付的 480P 成片两段音频均识别为中文，第二段自动转写无法确认与字幕逐字对应，仍待试听及刷新复核。 | [打开](https://app.cinlink.ai/c/b1f4959a-588e-415f-8840-0cbc6af296ce) |
| [ERYE196-013](cases.md#erye196-013) | 失败 | PLAN | 文字 CinLink Test 位于左下，两类水印时间线均为 0～20 秒。替换后图片面板明确显示 TP13-watermark-B.png。对话撤销报告已保存，但预览图片身份与替换后相同，刷新面板仍为 B。因未恢复 A，未用重做结果代替撤销验收。 | [打开](https://app.cinlink.ai/c/22498b67-f18e-4b5a-afda-42f6ab1d93c0) |
| [ERYE196-014](cases.md#erye196-014) | 已启动待核验 | PLAN | 第一份双字幕、BGM 100% 基线创建已受理。第二份准备页加载超时，正式修改尚未提交。 | [打开](https://app.cinlink.ai/c/7533f560-6520-4537-92c2-d04857190644) |
| [ERYE196-015](cases.md#erye196-015) | 已启动待核验 | PLAN | 手动目标改为 Manual 后，正式对话将第二条移到 10.50～12.50 秒。已提交 BGM 50% 与文字水印 Mixed history 一次整组修改。 | [打开](https://app.cinlink.ai/c/22498b67-f18e-4b5a-afda-42f6ab1d93c0) |
| [ERYE196-016](cases.md#erye196-016) | 通过 | PLAN | 双页核对同一 20 秒保存稿。A 只发送一次 4～6 秒改为 Tab A，运行中仍可切面板且未提交第二条。B 通过原生字幕面板在 A 运行中保存 10～12 秒为 Tab B。刷新重开后两处均正确，视频原声和 20 秒总时长保持。 | [打开](https://app.cinlink.ai/c/7ca81964-c6fe-4023-8ea8-1128b695e8fd) |
| [ERYE196-017](cases.md#erye196-017) | 通过 | PLAN | 先刷新核实 BGM 及原声音量 100%、未静音。降音只提交一次，出现停止任务按钮时刷新。原卡 506 秒完成，BGM 50%、原声 100%，两条字幕和 20 秒视频保持。重开工程并播放，预览进度进入 1.59 秒。 | [打开](https://app.cinlink.ai/c/4fed1630-5149-4221-a7d5-8369b64a4d47) |
| [ERYE196-018](cases.md#erye196-018) | 通过 | PLAN | 缺失 B 明确提示上传，原稿 20 秒。补传只登记，原任务待确认。通过表单只提交一次追加，视频 A 为 0～20 秒、B 为 20～30 秒。预览 19.78 秒时 A 可解码且未静音，播放跨过接点并进入 B 源约 0.78 秒，B 可解码且未静音。刷新重开仍只追加一段 B。 | [打开](https://app.cinlink.ai/c/daa5ac39-9f96-42e4-8db2-bfe5cf320be9) |
| [ERYE196-019](cases.md#erye196-019) | 通过 | PLAN | 独立媒体检测确认合法源 5 秒、有音轨、首中尾均可解码；损坏源无可解码帧。合法文件可登记，从素材面板播放至 5 秒。损坏文件显示浏览器无法读取此媒体格式。刷新后合法素材与原 20 秒时间线保持，未出现损坏文件条目。 | [打开](https://app.cinlink.ai/c/254746a9-bc43-4900-b83e-d7d87e0e0de7) |
| [ERYE196-020](cases.md#erye196-020) | 待执行 | PLAN | — | — |
| [ERYE196-021](cases.md#erye196-021) | 待执行 | PLAN | — | — |
| [ERYE196-022](cases.md#erye196-022) | 失败 | PLAN | A1 和 A2 各通过原生入口提交一次 480P MP4，在 0/1 时分别切页、关页。A1 有原完成卡，实际 MP4 为 854×480、30 fps、20 秒、1 路音频，首中尾可解码。A2 在 d7cfd8c5 重开后保存稿可读，原导出任务和可领成片卡均未出现。未重发导出。 | [打开](https://app.cinlink.ai/c/8828edad-7163-4b05-8743-7d8ec87490c7) |
| [ERYE196-023](cases.md#erye196-023) | 待执行 | PLAN | — | — |
| [ERYE196-024](cases.md#erye196-024) | 待执行 | PLAN | — | — |
| [ERYE196-025](cases.md#erye196-025) | 待执行 | PLAN | — | — |
| [ERYE196-026](cases.md#erye196-026) | 已启动待核验 | PLAN | 原译配稿只有一条 0～20 秒中文配音。已提交准备两段真实配音及对应可编辑字幕，目标 4～6 秒、对照 10～12 秒，准备任务已受理。正式移动、重开及撤销待验证。 | [打开](https://app.cinlink.ai/c/0b4e57a1-8332-4c05-83c3-9548dbeebfee) |
| [ERYE196-027](cases.md#erye196-027) | 暂缓 | PLAN | 用户已确认暂缓同一字幕交叉写入，沿用现行范围决定。 | — |
| [ERYE196-028](cases.md#erye196-028) | 失败 | PLAN | 任务 197 秒完成，返回 20 秒译配成片并可打开工程。字幕面板与时间线上有多个中文条目，配音面板有逐句文案，但时间线仅有一条 0～20 秒配音音频片段，所有句子合并，刷新保持。原声通过视频轨内控件静音，未见独立原声轨。无法逐句选中两个独立音频片段。 | [打开](https://app.cinlink.ai/c/0b4e57a1-8332-4c05-83c3-9548dbeebfee) |
| [ERYE196-029](cases.md#erye196-029) | 已启动待核验 | PLAN | 两组各先实际保存 Saved text。A 组保持相同文字的任务已完成，撤销已受理。B 组 b5af2184 的第 21 秒请求已发，待原任务结束后核对和撤销。 | [打开](https://app.cinlink.ai/c/ab826c0e-da15-4a58-9b67-b0f8b8a7aced) |
| [ERYE196-030](cases.md#erye196-030) | 通过 | PLAN | 刷新后完整恢复未发送草稿，原对话和 Welcome / Second caption 保持。只点击发送一次，38 秒完成。刷新重开仍为 4～6 秒 Draft recovered 与 10～12 秒 Second caption。 | [打开](https://app.cinlink.ai/c/daa5ac39-9f96-42e4-8db2-bfe5cf320be9) |
| [ERYE196-031](cases.md#erye196-031) | 失败 | PLAN | 35 秒完成，结果文案及实际保存均为 4～6 秒 Card check、10～12 秒 Welcome。播放头移到 10 秒并切媒体后，结果卡只提供展开/折叠及步骤详情。点击编辑步骤仍停在 10 秒及媒体面板，未定位目标。刷新后两条字幕的文字与时码保持。 | [打开](https://app.cinlink.ai/c/daa5ac39-9f96-42e4-8db2-bfe5cf320be9) |
| [ERYE196-032](cases.md#erye196-032) | 通过 | PLAN | 填写整条提示词后，B 显示上传中 0%、发送禁用，只有 20 秒 A。上传就绪后 B 只在素材库，随后点击发送一次。A 0～20 秒、B 20～30 秒，预览跨切点进入 B 源 0.29 秒，两段均解码成功且未静音。刷新重开仍为 30 秒及同一段 B。 | [打开](https://app.cinlink.ai/c/7ca81964-c6fe-4023-8ea8-1128b695e8fd) |

## 续跑检查点

Chrome 多次失去控制，部分页面重连后持续加载，暂未稳定回读所有已受理任务。本轮已受理的任务沿用原会话，先查回执，再决定下一步。

## 证据

- [012 同一保存工程已导出成片的两段音频检查](../../../../reports/erye196-full-chrome-prod-20261130/outputs/012-asr.json) · [第一段](../../../../reports/erye196-full-chrome-prod-20261130/outputs/012-clip-1.wav) · [第二段](../../../../reports/erye196-full-chrome-prod-20261130/outputs/012-clip-2.wav)。
- [022 A1 下载的 480P MP4](../../../../reports/erye196-full-chrome-prod-20261130/outputs/022-A1-480p.mp4) · [解码检查](../../../../reports/erye196-full-chrome-prod-20261130/outputs/022-A1-media-audit.json)。
- [019、032 夹具解码检查](../../../../reports/erye196-full-chrome-prod-20261130/fixture-decoding.txt)。
- [001 下载的原文 SRT](../../../../reports/erye196-full-chrome-prod-20261130/outputs/001-原文字幕.srt)。该文件为编辑前交付，包含 5 个原始时间段。页面在 60 字符设置下编辑前显示 7 条，编辑后显示 6 条。
- [逐条结构化记录](../../../../reports/erye196-full-chrome-prod-20261130/checkpoint.json) · [本轮素材清单](../../../../reports/erye196-full-chrome-prod-20261130/fixtures.json)。
