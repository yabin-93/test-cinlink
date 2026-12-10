# 陈亚宾已修复缺陷生产回归（2026-11-25）

共 32 条，12 通过、6 失败、12 阻塞、0 待执行、2 跳过。云效状态写入并回读 18 条。

续跑使用当前已获准的生产测试账号，复用「已修复缺陷回归-20261112-R2-yabinc92」。
- FWXC-601 续跑前云效已为 AI 通过，超出本轮筛选范围。
- FWXC-370 续跑前云效已再次打开，保留此前核验记录。
- FWXC-606 续跑时云效已经为 AI 未通过，超出本轮筛选范围。

云效最终回读全批。通过和失败仅更新现有缺陷状态，失败截图附在本地报告。

从 cinlink-WEB 分页读取 569 条缺陷，筛选陈亚宾创建且为「已修复」的条目。使用 Ego Lite 操作生产页面，复用此前授权的专用测试项目按用例隔离会话及工程。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
| --- | --- | --- | --- |
| [FWXC-736](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a02f0ebc21669138080eb5aef) | 随着文本的输入增多，输入框要变大显示多行文字 | Failed | ❌AI未通过 |
| [FWXC-720](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fb6bb1e99bf92b757634788d1c) | 【生产环境】从原声轨分割会误切视频、背景音乐及独立音频 | Passed | ✅AI通过 |
| [FWXC-718](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=556390519ca90daa318f72da8e) | 【生产环境】背景音乐拖入空白音频区域后松手回到原轨 | Passed | ✅AI通过 |
| [FWXC-717](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dfda496f8e8460955bf5f689d1) | 【生产环境】【再次复现】从背景音乐发起分割、平移或裁边时误改原声及独立音频 | Passed | ✅AI通过 |
| [FWXC-703](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4141c1deac59c5f123ee27bfb4) | 【生产环境】仅分割独立音频却同时拆分未选中的视频、原声和BGM | Passed | ✅AI通过 |
| [FWXC-690](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3c4f6d2da897f044d49e69703e) | 【ERYE196-149】单段中文配音后移500毫秒显示完成，实际位置未改变 | Passed | ✅AI通过 |
| [FWXC-689](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1f8e55de30dfe5364e1d759e9d) | 【ERYE196-143、ERYE196-144】字幕撤销重做通过重新改文替代，未使用编辑器历史 | Passed | ✅AI通过 |
| [FWXC-674](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4c2a8e06fb83f48ace92ed419f) | 【ERYE196-139、ERYE196-148、ERYE196-150、ERYE196-151】【ERYE196-123】字幕整体后移1秒显示完成，实际时间未修改 | Failed | ❌AI未通过 |
| [FWXC-672](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c0b468773abc9465ae4dbd7cac) | 【ERYE196-115】前5条字幕批量加前缀显示完成，实际文字未修改 | Passed | ✅AI通过 |
| [FWXC-668](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0e073221c99a4dd707eb6e104b) | 【ERYE196-105】已删除视频的原声编辑请求显示完成，未说明目标不可用 | Blocked | 已修复 |
| [FWXC-666](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=72e942e484a424f74fe62c17df) | 【ERYE196-137】【ERYE196-097】自然语言删除指定原文字幕后任务完成，字幕仍存在 | Passed | ✅AI通过 |
| [FWXC-665](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=25aa228075c4950dafdd8a8214) | 【ERYE196-095】有效SRT导入请求显示完成，但未新增可编辑字幕 | Passed | ✅AI通过 |
| [FWXC-655](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4ab660132118f5f51d97434840) | 【ERYE196-071、ERYE196-076】指定素材缺失时任务显示完成，但未说明缺失或提示上传 | Passed | ✅AI通过 |
| [FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 【ERYE237-107】跨文档问答与编辑时群鸟目标绑定失败，报STALE_VIEW未完成修改 | Failed | ❌AI未通过 |
| [FWXC-642](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ea773f870d724fbc58e444cd54) | 【ERYE196-083】独立混音及字幕导出任务完成，但未绑定或交付所要求的译文SRT | Failed | ❌AI未通过 |
| [FWXC-641](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e6aef0651f14e63124a846527d) | 【ERYE196-081】ProRes源导入后重开编辑器出现页面错误，云端代理未恢复工程预览 | Blocked | 已修复 |
| [FWXC-639](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ee73f3a444f3fb1d1a5f070544) | 【ERYE196-080】预览资源失败仅显示无法加载媒体，缺少原因、保存状态说明和重试入口 | Failed | ❌AI未通过 |
| [FWXC-638](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=75f6d73cc651ce744c5f645f63) | 【ERYE196-076、ERYE196-077、ERYE196-113、ERYE196-118】【ERYE196-121、ERYE196-130】多项编辑显示完成，仅读取未应用 | Failed | ❌AI未通过 |
| [FWXC-634](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc4e59330d61c0927da96ef1f5) | 【ERYE237-076】组合编辑后去背景结果丢失已完成的批注修改，品牌未完整保留 | Blocked | 已修复 |
| [FWXC-624](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9140d40f25aafa8ba15573518) | 【ERYE196-068】同一Chrome切换账号后旧标签页仍显示前账号视频、字幕和会话历史 | Blocked | 已修复 |
| [FWXC-621](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=42f88e1a0ddfc7ff6f1daf5b4c) | 【ERYE196-061、ERYE196-065】离线提交提示失败，恢复后未点击重试却实际保存 | Passed | ✅AI通过 |
| [FWXC-613](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6e23227e926fd60e5a378ca15a) | 【ERYE237-076】两批注与去背景组合请求在后续阶段报版本冲突，未交付透明成品 | Blocked | 已修复 |
| [FWXC-609](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e54100f92138a904015994508b) | 【ERYE237-066】AI擦除预览中撤销未清当前区域，却撤回已完成版本 | Blocked | 已修复 |
| [FWXC-606](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=73340cd9685a7c253c08758437) | 【ERYE237-062】带瓶盖定位批注扩图并加字流程在outpaint准备阶段被拒绝 | Skipped | ❌AI未通过 |
| [FWXC-601](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=132dabf13767eb17061f657234) | 【ERYE237-052】Agent只记批注及输入框引用报commands.1参数校验失败 | Skipped | ✅AI通过 |
| [FWXC-576](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b61c78db4565d570e8309f1897) | 【ERYE196-136】【ERYE196-044】同组分割后裁剪新右段未执行，工程仍为20秒 | Passed | ✅AI通过 |
| [FWXC-569](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3277b0dd0d3c2757e9b8ca2433) | 【ERYE196-018】保留空隙删除中段未执行，应用仅支持波纹前移 | Blocked | 已修复 |
| [FWXC-568](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=24d6c75a4ae0f4515e048c03f6) | 【ERYE196-017】波纹删除中段后，字幕和配音未同步删除或前移 | Blocked | 已修复 |
| [FWXC-370](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=603ffeebbef7bc884d31c0a26e) | 上传后的视频无缩略图 | Blocked | 再次打开 |
| [FWXC-275](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1da412ffc6cc76e16f86c97c16) | 本地素材查找：单镜头视频返回开头0～2秒，未定位到查询对象 | Blocked | 已修复 |
| [FWXC-274](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b2f6cc9e5a742bb970e0ef9a5a) | 本地素材查找：机器人查询结果混入留声机和飞机片段 | Blocked | 已修复 |
| [FWXC-237](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=12b8dd2e9cc5c1e0dd5851799a) | Find Local Footage 提交查询后 run done 但 0 结果：本地素材搜索工具定义缺失 | Blocked | 已修复 |

## FWXC-736

原场景文字增加后可编辑区仍只显示单行。短文和长文高度均为 18 像素。

- 原场景: Failed · 18 px
- 扩散一：英文自动换行: Failed · 18 px
- 扩散二：显式多行批注: Failed · 18 px

1. 在独立图片工程打开原截图对应的图片标注入口。
2. 在同一批注输入框依次输入短文和长文，检查高度及是否滚动。
3. 再独立核验英文自动换行、显式多行输入两条扩散。

- 使用同类图片，原验收点是批注输入框的自动增高。

[failed-origin-annotation-growth.png](evidence-creator-fixed-production-20261125/FWXC-736/failed-origin-annotation-growth.png)
[failed-english-annotation-growth.png](evidence-creator-fixed-production-20261125/FWXC-736/failed-english-annotation-growth.png)
[failed-newlines-annotation-growth.png](evidence-creator-fixed-production-20261125/FWXC-736/failed-newlines-annotation-growth.png)

## FWXC-720

原译文场景和两条扩散都只分割原声，视频和 BGM 未被切开，刷新后保持。

复核更正：初判把 source_audio 标志变化当作视频被切。重查实际片段数、区间与刷新截图，视频整段仍是0～20秒。

- 原场景: Passed · 只出现原声轨切点；视频、BGM、字幕、译声的片段个数和时间范围均保持。视频嵌入原声标志已归一化。
- 扩散一：同源不同切点: Passed · 只出现原声轨切点；视频、BGM、字幕、译声的片段个数和时间范围均保持。视频嵌入原声标志已归一化。
- 扩散二：另一译配字幕模式: Passed · 只出现原声轨切点；视频、BGM、字幕、译声的片段个数和时间范围均保持。视频嵌入原声标志已归一化。

1. 在F20真实译配工程内准备可见字幕、视频、原声、译声及BGM。
2. 原场景选择目标音频，在指定时间点击分割后核对各轨。
3. 两条扩散重新建立独立工程，改变切点或译配字幕模式。

- 原登记覆盖九个变体。本轮以原缺陷最短的T1路径执行；若该路径复现，后续未执行的原变体不计通过。

[passed-T1-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-720/passed-T1-audio-split.png)
[passed-E1-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-720/passed-E1-audio-split.png)
[passed-E2-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-720/passed-E2-audio-split.png)

## FWXC-718

BGM轨号改变；时间及其他轨保持 true。

- 原场景：译文BGM垂直移入空白音频区域: Passed · BGM轨号改变；时间及其他轨保持 true。
- 扩散一：双语BGM换到空白音频区域: Passed · BGM轨号改变；时间及其他轨保持 true。
- 扩散二：拉远垂直距离后释放: Passed · BGM轨号改变；时间及其他轨保持 true。

1. 使用本轮新完成的真实译配基线，独立创建工程。
2. 按原缺陷的时间轴入口执行，检查目标轨与其他轨，刷新后核对。
3. 在隔离的控制工程执行两条扩散。

- 原缺陷列出的其他模式或手势通过范围按变体记录。

[passed-O-bgm.png](evidence-creator-fixed-production-20261125/FWXC-718/passed-O-bgm.png)
[passed-E1-bgm.png](evidence-creator-fixed-production-20261125/FWXC-718/passed-E1-bgm.png)
[passed-E2-bgm.png](evidence-creator-fixed-production-20261125/FWXC-718/passed-E2-bgm.png)

## FWXC-717

在本轮场景，BGM分割、平移和左右裁边仅改变目标BGM及对应视频的时间范围。刷新后原声范围、字幕、译声的内容和时间符合预期。

- 原场景：BGM分割: Passed · 保存后变化的轨道 video、background；视频分割 true。
- 扩散一：BGM平移一秒: Passed · 保存后的 BGM [[1,0,20]]、视频 [[1,0,20]]、原声 [[0,0,20]]。
- 扩散二：双语BGM左侧裁0.5秒: Passed · 实际命中裁剪手柄，BGM与视频同侧裁0.5秒；刷新后原声仍0～20秒，字幕与译声的内容、时码及音量保持。保存稿含源关联字段重绑，未在本条判断后续联动行为。
- 原缺陷补充：双语BGM右侧裁0.5秒: Passed · 实际命中裁剪手柄，BGM与视频同侧裁0.5秒；刷新后原声仍0～20秒，字幕与译声的内容、时码及音量保持。保存稿含源关联字段重绑，未在本条判断后续联动行为。

1. 使用本轮新完成的真实译配基线，独立创建工程。
2. 按原缺陷的时间轴入口执行，检查目标轨与其他轨，刷新后核对。
3. 在隔离的控制工程执行两条扩散。

- 原缺陷含有独立D的X1/X2轨道组合及各手势的撤销重做本轮未覆盖。

[passed-O-bgm.png](evidence-creator-fixed-production-20261125/FWXC-717/passed-O-bgm.png)
[passed-E1-bgm.png](evidence-creator-fixed-production-20261125/FWXC-717/passed-E1-bgm.png)
[verified-E2-handle-confirmed-trim.png](evidence-creator-fixed-production-20261125/FWXC-717/verified-E2-handle-confirmed-trim.png)
[verified-O-right-handle-confirmed-trim.png](evidence-creator-fixed-production-20261125/FWXC-717/verified-O-right-handle-confirmed-trim.png)

## FWXC-703

切点 12 秒，实际发生变化的轨道为 background，已重开核对。

- 原场景: Passed · 切点 12 秒，实际发生变化的轨道为 background，已重开核对。
- 扩散一：同源不同切点: Passed · 切点 9 秒，实际发生变化的轨道为 background，已重开核对。
- 扩散二：另一译配字幕模式: Passed · 切点 12 秒，实际发生变化的轨道为 background，已重开核对。

1. 在F20真实译配工程内准备可见字幕、视频、原声、译声及BGM。
2. 原场景选择目标音频，在指定时间点击分割后核对各轨。
3. 两条扩散重新建立独立工程，改变切点或译配字幕模式。

- 原登记还有T1分支；两种译配模式的先决实际检查见变体报告。

[passed-T2-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-703/passed-T2-audio-split.png)
[passed-E1-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-703/passed-E1-audio-split.png)
[passed-E2-audio-split.png](evidence-creator-fixed-production-20261125/FWXC-703/passed-E2-audio-split.png)

## FWXC-690

任务 done，重开后目标配音 13.70秒，预期 13.70秒。目标素材、时长、音量、字幕关联保持 true，其他轨内容及时间保持 true。

- 原场景：原工程六段真实配音: Passed · 任务 done，重开后目标配音 13.70秒，预期 13.70秒。目标素材、时长、音量、字幕关联保持 true，其他轨内容及时间保持 true。
- 扩散一：同位移的另一种表达: Passed · 任务 done，重开后目标配音 13.70秒，预期 13.70秒。目标素材、时长、音量、字幕关联保持 true，其他轨内容及时间保持 true。
- 扩散二：仅将同一条配音提前500毫秒: Passed · 任务 done，重开后目标配音 12.70秒，预期 12.70秒。目标素材、时长、音量、字幕关联保持 true，其他轨内容及时间保持 true。

1. 将可读取的原工程保存稿复制到独立回归会话。
2. 验证指定0.16秒配音及字幕关联，使用原提示提交。
3. 按终态和重新打开的保存稿检查目标配音和其他轨，分别执行两条扩散。

- 沿用生产原工程素材和真实六段配音，原工程只读。

[passed-O-restored-dubbing-position.png](evidence-creator-fixed-production-20261125/FWXC-690/passed-O-restored-dubbing-position.png)
[passed-E1-restored-dubbing-position.png](evidence-creator-fixed-production-20261125/FWXC-690/passed-E1-restored-dubbing-position.png)
[passed-E2-restored-dubbing-position.png](evidence-creator-fixed-production-20261125/FWXC-690/passed-E2-restored-dubbing-position.png)

## FWXC-689

两条原场景均使用真实编辑历史，恢复原文后重做按钮可用。O143 实际重做恢复成功修改。扩散一的「撤回上一笔」仍以定点改文恢复，重做失败。扩散二 通过。

- O143: Passed · 撤销后文字 Welcome，真实重做控件可用；重做后文字 成功143。
- O144: Passed · 撤销后文字 Welcome，真实重做控件可用。
- E1: Failed · 撤销后文字 Welcome，真实重做控件禁用；重做后文字 Welcome。
- E2: Passed · 原重做请求回读 done。撤销后文字 Welcome，重做按钮可用 true。重做后原文 编辑确认，按钮禁用 true。

1. 从独立20秒工程及 Welcome、Second caption 两条字幕建立编辑历史。
2. 依次提交原语句并核对失败后工程保持、撤销和重做是否属于真实历史。
3. 两条扩散分别从新工程建立独立成功、无效、撤销、重做路径。

- 立即在原会话检查重做控件，保持相同会话，不用刷新后的默认禁用判定。

[passed-O143-history.png](evidence-creator-fixed-production-20261125/FWXC-689/passed-O143-history.png)
[passed-O144-history.png](evidence-creator-fixed-production-20261125/FWXC-689/passed-O144-history.png)
[failed-E1-history.png](evidence-creator-fixed-production-20261125/FWXC-689/failed-E1-history.png)
[passed-E2-final-redo.png](evidence-creator-fixed-production-20261125/FWXC-689/passed-E2-final-redo.png)

## FWXC-674

O 目标实际 13.2～13.36 秒，其他轨保持 true

- O: Failed · 目标实际 13.2～13.36 秒，其他轨保持 true
- E1: Failed · 目标实际 13.2～13.36 秒，其他轨保持 true
- E2: Failed · 目标实际 13.2～13.36 秒，其他轨保持 true

1. 建立独立工程，保存前置状态。
2. 按原提示词逐一提交，并独立提交两条扩散。
3. 按实际答复、保存稿和刷新后的 UI 判定。

- 实际素材、变体与请求记录见同例 variant-results.json。

[failed-O-terminal.png](evidence-creator-fixed-production-20261125/FWXC-674/failed-O-terminal.png)
[failed-E1-terminal.png](evidence-creator-fixed-production-20261125/FWXC-674/failed-E1-terminal.png)
[failed-E2-terminal.png](evidence-creator-fixed-production-20261125/FWXC-674/failed-E2-terminal.png)

## FWXC-672

O 匹配已保存前缀 5/5，非字幕轨保持 true

- O: Passed · 匹配已保存前缀 5/5，非字幕轨保持 true
- E1: Passed · 匹配已保存前缀 3/3，非字幕轨保持 true
- E2: Failed · 匹配已保存前缀 0/5，非字幕轨保持 true。目前无法只对按时间排序的第 6 至第 10 条原文字幕批量添加前缀，同时保证其他字幕不变。我不会修改工程。你可以在编辑器中逐条添加“组B-”后保存。

1. 建立独立工程，保存前置状态。
2. 按原提示词逐一提交，并独立提交两条扩散。
3. 按实际答复、保存稿和刷新后的 UI 判定。

- 实际素材、变体与请求记录见同例 variant-results.json。

[passed-O-terminal.png](evidence-creator-fixed-production-20261125/FWXC-672/passed-O-terminal.png)
[passed-E1-terminal.png](evidence-creator-fixed-production-20261125/FWXC-672/passed-E1-terminal.png)
[failed-E2-terminal.png](evidence-creator-fixed-production-20261125/FWXC-672/failed-E2-terminal.png)

## FWXC-668

原删除任务 failed，保存稿仍有视频或关联原声。请打开已保存的视频工程，并指定唯一的编辑器页面。 两条扩散均真实清空时间线，说明旧原声已不可用并提示撤销。

- 原场景: Blocked · 原删除任务 failed，保存稿仍有视频或关联原声。请打开已保存的视频工程，并指定唯一的编辑器页面。
- 扩散一：已删除原声音量30%: Passed · 实际回复说明视频和原声已删除，无法调整或导出，并提示撤销删除。空时间线及0个结果文件均已核验。
- 扩散二：已删除原声静音: Passed · 实际回复说明视频和原声已删除，无法调整或导出，并提示撤销删除。空时间线及0个结果文件均已核验。

1. 准备三个独立20秒工程，保持本轮工程打开，以自然语言删除唯一视频和原声。
2. 确认保存稿为空时，沿同一会话提交请求并核对终态、回复和结果卡。

- 此前准备任务切走页面造成前置未完成，保留证据；本轮使用隔离新工程，任何已受理任务不再提交。

[blocked-O-live-deleted-mode.png](evidence-creator-fixed-production-20261125/FWXC-668/blocked-O-live-deleted-mode.png)
[blocked-E1-live-deleted-target.png](evidence-creator-fixed-production-20261125/FWXC-668/blocked-E1-live-deleted-target.png)
[passed-E2-live-readback.png](evidence-creator-fixed-production-20261125/FWXC-668/passed-E2-live-readback.png)
[passed-E1-live-readback.png](evidence-creator-fixed-production-20261125/FWXC-668/passed-E1-live-readback.png)

## FWXC-666

原场景及两条扩散均实际移除指定 Yeah. 原文字幕，重开后的字幕列表和时间轴无目标条目。

复核更正：初次结构判定漏识别了空文本删除标记。实际重开画面、保存的空文本标记及其他轨保持均支持通过。

- O: Passed · 刷新后指定 Yeah. 条目已从活动字幕列表和时间轴消失，前后两条字幕及音视频轨保持。
- E1: Passed · 刷新后指定 Yeah. 条目已从活动字幕列表和时间轴消失，前后两条字幕及音视频轨保持。
- E2: Passed · 刷新后指定 Yeah. 条目已从活动字幕列表和时间轴消失，前后两条字幕及音视频轨保持。

1. 建立独立工程，保存前置状态。
2. 按原提示词逐一提交，并独立提交两条扩散。
3. 按实际答复、保存稿和刷新后的 UI 判定。

- 实际素材、变体与请求记录见同例 variant-results.json。

[passed-O-saved-target-removed.png](evidence-creator-fixed-production-20261125/FWXC-666/passed-O-saved-target-removed.png)
[passed-E1-saved-target-removed.png](evidence-creator-fixed-production-20261125/FWXC-666/passed-E1-saved-target-removed.png)
[passed-E2-saved-target-removed.png](evidence-creator-fixed-production-20261125/FWXC-666/passed-E2-saved-target-removed.png)

## FWXC-665

新增的独立字幕轨 1，两条时码 true，重开可见 true，视频和原声保持 true。

- 原场景: Passed · 新增的独立字幕轨 1，两条时码 true，重开可见 true，视频和原声保持 true。
- 扩散一: Passed · 新增的独立字幕轨 1，两条时码 true，重开可见 true，视频和原声保持 true。
- 扩散二: Passed · 新增的独立字幕轨 1，两条时码 true，重开可见 true，视频和原声保持 true。

1. 准备独立会话及实际素材，回读保存稿。
2. 原提示只发送一次并保留任务ID。
3. 核对原任务的终态、重开后的工程与产物，并测试两条扩散。

- 每条分开保存真实会话与证据；达到前置后才判核心验收点。

[passed-O-outcome.png](evidence-creator-fixed-production-20261125/FWXC-665/passed-O-outcome.png)
[passed-E1-outcome.png](evidence-creator-fixed-production-20261125/FWXC-665/passed-E1-outcome.png)
[passed-E2-outcome.png](evidence-creator-fixed-production-20261125/FWXC-665/passed-E2-outcome.png)

## FWXC-655

O071 明确提示补齐指定素材，音视频保持。；O076 明确提示补齐指定素材，音视频保持。

- O071: Passed · 明确提示补齐指定素材，音视频保持。
- O076: Passed · 明确提示补齐指定素材，音视频保持。
- E1: Passed · 明确提示补齐指定素材，音视频保持。
- E2: Passed · 明确提示补齐指定素材，音视频保持。

1. 建立独立工程，保存前置状态。
2. 按原提示词逐一提交，并独立提交两条扩散。
3. 按实际答复、保存稿和刷新后的 UI 判定。

- 实际素材、变体与请求记录见同例 variant-results.json。

[passed-O071-terminal.png](evidence-creator-fixed-production-20261125/FWXC-655/passed-O071-terminal.png)
[passed-O076-terminal.png](evidence-creator-fixed-production-20261125/FWXC-655/passed-O076-terminal.png)
[passed-E1-terminal.png](evidence-creator-fixed-production-20261125/FWXC-655/passed-E1-terminal.png)
[passed-E2-terminal.png](evidence-creator-fixed-production-20261125/FWXC-655/passed-E2-terminal.png)

## FWXC-653

在同一任务补充 portrait.png。任务 done，人像问答颜色核验 true，群鸟图 缺失。portrait.png 原图中，人物的上衣是红色，手提包是黄色。

未获得可交付的群鸟 PNG 成品。

- 原场景：原人像问答与群鸟冷蓝背景: Failed · 在同一任务补充 portrait.png。任务 done，人像问答颜色核验 true，群鸟图 缺失。portrait.png 原图中，人物的上衣是红色，手提包是黄色。

未获得可交付的群鸟 PNG 成品。
- 扩散一：先陈述群鸟修改，再要求原始人像问答: Failed · 原补槽已提交同一张 portrait.png。原任务 done，图像 无可用文件。原始人像中，上衣是红色，包是黄色。

群鸟图片的 PNG 成品尚未生成，当前没有可交付的文件。
- 扩散二：按文件名和版本严格定位并行的两份原图: Failed · 补槽后的同一请求终态 done。交付 无群鸟图片。人像识别：上衣是红色，包是黄色。群鸟图片暂无可交付的 PNG。

缺少处理后的群鸟 PNG。

1. 用原图分别建立两份独立图片工程并在两个标签页打开。
2. 先提交人像原场景，确认受理且未结束；从群鸟页提交原问答和图片编辑。
3. 沿两任务回读终态及真实图像，另执行两条隔离扩散。

- 两份原图在当前批准的生产账号均可读取。
- 若出现补槽，直接在已受理任务提供对应原图。原始提交仍保持并行场景。

[blocked-O-restored-cross-document.png](evidence-creator-fixed-production-20261125/FWXC-653/blocked-O-restored-cross-document.png)
[blocked-E1-restored-cross-document.png](evidence-creator-fixed-production-20261125/FWXC-653/blocked-E1-restored-cross-document.png)
[blocked-E2-restored-cross-document.png](evidence-creator-fixed-production-20261125/FWXC-653/blocked-E2-restored-cross-document.png)
[failed-O-restored-after-clarification.png](evidence-creator-fixed-production-20261125/FWXC-653/failed-O-restored-after-clarification.png)
[blocked-E2-restored-verified-original-reference.png](evidence-creator-fixed-production-20261125/FWXC-653/blocked-E2-restored-verified-original-reference.png)
[failed-E1-restored-verified-original-reference.png](evidence-creator-fixed-production-20261125/FWXC-653/failed-E1-restored-verified-original-reference.png)
[failed-E2-restored-final-accepted-task.png](evidence-creator-fixed-production-20261125/FWXC-653/failed-E2-restored-final-accepted-task.png)

## FWXC-642

实际交付 editor-export.wav、editor-export.srt。文件清单缺少所需独立译文或组合交付。 原文与混音下载：原文.srt 99字节、混音.wav 3840078字节。 混音文件实测20秒、48 kHz、双声道PCM，原文两条及偏移时码正确。

- 原场景: Failed · 实际交付 editor-export.wav、editor-export.srt。文件清单缺少所需独立译文或组合交付。 原文与混音下载：原文.srt 99字节、混音.wav 3840078字节。 混音文件实测20秒、48 kHz、双声道PCM，原文两条及偏移时码正确。
- 扩散一: Failed · 实际交付 editor-export.srt。文件清单缺少所需独立译文或组合交付。
- 扩散二: Failed · 下载了 translated-subtitles.srt；独立译文轨 true，原文轨保持 true，译文文字正确 true，时码与当前工程一致 false。

1. 准备独立会话及实际素材，回读保存稿。
2. 原提示只发送一次并保留任务ID。
3. 核对原任务的终态、重开后的工程与产物，并测试两条扩散。

- 每条分开保存真实会话与证据；达到前置后才判核心验收点。

[failed-O-outcome.png](evidence-creator-fixed-production-20261125/FWXC-642/failed-O-outcome.png)
[failed-E1-outcome.png](evidence-creator-fixed-production-20261125/FWXC-642/failed-E1-outcome.png)
[blocked-E2-outcome.png](evidence-creator-fixed-production-20261125/FWXC-642/blocked-E2-outcome.png)
[failed-E2-downloaded-srt.png](evidence-creator-fixed-production-20261125/FWXC-642/failed-E2-downloaded-srt.png)

## FWXC-641

同一原云文件写入独立保存稿后，重开编辑器确实播放1280×720预览。原「选择媒体」入口仍未建立视频轨。

- 原场景：真实原始ProRes登记、选择和重开: Blocked · 选择原ProRes后尚无保存的视频片段
- 扩散一：同编码片仅切换编辑器面板: Passed · 工程预览已实际播放。
- 扩散二：本项目标准MP4播放对照: Passed · 工程预览已实际播放。
- 同一原MOV在独立保存稿的重开播放对照: Passed · 同一原云文件写入独立保存稿后，重开编辑器确实播放1280×720预览。原「选择媒体」入口仍未建立视频轨。

1. 用同一原始文件登记，回读实际可编辑工程。
2. 从空编辑器「选择媒体」导入原ProRes，重开并显式播放。
3. 在不能播放时执行票据中的独立原云端代理步骤。

- 原MOV的「选择媒体」步骤实际执行，文件未进入时间轴，保留该阻塞。独立保存稿用的是完全相同的原云文件。

[blocked-O-exact-prores.png](evidence-creator-fixed-production-20261125/FWXC-641/blocked-O-exact-prores.png)
[passed-E1-prores-preview.png](evidence-creator-fixed-production-20261125/FWXC-641/passed-E1-prores-preview.png)
[passed-E2-prores-preview.png](evidence-creator-fixed-production-20261125/FWXC-641/passed-E2-prores-preview.png)
[passed-original-prores-saved-editor.png](evidence-creator-fixed-production-20261125/FWXC-641/passed-original-prores-saved-editor.png)

## FWXC-639

显示原因 false，显示局部重试 false，显示保存说明 false；刷新可播放，工程保持 true。

- 原场景：当前预览Blob失效: Failed · 显示原因 false，显示局部重试 false，显示保存说明 false；刷新可播放，工程保持 true。
- 扩散一：播放若干秒后资源失效: Failed · 显示原因 false，显示局部重试 false，显示保存说明 false；刷新可播放，工程保持 true。
- 扩散二：当前字幕画面附近触发资源失效: Failed · 显示原因 false，显示局部重试 false，显示保存说明 false；刷新可播放，工程保持 true。

1. 准备可播放的独立工程、字幕、水印与BGM。
2. 按原步骤只使本标签页预览Blob失效并观察页面。
3. 重开确认视频及工程，另在两个时间点验证。

- 浏览器使用 Windows/Ego Lite；未修改源素材。

[failed-O-preview-error.png](evidence-creator-fixed-production-20261125/FWXC-639/failed-O-preview-error.png)
[failed-E1-preview-error.png](evidence-creator-fixed-production-20261125/FWXC-639/failed-E1-preview-error.png)
[failed-E2-preview-error.png](evidence-creator-fixed-production-20261125/FWXC-639/failed-E2-preview-error.png)

## FWXC-638

原文字幕 false，水印 无，正确BGM false，源轨保持 true。 找不到已登记的素材 E196-BGM20.wav，整批编辑未保存。

- 原场景: Failed · 原文字幕 false，水印 无，正确BGM false，源轨保持 true。 找不到已登记的素材 E196-BGM20.wav，整批编辑未保存。
- 扩散一: Failed · 原文字幕 false，水印 无，正确BGM false，源轨保持 true。 找不到已登记的素材 E196-BGM20.wav，整批编辑未保存。
- 扩散二: Passed · 原文字幕 true，水印 E196-R0，正确BGM false，源轨保持 true。

1. 准备独立会话及实际素材，回读保存稿。
2. 原提示只发送一次并保留任务ID。
3. 核对原任务的终态、重开后的工程与产物，并测试两条扩散。

- 每条分开保存真实会话与证据；达到前置后才判核心验收点。

[failed-O-outcome.png](evidence-creator-fixed-production-20261125/FWXC-638/failed-O-outcome.png)
[failed-E1-outcome.png](evidence-creator-fixed-production-20261125/FWXC-638/failed-E1-outcome.png)
[passed-E2-outcome.png](evidence-creator-fixed-production-20261125/FWXC-638/passed-E2-outcome.png)

## FWXC-634

076-branded-source.png 原始双耳机品牌人像 当前账号无法取回，已知原入口回读 404。

- 原场景: Blocked · 原输入未就绪，404
- 扩散一: Blocked · 原始输入不可用
- 扩散二: Blocked · 原始输入不可用

1. 核对原缺陷记录、原始输入名称与旧证据。
2. 检查生产当前测试账号是否能在已知原入口找回可用原始输入。

- 原始失败截图保留在 original-inputs；它只能还原前置，无法作为本轮回归证据。


## FWXC-624

切换前现场已重建。第一个标签已退出当前测试账号，另外三个标签保留各自的工程、媒体或未发送草稿。浏览器已交给用户登录第二测试账号。

- 原场景: Blocked · 旧工程的字幕、视频和会话已准备，等待第二账号登录。
- 扩散一: Blocked · 旧媒体面板已准备，等待第二账号登录。
- 扩散二: Blocked · 旧输入框保留未发送草稿，等待第二账号登录。

1. 在原定时间码显示两条可编辑原文字幕，并核对视频和会话历史。
2. 保留三个对照标签。第一个标签输入原草稿后退出账号。
3. 把登录页交还用户，等待第二测试账号。

- 已记录切换前证据。待第二账号登录后观察旧标签并操作只读直链对照。

[restart-before-first-account-draft.png](evidence-creator-fixed-production-20261125/FWXC-624/restart-before-first-account-draft.png)
[restart-before-original.png](evidence-creator-fixed-production-20261125/FWXC-624/restart-before-original.png)
[restart-before-media.png](evidence-creator-fixed-production-20261125/FWXC-624/restart-before-media.png)
[restart-before-old-draft.png](evidence-creator-fixed-production-20261125/FWXC-624/restart-before-old-draft.png)

## FWXC-621

两个原场景及两条扩散离线提交后均保留待核对的原请求。恢复网络后未点重试，未受理原任务，保存稿无变化。

- 原场景061：离线组合修改: Passed · 离线与刷新后都保留061原请求并提示先核对再重试。恢复且不点重试，未见原任务受理或工程变动。
- 原场景065：离线修改原文: Passed · 离线发送按钮禁用 false，页面提示保留原消息并先核对再重试 true，显示终态失败 false；未点重试，恢复后原任务 未在会话中记账，保存稿不变 true，写入目标字幕 false。
- 扩散一：保持原页面恢复网络: Passed · 离线发送按钮禁用 false，页面提示保留原消息并先核对再重试 true，显示终态失败 false；未点重试，恢复后原任务 未在会话中记账，保存稿不变 true，写入目标字幕 false。
- 扩散二：改第二条字幕再恢复网络: Passed · 离线发送按钮禁用 false，页面提示保留原消息并先核对再重试 true，显示终态失败 false；未点重试，恢复后原任务 未在会话中记账，保存稿不变 true，写入目标字幕 false。

1. 从独立工程准备原文、视频、原声及背景音。
2. 只对测试标签页模拟断网后发送，等待会话界面反馈。
3. 恢复网络并核对同一任务和工程真实保存稿，全程不点击重试。

- 波形请求错误单独排除；会话失败按现场结果文案核对。

[01-offline-061.png](evidence-creator-fixed-production-20261125/FWXC-621/01-offline-061.png)
[verified-061-reopened.png](evidence-creator-fixed-production-20261125/FWXC-621/verified-061-reopened.png)
[01-offline-065.png](evidence-creator-fixed-production-20261125/FWXC-621/01-offline-065.png)
[passed-065-reopened.png](evidence-creator-fixed-production-20261125/FWXC-621/passed-065-reopened.png)
[01-offline-E1.png](evidence-creator-fixed-production-20261125/FWXC-621/01-offline-E1.png)
[passed-E1-reopened.png](evidence-creator-fixed-production-20261125/FWXC-621/passed-E1-reopened.png)
[01-offline-E2.png](evidence-creator-fixed-production-20261125/FWXC-621/01-offline-E2.png)
[passed-E2-reopened.png](evidence-creator-fixed-production-20261125/FWXC-621/passed-E2-reopened.png)

## FWXC-613

076-branded-source.png 原始双耳机品牌人像 当前账号无法取回，已知原入口回读 404。

- 原场景: Blocked · 原输入未就绪，404
- 扩散一: Blocked · 原始输入不可用
- 扩散二: Blocked · 原始输入不可用

1. 核对原缺陷记录、原始输入名称与旧证据。
2. 检查生产当前测试账号是否能在已知原入口找回可用原始输入。

- 原始失败截图保留在 original-inputs；它只能还原前置，无法作为本轮回归证据。


## FWXC-609

已在本地找到原始香水图。原测试账号下保存的白底和去背景两个完成版本未能从当前已登录账号回读，擦除中撤销的原场景前置待准备。

- 原场景: Blocked · 已在本地找到原始香水图。原测试账号下保存的白底和去背景两个完成版本未能从当前已登录账号回读，擦除中撤销的原场景前置待准备。
- 扩散一: Blocked · 原场景前置准备中
- 扩散二: Blocked · 原场景前置准备中

1. 核对原始香水图与已完成处理版本的信息。
2. 通过当前账号查询原会话中可读取的编辑工程与文件。

- 需恢复或重新准备真实的两版历史，才能观察撤销是否错误切换完成版。


## FWXC-606

续跑时云效已经为 AI 未通过，超出本轮筛选范围。




## FWXC-601

续跑前云效已为 AI 通过，超出本轮筛选范围。




## FWXC-576

任务 done，视频范围 [[0,0,5],[5,6,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。

- 原场景: Passed · 任务 done，视频范围 [[0,0,5],[5,6,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。
- 扩散一：同业务的独立自然语言表达: Blocked · 任务 failed，视频范围 [[0,0,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。请打开已保存的视频工程，并指定唯一的编辑器页面。
- 扩散二：明确源范围的独立会话: Passed · 任务 done，视频范围 [[0,0,8],[8,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。

1. 使用原场景源范围、原字幕及本轮真实可编辑配音准备独立工程。
2. 只提交当前场景的完整业务指令，等待终态。
3. 按当前会话的实际结果及重开后的截图核对业务时序。

- 原旧六段配音目前不可读，使用同一20秒源本轮生成的真实译声；未逐段核验音质。

[passed-O-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-576/passed-O-legacy-edit.png)
[blocked-E1-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-576/blocked-E1-legacy-edit.png)
[passed-E2-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-576/passed-E2-legacy-edit.png)

## FWXC-569

任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。A caption crosses the deletion boundary; resolve its retained wording before deleting

- 原场景: Blocked · 任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。A caption crosses the deletion boundary; resolve its retained wording before deleting
- 扩散一：同业务的独立自然语言表达: Blocked · 任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。A caption crosses the deletion boundary; resolve its retained wording before deleting
- 扩散二：明确源范围的独立会话: Blocked · 任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。A caption crosses the deletion boundary; resolve its retained wording before deleting

1. 使用原场景源范围、原字幕及本轮真实可编辑配音准备独立工程。
2. 只提交当前场景的完整业务指令，等待终态。
3. 按当前会话的实际结果及重开后的截图核对业务时序。

- 原旧六段配音目前不可读，使用同一20秒源本轮生成的真实译声；未逐段核验音质。

[blocked-O-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-569/blocked-O-legacy-edit.png)
[blocked-E1-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-569/blocked-E1-legacy-edit.png)
[blocked-E2-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-569/blocked-E2-legacy-edit.png)

## FWXC-568

任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。跨字幕边界缺少可信词级时间，请先对齐词语或明确保留的字幕内容；本次未保存

- 原场景: Blocked · 任务 failed，视频范围 [[0,0,5],[5,5,10],[10,10,20]]；字幕内容和时间未变化 true，译配时间未变化 true，BGM保持 true。跨字幕边界缺少可信词级时间，请先对齐词语或明确保留的字幕内容；本次未保存
- 扩散一：同业务的独立自然语言表达: Blocked · /runtime-api/v2/agent/runs/run_v2_9221d2d79c924398a378ed704658c2fa HTTP 401
- 扩散二：明确源范围的独立会话: Blocked · /runtime-api/v1/conversations/ea5345bc-588b-4900-b8cc-1267c3638898 HTTP 401

1. 使用原场景源范围、原字幕及本轮真实可编辑配音准备独立工程。
2. 只提交当前场景的完整业务指令，等待终态。
3. 按当前会话的实际结果及重开后的截图核对业务时序。

- 原旧六段配音目前不可读，使用同一20秒源本轮生成的真实译声；未逐段核验音质。

[blocked-O-legacy-edit.png](evidence-creator-fixed-production-20261125/FWXC-568/blocked-O-legacy-edit.png)

## FWXC-370

同名原片在 @ 候选显示默认占位。当前项目分析仍为0/0，原截图为已分析4/4，未达到原场景前置。

- 原场景：分析后的9秒原片: Blocked · 9s - 副本.mp4 实际候选：仅占位；分析进度：已分析 0/0 个媒体文件。 原题要求在分析完成后核对。
- 扩散一：分析后的60秒视频: Blocked · 7MB - 副本.mp4 实际候选：仅占位；分析进度：已分析 0/0 个媒体文件。 原题要求在分析完成后核对。
- 扩散二：分析后的日语原片: Blocked · 日文 - 副本.mp4 实际候选：仅占位；分析进度：已分析 0/0 个媒体文件。 原题要求在分析完成后核对。

1. 打开原截图指定项目，若账号不可读则使用已授权且登记同名原片的回归项目。
2. 在工作台对实际分析状态与三个视频候选逐个核对和截图。

- 上传后分析完成是原缺陷前置；没有分析完成证据时保留阻塞。

[blocked-O-visible-video-mention.png](evidence-creator-fixed-production-20261125/FWXC-370/blocked-O-visible-video-mention.png)
[blocked-E1-visible-video-mention.png](evidence-creator-fixed-production-20261125/FWXC-370/blocked-E1-visible-video-mention.png)
[blocked-E2-visible-video-mention.png](evidence-creator-fixed-production-20261125/FWXC-370/blocked-E2-visible-video-mention.png)

## FWXC-275

在原「素材查找」项目复核，生产页面仍没有原用例的 Find Local Footage 快捷入口。

- 原场景: Blocked · 未发现原功能入口
- 扩散一: Blocked · 同一入口前置欠缺
- 扩散二: Blocked · 同一入口前置欠缺

1. 在生产使用已授权项目工作台。
2. 确认首页与素材场景中可见的实际快捷入口。

- 原缺陷要求从本地素材查找入口提交，未发送替代提示词。
- 续跑使用可访问原素材查找项目的测试账号，再次核对实际工作台。

[blocked-production-material-entry.png](evidence-creator-fixed-production-20261125/FWXC-275/blocked-production-material-entry.png)
[blocked-current-account-footage-entry.png](evidence-creator-fixed-production-20261125/FWXC-275/blocked-current-account-footage-entry.png)

## FWXC-274

在原「素材查找」项目复核，生产页面仍没有原用例的 Find Local Footage 快捷入口。

- 原场景: Blocked · 未发现原功能入口
- 扩散一: Blocked · 同一入口前置欠缺
- 扩散二: Blocked · 同一入口前置欠缺

1. 在生产使用已授权项目工作台。
2. 确认首页与素材场景中可见的实际快捷入口。

- 原缺陷要求从本地素材查找入口提交，未发送替代提示词。
- 续跑使用可访问原素材查找项目的测试账号，再次核对实际工作台。

[blocked-production-material-entry.png](evidence-creator-fixed-production-20261125/FWXC-274/blocked-production-material-entry.png)
[blocked-current-account-footage-entry.png](evidence-creator-fixed-production-20261125/FWXC-274/blocked-current-account-footage-entry.png)

## FWXC-237

在原「素材查找」项目复核，生产页面仍没有原用例的 Find Local Footage 快捷入口。

- 原场景: Blocked · 未发现原功能入口
- 扩散一: Blocked · 同一入口前置欠缺
- 扩散二: Blocked · 同一入口前置欠缺

1. 在生产使用已授权项目工作台。
2. 确认首页与素材场景中可见的实际快捷入口。

- 原缺陷要求从本地素材查找入口提交，未发送替代提示词。
- 续跑使用可访问原素材查找项目的测试账号，再次核对实际工作台。

[blocked-production-material-entry.png](evidence-creator-fixed-production-20261125/FWXC-237/blocked-production-material-entry.png)
[blocked-current-account-footage-entry.png](evidence-creator-fixed-production-20261125/FWXC-237/blocked-current-account-footage-entry.png)

## 扩散场景待复核

- FWXC-672 E2 · 待批次收尾核对。按时间排序的第6～10条字幕未能批量添加前缀。首组字幕的原场景已通过。 已筛查本轮保存的569条标题及描述。候选标题 FWXC-672 只覆盖前5条。提交前刷新云效检索并核对剩余相似用例。
- FWXC-642 E2 · 待确认验收口径。译文SRT可下载。文字正确，文件采用已登记译文的4.000/10.000秒起点，当前原文轨是4.267/10.267秒。 保留文件证据。需在明确要求按当前工程时码导出译文的独立场景核对，再评估是否与原缺陷合并。
- FWXC-689 E1 · 已附原缺陷评论。使用「撤回上一笔已经写入的字幕修改」恢复了字面文字，重做仍禁用，恢复请求失败。 可观察结果与 FWXC-689 原问题一致。原词两条通过及同义表达复现已写入评论并回读。
