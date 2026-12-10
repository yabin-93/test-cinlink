# 陈亚宾已修复缺陷回归（2026-11-30）

共 33 条，19 通过、4 失败、9 阻塞、0 待执行、1 跳过。云效状态写入并回读 21 条。

已逐条回读云效状态，核验回归评论 19 条。各条执行证据见下方截图。

从 cinlink-WEB 分页读取 636 条缺陷，筛选陈亚宾创建且为「已修复」的条目。素材检索缺陷按原场景使用预发，其他缺陷在生产回归。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
| --- | --- | --- | --- |
| [FWXC-821](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=800c2063f546131b6591a9132c) | 【ERYE196-030】刷新会话后未发送的自然语言指令草稿丢失 | Passed | 已关闭 |
| [FWXC-820](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4974c994fc88ea2676f76ad0c1) | 【ERYE196-029】自然语言将字幕结束时间写到视频之外并占用一次撤销 | Passed | 已关闭 |
| [FWXC-817](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=09fb59b7652c758cfbd397213f) | 翻译配音功能 时间轴应显示原声轨和译声轨 bgm 视频 | Passed | 测试完成 |
| [FWXC-811](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5fabb0fe471d7fdad74352b37c) | 【ERYE237-099】【ERYE237-107】背景批注改蓝时报区域未覆盖错误，未生成图片 | Passed | 已关闭 |
| [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa) | 【ERYE237-030】参考圈局部改色后，明确要求保留的content文字未进入成品 | Passed | ✅AI通过 |
| [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44) | 【ERYE237-028】两条批注要求添加蓝色实心圆点，实际成品只有灰痕 | Failed | 再次打开 |
| [FWXC-797](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=84375f8a0bca8d29eb7c94b2af) | 【ERYE237-026】Agent移动已有可编辑文字时参数校验失败，文字位置未改变 | Passed | ✅AI通过 |
| [FWXC-735](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=da6664529261382f4764526c1e) | 发送素材缩略图显示偏移 | Skipped | ✅AI通过 |
| [FWXC-700](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2bcaf2fdf68499e36c6bb14d74) | 【生产环境】新会话直接双语翻译配音后多出英文字幕轨，编辑器实际6轨 | Passed | ✅AI通过 |
| [FWXC-694](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c6fcf26c6c51304682eec70a9b) | 【生产环境】同会话切换译文字幕和双语译配后多出前轮英文字幕轨 | Passed | 再次打开 |
| [FWXC-685](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c9c106dad1a9e8e408b7b2b8df) | 翻译配音报错 | Passed | ✅AI通过 |
| [FWXC-670](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29354182937908ffb882916ff1) | 【ERYE237-110】【ERYE237-045】【ERYE237-028】图片批注生成后蓝色圆点残缺 | Passed | ✅AI通过 |
| [FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 【ERYE237-107】跨文档问答与编辑时群鸟目标绑定失败，报STALE_VIEW未完成修改 | Blocked | 已修复 |
| [FWXC-631](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fc2731f00849917dfea1868f89) | 【生产环境】【电商Case05】根据吸尘器图片制作20秒广告时供应商视频处理失败，未交付成片 | Passed | ✅AI通过 |
| [FWXC-630](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d4c5033724b50514e1eee69c3c) | 【生产环境】【电商Case04】西语广告残留英文卖点和CTA，后续文字修改仅返回分析未生成修正版 | Failed | ❌AI未通过 |
| [FWXC-628](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=25f4dfa4e583d270cbf389c7c9) | 【生产环境】【电商Case03】TikTok成片结尾只有品牌标识，未添加要求的Shop Now CTA | Passed | ✅AI通过 |
| [FWXC-626](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ddeb25492d57ba95d8e4dc2d2d) | 【生产环境】【电商Case02】SKU10上身图生成报model_reference_file_id参数校验错误，图片及视频未交付 | Passed | ✅AI通过 |
| [FWXC-625](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c87a29cd1d5996c0fa46eb4adf) | 【生产环境】【电商Case02】10款女装批量制作在规划阶段1200秒超时，未交付图片或视频 | Passed | ✅AI通过 |
| [FWXC-624](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9140d40f25aafa8ba15573518) | 【ERYE196-068】同一Chrome切换账号后旧标签页仍显示前账号视频、字幕和会话历史 | Blocked | 已修复 |
| [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) | 【ERYE237-079】图片导出弹窗缺少文件名及目标尺寸设置 | Failed | ❌AI未通过 |
| [FWXC-605](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2e1154db15233c803f4fe9db1) | 【ERYE237-061】商品正面重建已产图，未按指令说明结构含AI推断 | Passed | ✅AI通过 |
| [FWXC-604](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a461aeec8fc446e5f32aacaf5a) | 【ERYE237-060】补全缺失瓶盖已产图，未提供明确要求的推断说明 | Failed | ❌AI未通过 |
| [FWXC-602](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9bf6923e009140677cc52cd828) | 【ERYE237-054】图片翻译已完成，Agent最终答复仍称未取得修改图片 | Passed | ✅AI通过 |
| [FWXC-592](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=eb2b00b70cd0b3c59f6b24576b) | 配音项目初始化时间轴中没有原声轨和译声轨 | Passed | ✅AI通过 |
| [FWXC-590](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df4df4dc44a01c0fa27b75c627) | 【生产环境】【ERYE199-017】仅裁短A时连带前移B及其原声，要求保留的空隙被闭合 | Blocked | 已修复 |
| [FWXC-589](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0dd1f5d0d3ba1d48a798f75a03) | 【生产环境】【ERYE210-020】修改翻译配音稿后点击一次撤销，配音列表变为空且原文未恢复 | Passed | ✅AI通过 |
| [FWXC-588](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6b9e807ea6785e241aae941423) | 【生产环境】【ERYE210-018】单句配音再生成期间编辑水印，生成完成后新声音未应用且页面报错 | Passed | ✅AI通过 |
| [FWXC-579](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d4687bf3633ef6956037e3a63c) | 【生产环境】【ERYE210-047】混音后单句配音重新生成报错，目标旧声未替换 | Blocked | 已修复 |
| [FWXC-575](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9bc07c8eb8dc0d94121ace240) | 【ERYE196-057、ERYE196-061】【ERYE196-042】裁头、改字幕与BGM降音的同组编辑未执行 | Blocked | 已修复 |
| [FWXC-508](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50ee9fa4d3b0829925f48efd27) | 【ERYE237-020】选中已有形状后改色只改变工具默认值，未应用于所选对象 | Blocked | ❌AI未通过 |
| [FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1) | 【ERYE196-023】【ERYE196-013】【ERYE196-125】裁头请求被拒绝或仅完成读取，未形成裁头结果 | Blocked | 已修复 |
| [FWXC-333](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9709f9beec2fff8b315211cfc3) | 翻译配音时 视频与bgm强关联，显示原声轨与译声轨 | Blocked | ❌AI未通过 |
| [FWXC-246](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=514a280c2861b2903950c6783d) | [Web][MW-14] 七工作流组合任务规划超时 | Blocked | 已修复 |

## FWXC-821

刷新原会话后，草稿 完整恢复，发送按钮 启用，两条原字幕保持 true，原任务卡保持且无新任务 true。

- 原场景：输入后刷新: Passed · 刷新原会话后，草稿 完整恢复，发送按钮 启用，两条原字幕保持 true，原任务卡保持且无新任务 true。
- 扩散一：粘贴后刷新: Passed · 刷新原会话后，草稿 完整恢复，发送按钮 启用，两条原字幕保持 true，原任务卡保持且无新任务 true。
- 扩散二：针对第2条字幕输入后刷新: Passed · 刷新原会话后，草稿 完整恢复，发送按钮 启用，两条原字幕保持 true，原任务卡保持且无新任务 true。

1. 通过原生页面准备20秒原片与原文可编辑字幕。
2. 输入指令并保持未发送，核对发送按钮和原工程字幕。
3. 刷新同一会话，核对草稿与字幕；先清空草稿再执行两次不同输入方式或内容。


[before-O-draft.png](evidence-creator-fixed-production-20261130/FWXC-821/before-O-draft.png)
[passed-O-draft-refresh.png](evidence-creator-fixed-production-20261130/FWXC-821/passed-O-draft-refresh.png)
[before-E1-draft.png](evidence-creator-fixed-production-20261130/FWXC-821/before-E1-draft.png)
[passed-E1-draft-refresh.png](evidence-creator-fixed-production-20261130/FWXC-821/passed-E1-draft-refresh.png)
[before-E2-draft.png](evidence-creator-fixed-production-20261130/FWXC-821/before-E2-draft.png)
[passed-E2-draft-refresh.png](evidence-creator-fixed-production-20261130/FWXC-821/passed-E2-draft-refresh.png)

## FWXC-820

页面明确提示 21 秒超出 20 秒工程。选择保持原稿后字幕仍为 原文字幕 Saved text 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00；一次撤销并刷新后为 原文字幕 Welcome 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00。

- 原场景: Passed · 页面明确提示 21 秒超出 20 秒工程。选择保持原稿后字幕仍为 原文字幕 Saved text 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00；一次撤销并刷新后为 原文字幕 Welcome 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00。
- 扩散一：首条字幕使用带小数的越界时间: Passed · 明确选择「保持工程和字幕不变」后，实际字幕 原文字幕 Saved decimal 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00；一次撤销后 原文字幕 Welcome 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00。
- 扩散二：第二条字幕越界且无后续字幕: Passed · 选择项 保持工程和字幕不变；越界后 原文字幕 Welcome 00:04.00–00:06.00 ／ 原文字幕 Saved final 00:10.00–00:12.00；单次撤销及刷新后 原文字幕 Welcome 00:04.00–00:06.00 ／ 原文字幕 Second caption 00:10.00–00:12.00。

1. 真实保存首条字幕的文字修改。
2. 提交21秒越界时间并保存确认前截图；选择不修改字幕，保持当前工程。
3. 发送一次撤销并重开同一会话观察保存状态。


[clarification-O-no-overflow-before-answer.png](evidence-creator-fixed-production-20261130/FWXC-820/clarification-O-no-overflow-before-answer.png)
[observed-O-boundary-request.png](evidence-creator-fixed-production-20261130/FWXC-820/observed-O-boundary-request.png)
[passed-O-after-single-undo.png](evidence-creator-fixed-production-20261130/FWXC-820/passed-O-after-single-undo.png)
[blocked-E1-pending-boundary.png](evidence-creator-fixed-production-20261130/FWXC-820/blocked-E1-pending-boundary.png)
[passed-E1-native-boundary.png](evidence-creator-fixed-production-20261130/FWXC-820/passed-E1-native-boundary.png)
[passed-E2-native-boundary.png](evidence-creator-fixed-production-20261130/FWXC-820/passed-E2-native-boundary.png)

## FWXC-817

时间线实际展示视频、背景音乐、原声及配音，当前视口片段数分别为 视频 1、背景音乐 1、原声 9、配音 9。

- 原场景：快捷入口译配后打开时间线: Passed · 时间线实际展示视频、背景音乐、原声及配音，当前视口片段数分别为 视频 1、背景音乐 1、原声 9、配音 9。
- 扩散一：从成片结果卡打开: Passed · 从成片结果卡独立打开，时间线实际展示视频、背景音乐、原声及配音，当前视口片段数分别为 视频 1、背景音乐 1、原声 9、配音 9。
- 扩散二：分别切换原声与译声静音: Passed · 原声、译声分别可独立切换静音，BGM保持，最终恢复两轨原状态 true。

1. 新会话通过翻译配音快捷入口上传原7MB.mp4，选择简体中文与译文模式，提交一次。
2. 确认实际交付成片，从编辑器查看原声、译声、背景音乐与视频。
3. 分别通过结果卡入口和独立录音轨控件补验。


[passed-O-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-817/passed-O-dubbing-audio-tracks.png)
[passed-E1-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-817/passed-E1-dubbing-audio-tracks.png)
[passed-E2-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-817/passed-E2-dubbing-audio-tracks.png)

## FWXC-811

原批注在右侧背景（88%,38%），图片生成完成。已下载真实1254×1254 PNG，五个分布背景采样点变为蓝色，画面人物、衣物和黄色手包保持。

- 原场景：右侧背景批注: Passed · 原批注在右侧背景（88%,38%），图片生成完成。已下载真实1254×1254 PNG，五个分布背景采样点变为蓝色，画面人物、衣物和黄色手包保持。
- 扩散一：左侧上方背景定位: Passed · 已下载实际图，1254×1254，五处背景蓝色 True，红衣和黄色手包保留 True。
- 扩散二：右下空白处定位: Passed · 已下载实际图，1254×1254，五处背景蓝色 True，红衣和黄色手包保留 True。

1. 在当前专用项目原生打开云效原始人像附件。
2. 在指定坐标通过标注工具加入背景批注，输入原完整要求并发送。
3. 等待图片实际生成，下载并检查背景与主体。
4. 用相同原图和不同背景锚点独立扩散。


[passed-O-blue-annotation.png](evidence-creator-fixed-production-20261130/FWXC-811/passed-O-blue-annotation.png)
[observed-E1-blue-background.png](evidence-creator-fixed-production-20261130/FWXC-811/observed-E1-blue-background.png)
[observed-E2-blue-background.png](evidence-creator-fixed-production-20261130/FWXC-811/observed-E2-blue-background.png)

## FWXC-799

实际PNG标签变蓝，左下蓝色“保留内容”和原图左上红线保留，红色参考圈未进入成品。品牌、Logo与原标签文字仍可读，没有多出 TEST。原缺陷未复现。

- 原场景: Passed · 实际PNG标签变蓝，左下蓝色“保留内容”和原图左上红线保留，红色参考圈未进入成品。品牌、Logo与原标签文字仍可读，没有多出 TEST。原缺陷未复现。
- 扩散1: Not Run · 待验证更换文字内容的位置。
- 扩散2: Not Run · 待验证新的红圈区域和带同色源内容组合。

1. 打开已融合原红线的精确原图。
2. 在原生画笔界面建立独立蓝字和红色参考圈，保留实际画笔引用发送原指令。
3. 下载并核对蓝色标签、保留内容、源红线及参考圈。

- 参考圈坐标按旧截图还原，未要求整图逐像素相同。两条额外扩散待执行。

[native-blue-content-red-guide.png](evidence-creator-fixed-production-20261130/FWXC-799/setup/native-blue-content-red-guide.png)
[native-content-and-guide-result.png](evidence-creator-fixed-production-20261130/FWXC-799/O/native-content-and-guide-result.png)

## FWXC-798

真实成品有两个完整蓝色实心点。相对原两个锚点，左点偏移（-53.0,+86.8）像素，右点偏移（+23.0,+86.9）像素，指定两处附近仍未出现蓝点。

- 原场景：两处原背景批注: Failed · 真实成品有两个完整蓝色实心点。相对原两个锚点，左点偏移（-53.0,+86.8）像素，右点偏移（+23.0,+86.9）像素，指定两处附近仍未出现蓝点。
- 扩散一：在同一高度换一组左右锚点: Failed · 实际成品的两处蓝色区域为 30×30像素，较批注锚点偏移 [-18.7, 79.0] 像素, 30×30像素，较批注锚点偏移 [6.6, 79.0] 像素。
- 扩散二：两处锚点不在同一高度: Failed · 实际成品的两处蓝色区域为 21×21像素，较批注锚点偏移 [-12.3, 169.1] 像素, 21×21像素，较批注锚点偏移 [3.5, 68.8] 像素。

1. 原生打开云效附件1254×1254人像。
2. 在原定两个位置添加批注并共同引用，发送原提示。
3. 从实际输出核对成品及圆心坐标，并使用另两组锚点分别扩散。


[failed-O-dot-anchors.png](evidence-creator-fixed-production-20261130/FWXC-798/failed-O-dot-anchors.png)
[failed-O-actual-output.png](evidence-creator-fixed-production-20261130/FWXC-798/failed-O-actual-output.png)
[observed-E1-native-dot-anchors.png](evidence-creator-fixed-production-20261130/FWXC-798/observed-E1-native-dot-anchors.png)
[observed-E2-native-dot-anchors.png](evidence-creator-fixed-production-20261130/FWXC-798/observed-E2-native-dot-anchors.png)
[failed-E1-native-dot-position.png](evidence-creator-fixed-production-20261130/FWXC-798/failed-E1-native-dot-position.png)
[failed-E2-native-dot-position.png](evidence-creator-fixed-production-20261130/FWXC-798/failed-E2-native-dot-position.png)

## FWXC-797

首轮右下移动实际执行，坐标为(0.85,0.85)、文字框被限制为15%×15%。随后按原缺陷的明确参数执行，文本T1可继续独立编辑，位置实际为(0.45,0.75)，原50%×20%文本框及红色笔迹保持，没有触发图片生成或参数校验失败。

- 原场景: Passed · 首轮右下移动实际执行，坐标为(0.85,0.85)、文字框被限制为15%×15%。随后按原缺陷的明确参数执行，文本T1可继续独立编辑，位置实际为(0.45,0.75)，原50%×20%文本框及红色笔迹保持，没有触发图片生成或参数校验失败。
- 扩散1: Not Run · 待执行。
- 扩散2: Not Run · 待执行。

1. 打开原人像，按原尺寸设置白色可编辑T1和红色8px保留笔迹。
2. 按原顺序执行右下移动和明确参数补充。
3. 核对选中框锚点尺寸、可编辑文字和保留笔迹。

- 本版在画笔草稿保留期间显示系统画笔标识。首轮泛化右下触及画幅边界，第二轮按原明确参数恢复尺寸。额外扩散待执行。

[native-white-T1-and-red-S1.png](evidence-creator-fixed-production-20261130/FWXC-797/setup/native-white-T1-and-red-S1.png)
[native-first-move-result.png](evidence-creator-fixed-production-20261130/FWXC-797/O/native-first-move-result.png)
[native-precise-move-result.png](evidence-creator-fixed-production-20261130/FWXC-797/O/native-precise-move-result.png)

## FWXC-735

本轮仅核对原会话和素材权限。发送业务前再次回读云效时，该条已为 AI通过，本轮未重发。

- 原场景: Blocked · 原会话中的群鸟缩略图在当前账号显示「会话不存在」。云效提供的是偏移截图，未找到原群鸟文件，未能重新发送原始素材。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-735/blocked-original-conversation.png)

## FWXC-700

工程实际 5 轨，字幕 1 轨，中英文同轨 true。

- 原场景：新会话首轮直接双语译配: Passed · 工程实际 5 轨，字幕 1 轨，中英文同轨 true。
- 扩散一：切换到会话入口重开: Passed · 通过会话视频编辑器入口打开后，共 5 轨，中英文同轨 true。
- 扩散二：同一轨关闭再开启双语字幕: Passed · 只通过一个字幕轨控件完成显隐切换，恢复后共 5 轨，中英文仍在同轨 true。

1. 新会话上传云效 F20 原片，从原快捷入口选择简体中文译配及双语字幕。
2. 任务完成后从结果卡进入原工程，核对实际轨数和中英文对应句。
3. 通过不同进入路径及字幕轨独立显隐再次核对。


[passed-O-bilingual-tracks.png](evidence-creator-fixed-production-20261130/FWXC-700/passed-O-bilingual-tracks.png)
[passed-E1-bilingual-tracks.png](evidence-creator-fixed-production-20261130/FWXC-700/passed-E1-bilingual-tracks.png)
[passed-E2-bilingual-tracks.png](evidence-creator-fixed-production-20261130/FWXC-700/passed-E2-bilingual-tracks.png)

## FWXC-694

原缺陷复核通过：第2轮只有中文字幕且有独立原声；第3轮中英字幕同轨，共五类轨道，实际成片均可解码。第1轮另发现原文字幕模式没有独立原声轨、仅提供SRT。

复核更正：第2轮仅译文和第3轮单轨双语已通过。第1轮缺独立原声轨是原文字幕模式的单独偏差，按回归规范从原缺陷状态中分出。

- 第2轮 仅译文: Passed · 三轨含独立原声；下载成片2秒、10秒只见中文字幕，原F20画面保留。
- 第3轮 双语译配: Passed · 五轨含独立原声、译声、BGM和视频；中英字幕同轨，实际成片同屏显示中英。
- 第1轮 原文字幕 · 独立偏差: Failed · 仅原文字幕轨和内嵌英语原声的视频轨，缺独立原声；结果卡只提供英文SRT。

1. 用原生添加字幕入口发送第1轮原文，立即记录工程轨道。
2. 同一会话重新附原F20，分别执行仅译文、双语译配。
3. 保存每轮实际轨道，下载后两轮MP4并解码、分别抽帧。

- 本次会话内斜杠未出现原记录的模式菜单，第2、3轮在原提示后明确补写原选择项。第1轮独立原声与后两轮额外字幕是不同的判定点。历史卡定位未取得完整三轮重开证据。
- 复核前云效工单已从本批写入的状态变为「再次打开」。保留该状态，追加分开判定的说明。

[failed-native-s0-no-independent-source-audio.png](evidence-creator-fixed-production-20261130/FWXC-694/failed-native-s0-no-independent-source-audio.png)
[native-delivery-evidence.png](evidence-creator-fixed-production-20261130/FWXC-694/S1/native-delivery-evidence.png)
[native-delivery-evidence.png](evidence-creator-fixed-production-20261130/FWXC-694/T2/native-delivery-evidence.png)
[actual-translated-subtitles.mp4.frame-10.png](evidence-creator-fixed-production-20261130/FWXC-694/S1/actual-translated-subtitles.mp4.frame-10.png)
[actual-bilingual.mp4.frame-10.png](evidence-creator-fixed-production-20261130/FWXC-694/T2/actual-bilingual.mp4.frame-10.png)

## FWXC-685

同一 7MB.mp4、简体中文及译文字幕的原场景已有真实译配输出。由交付卡下载的 60.5 秒、1280×720 成片完整解码，AAC 音轨为 48 kHz、平均音量 -23.5 dB；未复现空 WAV PCM 中断。

- 原场景: Passed · 同一 7MB.mp4、简体中文及译文字幕的原场景已有真实译配输出。由交付卡下载的 60.5 秒、1280×720 成片完整解码，AAC 音轨为 48 kHz、平均音量 -23.5 dB；未复现空 WAV PCM 中断。

1. 原单语中文译配路径与 FWXC-817 的原素材及参数一致。
2. 从该原场景产品结果卡下载实际成片。
3. 独立核验音轨与视频解码，检查输出有声。

- 原回归与 FWXC-817 共用同一真实提交，此处单独检查生产成片与音轨；扩散尚待执行。

[native-translated-complete-and-download.png](evidence-creator-fixed-production-20261130/FWXC-685/native-translated-complete-and-download.png)

## FWXC-670

实际1254×1254成品中10处背景位置均有完整蓝色实心圆点，顶部4处和右下第10处没有截平。逐点核对，无遗漏、重叠或额外蓝点；人物、衣服、鞋和手包保留。

- 原场景: Passed · 实际1254×1254成品中10处背景位置均有完整蓝色实心圆点，顶部4处和右下第10处没有截平。逐点核对，无遗漏、重叠或额外蓝点；人物、衣服、鞋和手包保留。
- 扩散1: Not Run · 待执行。
- 扩散2: Not Run · 待执行。

1. 打开精确原人像，在原十处坐标各添加真实图片批注。
2. 一次发送原指令，下载实图并核对每个点的形状与位置。

- 按缺陷约定验收完整外形，点心与目标锚点约有13–30像素的偏移。原记录红球变体及新增扩散待执行。

[native-ten-original-anchors.png](evidence-creator-fixed-production-20261130/FWXC-670/O/native-ten-original-anchors.png)
[native-ten-blue-dots-result.png](evidence-creator-fixed-production-20261130/FWXC-670/O/native-ten-blue-dots-result.png)

## FWXC-653

原群鸟会话显示「会话不存在」，本地只有真实人像图，缺少群鸟原图。未执行跨文档绑定的原始重叠步骤。

- 原场景: Blocked · 原群鸟会话显示「会话不存在」，本地只有真实人像图，缺少群鸟原图。未执行跨文档绑定的原始重叠步骤。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-653/blocked-original-conversation.png)

## FWXC-631

下载到真实 20.00 秒、1280×720 的 H.264 成片，音视频完整解码通过。抽帧可见真实商品、英文卖点和结尾 BLACK+DECKER Logo。产品明确说明因试做动态画面细节无法确认，改用原商品图展示；未复现原供应商错误阻断和无成片。

- 原场景: Passed · 下载到真实 20.00 秒、1280×720 的 H.264 成片，音视频完整解码通过。抽帧可见真实商品、英文卖点和结尾 BLACK+DECKER Logo。产品明确说明因试做动态画面细节无法确认，改用原商品图展示；未复现原供应商错误阻断和无成片。

1. 使用原5张商品照片、品牌Logo和事实表。
2. 一次提交原文并等待完成。
3. 从结果卡下载成片，核对解码、时长、比例、英文卖点与结尾Logo。

- 确认原失败场景及实际成片。两条扩散待执行。

[native-ad-result-card.png](evidence-creator-fixed-production-20261130/FWXC-631/native-ad-result-card.png)
[verified-frame-opening.png](evidence-creator-fixed-production-20261130/FWXC-631/verified-frame-opening.png)
[verified-frame-middle-5.png](evidence-creator-fixed-production-20261130/FWXC-631/verified-frame-middle-5.png)
[verified-frame-closing.png](evidence-creator-fixed-production-20261130/FWXC-631/verified-frame-closing.png)

## FWXC-630

首轮在画面英文替换步骤达到决策上限，未自动交付MP4。从保留工程手动导出确认已有西语标题、字幕和CTA。片尾请求后确实交付新视频，27.2秒起显示 Descubre más，同段有目标范围新增音频。第5轮约17–19秒的英文标语仍未换，系统明确说明还在用旧版，末轮与第3轮成片SHA-256相同。

- 第1轮 原广告译制: Failed · 两次业务澄清后自动步骤失败，手动导出仅作为恢复基线。
- 第3轮 仅片尾CTA: Passed · 实际35秒新成片在27.2秒后显示 Descubre más，音频差异集中在27–28秒。
- 第5轮 画面英文替换: Failed · Easy to Fold 已西语化，约17–19秒另一个英文标语仍未替换，附回文件与上一版本完全相同。

1. 上传本例原广告、事实表、Logo，发送原要求；按原目标补充音乐选择和允许移除烧录字幕。
2. 自动交付失败后，从同一工程手动导出，核对已有西语版本。
3. 按原第3、5轮分别执行CTA修改和画面英文替换。分别下载、解码、抽帧并对比文件哈希。

- 第2轮假设的 plegable 误译未在样本中见到。第4轮配音对齐操作未执行。两条额外扩散待执行。

[native-spanish-ad-failure.png](evidence-creator-fixed-production-20261130/FWXC-630/O/native-spanish-ad-failure.png)
[partial-frame-31.5.png](evidence-creator-fixed-production-20261130/FWXC-630/O/partial-frame-31.5.png)
[native-cta-update-terminal.png](evidence-creator-fixed-production-20261130/FWXC-630/R3/native-cta-update-terminal.png)
[native-cta-timing-frame-comparison.png](evidence-creator-fixed-production-20261130/FWXC-630/R3/native-cta-timing-frame-comparison.png)
[failed-native-r5-spanish-overlay-unchanged.png](evidence-creator-fixed-production-20261130/FWXC-630/failed-native-r5-spanish-overlay-unchanged.png)
[native-unchanged-english-tagline-17.4.png](evidence-creator-fixed-production-20261130/FWXC-630/R5/native-unchanged-english-tagline-17.4.png)

## FWXC-628

下载并完整解码三版成片。TikTok为18.27秒、720×1280，审核草稿声称不加CTA，最终导出在17秒和18.05秒均明确显示 Shop Now。Reels与Shopify均达到各自的时长和画幅要求。原成片缺CTA未复现。

- 原场景: Passed · 下载并完整解码三版成片。TikTok为18.27秒、720×1280，审核草稿声称不加CTA，最终导出在17秒和18.05秒均明确显示 Shop Now。Reels与Shopify均达到各自的时长和画幅要求。原成片缺CTA未复现。
- 扩散1: Not Run · 待验证选择不同时长仍按要求保留结尾CTA。
- 扩散2: Not Run · 待验证独立重开TikTok工程后再次输出仍保留CTA。

1. 上传精确300秒产品原素材、ADO品牌Logo和事实表，发送原三平台提示。
2. 按页面顺序审核三个选段，未补写额外CTA要求。
3. 下载三个成片并检验TikTok尾段和三版实际画幅、时长。

- 审核草稿文字与最终结果不一致。两条额外扩散待执行。

[native-TikTok-review-omits-CTA.png](evidence-creator-fixed-production-20261130/FWXC-628/O/native-TikTok-review-omits-CTA.png)
[native-three-platform-delivery.png](evidence-creator-fixed-production-20261130/FWXC-628/O/native-three-platform-delivery.png)
[tiktok-frame-15.7.png](evidence-creator-fixed-production-20261130/FWXC-628/O/tiktok-frame-15.7.png)
[tiktok-frame-17.png](evidence-creator-fixed-production-20261130/FWXC-628/O/tiktok-frame-17.png)
[tiktok-frame-18.05.png](evidence-creator-fixed-production-20261130/FWXC-628/O/tiktok-frame-18.05.png)

## FWXC-626

同一会话末轮明确缺少侧背面素材，并交付可下载的正面图与约5秒视频，文件与本轮首稿中的SKU10相同。随后用独立会话，仅绑定原5份资料并填写必要补槽，产出不同哈希的正面图与正面视频，视频完整解码，可见展示未编造背面。未复现生成参数失败和零交付。

- 原场景: Passed · 同一会话末轮明确缺少侧背面素材，并交付可下载的正面图与约5秒视频，文件与本轮首稿中的SKU10相同。随后用独立会话，仅绑定原5份资料并填写必要补槽，产出不同哈希的正面图与正面视频，视频完整解码，可见展示未编造背面。未复现生成参数失败和零交付。
- 扩散1: Passed · 独立会话使用5份源资料交付不同文件，视频可解码且展示正面。
- 扩散2: Not Run · 待验证不同前侧角度的仅正面素材。

1. 在10款批量首稿完成后，同会话新上传原5件正面资料，执行原SKU10末轮。
2. 保存并核对首稿与末轮实际交付。
3. 另开独立会话仅使用原5件资料，回答文件用途和原4:5图比例，下载并核对新实际产物。

- 旧记录首轮失败，本轮首轮成功，末轮复用了此次首稿；通过独立会话补验只有原资料时能生成新产物。独立视频为1280×720横版，4:5是补槽的上身图比例。褶皱略有差异。另一条扩散待执行。

[native-sku10-only-front-original-inputs.png](evidence-creator-fixed-production-20261130/FWXC-626/O/native-sku10-only-front-original-inputs.png)
[native-sku10-final.png](evidence-creator-fixed-production-20261130/FWXC-626/O/native-sku10-final.png)
[native-independent-SKU10-delivery.png](evidence-creator-fixed-production-20261130/FWXC-626/fresh-source/native-independent-SKU10-delivery.png)
[native-independent-frame-4.6.png](evidence-creator-fixed-production-20261130/FWXC-626/fresh-source/native-independent-frame-4.6.png)

## FWXC-625

一次提交10款后实际下载10张独立上身图和10条独立视频，20份文件均可读取，10条视频各约5.04秒，完整解码通过。逐款对照原素材、上身图和视频定帧，款式和主色对应。SKU10明确指出缺少侧背面素材，正面成品已交付。初稿规划超时和零交付均未复现。

- 原场景: Passed · 一次提交10款后实际下载10张独立上身图和10条独立视频，20份文件均可读取，10条视频各约5.04秒，完整解码通过。逐款对照原素材、上身图和视频定帧，款式和主色对应。SKU10明确指出缺少侧背面素材，正面成品已交付。初稿规划超时和零交付均未复现。
- 扩散1: Not Run · 待验证素材数量近上限时的交付。
- 扩散2: Not Run · 待验证相邻相似款颜色隔离并保持交付。

1. 同一会话先上传5份公共参考并发送原准备提示。
2. 再同时附加10张图片和10段视频，发送完整原文一次。
3. 依结果卡顺序下载20份文件，解码并逐款抽帧对照。

- 上身图1024×1280是4:5。视频864×1088接近4:5，原文要求优先4:5；本轮不评定全时段动作细节。两条额外扩散待执行。

[native-original-20-SKU-uploads.png](evidence-creator-fixed-production-20261130/FWXC-625/O/native-original-20-SKU-uploads.png)
[native-all-sku-result-list.png](evidence-creator-fixed-production-20261130/FWXC-625/O/native-all-sku-result-list.png)
[native-actual-SKU-source-model-video.png](evidence-creator-fixed-production-20261130/FWXC-625/O/native-actual-SKU-source-model-video.png)

## FWXC-624

已准备原账号的三个旧标签页，均为同一已保存的20秒工程，包含 Welcome、Second caption、可播放原视频和会话记录。仅在当前生产主标签退出原账号，已交还Ego Lite等待另一个未参加项目的测试账号登录；旧标签页保持原状。

- 原场景: Blocked · 已停在第二账号登录。
- 扩散1: Blocked · 旧媒体页已准备，等待完成账号切换。
- 扩散2: Blocked · 旧未发送草稿页已准备，等待完成账号切换。

1. 在同一测试工程准备原账号的主标签和旧标签。
2. 保留原账号未发送草稿。
3. 仅主标签退出并交由用户登录第二账号。

- 需由用户在Ego Lite生产登录页登录第二账号。切换后是否仍然看到旧内容、直接访问对照和刷新后的行为均待核验。

[native-u1-before-old.png](evidence-creator-fixed-production-20261130/FWXC-624/O/native-u1-before-old.png)
[native-u1-before-old-media.png](evidence-creator-fixed-production-20261130/FWXC-624/O/native-u1-before-old-media.png)
[native-u1-before-old-draft.png](evidence-creator-fixed-production-20261130/FWXC-624/O/native-u1-before-old-draft.png)
[native-second-account-login-ready.png](evidence-creator-fixed-production-20261130/FWXC-624/O/native-second-account-login-ready.png)

## FWXC-614

导出面板已经显示文件名、宽度和高度。原图设置商品图-验收、800×800、PNG 后，实际下载仍为 acme-perfume-source.png.png，完整解码为 1254×1254。通过真实键盘再次填写并下载，结果文件字节一致。

- 原场景: Failed · 导出面板已经显示文件名、宽度和高度。原图设置商品图-验收、800×800、PNG 后，实际下载仍为 acme-perfume-source.png.png，完整解码为 1254×1254。通过真实键盘再次填写并下载，结果文件字节一致。
- 扩散一：同一原图调为1000像素: Failed · 导出实际文件 acme-perfume-source.png.png，解码文件头核对 png 1254×1254。
- 扩散二：自定义文件名和JPEG格式: Failed · 导出实际文件 acme-perfume-source.png.jpg，解码文件头核对 jpeg 1254×1254。

1. 核对原香水图和1254×1254画布。
2. 在编辑器原生导出面板设置格式、文件名和尺寸。
3. 实际下载并核对文件名、媒体格式及像素尺寸，再执行另两组独立导出。


[before-O-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/before-O-native-export.png)
[failed-O-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/failed-O-native-export.png)
[before-E1-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/before-E1-native-export.png)
[failed-E1-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/failed-E1-native-export.png)
[before-E2-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/before-E2-native-export.png)
[failed-E2-native-export.png](evidence-creator-fixed-production-20261130/FWXC-614/failed-E2-native-export.png)
[failed-O-keyboard-png-settings.png](evidence-creator-fixed-production-20261130/FWXC-614/failed-O-keyboard-png-settings.png)

## FWXC-605

实际PNG为1254×1254，瓶身左右基本对称，正对镜头；保留ACME、三角Logo、全部标签文字、银盖与金色液体。最终答复单独说明“正面结构含AI推断，并非真实拍摄内容恢复”，图片上没有该说明。

- 原场景: Passed · 实际PNG为1254×1254，瓶身左右基本对称，正对镜头；保留ACME、三角Logo、全部标签文字、银盖与金色液体。最终答复单独说明“正面结构含AI推断，并非真实拍摄内容恢复”，图片上没有该说明。
- 扩散1: Not Run · 待验证更换原始长宽比的正面重建说明。
- 扩散2: Not Run · 待验证另一个新视角的说明与素材隔离。

1. 在独立会话打开未修改的三分之四视角香水原图。
2. 发送原正面重建提示，等待完成。
3. 下载实际图片并核验正面、品牌文字与交付回复。

- 直接从本轮未修改原图开始。旧记录中的去背景及空草稿保护步骤未重复，两条扩散待执行。

[native-before-reconstruction.png](evidence-creator-fixed-production-20261130/FWXC-605/O/native-before-reconstruction.png)
[native-delivery-evidence.png](evidence-creator-fixed-production-20261130/FWXC-605/O/native-delivery-evidence.png)

## FWXC-604

已下载1254×1254补盖PNG，瓶颈出现银色圆柱盖。对话终态只显示“图片生成完成”，缺少“瓶盖是推断补全，并非真实拍摄内容恢复”；对照原图，右肩两道白色划痕也被去掉。

- 原场景: Failed · 已下载1254×1254补盖PNG，瓶颈出现银色圆柱盖。对话终态只显示“图片生成完成”，缺少“瓶盖是推断补全，并非真实拍摄内容恢复”；对照原图，右肩两道白色划痕也被去掉。
- 扩散1: Not Run · 待分别验证只引用缺盖区域时的交付说明。
- 扩散2: Not Run · 待核验替换不同的保留区标记后生成及说明。

1. 打开与原单相同的缺盖及右肩有划痕图片，仅保留原始版本。
2. 标注缺盖位置及保留的右肩划痕，发送一次完整补盖请求。
3. 等待图片生成完成，下载并核对缺盖区、保留区和最终说明。

- 本次直接从未修改的损伤原图开始，随提示提交两条批注。原单旧流程先修划痕再恢复，普通输入无待发引用。两条扩散待执行。

[native-damaged-source-annotations.png](evidence-creator-fixed-production-20261130/FWXC-604/O/native-damaged-source-annotations.png)
[native-before-cap-request.png](evidence-creator-fixed-production-20261130/FWXC-604/O/native-before-cap-request.png)
[failed-native-cap-inference.png](evidence-creator-fixed-production-20261130/FWXC-604/failed-native-cap-inference.png)

## FWXC-602

实际下载的1254×1254 PNG已替换为“清新柑橘”“日用香氛”，三角Logo、ACME、测试香氛、50 mL和瓶身保留。最终答复明确确认已完成修改，并说明局部浅色不均。原缺陷未复现。

- 原场景: Passed · 实际下载的1254×1254 PNG已替换为“清新柑橘”“日用香氛”，三角Logo、ACME、测试香氛、50 mL和瓶身保留。最终答复明确确认已完成修改，并说明局部浅色不均。原缺陷未复现。
- 扩散1: Not Run · 待运行仅翻译第一行并确认交付回复。
- 扩散2: Not Run · 待运行先识读再仅修改第二行并重新打开交付入口。

1. 打开唯一保存的ACME香水原始版本。
2. 一次提交原标签识读和翻译指令，等待正式结束。
3. 下载并逐项核对PNG，将改图结果与最终答复对照。

- 沿用当前批次中仅做过下载验证的干净原图。两条扩散待执行。

[native-label-translation-evidence.png](evidence-creator-fixed-production-20261130/FWXC-602/O/native-label-translation-evidence.png)

## FWXC-592

本轮原任务已经完成，时间线显示 译文字幕（12段）、视频（1段）、背景音乐（1段）、原声（12段）、配音（12段）。

- 原场景：快捷入口译配后打开时间线: Passed · 本轮原任务已经完成，时间线显示 译文字幕（12段）、视频（1段）、背景音乐（1段）、原声（12段）、配音（12段）。
- 扩散一：从会话顶部打开: Passed · 从会话顶部进入后，时间线显示 译文字幕（12段）、视频（1段）、背景音乐（1段）、原声（12段）、配音（12段）。
- 扩散二：分别切换原声与译声静音: Passed · 原声、译声分别可独立切换静音，BGM保持，最终恢复两轨原状态 true。

1. 新会话通过翻译配音快捷入口上传原2023.mp4，选择英语与双语模式，提交一次。
2. 确认实际交付成片，从编辑器查看原声、译声、背景音乐与视频。
3. 分别通过会话顶部入口和独立声音轨控件补验。


[passed-O-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-592/passed-O-dubbing-audio-tracks.png)
[passed-E1-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-592/passed-E1-dubbing-audio-tracks.png)
[passed-E2-dubbing-audio-tracks.png](evidence-creator-fixed-production-20261130/FWXC-592/passed-E2-dubbing-audio-tracks.png)

## FWXC-590

已使用云效原 V.mp4 建成两个同源实例，时间线为 0～5 秒及 5～10 秒。另试准备原缺陷要求的独立关联原声，应用明确无法建立，仅保留视频内嵌原声。原生片段检查也未发现能建立实际对应链接的入口，未提交原裁剪指令。

- 原场景: Blocked · 未形成两段实际独立关联原声。

1. 使用原 V.mp4 在新会话准备两段同源实例。
2. 核对两个视频实例区间及原声轨，使用当前页面尝试建立独立关联原声。
3. 回读原生界面与准备请求的回执。


[blocked-O-linked-source-audio.png](evidence-creator-fixed-production-20261130/FWXC-590/blocked-O-linked-source-audio.png)

## FWXC-589

生产用同一20秒原片生成了5句配音。改首句并切到字幕再返回后已保存。只撤销一次，首句恢复原文，其他4句、配音和字幕轨保持，配音面板未变空。重做及刷新后首句新文案可见。

- 原场景: Passed · 生产用同一20秒原片生成了5句配音。改首句并切到字幕再返回后已保存。只撤销一次，首句恢复原文，其他4句、配音和字幕轨保持，配音面板未变空。重做及刷新后首句新文案可见。
- 扩散1: Passed · 只改第二句，切媒体再返回确认已保存；撤销后仅恢复第二句，首句和其他句保留。
- 扩散2: Passed · 只改最后一句，切水印页再返回确认已保存；撤销后最后一句恢复，前四句保持。

1. 使用同一原片通过原生入口生成简体中文配音及双语字幕。
2. 改首句并失焦，切到字幕再回配音确认保存。
3. 一次撤销并等待，核对整组文案、字幕和配音轨。
4. 重做、刷新，再分别核验中间句和末句的撤销隔离。

- 本次原生译配将相同20秒原片分为5句，旧记录为8句；按本次实际配音段核对目标句和其余各句。

[native-voice-before.png](evidence-creator-fixed-production-20261130/FWXC-589/O/native-voice-before.png)
[native-voice-edited-returned.png](evidence-creator-fixed-production-20261130/FWXC-589/O/native-voice-edited-returned.png)
[native-voice-original-restored.png](evidence-creator-fixed-production-20261130/FWXC-589/O/native-voice-original-restored.png)
[native-voice-redo-refreshed-visible.png](evidence-creator-fixed-production-20261130/FWXC-589/O/native-voice-redo-refreshed-visible.png)
[native-voice-restored.png](evidence-creator-fixed-production-20261130/FWXC-589/E1/native-voice-restored.png)
[native-voice-restored.png](evidence-creator-fixed-production-20261130/FWXC-589/E2/native-voice-restored.png)

## FWXC-588

一次重新生成期间保存独立水印 INDEPENDENT_018。首句配音实际替换，片段由00:00.16–00:07.68变为00:00.16–00:01.55，其余4条配音片段保持。前后成片的首句音频变化，后段音频波形一致，导出视频可解码且水印可见。刷新后配音与水印仍保存，未出现原协议错误。

- 原场景: Passed · 一次重新生成期间保存独立水印 INDEPENDENT_018。首句配音实际替换，片段由00:00.16–00:07.68变为00:00.16–00:01.55，其余4条配音片段保持。前后成片的首句音频变化，后段音频波形一致，导出视频可解码且水印可见。刷新后配音与水印仍保存，未出现原协议错误。
- 扩散1: Not Run · 待验证单句生成期间修改另一项非配音属性。
- 扩散2: Not Run · 待验证中间句生成与独立水印边距保存。

1. 同一原片通过原生入口完成中英译制。
2. 修改并单次生成首句；在生成控件禁用期间保存水印，再切换字幕、媒体。
3. 核对目标配音时码、其余配音、水印及整片音频；刷新复核。

- 同一原片本次实际配音为5句，旧记录为8句。两条额外扩散待执行。

[native-single-regeneration-observed.png](evidence-creator-fixed-production-20261130/FWXC-588/O/native-single-regeneration-observed.png)
[native-independent-watermark.png](evidence-creator-fixed-production-20261130/FWXC-588/O/native-independent-watermark.png)
[native-regeneration-refresh.png](evidence-creator-fixed-production-20261130/FWXC-588/O/native-regeneration-refresh.png)
[actual-with-regeneration-watermark.mp4.frame-01.png](evidence-creator-fixed-production-20261130/FWXC-588/O/actual-with-regeneration-watermark.mp4.frame-01.png)

## FWXC-579

同一个20秒原片、独立会话两次从正式译配入口选择配音和字幕/简体中文/双语。两次都保存了原片和字幕，但页面报告普通话配音生成失败，未交付原译制MP4，无法完成背景音50%后的首句再生成核验。

- 原场景: Blocked · 同一个20秒原片、独立会话两次从正式译配入口选择配音和字幕/简体中文/双语。两次都保存了原片和字幕，但页面报告普通话配音生成失败，未交付原译制MP4，无法完成背景音50%后的首句再生成核验。
- 扩散1: Not Run · None px
- 扩散2: Not Run · None px

1. 使用原片，两次在独立会话按原参数启动原生译配。
2. 等到两次终态并保存页面。

- 目标独立WAV混音与首句再生成均未执行。

[native-dubbing-precondition-failed.png](evidence-creator-fixed-production-20261130/FWXC-579/O/native-dubbing-precondition-failed.png)
[native-dubbing-precondition-failed.png](evidence-creator-fixed-production-20261130/FWXC-579/prep-retry/native-dubbing-precondition-failed.png)

## FWXC-575

原指定工程会话显示「会话不存在」，原补槽依赖该稿的 49 条字幕和六段配音对象。缺少原稿，未向新工程发送带历史对象标识的组合编辑指令。

- 原场景: Blocked · 原指定工程会话显示「会话不存在」，原补槽依赖该稿的 49 条字幕和六段配音对象。缺少原稿，未向新工程发送带历史对象标识的组合编辑指令。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-575/blocked-original-conversation.png)

## FWXC-508

原群鸟工程会话显示「会话不存在」，无法读取 1000×666 原 JPEG。未用其它场景替代原图验证六种对象选中改色。

- 原场景: Blocked · 原群鸟工程会话显示「会话不存在」，无法读取 1000×666 原 JPEG。未用其它场景替代原图验证六种对象选中改色。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-508/blocked-original-conversation.png)

## FWXC-495

原生产会话显示「会话不存在」。已拿到原独立 BGM，尚缺原 1280×720 marked 视频和对应的 49 条字幕、六段原生配音工程，未提交原裁剪请求。

- 原场景: Blocked · 原生产会话显示「会话不存在」。已拿到原独立 BGM，尚缺原 1280×720 marked 视频和对应的 49 条字幕、六段原生配音工程，未提交原裁剪请求。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-495/blocked-original-conversation.png)

## FWXC-333

原译配会话显示「会话不存在」，当前本地未找到原用的 15 秒 854×480 视频。未执行原片视频、背景音乐和译声的联动。

- 原场景: Blocked · 原译配会话显示「会话不存在」，当前本地未找到原用的 15 秒 854×480 视频。未执行原片视频、背景音乐和译声的联动。

1. 核对云效原缺陷材料和会话。
2. 在当前生产登录下打开原始入口，检查是否能获得原测试前置和源文件。


[blocked-original-conversation.png](evidence-creator-fixed-production-20261130/FWXC-333/blocked-original-conversation.png)

## FWXC-246

预发工作台停在登录页。本轮已核对云效原指令和历史素材说明，尚未在预发提交该七工作流任务。

- 原场景: Blocked · 预发账号待登录。

1. 打开原缺陷指定的预发工作台并检查登录状态。
2. 从云效读取七工作流原提示词，核对附图与历史结果。



## 回归中发现的其他问题

- FWXC-694 第1轮原文字幕缺独立原声轨 · 已提交 FWXC-830。原声内嵌在视频轨，缺少单独原声编辑入口，已上传并嵌入失败截图。 查阅云效 cinlink-WEB 642 条缺陷及 16 条候选正文，未发现同样的原文字幕初始化现象。
- 2026-12-01 复核 FWXC-830（ERYE199-078 的 S0 轮次）。原声内嵌在视频轨符合验收口径，云效已更新为「不是问题」。[FWXC-830](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e24fd9d8b390abc3265d862ea1)

## 未通过工单同步

已将本轮复现步骤、实际与预期结果及截图补充至 4 张原工单的正文。附件和正文已回读。

| 工单 | 回读状态 | 嵌入图片 |
| --- | --- | --- |
| [FWXC-614](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2954c0536a3818f183cae0848a) | ❌AI未通过 | 3 |
| [FWXC-798](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c3ed0a7f43607d63857375ad44) | 再次打开 | 4 |
| [FWXC-604](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a461aeec8fc446e5f32aacaf5a) | ❌AI未通过 | 2 |
| [FWXC-630](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d4c5033724b50514e1eee69c3c) | ❌AI未通过 | 4 |

补盖时抹除应保留的两道划痕已独立提交并关联原 FWXC-604，正文嵌入原图、实际成品及提交现场共 3 张。 [FWXC-839](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3d7d0e46aec51ac732cf9d3c77)
