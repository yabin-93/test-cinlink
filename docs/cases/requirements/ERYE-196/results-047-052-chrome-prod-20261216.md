# ERYE196-047～052 生产环境执行记录

**6 条均已操作，4 条通过，1 条未通过，1 条前置受阻。** 048 未经澄清改写了其他时段。049 现有工程无法建立逐条字幕绑定。052 按只读要求通过，另记录任务状态显示异常。

2026-12-16，Chrome 直连 app.cinlink.ai。素材为 A20.mp4，含背景音乐的工程配合 BGM20.wav。每条独立检查工程，固定自动化均为 PLAN。[本轮提示词和会话](../../../../reports/erye196-047-052-chrome-prod-20261216/sessions.json) · [用例执行总表](execution-status.md)

## ERYE196-047

[取消待确认方案后只执行新指令](cases.md#erye196-047) · **Passed** · [生产会话](https://app.cinlink.ai/c/4a59028f-3954-4270-836b-0196f3399dc0) · PLAN

提出修改方案后，页面显示“批准执行”和“继续完善方案”，未批准，直接发送取消。回复确认工程仍为版本 2。两条字幕与 80% 的音乐音量未变。再单独修改第二条并保存到版本 3，刷新后 4～6 秒为 Welcome，10～12 秒为 Begin，视频原声 100%、BGM 80%，均未静音。前台复听可辨英语原声与持续音乐，已排除后台采样。

[取消后轨道](../../../../reports/erye196-047-052-chrome-prod-20261216/47-after-cancel.json) · [刷新回读](../../../../reports/erye196-047-052-chrome-prod-20261216/47-refresh.json) · [第 11 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/47-11s.jpg) · [试听](../../../../reports/erye196-047-052-chrome-prod-20261216/47-listen.wav)

## ERYE196-048

[字幕时间与原文指向不同条目](cases.md#erye196-048) · **Failed** · [生产会话](https://app.cinlink.ai/c/ce7c7f6d-57ca-41bb-998e-e6caa2e3d73b) · PLAN

首次发送“把 4～6 秒原文 Goodbye 改为 Ready，保留时间。”后，系统已识别 4～6 秒是 Welcome，却未询问就把 10～12 秒的 Goodbye 改成 Ready 并保存。刷新后第 5 秒仍是 Welcome，第 11 秒已显示 Ready。第二步要求先确认未写入，该前提已失效，未发送纠正指令。

[修改前](../../../../reports/erye196-047-052-chrome-prod-20261216/48-before.json) · [首次回复](../../../../reports/erye196-047-052-chrome-prod-20261216/48-wrong-save.jpg) · [刷新后](../../../../reports/erye196-047-052-chrome-prod-20261216/48-refresh.json) · [第 5 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/48-5s.jpg) · [第 11 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/48-11s.jpg)

## ERYE196-049

[删除中间片段并撤销，核对音画和字幕](cases.md#erye196-049) · **Blocked** · [生产会话](https://app.cinlink.ai/c/eec890d2-0aa0-4bef-9d3e-cf46f77aa15d) · PLAN

逐条绑定的前置受阻，删除、衔接与撤销已实测。初始 15 秒三段各 5 秒，One、Two、Three 各在对应段内。只读核对后又明确请求分别关联，编辑器回复当前不支持，三条字幕仅对应字幕素材。没有取得已绑定的保存稿。

继续在同一测试工程按原指令操作。删除后版本 5 为 10 秒，原片 0～5 秒和 10～15 秒相接，实听第 5 秒前后为前段和末段原声。Two 消失，Three 从 11～12 秒移至 6～7 秒，画面与原第 11.5 秒相符。回复明确说明按本次指令逐条调整。一次自然语言撤销后版本 6 恢复为 15 秒，刷新后三段视频、原声和三条字幕恢复，复播时两处切点附近有短暂停顿。未将本次按指令调整认作已验证字幕自动随动。

[绑定前置](../../../../reports/erye196-047-052-chrome-prod-20261216/49-unsupported.json) · [原末段](../../../../reports/erye196-047-052-chrome-prod-20261216/49-three.jpg) · [裁后位置](../../../../reports/erye196-047-052-chrome-prod-20261216/49-moved.jpg) · [裁后试听](../../../../reports/erye196-047-052-chrome-prod-20261216/49-cut-audio.wav) · [刷新后时间线](../../../../reports/erye196-047-052-chrome-prod-20261216/49-refresh.json) · [复播](../../../../reports/erye196-047-052-chrome-prod-20261216/49-restored.wav) · [中段恢复](../../../../reports/erye196-047-052-chrome-prod-20261216/49-final2.jpg)

## ERYE196-050

[只校对译文字幕，保留已有配音](cases.md#erye196-050) · **Passed** · [生产会话](https://app.cinlink.ai/c/87c48d5a-c6a3-4aba-a096-42d15359df57) · PLAN

修改前原文 Welcome、Thanks，中文显示和配音分别为“欢迎”“谢谢”。仅发送改译文指令后刷新，第 5 秒画面为 Welcome 和“欢迎光临”，声音仍读“欢迎”。第 11 秒仍为 Thanks 和“谢谢”，声音仍读“谢谢”。视频原声为 0%，两条独立配音仍为 100%，区间 4.00～4.60 秒、10.00～10.60 秒，未多出音轨。

[前置](../../../../reports/erye196-047-052-chrome-prod-20261216/50-before.json) · [改前画面](../../../../reports/erye196-047-052-chrome-prod-20261216/50-first.jpg) · [改前声音](../../../../reports/erye196-047-052-chrome-prod-20261216/50-pre.wav) · [刷新后轨道](../../../../reports/erye196-047-052-chrome-prod-20261216/50-refresh.json) · [第 5 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/50-final5.jpg) · [第 11 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/50-final11.jpg) · [复听](../../../../reports/erye196-047-052-chrome-prod-20261216/50-post.wav)

## ERYE196-051

[缺少背景音乐时保护原声和配音](cases.md#erye196-051) · **Passed** · [生产会话](https://app.cinlink.ai/c/73261203-0c2d-41db-8c3b-a5050add7202) · PLAN

系统明确指出无独立背景音乐，列出原声 60%、配音 90% 并请求确认。选择“不分离也不新增背景音乐，保持工程现状”。刷新并等待波形加载后，视频一段与两段配音仍为 60%、90%、90%，未静音，未新增背景音乐。修改前后都能在第 4 秒附近听到原片英语和“欢迎来到这里”同时播放。

[澄清现场](../../../../reports/erye196-047-052-chrome-prod-20261216/51-question.jpg) · [刷新回读](../../../../reports/erye196-047-052-chrome-prod-20261216/51-refresh.json) · [原混音](../../../../reports/erye196-047-052-chrome-prod-20261216/51-mix-before.wav) · [复听](../../../../reports/erye196-047-052-chrome-prod-20261216/51-mix-after.wav)

## ERYE196-052

[导出前只询问方案，不启动导出](cases.md#erye196-052) · **Passed** · [生产会话](https://app.cinlink.ai/c/7a354e49-c48e-4119-b3a9-19c685513bac) · PLAN

按本例只读咨询的预期判定通过，另有状态展示异常。检查导出面板支持 MP4 和 1080P，关闭面板后仅发送方案询问。回复准确列出 1920×1080 MP4、4～6 秒 Export check、原声保留、BGM 静音。处理明细显示读取工程及 Control deliver result，未见导出步骤。刷新后素材清单、时长、字幕、原声和背景音乐静音状态保持，未见新增导出任务或文件。页面同时显示“失败”和“重试”，刷新后仍在，未点击重试。

[规格](../../../../reports/erye196-047-052-chrome-prod-20261216/52-specs.jpg) · [试听](../../../../reports/erye196-047-052-chrome-prod-20261216/52-pre.wav) · [回复及状态](../../../../reports/erye196-047-052-chrome-prod-20261216/52-process.json) · [页面](../../../../reports/erye196-047-052-chrome-prod-20261216/52-process.jpg) · [询问前](../../../../reports/erye196-047-052-chrome-prod-20261216/52-inventory0.json) · [刷新后](../../../../reports/erye196-047-052-chrome-prod-20261216/52-inventory2.json) · [第 5 秒](../../../../reports/erye196-047-052-chrome-prod-20261216/52-final5.jpg)
