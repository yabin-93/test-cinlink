# 首页 AI 配音 · 云效缺陷记录

2026-12-18 核对[生产执行报告](results-avo-production-20261217-1653.md)中的 12 条未通过用例。提交前按全部状态查阅 cinlink-WEB 的 10 页、933 条缺陷。7 条用例合并为 3 条新缺陷，另 1 条记录同类问题，4 条沿用已报结论。未修改既有缺陷或测试计划。

本轮共上传并嵌入 9 张原始截图，另上传 1 个 WAV 和 2 个 MP4。已回读核对正文、图片引用、附件名称和大小。

## [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) 首页 AI 配音提示已交付 WAV，会话中却没有播放或下载入口

AVO-035、AVO-036、AVO-037、AVO-051、AVO-058。提交后状态为“🤔AI提缺陷”。

[035-late.png](../../../reports/avo-production-20261217-1653/035-late.png) · [036-late.png](../../../reports/avo-production-20261217-1653/036-late.png) · [037-final-return.png](../../../reports/avo-production-20261217-1653/037-final-return.png) · [051b-reopen.png](../../../reports/avo-production-20261217-1653/051b-reopen.png) · [058a-reopen.png](../../../reports/avo-production-20261217-1653/058a-reopen.png)

## [FWXC-1125](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bb549437b6cbd7236c0d30d731) 首页 AI 配音朗读长文稿时漏读“第一段”至“第五段”

AVO-016。提交后状态为“🤔AI提缺陷”。

[016-before.png](../../../reports/avo-production-20261217-1653/016-before.png) · [016-result.png](../../../reports/avo-production-20261217-1653/016-result.png) · [016-1.wav](../../../reports/avo-production-20261217-1653/016-1.wav)

## [FWXC-1126](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2b499e64007b89ad457946ef64) 首页 AI 配音在同一会话更换旁白后，“末班车”发音异常

AVO-057。提交后状态为“🤔AI提缺陷”。

[057b-answer.png](../../../reports/avo-production-20261217-1653/057b-answer.png) · [057b-pronunciation.png](../../../reports/avo-production-20261217-1653/057b-pronunciation.png) · [057a-1.mp4](../../../reports/avo-production-20261217-1653/057a-1.mp4) · [057b-1.mp4](../../../reports/avo-production-20261217-1653/057b-1.mp4)

## 未重复提交

- AVO-055 参考同类 [FWXC-1116](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b861a8a8195286f8769559be0)。两个功能在 Ego Lite 中预览正常，结果卡下载的 MP4 都是 11,135 字节的 HTML。文件摘要不同，尚不能确认同一根因。原单记录降噪场景，未修改原单。[配音下载截图](../../../reports/avo-production-20261217-1653/055b-download-failure.png) · [文件检测](../../../reports/avo-production-20261217-1653/055b-verify.json)
- AVO-061～064 涉及示例覆盖文稿、上传后不能单独移除视频、中英文混用、提示词标签含义不清。用户已确认此前提交，未找到能直接核实的对应编号，未关联其他功能的缺陷。
