# ERYE199-014 轨道编辑锁与批量冲突生产复测

2026-12-04 · CinLink 生产环境 · **不适用**

生产环境的轨头和视频片段右键均未提供编辑锁入口。应用明确提示当前版本不支持视频轨道编辑锁。选择保持工程原样后，视频和音频片段均保持。由于无法建立锁定前置，批量移动、删除及解锁步骤未执行。

## 操作与证据

1. 新建生产测试项目与会话，通过「选择媒体」创建可编辑视频工程。视频为 0～10 秒。
2. 单独导入 5 秒 WAV 并加到时间线，页面将其显示为「背景音乐」。确认视频和音频各有一个片段。
3. 检查视频轨头、视频片段右键和编辑工具栏。发送仅建立轨道编辑锁的请求。
4. 应用提示当前版本不支持后，选择「保持工程原样，结束本次操作」并确认，复核两轨片段和时码。

[视频与音频轨基线](../../../../reports/erye199-014-rerun-production-20261204-142915/014/two-track-baseline.png) · [视频轨头右键](../../../../reports/erye199-014-rerun-production-20261204-142915/014/track-header-context.png) · [视频片段右键](../../../../reports/erye199-014-rerun-production-20261204-142915/014/video-clip-context.png) · [设锁请求](../../../../reports/erye199-014-rerun-production-20261204-142915/014/lock-request.png) · [应用提示不支持编辑锁](../../../../reports/erye199-014-rerun-production-20261204-142915/014/lock-unsupported.png) · [最终编辑器](../../../../reports/erye199-014-rerun-production-20261204-142915/014/reopened-editor.png) · [轨道入口核对](../../../../reports/erye199-014-rerun-production-20261204-142915/014/lock-ui-probe.json) · [应用响应记录](../../../../reports/erye199-014-rerun-production-20261204-142915/014/lock-unsupported.json) · [确认保持后复核](../../../../reports/erye199-014-rerun-production-20261204-142915/014/after-confirmation.json)

[生产会话](https://app.cinlink.ai/c/bd6bfc1e-b561-4d60-a3e1-eea8c95dd4f9) · [历史缺陷 FWXC-595](https://devops.aliyun.com/projex/bug/FWXC-595)

## 后续验收条件

视频轨可以锁定、独立音频仍可编辑后，分别验证含锁定对象的批量移动、删除整批拒绝，两段片段均保持；解锁后再验证正常编辑。
