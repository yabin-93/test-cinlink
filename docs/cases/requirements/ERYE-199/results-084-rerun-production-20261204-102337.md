# ERYE199-084 视频主体平移生产复测

2026-12-04 · 云效用例 WLAX-973 · **失败**

生产环境复测 8 个卡片变体，6 通过、2 失败、0 阻塞、0 不适用。

[新建生产测试项目](https://app.cinlink.ai/project/0fe8c436-38a8-4407-8e04-27ee245de46e/analysis)

## 前置与操作

1. 在独立会话从相应原生卡片生成可编辑视频，并从本轮结果进入编辑器。
2. 记录选定视频、字幕及音频的轨道与时间，选择目标位置空闲的片段，用主体拖动向右 1 秒。
3. 核对源范围、非目标轨道及相邻片段。配音工程核对 BGM 同步平移，其余有声工程对照内嵌原声。
4. 撤销、重做并刷新同一工程复核。

| 卡片变体 | 状态 | 实测 | 证据 |
|---|---|---|---|
| 添加字幕・原文 | 通过 | 视频从 0～20 秒右移到 1～21 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/S0/audio-comparison.json) · [会话](https://app.cinlink.ai/c/3b6d47eb-6e3c-4260-be6a-5e49b9ba19a0) |
| 添加字幕・译文 | 通过 | 视频从 0～20 秒右移到 1～21 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/S1R/audio-comparison.json) · [会话](https://app.cinlink.ai/c/4659182c-a906-4332-9fc9-1287a5154874) |
| 翻译配音・译文 | 失败 | 视频与 BGM 已有关联。向右拖动视频主体 1 秒时，页面提示「片段超出原素材时长」，视频和 BGM 均保持 0～20 秒。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/T1R/failure.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/T1R/baseline.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/T1R/outcome.json) · [会话](https://app.cinlink.ai/c/82c8ae79-0b0c-4c17-bc6e-bb6eaaaf0749) |
| 翻译配音・双语 | 失败 | 视频与 BGM 已有关联。向右拖动视频主体 1 秒时，页面提示「片段超出原素材时长」，视频和 BGM 均保持 0～20 秒。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/T2R/failure.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/T2R/baseline.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/T2R/outcome.json) · [会话](https://app.cinlink.ai/c/bdc39c59-4af4-4b71-a377-54f4a56b05fc) |
| 画质增强 | 通过 | 视频从 0～20 秒右移到 1～21 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/E/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/E/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/E/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/E/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/E/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/E/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/E/audio-comparison.json) · [会话](https://app.cinlink.ai/c/35c36991-6be4-4600-b37d-ff622b870116) |
| 去口水词 | 通过 | 视频从 29.009～44.604 秒右移到 30～45.596 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/C/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/C/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/C/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/C/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/C/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/C/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/C/audio-comparison.json) · [会话](https://app.cinlink.ai/c/520615bd-167e-4e2c-87e8-f4ebd7859108) |
| 长视频变短 | 通过 | 视频从 14.64～30.14 秒右移到 15.633～31.133 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/H/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/H/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/H/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/H/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/H/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/H/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/H/audio-comparison.json) · [会话](https://app.cinlink.ai/c/61a75a02-9015-4a53-a8dd-f1e383dcf335) |
| AI 生视频 | 通过 | 视频从 0～5.042 秒右移到 1～6.042 秒。源范围、其他轨道、撤销重做和刷新已核对。 已在重开后核对片段首尾的源位置。 内嵌音频也通过平移前后同源片段比对。 | [截图1](../../../../reports/erye199-084-rerun-production-20261204-102337/G/reopened.png) · [截图2](../../../../reports/erye199-084-rerun-production-20261204-102337/G/baseline.png) · [截图3](../../../../reports/erye199-084-rerun-production-20261204-102337/G/after-preview.png) · [截图4](../../../../reports/erye199-084-rerun-production-20261204-102337/G/reopened-evidence.png) · [核验1](../../../../reports/erye199-084-rerun-production-20261204-102337/G/outcome.json) · [核验2](../../../../reports/erye199-084-rerun-production-20261204-102337/G/source-preview.json) · [核验3](../../../../reports/erye199-084-rerun-production-20261204-102337/G/audio-comparison.json) · [会话](https://app.cinlink.ai/c/2a991782-9439-4ef8-8a14-14d4c597fb72) |

添加译文字幕和两种配音模式使用分别登记的同内容 F20 样片重新准备，以区分编辑工程。各样片的画面、声音和时长保持相同。去口水词工程在测试前加入独立静音定位素材并挪开短尾段，为目标片段留出 1 秒空间。以准备完成后的工程为基线，核对目标移动时其余片段和独立音轨保持。

当前 141 条用例为 75 通过、30 失败、13 阻塞、21 不适用、2 待执行。

<a id="wlax-973-yunxiao-defect"></a>

## 云效缺陷

译文与双语配音平移时报素材时长错误，合并提交为一条缺陷。两张失败原图均已上传并嵌入正文，已回读确认。 [FWXC-935](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4e12c3fae6eb85009d7f91fdfb)
