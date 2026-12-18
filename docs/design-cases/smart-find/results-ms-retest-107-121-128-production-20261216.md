# AI 素材搜索 · More Settings 未通过用例复测

[云效测试计划同步明细 · 2026-12-17](testhub-sync-101-140-20261217.md)

<!-- SFIND-MS-BUGS-20261216 -->
2026-12-16　AI 素材搜索新会话复测后已提交 SFIND-107 [FWXC-1080](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f5ecbe11907be237b6f4caced9)、SFIND-121 [FWXC-1081](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9d2cfc558dd6cc48933e0dacbf)。每条缺陷已核验两张嵌图、复现视频和会话记录。[缺陷与附件清单](../../defects/SFIND-more-settings-production-20261216.md)
<!-- /SFIND-MS-BUGS-20261216 -->

2026-12-16 20:50:25 · 生产环境 · [首测报告](results-101-140-production-20261216.md) · [复测状态](execution-status-ms-retest-107-121-128-production-20261216.json)

复测 3 条，2 条未通过，1 条通过。将本次状态和其余 37 条首测记录合并统计，40 条中 8 条阻塞，2 条未通过，30 条通过。首测的 8 条阻塞未重跑。

每条使用独立的新会话，附件、文字及两项参数与首测逐项相同。以首轮判定是否复现，补充选择后的交付单独评分。未修改用例正文或固定自动化状态。本次为浏览器实测，固定脚本仍为 PLAN。

| 编号 | 优先级 | 首测分数 | 复测结论 | 复测分数 | 对照 |
|---|---|---:|---|---:|---|
| [SFIND-107](#r107) | P0 | 7 | 未通过 | 7 | [首测](https://app.cinlink.ai/c/5447ae82-b5b1-434f-bf6a-c1c29aabf682) · [复测](https://app.cinlink.ai/c/fd17c08a-9233-42dc-a7f6-f44870c80b2f) |
| [SFIND-121](#r121) | P0 | 10 | 未通过 | 10 | [首测](https://app.cinlink.ai/c/6782fa71-8cb7-4aba-9428-4bb2182c7e4f) · [复测](https://app.cinlink.ai/c/63e14c5c-816f-4339-9044-20b4e8ed7d95) |
| [SFIND-128](#r128) | P1 | 6 | 通过 | 10 | [首测](https://app.cinlink.ai/c/4a902a06-67a5-40cb-8a83-6e085ace0c66) · [复测](https://app.cinlink.ai/c/8e77349a-244c-4649-9dd2-c05122e907ce) |

成片按命中与区间 4 分、画幅与画质 2 分、声音 1 分、编辑器和重开 3 分计。时间清单按完整度、定位精度和可用性评。121 的首测与复测成片分数均只对应补充画幅后的交付。

<a id="r107"></a>
## [SFIND-107 · Custom 未给数量时如何处理](cases.md#sfind-107)

Custom × Original · G8-十二个编号圆牌.mp4

> 列出编号圆牌的原片位置，按编号升序。

**未通过**　问题复现。Custom 下没有独立数字框、填写指引或数量澄清，消息只附加 Custom，38 秒后直接列出 01～12。每项起点正确，末次可见采样比实际出点早 1 秒，回复说明为按秒采样。未要求生成视频，也未额外创建成片。未触发追问，未补发数量。

**核验记录**　[107-bytes.json](../../../reports/sfind-ms-retest-20261216-2038/107-bytes.json) · [107-end.json](../../../reports/sfind-ms-retest-20261216-2038/107-end.json) · [107-end.png](../../../reports/sfind-ms-retest-20261216-2038/107-end.png) · [107-form.json](../../../reports/sfind-ms-retest-20261216-2038/107-form.json) · [107-form.png](../../../reports/sfind-ms-retest-20261216-2038/107-form.png) · [107-inputs-check.json](../../../reports/sfind-ms-retest-20261216-2038/107-inputs-check.json)

<a id="r121"></a>
## [SFIND-121 · 保留横屏原比例](cases.md#sfind-121)

All Matches × Original · US President Donald Trump ‘strongly considering’ large-scale sanctions on Russia _ BBC News.mp4

> 只取 01:12 到 01:25 主持人读稿的画面，完整保留面部和原声，按所选画幅生成一个可编辑 MP4，原速，不加字幕。

**未通过**　首轮问题复现。表单选中 Original，会话只显示 All Matches，41 秒后系统明确表示未收到比例。按追问回复“沿用原片画幅（16:9）。”后才完成导出，10 分只计续轮。逐帧对照 325 帧，主持人面部和眼镜完整，新闻栏来自原片。三个位置的原声相关系数均为 0.9998。单视频轨内嵌音量 100%，刷新后复播正常。

[抽帧对照](../../../reports/sfind-ms-retest-20261216-2038/121r-boundaries.png) · [编辑器时间轴](../../../reports/sfind-ms-retest-20261216-2038/121r-timeline.png) · [源片比对](../../../reports/sfind-ms-retest-20261216-2038/121r-reference-check.json) · [重开记录](../../../reports/sfind-ms-retest-20261216-2038/121r-reload-timeline.json)

[下载文件](../../../reports/sfind-ms-retest-20261216-2038/121r.mp4)　1280×720，13 秒、325 帧，0 帧全黑。

取源记录为时间轴 0～13 秒对应原片 72 秒起。预览可播放。刷新后轨道一致。

**核验记录**　[121-bytes.json](../../../reports/sfind-ms-retest-20261216-2038/121-bytes.json) · [121-end.json](../../../reports/sfind-ms-retest-20261216-2038/121-end.json) · [121-end.png](../../../reports/sfind-ms-retest-20261216-2038/121-end.png) · [121-form.json](../../../reports/sfind-ms-retest-20261216-2038/121-form.json) · [121-form.png](../../../reports/sfind-ms-retest-20261216-2038/121-form.png) · [121-inputs-check.json](../../../reports/sfind-ms-retest-20261216-2038/121-inputs-check.json) · [121r-boundaries.png](../../../reports/sfind-ms-retest-20261216-2038/121r-boundaries.png) · [121r-check.json](../../../reports/sfind-ms-retest-20261216-2038/121r-check.json) · [121r-download.json](../../../reports/sfind-ms-retest-20261216-2038/121r-download.json) · [121r-end.json](../../../reports/sfind-ms-retest-20261216-2038/121r-end.json) · [121r-history-check.json](../../../reports/sfind-ms-retest-20261216-2038/121r-history-check.json) · [121r-media.json](../../../reports/sfind-ms-retest-20261216-2038/121r-media.json) · [121r-play.json](../../../reports/sfind-ms-retest-20261216-2038/121r-play.json) · [121r-playing-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/121r-playing-timeline.json) · [121r-proof.png](../../../reports/sfind-ms-retest-20261216-2038/121r-proof.png) · [121r-reference-check.json](../../../reports/sfind-ms-retest-20261216-2038/121r-reference-check.json) · [121r-refresh-check.json](../../../reports/sfind-ms-retest-20261216-2038/121r-refresh-check.json) · [121r-reload-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/121r-reload-timeline.json) · [121r-reopened-play.json](../../../reports/sfind-ms-retest-20261216-2038/121r-reopened-play.json) · [121r-reopened-playing-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/121r-reopened-playing-timeline.json) · [121r-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/121r-timeline.json) · [121r-timeline.png](../../../reports/sfind-ms-retest-20261216-2038/121r-timeline.png)

<a id="r128"></a>
## [SFIND-128 · 小画幅保护边缘运动目标](cases.md#sfind-128)

All Matches × 9:16 · 854x480_超分细节运动测试.mp4

> 截取 2～5 秒，始终看清底部移动的红点及折返过程。允许等比缩小和留边，不要放大裁掉目标。保留原声并导出可编辑 MP4。

**通过**　复测通过，未复现首测错截。首轮提示原片第 3.4 和 4.6 秒绿色方块短暂遮住红点。查验属实，选择“仍按 2～5 秒原样导出，接受短暂遮挡”，未改变截取要求。原片帧 060～149 共 90 帧完整，逐帧红点轨迹吻合，未因裁切新增遮挡。时间轴第 2 秒定位至源片第 4 秒，右侧折返正确。单轨音量 100%，原片对应区间与成片均有音轨且静音。

[抽帧对照](../../../reports/sfind-ms-retest-20261216-2038/128r-boundaries.png) · [编辑器时间轴](../../../reports/sfind-ms-retest-20261216-2038/128r-timeline.png) · [源片比对](../../../reports/sfind-ms-retest-20261216-2038/128r-reference-check.json) · [重开记录](../../../reports/sfind-ms-retest-20261216-2038/128r-reload-timeline.json)

[下载文件](../../../reports/sfind-ms-retest-20261216-2038/128r.mp4)　1080×1920，3 秒、90 帧，0 帧全黑。

取源记录为时间轴 0～3 秒对应原片 2 秒起。预览可播放。刷新后轨道一致。

**核验记录**　[128-bytes.json](../../../reports/sfind-ms-retest-20261216-2038/128-bytes.json) · [128-choice.png](../../../reports/sfind-ms-retest-20261216-2038/128-choice.png) · [128-end.json](../../../reports/sfind-ms-retest-20261216-2038/128-end.json) · [128-end.png](../../../reports/sfind-ms-retest-20261216-2038/128-end.png) · [128-form.json](../../../reports/sfind-ms-retest-20261216-2038/128-form.json) · [128-history-check.json](../../../reports/sfind-ms-retest-20261216-2038/128-history-check.json) · [128-inputs-check.json](../../../reports/sfind-ms-retest-20261216-2038/128-inputs-check.json) · [128-occlusion-boundaries.png](../../../reports/sfind-ms-retest-20261216-2038/128-occlusion-boundaries.png) · [128-original-boundaries.png](../../../reports/sfind-ms-retest-20261216-2038/128-original-boundaries.png) · [128r-boundaries.png](../../../reports/sfind-ms-retest-20261216-2038/128r-boundaries.png) · [128r-check.json](../../../reports/sfind-ms-retest-20261216-2038/128r-check.json) · [128r-download.json](../../../reports/sfind-ms-retest-20261216-2038/128r-download.json) · [128r-end.json](../../../reports/sfind-ms-retest-20261216-2038/128r-end.json) · [128r-media.json](../../../reports/sfind-ms-retest-20261216-2038/128r-media.json) · [128r-play.json](../../../reports/sfind-ms-retest-20261216-2038/128r-play.json) · [128r-playing-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/128r-playing-timeline.json) · [128r-proof.png](../../../reports/sfind-ms-retest-20261216-2038/128r-proof.png) · [128r-reference-check.json](../../../reports/sfind-ms-retest-20261216-2038/128r-reference-check.json) · [128r-reload-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/128r-reload-timeline.json) · [128r-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/128r-timeline.json) · [128r-timeline.png](../../../reports/sfind-ms-retest-20261216-2038/128r-timeline.png) · [128r-turn-timeline.json](../../../reports/sfind-ms-retest-20261216-2038/128r-turn-timeline.json) · [128r-turn-timeline.png](../../../reports/sfind-ms-retest-20261216-2038/128r-turn-timeline.png)
