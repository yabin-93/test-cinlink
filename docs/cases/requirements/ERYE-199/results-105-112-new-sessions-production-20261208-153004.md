# ERYE-199 105、112 新会话生产复测

2026-12-08，ERYE199-105、112 分别在新生产会话复测，结果为 2 通过。 本地 141 条为 106 通过、30 失败、3 阻塞、0 不适用、2 待执行。

两个会话在同一个专用生产测试项目下各自新建。分别上传带独立文件名的 20 秒测试片段，并各自运行简体中文配音和中英双语字幕。生成后在各自会话里单独设置视频与 BGM 联动、校验工程后再执行。

| 用例 | 结果 | 实测表现 |
| --- | --- | --- |
| [ERYE199-105](#erye199-105) | 通过 | 双语新工程中，视频与背景音乐在 10 秒成对分割，分别从视频和 BGM 发起右段平移后均为 11～21 秒，左段、原声、译声和字幕保持。撤销重做及刷新通过。 |
| [ERYE199-112](#erye199-112) | 通过 | 基础三项编辑在切换面板与重开后保持。扩展操作中，单段译声换轨后只保留一个译声实例，字幕分段和内容在刷新后保持。 |

<a id="erye199-105"></a>

## ERYE199-105 视频与关联 BGM 分割后右段双向联动

双语新工程中，视频与背景音乐在 10 秒成对分割，分别从视频和 BGM 发起右段平移后均为 11～21 秒，左段、原声、译声和字幕保持。撤销重做及刷新通过。

- 视频发起右移，联动=True，撤销=True，重做=True，重开=True。
- BGM发起右移，联动=True，撤销=True，重做=True，重开=True。

[新生产会话](https://app.cinlink.ai/c/73792e2a-ddf0-400e-ac60-ab89466519a8) · [逐步记录](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/outcome.json) · [before-split.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/before-split.png) · [after-split.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/after-split.png) · [confirmed-V-passed.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/confirmed-V-passed.png) · [confirmed-B-passed.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/confirmed-B-passed.png) · [result.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/105/result.png)

<a id="erye199-112"></a>

## ERYE199-112 累计编辑后切面板及刷新保持

基础三项编辑在切换面板与重开后保持。扩展操作中，单段译声换轨后只保留一个译声实例，字幕分段和内容在刷新后保持。

- 基础累计编辑 · 通过。
- 累加译声纵向换轨 · 通过。
新工程的译声产物在时间轴上是一段独立片段，本轮按该实际片段核验其换轨及唯一性。

[新生产会话](https://app.cinlink.ai/c/75facdd8-7171-485c-a160-fff210b24883) · [逐步记录](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/112/outcome.json) · [baseline.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/112/baseline.png) · [reopened.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/112/basic/reopened.png) · [reopened.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/112/extension/reopened.png) · [reopened.png](../../../../reports/erye199-105-112-new-sessions-production-20261208-153004/112/extension-final/reopened.png)
