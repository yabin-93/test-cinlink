# ERYE199-016 跨轨剪切并粘贴视频和字幕生产复测

2026-12-04 · CinLink 生产环境 · **失败**

剪切通过。粘贴后 V2 画面位于 5～15 秒，字幕 A 位于 6～8 秒，字幕 B 位于 11～13 秒，V1 和图片保持 0～5 秒。V2 内嵌原声丢失，刷新重开后 7 秒和 12 秒仍未检测到 V2 原声，V1 对照音正常。

## 前置与复现步骤

1. 在新建会话准备普通工程。同一视频轨放入 V1（0～5 秒，330 Hz 内嵌测试音）和 V2（7～17 秒，733 Hz 内嵌测试音），两条原文字幕 A（8～10 秒）和 B（13～15 秒），普通图片 I（0～5 秒）。
2. 单击 V2，Shift 依次选中字幕 A、B。确认只高亮这三个片段后按一次 Ctrl+X，V2 和字幕离开时间轴，V1 与图片保留原位。
3. 播放头定位至 5 秒，按一次 Ctrl+V。V2 的画面和两条字幕都粘贴到正确位置。V2 没有附带原声波形，V1 仍有原声波形。
4. 刷新并在同一会话重开工程。7 秒显示 V2 源帧 2 秒和 A，12 秒显示 V2 源帧约 7 秒和 B。两处预览均未采集到 V2 测试音。剪切前 V2 预览有该测试音，刷新后 V1 的对照音仍可检测。

**预期结果** V2 的内嵌原声随视频粘贴到 5～15 秒，并在刷新重开后可播放。

[多轨基线](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/baseline.png) · [剪切前 V2 及字幕](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/baseline-preview-9s.png) · [选中 V2 和两条字幕](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/selection.png) · [剪切后 V1 与图片](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/after-cut.png) · [粘贴点 5 秒](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/before-paste.png) · [粘贴后缺原声波形](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/failure-paste.png) · [重开后 7 秒](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/settled-preview-7s.png) · [重开后 12 秒](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/settled-preview-12s.png) · [刷新后失败现场](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/failure-audio-after-reopen.png) · [粘贴结果](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/paste-result.json) · [刷新及声画采样](../../../../reports/erye199-016-cut-paste-production-20261204-150439/016/reopened-settled.json)

[生产会话](https://app.cinlink.ai/c/33dd9359-6251-462c-b14c-6b1c82ebc917) · [新版用例](cases.md#erye199-016)

当前 141 条用例为 78 通过、30 失败、12 阻塞、19 不适用、2 待执行。

## 云效测试计划同步

已更新「用例批量回归」中 WLAX-990 的新版标题、前置条件、步骤和预期结果，并将执行状态由「暂缓」更新为「未通过」。用例库及原计划条目均已回读核验。[云效用例](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c6c9e2e633174da03bf6f781ea) · [云效测试计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59)

## 云效缺陷同步

2026-12-04 已提交 [FWXC-940](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=214c448f6c7ea6abe1f148d1b8)，记录普通视频工程跨轨剪切粘贴后 V2 内嵌原声丢失。两张失败截图已上传并嵌入正文，另附两段带声 MP4 和 SRT，共五个附件，经云效回读核验。
