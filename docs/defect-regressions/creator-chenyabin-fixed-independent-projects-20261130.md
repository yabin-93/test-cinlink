# 2026-11-30 九条阻塞缺陷独立项目复测

本轮覆盖上一轮的九条缺陷，均在生产环境创建独立项目。FWXC-246 同时保留此前预发项目的积分阻塞记录。表内云效状态来自官方 OpenAPI 回读，FWXC-246 于 18:12 再次核验。

| 缺陷 | 环境 | 本轮结果 | 主要证据 | 云效 |
| --- | --- | --- | --- | --- |
| FWXC-246 | 生产 | 原规划超时未复现，成片时长未达标 | 新项目明确引用同一 `7MB.mp4`，一次发送原指令。正常生成计划并交付中文总结、两份 SRT 和可解码 MP4。成片为 2560×1440，实测 32.789 秒，超过目标 2.789 秒。保留 32.78 秒原草稿，点击一次「审核确认」后导出。[生产会话](https://app.cinlink.ai/c/1e5b3468-99a0-4cf0-a343-abe3c3230796) [审核截图](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-prod-review.png) [交付截图](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-prod-delivery.png) | ✅AI通过 |
| FWXC-333 | 生产 | 最新复跑通过 | 使用与前轮一致的 15 秒英语样片新建项目。视频从 0～15 秒移到 2～17 秒，BGM 同步，刷新后两者仍对齐。独立原声和译声轨均可见。[拖后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-rerun-after.png) [刷新后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-rerun-reopened.png) | ✅AI通过 |
| FWXC-495 | 生产 | 替代基线发现字幕偏移，原基线待复测 | 裁头及固定 BGM 已保存。新工程第 2 条字幕由 3.91 秒变为 2.84 秒，随裁头 2 秒的预期起点为 1.91 秒，刷新后仍相差 0.93 秒。字幕与配音由新工程生成，原 49 条字幕与 6 段配音仍待覆盖。[刷新后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-495-reopened.png) | 已修复 |
| FWXC-508 | 生产 | 已移出当前范围 | 当前版本暂不支持已选形状改色，已按用户确认移除用例。历史复跑中六次颜色值均读回正确，画布像素均未变化。[直线改色](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-1-color-panel.png) [撤销](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/first-undo.png) | 已关闭 |
| FWXC-575 | 生产 | 替代基线失败，原基线待复测 | 完成裁头、改字幕与 BGM 降 6 dB，点击一次撤销仅撤掉字幕修改，视频仍为 18.01 秒且 BGM 仍 50%。采用重建字幕及 5 段配音，原 49 条字幕与 6 段配音仍待覆盖。[一次撤销后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-575-one-undo.png) | 已修复 |
| FWXC-579 | 生产 | 通过 | 原 E196-A 和 A1 独立 WAV。混音拖至 50% 并刷新确认。单句再生成后首句更新为 0.14～2.55 秒，有真实波形。刷新后保留新首句，其他四句及 WAV 的 14 秒起点与 50% 音量保持。[刷新后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-579-reopened.png) | ✅AI通过 |
| FWXC-590 | 生产 | 原声分离基线阻塞，嵌入原声分支通过 | 真实原片的 A/B 实例各自带嵌入原声。保存后 A 为 0～3 秒、B 仍为 5～10 秒，3～5 秒留空。原用例要求的两条独立关联原声片段未形成。[基线](evidence-creator-fixed-production-20261130/independent-projects/FWXC-590-baseline.png) [分支结果](evidence-creator-fixed-production-20261130/independent-projects/FWXC-590-variant.png) | 已修复 |
| FWXC-624 | 生产 | 通过 | 双标签页先加载 20 秒视频及两条基准字幕。切换到第二账号后，未手动刷新的旧页已切到第二账号首页，原视频、字幕、会话历史和草稿均未显示。第二账号直开旧会话显示「会话不存在」，刷新旧页后也未恢复原内容。[旧页基线](evidence-creator-fixed-production-20261130/independent-projects/FWXC-624-u1.png) [切账号后旧页](evidence-creator-fixed-production-20261130/independent-projects/FWXC-624-u2-old-tab.png) [无权直链](evidence-creator-fixed-production-20261130/independent-projects/FWXC-624-u2-direct-link.png) | ✅AI通过 |
| FWXC-653 | 生产 | 目标绑定通过，原尺寸未交付 | 新项目两个独立图片工程。人像问答答出红衣、黄包。原 1000×666 要求触发尺寸补槽，确认备选后交付 1008×672 冷蓝群鸟 PNG，画面鸟和岸线保持。使用同一群鸟画面复原副本。[补槽](evidence-creator-fixed-production-20261130/independent-projects/FWXC-653-dimensions.png) [备选尺寸结果](evidence-creator-fixed-production-20261130/independent-projects/FWXC-653-variant.png) | 已修复 |

本轮独立项目、素材变体与正式请求全量检查点在 `reports/creator-fixed-regression-prod-20261130/new-project-rerun/`。

FWXC-495、575 已另行找回原 49 条字幕，含 4.64～4.94 秒的 strike。原 1280×720 带标记视频及可核验的六段关联配音仍待还原。

### FWXC-246 交付核验

生产页面显示任务用时 430 秒。两份 SRT 已下载，各 7 条，语种、格式与时码对齐均通过。MP4 视频及音频完整解码成功。编辑时间线上的右上角文字水印 `E2E-TEST` 覆盖 0～32.78 秒，成片首、中、尾抽帧均见水印和烧录英文字幕。原素材实际为英文口播，系统按英文转写和简体中文翻译交付。保留原提示词和输出时长差异，记录仍需验证中文口播前置。 [规划截图](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-prod-plan.png) [成片抽帧](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-prod-frame.png)

此前预发会话按同素材同指令执行，预计需 1000 积分，充值后重试及刷新均显示 500，媒体处理尚未开始。 [预发会话](https://staging-app.cinlink.ai/c/0522609a-60f3-40c1-8428-d9ae8c31b2be) [首次阻塞](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-insufficient-credits.png) [充值后重试](evidence-creator-fixed-production-20261130/independent-projects/FWXC-246-post-topup-retry.png)

### 复现失败同步云效

| 工单 | 回归评论 | 截图 | 同步时状态 |
| --- | --- | --- | --- |
| [FWXC-333](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9709f9beec2fff8b315211cfc3) | 24662918 | 视频拖动前后各 1 张 | ❌AI未通过 |
| [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27) | 24664184 | 直线已选中、蓝色未应用 1 张 | ❌AI未通过 |

两条评论包含前置、完整准备指令和复现步骤。3 张原始截图已上传并嵌入评论，正文、截图引用、附件和工单状态均通过官方 OpenAPI 回读。

### 未完整通过同步云效

| 工单 | 回归评论 | 截图 | 云效回读 |
| --- | --- | --- | --- |
| [FWXC-246](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=514a280c2861b2903950c6783d) | 24662838 | 2 张 | ✅AI通过 |
| [FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1) | 24662240 | 2 张 | 已修复 |
| [FWXC-575](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9bc07c8eb8dc0d94121ace240) | 24664377 | 2 张 | 已修复 |
| [FWXC-590](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df4df4dc44a01c0fa27b75c627) | 24663226 | 2 张 | 已修复 |
| [FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 24663321 | 2 张 | 已修复 |

5 条回归评论分别记录生产复测前置、实际指令、复现步骤、结果与待验证范围。共 10 张原始截图已上传并嵌入评论。评论正文、附件与状态均经官方 OpenAPI 回读。

### FWXC-333 再次复跑

2026-11-30 18:31，在生产环境另建独立项目，使用与上轮 SHA-256 一致的 15 秒、854×480 样片和原提示词。翻译配音完成后，视频与背景音乐均为 0～15 秒。只拖动视频向右 2 秒，视频与背景音乐同步变为 2～17 秒，刷新后仍对齐。独立原声和译声轨各保留 3 段。因此本次通过，云效从「AI未通过」更新为「AI通过」并回读确认。 [生产会话](https://app.cinlink.ai/c/66e229de-0930-4148-9242-2ffdd1d4410a) [拖动前](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-rerun-before.png) [拖动后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-rerun-after.png) [刷新后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-rerun-reopened.png)

前一轮曾复现视频移至 2～17 秒后，背景音乐仍为 0～15 秒，对应云效评论 24662918。 [前一轮拖动前](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-before.png) [前一轮拖动后](evidence-creator-fixed-production-20261130/independent-projects/FWXC-333-after.png)

### FWXC-508 再次复跑

2026-11-30 18:42，用户确认当前版本暂不支持该能力。云效状态已改为「已关闭」并回读，ERYE237-020 的主用例、配对分支和登记已移除。以下保留历史实测。 [用例退役归档](../cases/requirements/ERYE-237/retired-case-020-20261130.json)

2026-11-30 18:40，生产环境另建独立图片工程，使用上轮相同的 1000×666 群鸟画面测试副本。画笔大小设为 8 px，绘制六种红色形状，收起图片编辑器后重开并确认形状可见。每次点击目标并核对选中框，再设置目标 RGB 值。六次颜色面板均读回正确，改色前后画布像素哈希一致。第一次改色后点一次撤销，最后绘制的星形消失，选中的直线仍为红色。重做后恢复六个形状。云效回读为「AI未通过」。 [生产会话](https://app.cinlink.ai/c/a2abe13a-5f7d-497e-ab9b-c468da327ccc) [重开后的六形基线](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/baseline-reopened-six-shapes.png) [首次撤销](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/first-undo.png)

逐项失败截图 [直线](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-1-color-panel.png) · [箭头](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-2-color-panel.png) · [矩形](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-3-color-panel.png) · [圆形](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-4-color-panel.png) · [三角形](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-5-color-panel.png) · [星形](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-rerun/shape-6-color-panel.png)

前一轮失败截图与复现步骤记录于云效评论 24664184。 [前一轮截图](evidence-creator-fixed-production-20261130/independent-projects/FWXC-508-selected-line.png)
