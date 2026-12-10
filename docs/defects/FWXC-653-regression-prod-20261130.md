# FWXC-653 生产回归 · 2026-11-30

生产 app.cinlink.ai，Google Chrome 有头，yabinc18 Free。用户准备项目 test（b2269a85-c2f9-492a-85d0-55c5679ad0a0），本例原场景与扩散分别在独立会话/原图工程执行。官方首次业务前已核对创建者陈亚宾、状态已修复。

| 场景 | 当前结论 | 实测范围 |
|---|---|---|
| 原场景 | Blocked，部分业务成功 | D2回答红衣黄包，冷蓝群鸟PNG实际下载1008×672；D1独立任务Failed to fetch，刷新原任务仍失败，稳定双任务并行前置未完整认证。旧EDITOR_TARGET_REQUIRED/STALE_VIEW未复现，不以旧错误消失冒称整例通过。 |
| 扩散一 | 执行通过 | 同义提示词，D1浅绿人像1254²、D2冷蓝群鸟1008×672均实际下载查看，PNG逐chunk CRC和DEFLATE校验通过；同名原图以已登记来源和源版本定位，未见串图。 |
| 扩散二 | 执行通过 | 自然语言指代另一会话原图；实际来源及尺寸澄清后D1 70秒、D2末段72秒完成，实得1254²浅绿人像和1008×672冷蓝群鸟，分别下载/查看/完整PNG校验。 |

没有额外用户业务重试，不重复已受理任务；原D1仅一次只读刷新。生成尺寸补槽已选择1008×672，不能声称满足原1000×666精确输出。图像内容检查为实际文件视觉复核，非逐像素前景恒等或细小遮挡鸟的穷举识别。

原场景 D1：https://app.cinlink.ai/c/aa159c31-3af8-4602-b4dd-a397d80e9229

原场景 D2：https://app.cinlink.ai/c/256f1e32-be2e-4c2e-9611-3e5de229615b

扩散一 D1：https://app.cinlink.ai/c/e3e06b8d-1fb4-44f3-b632-25a7843b8e06

扩散一 D2：https://app.cinlink.ai/c/962f1da1-d00e-4127-afac-ee3413933848

扩散二 D1：https://app.cinlink.ai/c/da331366-5016-495a-b9ad-6c328855c09a

扩散二 D2：https://app.cinlink.ai/c/501d451b-e924-49c8-8db2-3ea5a37d2bcb

完整初始指令、准备/受理断点、原始截图与实得文件：reports/fixed-regression-resume-20261130-094836/FWXC-653/。原场景覆盖阻塞不改AI通过或AI未通过。2026-11-30官方API上传6张对应截图，汇总原场景及两扩散的完整步骤/提示词/结果至原缺陷评论24642980，正文和图片引用回读通过，状态仍已修复。未提交/推送Git。

## 实际文件及完整性

|文件|尺寸|字节|SHA256|
|---|---|---|---|
|E1-birds-result.png|1008×672|991817|976443e8999123e964892a097c453ba2392c5bd1ae9f3fe631dc6e090554dca1|
|E1-portrait-result.png|1254×1254|2205856|bdd101d6b2d388b7581d82adc15fd85011d437db4cd11c984aa4bcbb960eaf77|
|E2-birds-result.png|1008×672|968491|9e7733df07a00819b3777199ff8949d8e75ecf0426a40485fcf24afb3faec1b7|
|E2-portrait-result.png|1254×1254|2263322|fa31602c45d40581e69c48ade96a5adcb2f3e83d8d0057cbd2bbe90d022980ca|
|original-birds-result.png|1008×672|947555|50f61e8a90de753a1efb88b89a692d5fc9f8f9b5e1753b74b62e20d5a0c48a6c|

5份文件均实际打开查看，PNG所有chunk CRC和IDAT完整DEFLATE及行数据长度检查通过。原D1 Failed to fetch只作为本批新发现，待本批结束统一查重，未新建缺陷。下载等待工具一次超时后恢复原标签，发现文件已落盘，无新生成或业务重发。
