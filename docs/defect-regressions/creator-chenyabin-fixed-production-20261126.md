# 陈亚宾已修复缺陷回归（2026-11-26）

共 19 条，2 通过、1 失败、16 阻塞、0 待执行。云效状态写入并回读 3 条。

已逐条回读云效状态，核验回归评论 7 条。各条执行证据见下方截图。

从 cinlink-WEB 分页读取 629 条缺陷，筛选陈亚宾创建且为「已修复」的条目。素材检索缺陷按原场景使用预发，其他缺陷在生产回归。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
| --- | --- | --- | --- |
| [FWXC-756](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a6d1763e57348aefb5c83d423d) | 【LF-61】按完整文件名查找已分析的长视频无匹配结果 | Blocked | 已修复 |
| [FWXC-751](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0bd8a803b33f6a80a066fdb251) | 【LF-59】长视频同会话第二轮话题查询报HTTP504，未交付匹配片段 | Blocked | 已修复 |
| [FWXC-750](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ae53738ca23f2e201b76521be0) | 【LF-50】已分析视频中清晰可见“测试入口甲”，按画面文字查找仍无匹配 | Blocked | 已修复 |
| [FWXC-747](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=79a89820864146921dae2f27c1) | 【LF-43】带旋转信息的视频分析封面方向错误，按正确上下布局检索无匹配 | Blocked | 已修复 |
| [FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 【ERYE237-107】跨文档问答与编辑时群鸟目标绑定失败，报STALE_VIEW未完成修改 | Blocked | 已修复 |
| [FWXC-642](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ea773f870d724fbc58e444cd54) | 【ERYE196-083】独立混音及字幕导出任务完成，但未绑定或交付所要求的译文SRT | Blocked | 已修复 |
| [FWXC-639](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ee73f3a444f3fb1d1a5f070544) | 【ERYE196-080】预览资源失败仅显示无法加载媒体，缺少原因、保存状态说明和重试入口 | Passed | ✅AI通过 |
| [FWXC-638](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=75f6d73cc651ce744c5f645f63) | 【ERYE196-076、ERYE196-077、ERYE196-113、ERYE196-118】【ERYE196-121、ERYE196-130】多项编辑显示完成，仅读取未应用 | Blocked | 已修复 |
| [FWXC-634](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc4e59330d61c0927da96ef1f5) | 【ERYE237-076】组合编辑后去背景结果丢失已完成的批注修改，品牌未完整保留 | Blocked | 已修复 |
| [FWXC-624](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9140d40f25aafa8ba15573518) | 【ERYE196-068】同一Chrome切换账号后旧标签页仍显示前账号视频、字幕和会话历史 | Blocked | 已修复 |
| [FWXC-613](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6e23227e926fd60e5a378ca15a) | 【ERYE237-076】两批注与去背景组合请求在后续阶段报版本冲突，未交付透明成品 | Blocked | 已修复 |
| [FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437) | 【ERYE237-062】带瓶盖定位批注扩图并加字流程在outpaint准备阶段被拒绝 | Blocked | 已修复 |
| [FWXC-575](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9bc07c8eb8dc0d94121ace240) | 【ERYE196-057、ERYE196-061】【ERYE196-042】裁头、改字幕与BGM降音的同组编辑未执行 | Blocked | 已修复 |
| [FWXC-527](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=25edd8554b2f5f7dbc19d2eb32) | 翻译配音有目标语言双语 配音要显示原声和译声 | Passed | ✅AI通过 |
| [FWXC-496](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92437cc1e75cd84c9e1b10e35a) | 【ERYE196-014】跨字幕边界裁头请求被拒绝，未执行文字与原声同步剪辑 | Failed | ❌AI未通过 |
| [FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1) | 【ERYE196-023】【ERYE196-013】【ERYE196-125】裁头请求被拒绝或仅完成读取，未形成裁头结果 | Blocked | 已修复 |
| [FWXC-379](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=208c359a4550c1e3d299e5dc5a) | 图片编辑Agent无法绑定当前会话及源版本参数，切换画笔、文字草稿和复合编辑均未执行 | Blocked | 已修复 |
| [FWXC-333](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9709f9beec2fff8b315211cfc3) | 翻译配音时 视频与bgm强关联，显示原声轨与译声轨 | Blocked | 已修复 |
| [FWXC-331](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f1dc98662974b4ac1785615bc1) | 翻译配音 进入编辑也译文人声应以段落显示 翻译文字显示在段落 | Blocked | 已修复 |

## FWXC-756

预发原项目在当前登录下显示「无项目」「已分析 0/0」，文件列表不含原始长视频。云效附件是核验输出或截取，缺少完整原文件，无法按完整文件名确认已分析长视频能否被找到。

- 原场景: Blocked · 预发原项目在当前登录下显示「无项目」「已分析 0/0」，文件列表不含原始长视频。云效附件是核验输出或截取，缺少完整原文件，无法按完整文件名确认已分析长视频能否被找到。

1. 按原项目和文件名回查预发环境。
2. 检查文件分析数量与云效原素材附件。


[staging-long-precondition.png](evidence-creator-fixed-production-20261126/FWXC-756/staging-long-precondition.png)

## FWXC-751

预发原项目的文件列表未返回已分析的 39 分钟原视频，本地与云效只找到片段或核验产物。无法在原长视频同一会话执行两轮话题检索并验证第二轮是否再报 504。

- 原场景: Blocked · 预发原项目的文件列表未返回已分析的 39 分钟原视频，本地与云效只找到片段或核验产物。无法在原长视频同一会话执行两轮话题检索并验证第二轮是否再报 504。

1. 按原项目和文件名回查预发环境。
2. 检查文件分析数量与云效原素材附件。


[staging-long-precondition.png](evidence-creator-fixed-production-20261126/FWXC-751/staging-long-precondition.png)

## FWXC-750

已从云效下载原 M-OCR.mp4。原预发项目在当前登录下不可用。新建独立项目必须通过系统选择器授权测试素材目录，填写项目名称后创建按钮仍禁用，尚未进入素材分析和检索。

- 原场景: Blocked · 已从云效下载原 M-OCR.mp4。原预发项目在当前登录下不可用。新建独立项目必须通过系统选择器授权测试素材目录，填写项目名称后创建按钮仍禁用，尚未进入素材分析和检索。

1. 核对预发旧项目和云效原始素材。
2. 在预发创建项目界面核对目录授权要求。


[staging-folder-authorization.png](evidence-creator-fixed-production-20261126/FWXC-750/staging-folder-authorization.png)

## FWXC-747

已从云效下载并核验原旋转视频和普通竖屏对照视频。原预发项目在当前登录下不可用。新建独立项目必须通过系统选择器授权测试素材目录，填写项目名称后创建按钮仍禁用，尚未进入素材分析和检索。

- 原场景: Blocked · 已从云效下载并核验原旋转视频和普通竖屏对照视频。原预发项目在当前登录下不可用。新建独立项目必须通过系统选择器授权测试素材目录，填写项目名称后创建按钮仍禁用，尚未进入素材分析和检索。

1. 核对预发旧项目和云效原始素材。
2. 在预发创建项目界面核对目录授权要求。


[staging-folder-authorization.png](evidence-creator-fixed-production-20261126/FWXC-747/staging-folder-authorization.png)

## FWXC-653

群鸟和人像原文件在当前生产登录下返回 HTTP 404，本地仅有人像原件。缺少群鸟原图，无法按原顺序建立跨文档上下文。

- 原场景: Blocked · 群鸟和人像原文件在当前生产登录下返回 HTTP 404，本地仅有人像原件。缺少群鸟原图，无法按原顺序建立跨文档上下文。

1. 核对云效原步骤和原回归历史。
2. 使用当前登录请求两张原图的读取权限。
3. 核查本地与云效原始附件。



## FWXC-642

使用可访问的 20 秒素材实际交付了两份独立 SRT 和混音 WAV。原文和中文译文的两处时码均正确；WAV 可完整解码，20 秒、48 kHz、PCM，波形核对包含约 100% 原声和 50% BGM。云效原前置指定的 1280×720 片源当前不可访问，本次实测使用了等效 1920×1080 片源。

- 原场景: Blocked · 使用可访问的 20 秒素材实际交付了两份独立 SRT 和混音 WAV。原文和中文译文的两处时码均正确；WAV 可完整解码，20 秒、48 kHz、PCM，波形核对包含约 100% 原声和 50% BGM。云效原前置指定的 1280×720 片源当前不可访问，本次实测使用了等效 1920×1080 片源。 回读本次工程可见第二字幕轨，原文轨保持。
- 扩散一: Passed · 交付文件 editor-export.srt、translated-subtitles.srt。下载确认原文 true，独立译文时码和文字 true，20秒48kHz PCM混音 false。我会保留当前原文字幕，导入独立译文通道，并分别导出两份 SRT；不会转写或改动视频。 回读本次工程确认原文保持，独立译文已保存。
- 扩散二: Passed · 交付文件 translated-subtitles.srt。下载确认原文 false，独立译文时码和文字 true，20秒48kHz PCM混音 false。两处时码设置均失败，无法确认导出的字幕符合指定时码。

导出文件所属项目与当前工程不一致，无法确认当前工程已建立独立译文并保留原文。

计划 1 跳过了执行失败的节点。 实际文件和本次工程回读均确认独立译文已保存、原文不变；任务说明中的归属和时码提示与实际不一致。

1. 按原缺陷准备独立前置和素材。
2. 在实际编辑器中提交原始业务请求并回读结果。
3. 检查保存稿与可下载产物，逐条独立执行扩散。

- 可比场景所有交付物实际通过。原场景按云效指定片源仍待验证，保持已修复。
- 扩散二的任务摘要与已保存的工程和下载文件不一致，单独保留回执偏差。

[blocked-O-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-642/blocked-O-business-outcome.png)
[passed-E1-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-642/passed-E1-business-outcome.png)
[passed-E2-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-642/passed-E2-business-outcome.png)

## FWXC-639

预览资源失效时解释了原因并提示工程已保存。实际点击重试，恢复画面 true，可播放 true，保存稿一致 true。

- 原场景：当前预览Blob失效: Passed · 预览资源失效时解释了原因并提示工程已保存。实际点击重试，恢复画面 true，可播放 true，保存稿一致 true。
- 扩散一：播放若干秒后资源失效: Passed · 预览资源失效时解释了原因并提示工程已保存。实际点击重试，恢复画面 true，可播放 true，保存稿一致 true。
- 扩散二：当前字幕画面附近触发资源失效: Passed · 预览资源失效时解释了原因并提示工程已保存。实际点击重试，恢复画面 true，可播放 true，保存稿一致 true。

1. 准备带字幕、BGM及水印的独立测试工程。
2. 模拟当前页的本地预览资源失效，核对实际提示及恢复控件。
3. 实际点击重试预览，核对播放和保存。另在两个时间点执行扩散。

- 故障仅作用于测试页当前预览。

[observed-O-preview-retry-prompt.png](evidence-creator-fixed-production-20261126/FWXC-639/observed-O-preview-retry-prompt.png)
[passed-O-actual-local-preview-retry.png](evidence-creator-fixed-production-20261126/FWXC-639/passed-O-actual-local-preview-retry.png)
[observed-E1-preview-retry-prompt.png](evidence-creator-fixed-production-20261126/FWXC-639/observed-E1-preview-retry-prompt.png)
[passed-E1-actual-local-preview-retry.png](evidence-creator-fixed-production-20261126/FWXC-639/passed-E1-actual-local-preview-retry.png)
[observed-E2-preview-retry-prompt.png](evidence-creator-fixed-production-20261126/FWXC-639/observed-E2-preview-retry-prompt.png)
[passed-E2-actual-local-preview-retry.png](evidence-creator-fixed-production-20261126/FWXC-639/passed-E2-actual-local-preview-retry.png)

## FWXC-638

原场景所需的 1280×720 E196-A20-controlled.mp4 在当前账号下返回 HTTP 404。本轮准备的同长工程为 1920×1080，原指令因此未能定位指定源素材。两条扩散分别观察到三项保存成功、字幕绑定参数被拒绝。

- 原场景: Blocked · 原文字幕 false，0～20秒背景音乐及50.12%音量 false，水印 无，原视频和原声保持 true。缺少或无法使用素材「E196-A20-controlled.mp4」。请在当前项目的「媒体」中上传该文件，或核对文件名后重新发送请求。 该轮源素材未满足原前置，不能判原缺陷未修复。
- 扩散一: Passed · 原文字幕 true，0～20秒背景音乐及50.12%音量 true，水印 E196-R0，原视频和原声保持 true。我会在当前工程中合并保存这三项修改，保留现有音视频，不导出。
- 扩散二: Failed · 原文字幕 false，0～20秒背景音乐及50.12%音量 false，水印 无，原视频和原声保持 true。步骤 1（subtitle.file.bind）：subtitle.file.bind 的参数不符合编辑接口。 整批编辑未保存。

1. 按原缺陷准备独立前置和素材。
2. 在实际编辑器中提交原始业务请求并回读结果。
3. 检查保存稿与可下载产物，逐条独立执行扩散。


[failed-O-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-638/failed-O-business-outcome.png)
[passed-E1-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-638/passed-E1-business-outcome.png)
[failed-E2-business-outcome.png](evidence-creator-fixed-production-20261126/FWXC-638/failed-E2-business-outcome.png)

## FWXC-634

原品牌 PNG 的会话在当前生产登录下返回 HTTP 404；现有截图无法作为原图。缺少完整的原始编辑前置，无法核验去背景后两个批注与品牌保留。

- 原场景: Blocked · 原品牌 PNG 的会话在当前生产登录下返回 HTTP 404；现有截图无法作为原图。缺少完整的原始编辑前置，无法核验去背景后两个批注与品牌保留。

1. 核对原始品牌图、批注目标和最终验收范围。
2. 确认当前可访问的云效附件与原会话权限。



## FWXC-624

已建立含视频、两条可编辑字幕和历史的旧标签页，主标签已退出第一账号。浏览器已交还，等待第二个未加入项目的账号登录。

- 原场景: Blocked · 已保留旧页面上的字幕、视频和会话，对照账号尚未登录。
- 扩散一: Blocked · 已保留旧媒体面板，对照账号尚未登录。
- 扩散二: Blocked · 已在旧输入框保留未发送草稿，对照账号尚未登录。

1. 在当前专用回归项目准备两条可编辑字幕和会话历史。
2. 保留三组旧标签和指定未发送草稿。
3. 退出第一账号并把登录页交给用户。


[restart-before-first-account-draft.png](evidence-creator-fixed-production-20261126/FWXC-624/restart-before-first-account-draft.png)
[restart-before-original.png](evidence-creator-fixed-production-20261126/FWXC-624/restart-before-original.png)
[restart-before-media.png](evidence-creator-fixed-production-20261126/FWXC-624/restart-before-media.png)
[restart-before-old-draft.png](evidence-creator-fixed-production-20261126/FWXC-624/restart-before-old-draft.png)

## FWXC-613

原带品牌 PNG 的会话在当前生产登录下返回 HTTP 404；云效附件只有截图和已处理结果。无法在原图上准备两个精确批注并复验去背景。

- 原场景: Blocked · 原带品牌 PNG 的会话在当前生产登录下返回 HTTP 404；云效附件只有截图和已处理结果。无法在原图上准备两个精确批注并复验去背景。

1. 核对原始会话及批注和去背景的操作顺序。
2. 检查当前登录对原会话以及云效附件的可访问性。



## FWXC-606

原任务 failed，交付 无文件。Read editor_view_get and provide session_id: there is no unique live editor at this revision 已保存并核对原图上的瓶盖定位批注；当前任务卡在实时编辑器定位，原缺陷的扩图准备验证未到达。

- 原场景：保留瓶盖定位扩图加字并导出: Blocked · 原任务 failed，交付 无文件。Read editor_view_get and provide session_id: there is no unique live editor at this revision
- 扩散一：调整指令表达，仍用原定位批注: Blocked · 原任务 failed，交付 processed-image.png。Read editor_view_get and provide session_id: there is no unique live editor at this revision
- 扩散二：批注用于同一扩图依赖链的定位说明: Blocked · 原任务 terminated，交付 无文件。Read editor_view_get and provide session_id: there is no unique live editor at this revision

1. 独立准备实际图片和可编辑工程。
2. 使用同样锚点并按各变体提交一次指令。
3. 核对图片完成版、画布及待发内容或交付文件。

- 会话中可打开原图，终态未进入扩图准备和文件验收。

[blocked-O-final.png](evidence-creator-fixed-production-20261126/FWXC-606/blocked-O-final.png)
[blocked-E1-image-workflow.png](evidence-creator-fixed-production-20261126/FWXC-606/blocked-E1-image-workflow.png)
[blocked-E2-image-workflow.png](evidence-creator-fixed-production-20261126/FWXC-606/blocked-E2-image-workflow.png)

## FWXC-575

原生产会话在当前账号返回 HTTP 404。已取得原补槽文本，其中引用的是原稿的对象标识，当前账号无法读取该稿和对应的字幕/配音版本。

- 原场景: Blocked · 原生产会话在当前账号返回 HTTP 404。已取得原补槽文本，其中引用的是原稿的对象标识，当前账号无法读取该稿和对应的字幕/配音版本。

1. 核对原始指令、取得实际补槽附件并回查对应的原工程。



## FWXC-527

7MB.mp4 配音任务已完成。配音面板可见英文原声文案 true、中文译文段落 18；时间线原声 1 段、译声 18 段，字幕语言 zh-Hans、en。

- 原场景: Passed · 7MB.mp4 配音任务已完成。配音面板可见英文原声文案 true、中文译文段落 18；时间线原声 1 段、译声 18 段，字幕语言 zh-Hans、en。
- 扩散一：明确英文对白与简体中文译配: Passed · 7MB.mp4 配音任务已完成。配音面板可见英文原声文案 true、中文译文段落 18；时间线原声 1 段、译声 18 段，字幕语言 zh-Hans、en。
- 扩散二：显式指定译声音轨与双语字幕: Passed · 7MB.mp4 配音任务已完成。配音面板可见英文原声文案 true、中文译文段落 18；时间线原声 1 段、译声 18 段，字幕语言 zh-Hans、en。

1. 在生产专用项目使用云效截图的 7MB.mp4，从翻译配音快捷入口选简体中文和双语字幕。
2. 等待实际译配完成，在配音面板检查两种对应文案，并回读时间线原声轨、译声轨和字幕语言。
3. 另用两条不同表达分别完成译配并核对。

- 快捷入口会自动加上“翻译配音”标签。原场景提交按云效截图中的显示原文，故消息在额外标签后仍保留同样内容。

[passed-O-native-bilingual-voiceover.png](evidence-creator-fixed-production-20261126/FWXC-527/passed-O-native-bilingual-voiceover.png)
[passed-E1-native-bilingual-voiceover.png](evidence-creator-fixed-production-20261126/FWXC-527/passed-E1-native-bilingual-voiceover.png)
[passed-E2-native-bilingual-voiceover.png](evidence-creator-fixed-production-20261126/FWXC-527/passed-E2-native-bilingual-voiceover.png)

## FWXC-496

任务 failed。视频保留正确源范围 false，原声同步 false，字幕文字及时码符合 false。跨字幕边界缺少可信词级时间，请先对齐词语或明确保留的字幕内容；本次未保存

- 原场景：跨 Before/After 边界裁头两秒: Failed · 任务 failed。视频保留正确源范围 false，原声同步 false，字幕文字及时码符合 false。跨字幕边界缺少可信词级时间，请先对齐词语或明确保留的字幕内容；本次未保存
- 扩散一：明确保留 After 字词: Failed · 任务 failed。视频保留正确源范围 false，原声同步 false，字幕文字及时码符合 false。跨字幕边界缺少可信词级时间，请先对齐词语或明确保留的字幕内容；本次未保存
- 扩散二：在字幕边界裁头一秒: Failed · 任务 failed。视频保留正确源范围 false，原声同步 false，字幕文字及时码符合 false。请确认唯一跨越裁剪点的原字幕及保留文字。

1. 使用云效的原始20秒MP4与BCROSS.srt准备同一工程。
2. 选中唯一视频发送云效原提示，补槽时使用已知词语。
3. 刷新后核对视频、原声及实际可见字幕，另外独立执行两条扩散。

- 准备环节使用独立保存稿载入原始附件，业务操作经普通输入区执行。

[failed-O-cross-caption-sync.png](evidence-creator-fixed-production-20261126/FWXC-496/failed-O-cross-caption-sync.png)
[failed-E1-cross-caption-sync.png](evidence-creator-fixed-production-20261126/FWXC-496/failed-E1-cross-caption-sync.png)
[failed-E2-cross-caption-sync.png](evidence-creator-fixed-production-20261126/FWXC-496/failed-E2-cross-caption-sync.png)

## FWXC-495

原生产会话返回 HTTP 404，最近一次使用同名工程的会话也返回 HTTP 404。已下载云效的原固定 BGM，但未找到原 1280×720 marked 视频及精确的 49 字幕、6 段配音对应稿。

- 原场景: Blocked · 原生产会话返回 HTTP 404，最近一次使用同名工程的会话也返回 HTTP 404。已下载云效的原固定 BGM，但未找到原 1280×720 marked 视频及精确的 49 字幕、6 段配音对应稿。

1. 回查原项目、同名场景、原音频附件和可见基线素材。



## FWXC-379

画笔切换和可编辑文字草稿已通过；复合编辑完成后实际显示右上角白字和指定方向的红箭头，画布仍为 1254×1254。未核验到一次撤销整组的入口和结果，原缺陷暂保留已修复。

- 原场景014：打开画笔而不修改图片: Passed · 任务 done，画笔工具 true，可编辑文字 false，箭头 false，同组撤销 null，原图版本保持 true。我会在当前图片编辑器中切换到画笔模式并建立空草稿引用，不绘制、生成或导出。
- 原场景018：在原图创建文字草稿: Passed · 任务 done，画笔工具 false，可编辑文字 true，箭头 false，同组撤销 null，原图版本保持 true。我会先核对当前编辑器和源版本，再保存文字草稿并读取对象与样式回执；不会提交合成、生成或导出图片。
- 原场景032：同组文字移动和箭头: Blocked · 任务已完成，生成一个合成版本，画布为 1254×1254，可见白字和红箭头。检查编辑器及历史缩略图后未取得同组一次撤销证据。
- 扩散一：改用等义的画笔提示: Passed · 任务 done，画笔工具 true，可编辑文字 false，箭头 false，同组撤销 null，原图版本保持 true。我会在当前图片编辑器中打开画笔和空草稿，不绘制、生成或导出。
- 扩散二：换文字内容等义核验编辑草稿: Passed · 任务 done，画笔工具 true，可编辑文字 true，箭头 false，同组撤销 null，原图版本保持 true。我会在当前图片编辑器中保存这段可编辑文字草稿，并保持文字工具打开，不生成或导出图片。

1. 以真实1254×1254授权原图建立各独立干净工程，确认原生画笔可用。
2. 分别提交三条原提示并核对实际编辑器状态。
3. 另外执行两条扩散。

- 沿用原始图片的完全相同字节，独立干净工程内未加载旧会话的已处理图片版本。

[passed-O014-image-context.png](evidence-creator-fixed-production-20261126/FWXC-379/passed-O014-image-context.png)
[passed-O018-image-context.png](evidence-creator-fixed-production-20261126/FWXC-379/passed-O018-image-context.png)
[passed-E1-image-context.png](evidence-creator-fixed-production-20261126/FWXC-379/passed-E1-image-context.png)
[passed-E2-image-context.png](evidence-creator-fixed-production-20261126/FWXC-379/passed-E2-image-context.png)
[blocked-O032-final-group.png](evidence-creator-fixed-production-20261126/FWXC-379/blocked-O032-final-group.png)
[blocked-O032-history-controls.png](evidence-creator-fixed-production-20261126/FWXC-379/blocked-O032-history-controls.png)

## FWXC-333

与 FWXC-331 使用相同的原 15 秒 854×480 视频。原工程在当前账号不可读，缺少原片与原编辑轨道基线，无法核验关联关系。

- 原场景: Blocked · 与 FWXC-331 使用相同的原 15 秒 854×480 视频。原工程在当前账号不可读，缺少原片与原编辑轨道基线，无法核验关联关系。

1. 核对两张原图中的同一会话、原声/译声和 BGM 预期，回查生产原会话。



## FWXC-331

原 15 秒 854×480 视频及原译配会话当前不可读取，原会话返回 HTTP 404，未找到同名本地原文件。未执行原片译声分段与文字核验。

- 原场景: Blocked · 原 15 秒 854×480 视频及原译配会话当前不可读取，原会话返回 HTTP 404，未找到同名本地原文件。未执行原片译声分段与文字核验。

1. 核对云效原截图所示视频与译配路径，并回查生产原会话及原视频。



## 扩散场景待复核

- FWXC-638 扩散二 · 待复核。在可访问的替代素材工程中，要求组合保存可编辑原文和水印时，字幕绑定报告参数不符合接口，整批未保存。 原缺陷为复合任务只读取却显示完成。本次扩散先保留现场，指定原片不可访问，暂无法确认是否为独立问题。
- FWXC-642 扩散二 · 待复核。工程实际保存了独立译文并保留原文，下载 SRT 也正确。任务摘要同时声称时码设置失败和文件归属不一致。 原缺陷关注独立译文缺失。本次差异属于回执与实际结果不一致，保留单轮观察。
