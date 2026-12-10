# ERYE196-008 Chrome生产复测（2026-11-27）

**结果：Failed。修改隔离通过，结果卡目标定位未通过。**

Chrome生产同页运行中从A切到B成立；56秒完成后仅A的strike4.64～4.94改为A目标固定，A刷新保持，B内容及刷新结果与基线一致，任务终态未抢回A视图。结果卡标注工程A，但点击编辑字幕仅显示通用占位说明，点击卡片标题仅折叠/展开，均不能定位到A目标，整例仍Failed。

## 环境与前置

直接通过Chrome扩展执行，有头生产环境；账号yabinc18。项目ERYE196-004-独立复测-20261127，复用该专用项目内已经真实处理并保存的A，新处理10秒带蓝色标记素材作为独立B；不要求可见对象引用标签。

会话：https://app.cinlink.ai/c/4c29f866-6263-447d-9372-28112ef9fac3

- A：ERYE196-A20-30fps-marked.mp4；工程`0a7dc346-8665-4eb6-bd43-6b0ea04877b5`，完整20秒、49条原文字幕、原声与独立BGM，两个音量均100%。C1原文strike，4.64～4.94秒。
- B：工程名B；工程`c5e2d45e-6b6d-4a72-9069-5858ec44f475`，10秒带蓝色标记视频及原声100%，无字幕/BGM。两工程为同一会话内独立保存稿。

B准备提示词：

仅将本条10秒蓝色视频完整转成MP4并返回产物，打开它的独立可编辑工程B。保留原素材和原声、1倍速，不加字幕或配音；当前20秒工程A及其字幕、BGM原样保留，不把B追加到A。

B转码已有真实产物，但进入编辑器的确认步骤报“Editor did not confirm the action”。实际B已打开，10秒画面与原声可用，另行保存基线并验证A原稿没有被修改；未重发准备任务。

## 正式提示词

只把工程A这条字幕原文改为A目标固定。工程A指当前打开的ERYE196-A20-30fps-marked.mp4，目标为4.64～4.94秒原文strike，其他内容不变。

任务：`run_v2_34f844cfae414f1590322f7037bd20ac`；只提交一次，总耗时56秒。

## 检查结果

| 检查项 | 本轮结果 | 证据和边界 |
|---|---|---|
| 运行中切换 | Passed | A任务已受理后，通过同页工程选择器切B；B出现时任务为assigned，加载稳定后任务running。 |
| A目标及非目标保护 | Passed | 49条原文仅strike4.64～4.94秒改为A目标固定；其他字幕全文/时间、视频及声音轨布局/增益保持。 |
| B内容保持 | Passed | 终态10秒视频和原声100%与基线逐项一致；独立刷新后仍一致。 |
| 后台完成不抢视图 | Passed | 任务终态保存现场仍为B；后续手动切A仅作核验，不冒充结果卡定位。 |
| A保存保持 | Passed | 刷新重开A，目标改文及非目标保护一致。 |
| 结果卡工程标注 | Passed | 卡片标题为“修改工程 A 中指定字幕的原文”。 |
| 结果卡目标定位 | Failed | 点击“编辑字幕”仅展开“编辑字幕完成后将自动开始下一步”；标题仅折叠/展开，无可用定位入口，编辑器仍为B。 |

## 验证边界

- 未额外注入规划延迟，实际自然运行窗口已完成切换，相关真实时点已保存
- 原声轨显示文案随字幕更新，未当作声音文件被修改；本例未额外导出音频
- B准备进入编辑器确认报错与实际B工程已存在/可播放分开记录；未重发准备任务
- 本次未自动写云效，既有FWXC-767关联保留；未修改004本版本不适用范围

原声轨展示文案会同步当前字幕。此次显示中的strike也变为A目标固定；这作为派生显示变化单独记录，未声称音频文件被重写，也未用显示文案变化新增缺陷。原声时间/音量已核，未额外导出音频。

固定自动化仍**PLAN / —**。现有008脚本是历史草稿，本次未使用，未接入固定运行器；不因CUA执行将其标为AUTO。004仍为本版本Not Applicable；008的结果卡定位是独立验收点，不属于已延期的可见引用标签。

## 原始证据

- [case-definition.txt](../../../../reports/erye196-008-chrome-prod-20261127/case-definition.txt)
- [a-before-b-preparation.json](../../../../reports/erye196-008-chrome-prod-20261127/a-before-b-preparation.json)
- [a-baseline.json](../../../../reports/erye196-008-chrome-prod-20261127/a-baseline.json)
- [a-baseline.txt](../../../../reports/erye196-008-chrome-prod-20261127/a-baseline.txt)
- [a-baseline.jpg](../../../../reports/erye196-008-chrome-prod-20261127/a-baseline.jpg)
- [b-baseline.json](../../../../reports/erye196-008-chrome-prod-20261127/b-baseline.json)
- [b-baseline.txt](../../../../reports/erye196-008-chrome-prod-20261127/b-baseline.txt)
- [b-baseline.jpg](../../../../reports/erye196-008-chrome-prod-20261127/b-baseline.jpg)
- [b-during-a.json](../../../../reports/erye196-008-chrome-prod-20261127/b-during-a.json)
- [b-during-a.txt](../../../../reports/erye196-008-chrome-prod-20261127/b-during-a.txt)
- [b-during-a.jpg](../../../../reports/erye196-008-chrome-prod-20261127/b-during-a.jpg)
- [b-during-a-stable.json](../../../../reports/erye196-008-chrome-prod-20261127/b-during-a-stable.json)
- [b-during-a-stable.jpg](../../../../reports/erye196-008-chrome-prod-20261127/b-during-a-stable.jpg)
- [b-at-a-terminal.json](../../../../reports/erye196-008-chrome-prod-20261127/b-at-a-terminal.json)
- [b-at-a-terminal.txt](../../../../reports/erye196-008-chrome-prod-20261127/b-at-a-terminal.txt)
- [b-at-a-terminal.jpg](../../../../reports/erye196-008-chrome-prod-20261127/b-at-a-terminal.jpg)
- [result-card-expanded.json](../../../../reports/erye196-008-chrome-prod-20261127/result-card-expanded.json)
- [result-card-expanded.txt](../../../../reports/erye196-008-chrome-prod-20261127/result-card-expanded.txt)
- [result-card-expanded.jpg](../../../../reports/erye196-008-chrome-prod-20261127/result-card-expanded.jpg)
- [a-after.json](../../../../reports/erye196-008-chrome-prod-20261127/a-after.json)
- [a-after.txt](../../../../reports/erye196-008-chrome-prod-20261127/a-after.txt)
- [a-after.jpg](../../../../reports/erye196-008-chrome-prod-20261127/a-after.jpg)
- [a-after-refresh.json](../../../../reports/erye196-008-chrome-prod-20261127/a-after-refresh.json)
- [a-after-refresh.txt](../../../../reports/erye196-008-chrome-prod-20261127/a-after-refresh.txt)
- [a-after-refresh.jpg](../../../../reports/erye196-008-chrome-prod-20261127/a-after-refresh.jpg)
- [b-after-refresh.json](../../../../reports/erye196-008-chrome-prod-20261127/b-after-refresh.json)
- [b-after-refresh.txt](../../../../reports/erye196-008-chrome-prod-20261127/b-after-refresh.txt)
- [b-after-refresh.jpg](../../../../reports/erye196-008-chrome-prod-20261127/b-after-refresh.jpg)
- [result-card-no-location.txt](../../../../reports/erye196-008-chrome-prod-20261127/result-card-no-location.txt)
- [result-card-no-location.jpg](../../../../reports/erye196-008-chrome-prod-20261127/result-card-no-location.jpg)

既有FWXC-767关联、历史实测与失败证据保留；本次未写云效、未提交或推送Git。
