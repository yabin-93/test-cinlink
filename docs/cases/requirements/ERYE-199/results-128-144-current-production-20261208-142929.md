# ERYE-199 时间轴快捷键与图片位置调整生产复测（2026-12-08）

2026-12-08，生产环境执行优化后的 ERYE199-128、144，结果为 2 通过。当前 141 条为 100 通过、30 失败、9 阻塞、0 不适用、2 待执行。

本轮使用已保存的专用生产 QA 工程。项目、字幕模式与工程 ID 均在执行时核对。

| 用例 | 结果 | 实测表现 |
| --- | --- | --- |
| [ERYE199-128](#erye199-128) | 通过 | 译文和双语模式均通过。空格可播放暂停，30 fps 每次前后移动一帧，Home 回零。进入译文输入框后，左右方向键只移动光标。点击时间轴后播放控制恢复，字幕和片段保持。 |
| [ERYE199-144](#erye199-144) | 通过 | 普通图片由 (640,360) 移至 (1120,100)，缩放保持 17%，画布内显示约 217.6×122.4。撤销、重做和刷新均通过，4、6 秒可见原图，9 秒隐藏。字幕、底层视频和关联 BGM 均保持，前后预览均有实际声音。 |

<a id="erye199-128"></a>

## ERYE199-128 时间轴快捷键与字幕输入焦点切换

分别打开已保存的译文、双语字幕测试工程。两个原片均为 20 秒、30 fps。点击时间轴空白，按空格播放暂停，检查单帧向前、向后与 Home 回零。实际点击译文输入框，在光标位于正文中间时检查左右方向键。再次点击时间轴空白并确认播放恢复，核对字幕及轨道内容。

译文和双语模式均通过。空格可播放暂停，30 fps 每次前后移动一帧，Home 回零。进入译文输入框后，左右方向键只移动光标。点击时间轴后播放控制恢复，字幕和片段保持。

- 译文字幕 · 通过。逐帧的播放头为 10.38 → 10.42 → 10.38 秒。字幕输入时播放头停在 0.16 秒，文字光标为 30 → 31 → 30。 [生产会话](https://app.cinlink.ai/c/aa9c76ff-ac61-4ce6-8183-0ed4ad22618f)
- 双语字幕 · 通过。逐帧的播放头为 10.27 → 10.31 → 10.27 秒。字幕输入时播放头停在 0.26 秒，文字光标为 16 → 17 → 16。 [生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8)

[译文读回](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-result.json) · [双语读回](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-result.json)

[translated-paused.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-paused.png) · [translated-single-frame-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-single-frame-right.png) · [translated-single-frame-left.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-single-frame-left.png) · [translated-text-caret-before.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-text-caret-before.png) · [translated-text-caret-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-text-caret-right.png) · [translated-text-caret-left.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-text-caret-left.png) · [translated-focus-return.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/translated-focus-return.png) · [bilingual-paused.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-paused.png) · [bilingual-single-frame-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-single-frame-right.png) · [bilingual-single-frame-left.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-single-frame-left.png) · [bilingual-text-caret-before.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-text-caret-before.png) · [bilingual-text-caret-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-text-caret-right.png) · [bilingual-text-caret-left.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-text-caret-left.png) · [bilingual-focus-return.png](../../../../reports/erye199-128-144-current-production-20261208-142929/128/bilingual-focus-return.png)

<a id="erye199-144"></a>

## ERYE199-144 普通图片位置调整与叠层隔离

打开已保存的 1280×720 专用测试工程，确认关联 BGM、原有普通图片和字幕。通过字幕时间入口准备同一条字幕覆盖 5～7 秒，沿用图片现有缩放。把图片中心从 (640,360) 改到 (1120,100)，核对同一图片、字幕、片段和 BGM，执行撤销重做。从另一页重开同一会话与工程，在 4、6、9 秒核对画面，并实际播放 6 秒前后。

普通图片由 (640,360) 移至 (1120,100)，缩放保持 17%，画布内显示约 217.6×122.4。撤销、重做和刷新均通过，4、6 秒可见原图，9 秒隐藏。字幕、底层视频和关联 BGM 均保持，前后预览均有实际声音。

[生产会话](https://app.cinlink.ai/c/e576c10f-777f-4a90-a48b-f889be75cce8) · [操作与试听读回](../../../../reports/erye199-128-144-current-production-20261208-142929/144/outcome.json)

完成取证后，专用 QA 工程恢复为本轮准备前的图片位置和字幕时间。

[center-before.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/center-before.png) · [source-sound.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/source-sound.png) · [upper-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/upper-right.png) · [undo-center.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/undo-center.png) · [redo-upper-right.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/redo-upper-right.png) · [reopened-at-4.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/reopened-at-4.png) · [reopened-at-6.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/reopened-at-6.png) · [reopened-at-9.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/reopened-at-9.png) · [reopened-sound.png](../../../../reports/erye199-128-144-current-production-20261208-142929/144/reopened-sound.png)
