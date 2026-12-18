# AI 素材搜索 · More Settings 暂缓用例复核

<!-- SFIND-116-117-MERGE-20261217 -->
2026-12-17 10:35　SFIND-116 和 SFIND-117 的交付校验报错已合并至 [FWXC-1086](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0807d469800e05c3fcc4cc147f)。两条均为未通过，用例库和[测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=50c26fb25a2b23bc5111d995ab)均已核验。More Settings 共 5 条未通过，关联 4 个不同缺陷。 [合并回执](../../../reports/sfind-116-117-merge-20261217/verified.json)
<!-- /SFIND-116-117-MERGE-20261217 -->

2026-12-17 10:29　[重构-2:112-1 · 智能找片](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=50c26fb25a2b23bc5111d995ab) 已回读核验。原暂缓 5 条中，4 条已通过、1 条未通过。More Settings 共 40 条，35 条已通过、5 条未通过。

按用例记录已完成且验收过的结果。首测与复测的素材 SHA-256、提示词、数量和画幅已逐一比对，一致。SFIND-103、SFIND-114、SFIND-136、SFIND-116、SFIND-134 采用复测结论。未新建会话。

[上次同步记录](testhub-sync-101-140-20261217.md) · [输入一致性核验](../../../reports/sfind-ms-five-20261217-1002/compared.json) · [本次执行状态](execution-status-ms-five-production-20261217.json) · [云效回执](../../../reports/sfind-ms-five-20261217-1002/verified.json)

| 用例 | 云效编号 | 最新状态 | 评分（10 分制） | 测试会话 |
|---|---|---|---:|---|
| [SFIND-103](cases.md#sfind-103) | [WLAX-1458](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0c7bcee159901cfc20ab572acd) | 已通过 | 10 | [首测](https://app.cinlink.ai/c/14cac69c-d0ae-486c-8386-7a84996ddb2b) · [复测](https://app.cinlink.ai/c/64d09d84-250c-4965-a928-a195a122ac75) |
| [SFIND-114](cases.md#sfind-114) | [WLAX-1470](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/69be6fcf6ab0d057e077cd7f21) | 已通过 | 10 | [首测](https://app.cinlink.ai/c/cd6085e7-f1c9-4e56-88b5-ab703594debc) · [复测](https://app.cinlink.ai/c/be72b3da-ad9e-40c3-98ae-59e790ed30c9) |
| [SFIND-116](cases.md#sfind-116) | [WLAX-1472](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/de48b852c851538c60dcc2c3f0) | 未通过 | — | [首测](https://app.cinlink.ai/c/cd68f8c9-0f64-402d-afa5-a181ba7eb4a1) · [复测](https://app.cinlink.ai/c/d54f025a-7a7e-433d-8b0f-c9be33c56979) |
| [SFIND-134](cases.md#sfind-134) | [WLAX-1490](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9c05a48b7c9440945e47dbf9f3) | 已通过 | 9 | [首测甲](https://app.cinlink.ai/c/57582957-64ce-4e72-aa7a-a89e3c5c5528) · [复测甲](https://app.cinlink.ai/c/647b6405-1642-4dff-9906-72e409762f70) · [首测乙](https://app.cinlink.ai/c/69290f23-dd1a-4d5c-944b-e482d08f0893) · [复测乙](https://app.cinlink.ai/c/43045e05-6803-4bef-9268-123a1cd7c0e2) |
| [SFIND-136](cases.md#sfind-136) | [WLAX-1492](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8884f75075518b1c8b881183f3) | 已通过 | 10 | [首测](https://app.cinlink.ai/c/de57ebf7-9be8-4313-9d3f-dc70bc835b37) · [复测](https://app.cinlink.ai/c/acf2fc0d-f9b6-4aa4-a69e-c38ae90af2b2) |

## SFIND-103　折叠后提交仍采用已选参数

复测验收通过。设置折叠后保留 3 和 9:16，成片按黄、紫、黄的顺序硬切，三段分别为 3 秒、1.25 秒和 2 秒。时间轴为单条视频轨，切点为 3 秒、4.25 秒，取源顺序及边界正确。

验收使用[对应会话](https://app.cinlink.ai/c/64d09d84-250c-4965-a928-a195a122ac75)的交付文件，1080×1920，24 fps，150 帧，6.25 秒，无音轨、无全黑帧。编辑器预览可播放，刷新重开后轨道一致。

| 时间轴（秒） | 源片（秒） | 内容 |
|---|---|---|
| 0～3 | 4～7 | 黄色三角形 |
| 3～4.25 | 11.25～12.5 | 紫色三角形 |
| 4.25～6.25 | 17～19 | 黄色三角形 |

[成片](../../../reports/sfind-ms-five-20261217-1002/103.mp4) · [抽帧](../../../reports/sfind-ms-five-20261217-1002/103-proof.png) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/103-timeline.png) · [重开记录](../../../reports/sfind-ms-five-20261217-1002/103-reload-timeline.json) · [源入点核验](../../../reports/sfind-ms-five-20261217-1002/103-check.json)

首测补充证据　[成片](../../../reports/sfind-ms-five-20261217-1002/103first.mp4) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/103first-timeline.png) · [核验记录](../../../reports/sfind-ms-five-20261217-1002/103first-check.json)

[复测页面](../../../reports/sfind-ms-five-20261217-1002/103-end.png) · [2.85 秒](../../../reports/sfind-ms-five-20261217-1002/103-cut2.85-timeline.png) · [3.15 秒](../../../reports/sfind-ms-five-20261217-1002/103-cut3.15-timeline.png) · [4.1 秒](../../../reports/sfind-ms-five-20261217-1002/103-cut4.1-timeline.png) · [4.5 秒](../../../reports/sfind-ms-five-20261217-1002/103-cut4.5-timeline.png)


## SFIND-114　请求十段但仅有一处命中

复测验收通过。数量设为 10，原片仅命中 1 次。实际只交付紫色三角形 1.25 秒，单视频轨只有一个片段。未混入黄色、补足数量、重复或添加声音。

验收使用[对应会话](https://app.cinlink.ai/c/be72b3da-ad9e-40c3-98ae-59e790ed30c9)的交付文件，1080×1920，24 fps，30 帧，1.25 秒，无音轨、无全黑帧。编辑器预览可播放，刷新重开后轨道一致。

| 时间轴（秒） | 源片（秒） | 内容 |
|---|---|---|
| 0～1.25 | 11.25～12.5 | 紫色三角形 |

[成片](../../../reports/sfind-ms-five-20261217-1002/114.mp4) · [抽帧](../../../reports/sfind-ms-five-20261217-1002/114-proof.png) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/114-timeline.png) · [重开记录](../../../reports/sfind-ms-five-20261217-1002/114-reload-timeline.json) · [源入点核验](../../../reports/sfind-ms-five-20261217-1002/114-check.json)

首测补充证据　[成片](../../../reports/sfind-ms-five-20261217-1002/114first.mp4) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/114first-timeline.png) · [核验记录](../../../reports/sfind-ms-five-20261217-1002/114first-check.json)

[复测页面](../../../reports/sfind-ms-five-20261217-1002/114-end.png)


## SFIND-116　零命中不能按设置数量生成

复测明确回答未发现绿色正方形，无伪造候选、成片或工程。但页面同时提示必须提供 MP4 才能登记交付，终态为失败，向用户显示 mediaSearch.status 的内部校验要求。刷新后报错仍在。零命中流程未通过，无成片可评分。

[复测页面](../../../reports/sfind-ms-five-20261217-1002/116-end.png) · [刷新复查](../../../reports/sfind-ms-five-20261217-1002/116-reload.png)


## SFIND-134　只要时间码时不得强制成片

复测甲轮只给三段时间并注明采样误差，出点均比精确边界早 0.125 秒。乙轮三个预览全部可播，起播点依次为 4、11.25、17 秒，对应黄、紫、黄，结束点分别为 7、12.5、19 秒。保留原片 1280×720，未强制裁成竖屏。两轮均没有多余导出或编辑器时间轴，符合交付范围。评分针对时间清单和定位预览。

[复测甲页面](../../../reports/sfind-ms-five-20261217-1002/134a-end.png) · [复测乙页面](../../../reports/sfind-ms-five-20261217-1002/134b-end.png) · [逐个点播记录](../../../reports/sfind-ms-five-20261217-1002/134b-previews.json) · [候选 1](../../../reports/sfind-ms-five-20261217-1002/134b-candidate-1-frame-1.png) · [候选 2](../../../reports/sfind-ms-five-20261217-1002/134b-candidate-2-frame-1.png) · [候选 3](../../../reports/sfind-ms-five-20261217-1002/134b-candidate-3-frame-1.png)


## SFIND-136　按第二个候选生成单段

复测验收通过。首轮 6.25 秒方形预览有一条视频轨和三条编号文字轨。播放及逐帧检查确认第 2 项为紫色，在同一会话按用例要求续问。只生成一段方形视频，30 帧均为紫色三角形。源入点 11.25 秒，轨道从零开始，重开后首轮编号预览仍可播放。

验收使用[对应会话](https://app.cinlink.ai/c/acf2fc0d-f9b6-4aa4-a69e-c38ae90af2b2)的交付文件，1080×1080，24 fps，30 帧，1.25 秒，无音轨、无全黑帧。编辑器预览可播放，刷新重开后轨道一致。

| 时间轴（秒） | 源片（秒） | 内容 |
|---|---|---|
| 0～1.25 | 11.25～12.5 | 紫色三角形 |

[成片](../../../reports/sfind-ms-five-20261217-1002/136r.mp4) · [抽帧](../../../reports/sfind-ms-five-20261217-1002/136r-proof.png) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/136r-timeline.png) · [重开记录](../../../reports/sfind-ms-five-20261217-1002/136r-reload-timeline.json) · [源入点核验](../../../reports/sfind-ms-five-20261217-1002/136r-check.json)

首测补充证据　[成片](../../../reports/sfind-ms-five-20261217-1002/136firstr.mp4) · [时间轴](../../../reports/sfind-ms-five-20261217-1002/136firstr-timeline.png) · [核验记录](../../../reports/sfind-ms-five-20261217-1002/136firstr-check.json)

[复测页面](../../../reports/sfind-ms-five-20261217-1002/136-end.png) · [复测编号预览](../../../reports/sfind-ms-five-20261217-1002/136.mp4) · [预览抽帧](../../../reports/sfind-ms-five-20261217-1002/136-proof.png) · [首轮轨道](../../../reports/sfind-ms-five-20261217-1002/136-timeline.png) · [追问后回看首轮](../../../reports/sfind-ms-five-20261217-1002/136-retained.png)
