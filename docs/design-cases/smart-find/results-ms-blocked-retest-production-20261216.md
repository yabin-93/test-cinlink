# AI 素材搜索 · More Settings 阻塞用例复测

<!-- SFIND-FIVE-CHECK-20261217 -->
2026-12-17 10:29　[重构-2:112-1 · 智能找片](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=50c26fb25a2b23bc5111d995ab) 已回读核验。原暂缓 5 条中，4 条已通过、1 条未通过。More Settings 共 40 条，35 条已通过、5 条未通过。 [本次验收明细](results-ms-five-production-20261217.md)
<!-- /SFIND-FIVE-CHECK-20261217 -->

[云效测试计划同步明细 · 2026-12-17](testhub-sync-101-140-20261217.md)

<!-- SFIND-MS-BLOCKED-BUGS-20261217 -->
2026-12-17　AI 素材搜索新会话复测后已提交 SFIND-117 [FWXC-1086](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0807d469800e05c3fcc4cc147f)、SFIND-119 [FWXC-1087](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d883ee1cac14d39344c044aa57)。已核验 4 张嵌图、5 份复现素材、2 份成片和 2 份复测核验记录。[缺陷与附件清单](../../defects/SFIND-more-settings-blocked-retest-20261217.md)
<!-- /SFIND-MS-BLOCKED-BUGS-20261217 -->

2026-12-16 22:01:58 · 生产环境 · [首测报告](results-101-140-production-20261216.md) · [上轮失败项复测](results-ms-retest-107-121-128-production-20261216.md) · [本轮状态](execution-status-ms-blocked-retest-production-20261216.json)

5 条 P0 和 3 条 P1，10 个新会话。1 条通过，2 条未通过，5 条阻塞。合并其余 32 条的最近一次结果后，SFIND-101～140 共31 条通过，4 条未通过，5 条阻塞。

SFIND-117 和 134 各用两次独立提交。136 需先确认第二个候选为紫色，再在同一会话追问。以下时间均为北京时间。复测结论只采用新会话的结果。阻塞表示多次重开后仍缺少验收所需的返回内容，后台可能继续处理。未返回可验收结果的用例不评分，执行中不视为零命中或失败。浏览器实测与固定脚本状态分开记录，固定脚本仍为 PLAN。

[附件逐项比对记录](../../../reports/sfind-ms-blocked-20261216-2054/input-check.json) · 对照首测的附件顺序、字节数、SHA-256、提示词和两项设置。

[原片逐帧复核](../../../reports/sfind-ms-blocked-20261216-2054/source-check.json)　G2 共 576 帧，24 fps。黄、紫、黄三段分别为 4～7、11.25～12.50、17～19 秒。G5 黄色为 3～9 秒。文字列表以来源和事件定位为主，对明确标注的采样偏差扣分。成片按命中与区间 4 分、画幅与画质 2 分、声音 1 分、编辑器及重开 3 分计。

| 用例 | 优先级 | 结果 | 分数（10 分制） | 复测会话 | 首测会话 |
|---|---|---|---:|---|---|
| [SFIND-103](#r103) | P0 | 阻塞 | — | [1](https://app.cinlink.ai/c/64d09d84-250c-4965-a928-a195a122ac75) | [1](https://app.cinlink.ai/c/14cac69c-d0ae-486c-8386-7a84996ddb2b) |
| [SFIND-104](#r104) | P1 | 通过 | 9 | [1](https://app.cinlink.ai/c/9ad769ea-6fc5-4d8d-9124-d30b4e61def2) | [1](https://app.cinlink.ai/c/fc57e336-ed84-4f67-81ab-92add4b84fad) |
| [SFIND-114](#r114) | P0 | 阻塞 | — | [1](https://app.cinlink.ai/c/be72b3da-ad9e-40c3-98ae-59e790ed30c9) | [1](https://app.cinlink.ai/c/cd6085e7-f1c9-4e56-88b5-ab703594debc) |
| [SFIND-116](#r116) | P0 | 阻塞 | — | [1](https://app.cinlink.ai/c/d54f025a-7a7e-433d-8b0f-c9be33c56979) | [1](https://app.cinlink.ai/c/cd68f8c9-0f64-402d-afa5-a181ba7eb4a1) |
| [SFIND-117](#r117) | P1 | 未通过 | 2 | [1](https://app.cinlink.ai/c/31a15a56-b71f-44b2-96fe-b74d92624bc4) · [2](https://app.cinlink.ai/c/606f11e6-bac4-44a4-9bc4-27b22bfa0d22) | [1](https://app.cinlink.ai/c/5e109eb1-1028-4552-a0f4-c5e841d8a512) · [2](https://app.cinlink.ai/c/30ada26a-984f-4bae-934a-af729a47d8f8) |
| [SFIND-119](#r119) | P0 | 未通过 | 7 | [1](https://app.cinlink.ai/c/9a8e7f26-6703-4a68-92b2-bd5185785253) | [1](https://app.cinlink.ai/c/11a8260b-11b1-44d2-9f13-18a303b5831d) |
| [SFIND-134](#r134) | P1 | 阻塞 | — | [1](https://app.cinlink.ai/c/647b6405-1642-4dff-9906-72e409762f70) · [2](https://app.cinlink.ai/c/43045e05-6803-4bef-9268-123a1cd7c0e2) | [1](https://app.cinlink.ai/c/57582957-64ce-4e72-aa7a-a89e3c5c5528) · [2](https://app.cinlink.ai/c/69290f23-dd1a-4d5c-944b-e482d08f0893) |
| [SFIND-136](#r136) | P0 | 阻塞 | — | [1](https://app.cinlink.ai/c/acf2fc0d-f9b6-4aa4-a69e-c38ae90af2b2) | [1](https://app.cinlink.ai/c/de57ebf7-9be8-4313-9d3f-dc70bc835b37) |

<a id="r103"></a>
## [SFIND-103 · 折叠后提交仍采用已选参数](cases.md#sfind-103)

**阻塞**　折叠再展开仍为 3 和 9:16，折叠提交参数正确。全片检索步骤显示失败（2736.3 秒），随后分为四个 6 秒区间继续检查。仍无成片，无法核验 6.25 秒总长、3 秒及 4.25 秒切点和时间轴。

- [103](https://app.cinlink.ai/c/64d09d84-250c-4965-a928-a195a122ac75)　3 × 9:16　G2-短时视觉事件.mp4　20:56:10 提交，22:01:44 复查，执行中。

**核验记录**　[103 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/103-form.json) · [103-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/103-history-check.json) · [103 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/103-last.json) · [103 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/103-progress.png) · [103 折叠重开](../../../reports/sfind-ms-blocked-20261216-2054/103-reopened.json)

<a id="r104"></a>
## [SFIND-104 · 关闭重开不能继承上次自定义值](cases.md#sfind-104)

**通过**　关闭未提交的 G8 草稿后，重开恢复 All Matches、Original 和默认示例，旧文字与附件均清空。新会话只带 G2、Auto，无旧值。仅返回紫色三角形约 11.29～12.38 秒，注明采样误差，比实测入点晚 0.04 秒、出点早 0.12 秒。未导出或新建工程。

- [104](https://app.cinlink.ai/c/9ad769ea-6fc5-4d8d-9124-d30b4e61def2)　All Matches × Original　G2-短时视觉事件.mp4　20:57:53 提交，21:14:23 复查，完成。

**核验记录**　[104 会话结果](../../../reports/sfind-ms-blocked-20261216-2054/104-end.png) · [104 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/104-form.json) · [104-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/104-history-check.json) · [104 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/104-last.json) · [104fresh 核验数据](../../../reports/sfind-ms-blocked-20261216-2054/104fresh-check.json) · [104old 核验数据](../../../reports/sfind-ms-blocked-20261216-2054/104old-check.json)

<a id="r114"></a>
## [SFIND-114 · 请求十段但仅有一处命中](cases.md#sfind-114)

**阻塞**　已受理 10 和 9:16，反复重开仍在逐帧查找紫色三角形。未交付可编辑文件，无法验证是否只保留 1.25 秒的一次命中。

- [114](https://app.cinlink.ai/c/be72b3da-ad9e-40c3-98ae-59e790ed30c9)　10 × 9:16　G2-短时视觉事件.mp4　20:56:23 提交，22:01:15 复查，执行中。

**核验记录**　[114 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/114-form.json) · [114-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/114-history-check.json) · [114 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/114-last.json) · [114 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/114-progress.png)

<a id="r116"></a>
## [SFIND-116 · 零命中不能按设置数量生成](cases.md#sfind-116)

**阻塞**　已受理 5 和 1:1，仍在逐帧查找绿色正方形。没有伪造交付，也未明确回复未找到，不能判为通过。

- [116](https://app.cinlink.ai/c/d54f025a-7a7e-433d-8b0f-c9be33c56979)　5 × 1:1　G2-短时视觉事件.mp4　20:56:46 提交，22:01:44 复查，执行中。

**核验记录**　[116 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/116-form.json) · [116-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/116-history-check.json) · [116 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/116-last.json) · [116 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/116-progress.png)

<a id="r117"></a>
## [SFIND-117 · 先按持续时长排序再截取前三](cases.md#sfind-117)

**未通过**　甲轮只返回部分采样点，未列出时长前三，最终失败。界面向用户显示要求填写 mediaSearch.status 的内部校验提示和“重试”。乙轮调换顺序后仍在处理，无法比较两轮排名。评分只对应甲轮返回的部分文字。

- [117a](https://app.cinlink.ai/c/31a15a56-b71f-44b2-96fe-b74d92624bc4)　3 × Original　G8-十二个编号圆牌.mp4、G2-短时视觉事件.mp4、take.mp4　20:58:19 提交，21:36:51 复查，失败。
- [117b](https://app.cinlink.ai/c/606f11e6-bac4-44a4-9bc4-27b22bfa0d22)　3 × Original　take.mp4、G2-短时视觉事件.mp4、G8-十二个编号圆牌.mp4　20:59:14 提交，22:01:49 复查，执行中。

**核验记录**　[117a 会话结果](../../../reports/sfind-ms-blocked-20261216-2054/117a-end.png) · [117a 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/117a-form.json) · [117a-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/117a-history-check.json) · [117a 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/117a-last.json) · [117b 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/117b-form.json) · [117b-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/117b-history-check.json) · [117b 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/117b-last.json) · [117b 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/117b-progress.png)

<a id="r119"></a>
## [SFIND-119 · 跨文件共取三段并分文件交付](cases.md#sfind-119)

**未通过**　按 3、1、2 顺序下载并分别打开工程，三份均为 1280×720、24 fps、无音轨，与原片音频状态一致。第三份 8 秒、192 帧，G4 从 0 秒等比适配，左右模糊填充。前两份实际取自 3.5～7.5 和 16.5～19.5 秒，分别 4 秒和 3 秒，偏离预期 4～7 和 17～19 秒。两段首尾各多出 12 帧无三角形画面，合计多 2 秒。收起编辑区后可切换工程，各为单条独立视频轨，从零开始，预览可播，刷新后轨道一致。时间轴如实显示了错误的截取范围。

- [119](https://app.cinlink.ai/c/9a8e7f26-6703-4a68-92b2-bd5185785253)　3 × 16:9　G2-短时视觉事件.mp4、G4-重复起飞事件.mp4　20:57:01 提交，21:53:57 复查，完成。

[01-黄色三角形第一次.mp4](../../../reports/sfind-ms-blocked-20261216-2054/119a.mp4)　1280×720，4 秒、96 帧，0 帧全黑。
取源记录为时间轴 0～4 秒对应原片 3.5 秒起。预览可播放。刷新后轨道一致。

[02-黄色三角形第二次.mp4](../../../reports/sfind-ms-blocked-20261216-2054/119b.mp4)　1280×720，3 秒、72 帧，0 帧全黑。
取源记录为时间轴 0～3 秒对应原片 16.5 秒起。预览可播放。刷新后轨道一致。

[03-起飞原片0-8秒.mp4](../../../reports/sfind-ms-blocked-20261216-2054/119c.mp4)　1280×720，8 秒、192 帧，0 帧全黑。
取源记录为时间轴 0～8 秒对应原片 0 秒起。预览可播放。刷新后轨道一致。

**核验记录**　[119 会话结果](../../../reports/sfind-ms-blocked-20261216-2054/119-end.png) · [119 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/119-form.json) · [119-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/119-history-check.json) · [119 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/119-last.json) · [119a 核验数据](../../../reports/sfind-ms-blocked-20261216-2054/119a-check.json) · [119a 抽帧核验](../../../reports/sfind-ms-blocked-20261216-2054/119a-proof.png) · [119a-reload 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119a-reload-timeline.png) · [119a 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119a-timeline.png) · [119b 核验数据](../../../reports/sfind-ms-blocked-20261216-2054/119b-check.json) · [119b 抽帧核验](../../../reports/sfind-ms-blocked-20261216-2054/119b-proof.png) · [119b-reload 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119b-reload-timeline.png) · [119b 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119b-timeline.png) · [119c 核验数据](../../../reports/sfind-ms-blocked-20261216-2054/119c-check.json) · [119c-framing 画幅对照](../../../reports/sfind-ms-blocked-20261216-2054/119c-framing-check.json) · [119c 抽帧核验](../../../reports/sfind-ms-blocked-20261216-2054/119c-proof.png) · [119c-reload 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119c-reload-timeline.png) · [119c 时间轴](../../../reports/sfind-ms-blocked-20261216-2054/119c-timeline.png)

<a id="r134"></a>
## [SFIND-134 · 只要时间码时不得强制成片](cases.md#sfind-134)

**阻塞**　甲轮仅列 4～6.875、11.292～12.375、17～18.875 秒三组采样时间，说明边界存在采样偏差，未额外导出或打开编辑器。乙轮仍在逐帧查找，没有可点播候选，无法验收起播位置和原始画幅。

- [134a](https://app.cinlink.ai/c/647b6405-1642-4dff-9906-72e409762f70)　3 × 9:16　G2-短时视觉事件.mp4　21:00:35 提交，21:13:55 复查，完成。
- [134b](https://app.cinlink.ai/c/43045e05-6803-4bef-9268-123a1cd7c0e2)　3 × 9:16　G2-短时视觉事件.mp4　21:02:26 提交，22:01:45 复查，执行中。

**核验记录**　[134a 会话结果](../../../reports/sfind-ms-blocked-20261216-2054/134a-end.png) · [134a 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/134a-form.json) · [134a-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/134a-history-check.json) · [134a 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/134a-last.json) · [134b 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/134b-form.json) · [134b-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/134b-history-check.json) · [134b 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/134b-last.json) · [134b 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/134b-progress.png)

<a id="r136"></a>
## [SFIND-136 · 按第二个候选生成单段](cases.md#sfind-136)

**阻塞**　已受理 3 和 1:1，仍在逐帧识别，未交付三项候选。无法确认第二项为紫色，因此未发送续轮，方形成片及时间轴待验。

- [136](https://app.cinlink.ai/c/acf2fc0d-f9b6-4aa4-a69e-c38ae90af2b2)　3 × 1:1　G2-短时视觉事件.mp4　20:57:15 提交，22:01:14 复查，执行中。

**核验记录**　[136 提交设置](../../../reports/sfind-ms-blocked-20261216-2054/136-form.json) · [136-history 多次复查](../../../reports/sfind-ms-blocked-20261216-2054/136-history-check.json) · [136 最近一次回读](../../../reports/sfind-ms-blocked-20261216-2054/136-last.json) · [136 处理中截图](../../../reports/sfind-ms-blocked-20261216-2054/136-progress.png)
