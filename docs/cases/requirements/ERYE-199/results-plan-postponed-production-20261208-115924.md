# ERYE-199 暂缓用例生产复测（2026-12-08）

2026-12-08，生产复测云效「重构-2:112-1」中标为暂缓的 14 条 ERYE-199 用例，10 阻塞、4 不适用。当前 141 条用例为 94 通过、30 失败、11 阻塞、4 不适用、2 待执行。

- [云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59) · [本轮范围回读](../../../../reports/erye199-postponed-production-20261208-115924/plan-scope.json) · [本轮逐条原始记录](../../../../reports/erye199-postponed-production-20261208-115924/final-results.json)
- [本轮新建生产测试项目](https://app.cinlink.ai/project/496de131-f70a-4e88-8545-c2f3362a7f1f/analysis)。译文、双语工作流均完成；新工程仅有视频、字幕和配音，缺少原声与 BGM。需要这两类轨道的场景使用已重新核验的专用 QA 工程。 [译文工程轨道](../../../../reports/erye199-postponed-production-20261208-115924/X1/native-tracks.png) · [双语工程轨道](../../../../reports/erye199-postponed-production-20261208-115924/X2/native-tracks.png)
- 助手按用例选择简体中文及对应字幕模式。应用的实际补槽与继续情况见各条记录。本批在本地登记执行结果。

| 用例 | 结果 | 实际表现 |
| --- | --- | --- |
| [ERYE199-035](#erye199-035) | 不适用 | 目前仍没有工程级 .cube LUT 导入和选中片段调色入口。 |
| [ERYE199-044](#erye199-044) | 不适用 | 仍没有独立音轨可编辑降噪、去混响、参数 EQ、变调及限幅效果链。 |
| [ERYE199-046](#erye199-046) | 不适用 | 仍没有结构分析、至少两个音乐重组候选及可撤销原曲替换的入口。 |
| [ERYE199-056](#erye199-056) | 不适用 | 仍没有可在线读取的可编辑效果能力注册表。 |
| [ERYE199-057](#erye199-057) | 阻塞 | 普通保存后刷新可恢复原工程和变更。没有可用于暂停保存、重启后回查的 commandId，崩溃恢复仍阻塞。 |
| [ERYE199-059](#erye199-059) | 阻塞 | 标签页离线时静音草稿保留，页面仍显示「已同步」。恢复网络刷新后静音也保留；未诱发可证实的保存失败或重试入口。 |
| [ERYE199-102](#erye199-102) | 阻塞 | 译文六轨工程中可把目标译声句移到新音频轨，音量和时间保持，撤销重做可恢复。重开对照、双语空轨落点和逐句试听证据仍不齐。 |
| [ERYE199-105](#erye199-105) | 阻塞 | 在双语工程中已分割关联的 V/B，分别操作 V、B 右段都能从10秒移到11秒，左段保持0秒。译文工程的完整复验仍缺。 双语 V 方向刷新对照通过，重开后的六类内容和字幕时码保持。 |
| [ERYE199-109](#erye199-109) | 阻塞 | 译文和双语六轨工程均未找到同时可用的空视频轨、空音频轨，跨类型落点前置仍不具备。 |
| [ERYE199-112](#erye199-112) | 阻塞 | 双语工程已建立 V/B 同移1秒和独立音频裁尾0.5秒。译声换轨前置未完全成立，四项累计编辑后的刷新验收暂未完成。 |
| [ERYE199-116](#erye199-116) | 阻塞 | 双语工程已完成 18/18 个边界或 Esc 组合的操作与刷新校验。译文工程未找回完整六轨基线。 |
| [ERYE199-128](#erye199-128) | 阻塞 | 译文和双语工程的空格播放暂停、右箭头到10.03秒、左箭头回10秒、Home回零均通过。 实际点击双语的译文输入框后复测两次，播放头停在字幕起点0.26秒，方向键只移动光标。 译文工程只有视频、字幕和配音，完整六轨覆盖仍阻塞。 |
| [ERYE199-131](#erye199-131) | 阻塞 | 本轮重新实拖默认档的 K 吸附，实测起点 5.966666666666667 秒，未建立 6 秒基础吸附，三档及 Alt 变体暂未进入验收。 |
| [ERYE199-144](#erye199-144) | 阻塞 | 图片坐标、尺寸、显示区间、字幕及刷新保持已核验，预览完成播放。 预览原始尺寸约为 166.4×93.6，160×90 尺寸前置仍未满足。 |

<a id="erye199-035"></a>

## ERYE199-035 · 不适用

目前仍没有工程级 .cube LUT 导入和选中片段调色入口。

打开编辑器，选中视频并检查面板和可编辑参数。提交能力核验请求，应用回复无法指出 LUT 入口。尚未对目标 SDR709 片段实际应用 LUT。


[生产会话](https://app.cinlink.ai/c/a3d75ed7-61f5-4c96-8cad-3e3bab3abaaf) · [current-panel.png](../../../../reports/erye199-postponed-production-20261208-115924/035/current-panel.png) · [agent-live-capability.png](../../../../reports/erye199-postponed-production-20261208-115924/035/agent-live-capability.png)

<a id="erye199-044"></a>

## ERYE199-044 · 不适用

仍没有独立音轨可编辑降噪、去混响、参数 EQ、变调及限幅效果链。

在本轮测试工程放入独立音频，检查音频控制并询问效果链入口。应用确认可读到独立背景音乐轨，未提供效果链、排序或延迟入口。


[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [editor-controls.png](../../../../reports/erye199-postponed-production-20261208-115924/044/editor-controls.png) · [workflow-check.png](../../../../reports/erye199-postponed-production-20261208-115924/044/workflow-check.png)

<a id="erye199-046"></a>

## ERYE199-046 · 不适用

仍没有结构分析、至少两个音乐重组候选及可撤销原曲替换的入口。

把13秒测试配乐放入专用测试工程，按目标10秒、保护源4～6秒发起功能核验。检查候选与替换入口，保留原素材。


[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [independent-13s-music.png](../../../../reports/erye199-postponed-production-20261208-115924/046/independent-13s-music.png) · [agent-live-music.png](../../../../reports/erye199-postponed-production-20261208-115924/046/agent-live-music.png)

<a id="erye199-056"></a>

## ERYE199-056 · 不适用

仍没有可在线读取的可编辑效果能力注册表。

打开实际编辑器检查效果面板，查询参数类型、单位、范围、默认值与可执行状态。应用未给出注册表入口，效果参数与缺后端测试分支无法执行。


[生产会话](https://app.cinlink.ai/c/e38b52af-16a2-483a-88f7-11178a3511ea) · [current-panel.png](../../../../reports/erye199-postponed-production-20261208-115924/056/current-panel.png) · [agent-live-capability.png](../../../../reports/erye199-postponed-production-20261208-115924/056/agent-live-capability.png)

<a id="erye199-057"></a>

## ERYE199-057 · 阻塞

普通保存后刷新可恢复原工程和变更。没有可用于暂停保存、重启后回查的 commandId，崩溃恢复仍阻塞。

打开本轮 A.mp4 工程，静音并等待已同步，检查该标签页可观察的保存请求和页面入口，刷新确认同一工程仍可用。没有触发页面崩溃。


[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [save-command-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/057/save-command-observation.png) · [saved-reopened.png](../../../../reports/erye199-postponed-production-20261208-115924/057/saved-reopened.png)

<a id="erye199-059"></a>

## ERYE199-059 · 阻塞

标签页离线时静音草稿保留，页面仍显示「已同步」。恢复网络刷新后静音也保留；未诱发可证实的保存失败或重试入口。

在独立受控标签页模拟离线，核对 navigator.onLine=false 后修改原声音量开关。记录离线、恢复网络、刷新三个节点，最后还原静音状态。未验证磁盘满分支。


[生产会话](https://app.cinlink.ai/c/58b56c09-5279-4442-81a2-31c86c04efb9) · [offline-draft.png](../../../../reports/erye199-postponed-production-20261208-115924/059/offline-draft.png) · [reconnected-before-refresh.png](../../../../reports/erye199-postponed-production-20261208-115924/059/reconnected-before-refresh.png) · [reopened.png](../../../../reports/erye199-postponed-production-20261208-115924/059/reopened.png)

<a id="erye199-102"></a>

## ERYE199-102 · 阻塞

译文六轨工程中可把目标译声句移到新音频轨，音量和时间保持，撤销重做可恢复。重开对照、双语空轨落点和逐句试听证据仍不齐。

分别打开译文和双语六轨测试工程。尝试纵向拖目标译声句，对照同句素材、音量、角色、时段、非目标轨及撤销重做。

- X1R · 阻塞。换轨已发生，后续撤销重做或刷新核验待补齐。
- X2R · 阻塞。未观察到可用空白轨区或真实源片段命中

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X2R-T-cross-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/102/X2R-T-cross-blocked.png) · [X1R-summary.png](../../../../reports/erye199-postponed-production-20261208-115924/102/X1R-summary.png) · [X2R-summary.png](../../../../reports/erye199-postponed-production-20261208-115924/102/X2R-summary.png) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/102/X1R-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/102/X2R-outcome.json)

<a id="erye199-105"></a>

## ERYE199-105 · 阻塞

在双语工程中已分割关联的 V/B，分别操作 V、B 右段都能从10秒移到11秒，左段保持0秒。译文工程的完整复验仍缺。 双语 V 方向刷新对照通过，重开后的六类内容和字幕时码保持。

在两个专用 QA 工程尝试对关联 V/B 分割，在10秒处形成左右段，从 V 和 B 两方向拖动同一右段并对照撤销、重做和刷新。

- X1R-business · 阻塞。会话下没有找回对应当前配音结果的原生编辑工程
- X2R-business · 阻塞。右段联动及非目标轨隔离确认，单项刷新或撤销重做证据仍不完整。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X1R-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/105/X1R-blocked.png) · [X1R-business-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/105/X1R-business-blocked.png) · [X1R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/105/X1R-business-outcome.json) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/105/X1R-outcome.json) · [X2R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/105/X2R-business-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/105/X2R-outcome.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/105/X2R-business-V/public-readback.json)

<a id="erye199-109"></a>

## ERYE199-109 · 阻塞

译文和双语六轨工程均未找到同时可用的空视频轨、空音频轨，跨类型落点前置仍不具备。

检查两套工程轨道和轨道空白区菜单，记录已有轨道及可见的时间轴工具。未将有内容的轨道当作空轨。

- X1R · 阻塞。核对现有轨道及时间轴菜单，未同时找到本例所需的空视频轨和空音频轨。
- X2R · 阻塞。核对现有轨道及时间轴菜单，未同时找到本例所需的空视频轨和空音频轨。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X1R-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/109/X1R-observation.png) · [X2R-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/109/X2R-observation.png) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/109/X1R-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/109/X2R-outcome.json)

<a id="erye199-112"></a>

## ERYE199-112 · 阻塞

双语工程已建立 V/B 同移1秒和独立音频裁尾0.5秒。译声换轨前置未完全成立，四项累计编辑后的刷新验收暂未完成。

在六轨工程依次准备 V/B 同量平移、独立 D 裁尾、译声换轨和字幕编辑。未在缺失前置的工程中把单独的刷新当作持久化通过。

- X1R · 阻塞。The requested trim or drag handle is not actionable
- X2R · 阻塞。译声跨轨前置尚未成立

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X1R-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/112/X1R-observation.png) · [X2R-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/112/X2R-observation.png) · [X2R-prep-T-cross-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/112/X2R-prep-T-cross-blocked.png) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/112/X1R-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/112/X2R-outcome.json)

<a id="erye199-116"></a>

## ERYE199-116 · 阻塞

双语工程已完成 18/18 个边界或 Esc 组合的操作与刷新校验。译文工程未找回完整六轨基线。

在实际双语工程用鼠标操作视频越过0秒、左右端越界和后续可执行项。按云效正文核对，计划标题另写“刷新与重新进入工程后的多轨编辑保持”。

- X1R-business · 阻塞。会话下没有找回对应当前配音结果的原生编辑工程
- X2R-business · 阻塞。15 个操作组合已验证边界与刷新保持。部分拖动未触达目标手柄或刷新证据仍不齐。
- 双语补跑 · 通过。补跑了 3 个组合，含 BGM 越过零点、独立音频裁尾或译声裁头。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X2R-business-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-observation.png) · [X2R-retry-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-observation.png) · [X1R-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X1R-blocked.png) · [X1R-business-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X1R-business-blocked.png) · [X1R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X1R-business-outcome.json) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X1R-outcome.json) · [X2R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-outcome.json) · [X2R-retry-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-outcome.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-escape/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-trim-head/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-trim-tail/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-before-zero/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-escape/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-trim-head/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-O-before-zero/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-O-escape/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-before-zero/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-escape/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-trim-tail/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-before-zero/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-escape/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-trim-head/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-trim-tail/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-B-before-zero/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-D-trim-tail/public-readback.json) · [public-readback.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-T-trim-head/public-readback.json) · [X2R-business-incremental.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-incremental.json) · [X2R-incremental.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-incremental.json) · [X2R-retry-incremental.json](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-incremental.json) · [X2R-business-B-escape-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-escape-result.png) · [X2R-business-B-trim-head-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-trim-head-result.png) · [X2R-business-B-trim-tail-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-B-trim-tail-result.png) · [X2R-business-D-before-zero-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-before-zero-result.png) · [X2R-business-D-escape-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-escape-result.png) · [X2R-business-D-trim-head-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-D-trim-head-result.png) · [X2R-business-O-before-zero-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-O-before-zero-result.png) · [X2R-business-O-escape-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-O-escape-result.png) · [X2R-business-T-before-zero-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-before-zero-result.png) · [X2R-business-T-escape-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-escape-result.png) · [X2R-business-T-trim-tail-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-T-trim-tail-result.png) · [X2R-business-V-before-zero-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-before-zero-result.png) · [X2R-business-V-escape-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-escape-result.png) · [X2R-business-V-trim-head-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-trim-head-result.png) · [X2R-business-V-trim-tail-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-business-V-trim-tail-result.png) · [X2R-retry-B-before-zero-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-B-before-zero-result.png) · [X2R-retry-D-trim-tail-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-D-trim-tail-result.png) · [X2R-retry-T-trim-head-result.png](../../../../reports/erye199-postponed-production-20261208-115924/116/X2R-retry-T-trim-head-result.png)

<a id="erye199-128"></a>

## ERYE199-128 · 阻塞

译文和双语工程的空格播放暂停、右箭头到10.03秒、左箭头回10秒、Home回零均通过。 实际点击双语的译文输入框后复测两次，播放头停在字幕起点0.26秒，方向键只移动光标。 译文工程只有视频、字幕和配音，完整六轨覆盖仍阻塞。

在两套配音测试工程的时间轴空白区聚焦后发送键盘指令，再从字幕面板查找可编辑输入区。双语页面的字幕编辑入口受限。

- X1R · 阻塞。播放暂停、逐帧和 Home 实测通过；专用六轨或字幕输入焦点前置仍缺。
- X2R · 通过。双语字幕译文输入框中，方向键未推动时间轴。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [X1R-business-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X1R-business-observation.png) · [X2R-business-observation.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-business-observation.png) · [X1R-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X1R-blocked.png) · [X2R-blocked.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-blocked.png) · [X1R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X1R-business-outcome.json) · [X1R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X1R-outcome.json) · [X2R-business-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-business-outcome.json) · [X2R-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-outcome.json) · [X2R-verification-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verification-outcome.json) · [X1R-keyboard-check.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X1R-keyboard-check.png) · [X2R-keyboard-check.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-keyboard-check.png) · [X2R-verified-focused-10.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-focused-10.png) · [X2R-verified-focused-7.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-focused-7.png) · [X2R-verified-left-10.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-left-10.png) · [X2R-verified-left-7.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-left-7.png) · [X2R-verified-right-10.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-right-10.png) · [X2R-verified-right-7.png](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verified-right-7.png) · [X2R-verification-outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/128/X2R-verification-outcome.json)

<a id="erye199-131"></a>

## ERYE199-131 · 阻塞

本轮重新实拖默认档的 K 吸附，实测起点 5.966666666666667 秒，未建立 6 秒基础吸附，三档及 Alt 变体暂未进入验收。

在实际编辑器将 K 拖到6秒前后，逐项检查 N1 对齐点、缩放和 Alt。前置未达到时记录实际时码和操作截图。


[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [default-snap-5.96.png](../../../../reports/erye199-postponed-production-20261208-115924/131/default-snap-5.96.png) · [default-snap-5.92.png](../../../../reports/erye199-postponed-production-20261208-115924/131/default-snap-5.92.png) · [default-snap-6.04.png](../../../../reports/erye199-postponed-production-20261208-115924/131/default-snap-6.04.png) · [default-snap-6.08.png](../../../../reports/erye199-postponed-production-20261208-115924/131/default-snap-6.08.png) · [observed.png](../../../../reports/erye199-postponed-production-20261208-115924/131/observed.png) · [outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/131/outcome.json)

<a id="erye199-144"></a>

## ERYE199-144 · 阻塞

图片坐标、尺寸、显示区间、字幕及刷新保持已核验，预览完成播放。 预览原始尺寸约为 166.4×93.6，160×90 尺寸前置仍未满足。

在专用工程登记四角标记 PNG，核对普通图片时段及同屏字幕、视频；在片段属性检查缩放及中心坐标控件。


[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [observed.png](../../../../reports/erye199-postponed-production-20261208-115924/144/observed.png) · [after-image-position.png](../../../../reports/erye199-postponed-production-20261208-115924/144/after-image-position.png) · [at-4.png](../../../../reports/erye199-postponed-production-20261208-115924/144/at-4.png) · [at-6.png](../../../../reports/erye199-postponed-production-20261208-115924/144/at-6.png) · [at-9.png](../../../../reports/erye199-postponed-production-20261208-115924/144/at-9.png) · [before-image-position.png](../../../../reports/erye199-postponed-production-20261208-115924/144/before-image-position.png) · [media-registered.png](../../../../reports/erye199-postponed-production-20261208-115924/144/media-registered.png) · [scaled-image-baseline.png](../../../../reports/erye199-postponed-production-20261208-115924/144/scaled-image-baseline.png) · [outcome.json](../../../../reports/erye199-postponed-production-20261208-115924/144/outcome.json)
