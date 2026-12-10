# FWXC-777 · 画质增强裁剪预览生产回归

## 验收口径更正

用户确认结果卡进入编辑器后应显示原片单轨，原声随视频保留。下方原片单轨的页面观察符合当前预期，上一轮对独立原声轨的阻塞判断按旧前置保留作历史记录。增强成片单轨对照的裁剪结果继续保留。按新版从原片单轨裁头 0.5 秒，并在刷新前后分别从 1.5 秒播放的场景待执行。 [用例修订](../cases/requirements/ERYE-199/revision-enhancement-original-track-20261130.md)

## 2026-11-30 生产回归历史记录

**FWXC-777 原生双轨裁头预览场景前置阻塞。**

从画质增强卡片上传同套 F20 英文原片（20 秒、1280×720、30 fps），在独立测试会话提交「将这条视频的画质增强2倍，保留完整时长和原音。」。本轮生成完成并返回 2560×1440 成片。

结果卡「进入编辑器」打开的时间线只有 0～20 秒的一条视频轨，预览实际媒体为 1280×720，匹配上传原片。检查同会话两个工程选项和刷新回读，仍未见原单要求的增强成片加独立原声轨的原生双轨稿。增强成片确实存在于媒体库，卡片实际视频为 2560×1440。

尝试从命名项目准备原场景，当前浏览器的创建表单输入名称后仍要求选择项目可访问的文件夹，创建未提交。历史 ERYE199-073 的留档会话在当前账号显示「会话不存在」。

原预期为裁掉片头 0.5 秒并保存，当前页和刷新重开后均可从 1.5 秒连续播放。因原生双轨稿缺失，该条件下的 1.5 秒卡播未能直接复验。

两条扩展使用同次结果的 2560×1440 文件。通过媒体面板加入对照时间线，移除该测试稿中的原片实例，使实际预览只使用增强成片。媒体未重新上传，对照稿只有一条视频轨。

- **扩展一，裁头对照通过。** 裁掉 0.5 秒后，保存区间 0.5～20 秒。刷新前后都从 1.5 秒开始并播放到 20.00 秒，视频画面及播放头同步推进。

- **扩展二，裁尾对照在前台通过。** 恢复片头后裁尾 0.5 秒，刷新保持 0～19.5 秒。首次从 1.5 秒播放，30 秒及 45 秒时播放头都停在 2.53 秒，期间有其他测试标签页操作。随后同一份保存稿在标签页持续可见且聚焦时复测，从 1.5 秒播放到 19.50 秒。首次卡顿保留原始证据，触发原因未确认。

工程前置观察与原缺陷「已有原生双轨，裁头后在 1.5 秒卡住」分开。通过官方云效按画质增强、增强产物、结果卡工程等检索，命中的 FWXC-774 属于成品卡下载失败，未把工程入口观察合并为下载问题。首次裁尾卡顿未在前台复现，作为观察留存。

ERYE199-085 既有固定自动化为 AUTO。原完整裁剪矩阵的结果和 FWXC-699 记录保留，本轮记录的是 FWXC-777 专项结论。对含账户侧栏的截图仅裁去左侧栏。

[生产测试会话](https://app.cinlink.ai/c/f20c53c4-9a3f-4ae4-aecd-d328837e294a)

## 现场证据

- [画质增强交付与 2560×1440 规格](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/enhance-terminal.png)
- [结果入口和实际单轨原片](../../reports/fwxc-777-ego-prod-20261130/result-routing-evidence.png)
- [增强成片单轨对照稿](../../reports/fwxc-777-ego-prod-20261130/control-baseline.png)
- [增强成片裁头 0.5 秒](../../reports/fwxc-777-ego-prod-20261130/control-head-trim.png)
- [裁头后刷新前播到 20 秒](../../reports/fwxc-777-ego-prod-20261130/control-head-before-reopen-end.png)
- [裁头保存后从 1.5 秒起播](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/control-head-after-reopen-start.png)
- [裁头刷新后播到 20 秒](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/control-head-after-reopen-end.png)
- [裁尾对照保存范围](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/control-tail-reopened.png)
- [裁尾首次停在 2.53 秒](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/control-tail-end.png)
- [裁尾前台复验播到 19.5 秒](../../reports/fwxc-777-ego-prod-20261130/cloud-evidence/control-tail-active-end.png)
- [result-routing-evidence](../../reports/fwxc-777-ego-prod-20261130/result-routing-evidence.json)
- [other-native-editor](../../reports/fwxc-777-ego-prod-20261130/other-native-editor.json)
- [result-project-reopened](../../reports/fwxc-777-ego-prod-20261130/result-project-reopened.json)
- [control-head-before-reopen-playback](../../reports/fwxc-777-ego-prod-20261130/control-head-before-reopen-playback.json)
- [control-head-after-reopen-playback](../../reports/fwxc-777-ego-prod-20261130/control-head-after-reopen-playback.json)
- [control-tail-playback](../../reports/fwxc-777-ego-prod-20261130/control-tail-playback.json)
- [control-tail-active-playback](../../reports/fwxc-777-ego-prod-20261130/control-tail-active-playback.json)

## 云效

云效评论 24657515 与 10 张截图已回读。原单当前状态「🤔AI提缺陷」。 [FWXC-777](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=787fbc6fed0158ec841b7c3660)
