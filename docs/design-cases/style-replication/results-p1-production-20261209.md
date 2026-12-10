# CinLink 风格复刻 P1 生产实测

2026-12-09，在 CinLink Web 生产环境通过首页「热门推荐 → 热门功能 → 风格复刻」执行 STYLE-001、005、006、007、008。账号为 `yabinc18`。提交曾跳转到登录页，随后验证同一账号恢复可用。下文使用成功进入会话的记录。 [用例正文](cases.md)

**5 条 P1 全部执行，4 条通过，1 条未通过。** 通过的是 STYLE-001、005、006、008，未通过的是 STYLE-007。 [结构化执行结果](execution-status-p1-production-20261209.json)

## 素材基线

- STYLE-005、006 使用本地黄白字幕参考和 `9s.mp4` 英文口播。核对口播在 1.38、5.10、8.16 秒的 `newbie`、`tricks`、`canvas`，以及参考的近底部白字和黄色重点词。 [英文口播基线](../../../reports/style-replication-20261208-p0/source-baseline.txt) · [本地参考抽帧](../../../reports/style-replication-20261208-p0/reference-local-frames.jpg)
- STYLE-008 的两份素材画面相同。中文旁白的「挺拔的仙人掌」约在 2.85～4.14 秒，「保持平稳步伐」约在 13.29～14.55 秒。纯背景音乐的前 20 秒未识别到人声。 [中文旁白时码](../../../reports/style-replication-20261209-p1/02_60秒_单镜头_仅人声.first20.wav.transcript.txt) · [背景音乐检测](../../../reports/style-replication-20261209-p1/01_60秒_单镜头_仅背景音乐.first20.wav.transcript.txt)

## 入口和表单校验

- **STYLE-001 通过。** 案例演示进入播放状态，动画持续推进，可暂停回到表单。参考视频和口播分别显示对应附件。取消后回到首页，重开表单时两个槽位及参考链接均为空。 [演示](../../../reports/style-replication-20261209-p1/001-demo-playing.png) · [选择素材](../../../reports/style-replication-20261209-p1/001-selected.png) · [重开](../../../reports/style-replication-20261209-p1/001-reopened.png)
- **STYLE-007 未通过。** A 只选原生口播时，产品询问该文件是口播还是参考，要求再提供另一段视频，未明确指出缺少参考。回复中的可下载卡片与原片 SHA-256 完全相同，未生成风格复刻成片。B 只选参考时，明确提示上传口播并停止生成，分支通过。 [A 会话](https://app.cinlink.ai/c/9b44184f-69d6-464f-9865-62f0e3f375db) · [B 会话](https://app.cinlink.ai/c/903df15e-aa37-4e84-ba80-c0d95a078971) · [A 原片卡片](../../../reports/style-replication-20261209-p1/007A-raw-input-card.png) · [B 提示](../../../reports/style-replication-20261209-p1/007B-terminal.png)
- **STYLE-006 失效链接分支通过。** YouTube 显示「此视频无法再播放」。CinLink 明确提示「提供的参考视频链接无效」，要求给可访问的链接或上传参考视频，没有生成成片。随后在同一会话补传本地参考并指定上一条的 `9s.mp4` 为口播。 [YouTube 错误](../../../reports/style-replication-20261209-p1/006-invalid-youtube.png) · [CinLink 提示](../../../reports/style-replication-20261209-p1/006-invalid-terminal.png) · [补传](../../../reports/style-replication-20261209-p1/006-recovered-form.png) · [会话](https://app.cinlink.ai/c/b8ce1dda-2cb0-4820-af74-57f885c76bbe)

## 成片和时间轴

- **STYLE-005 通过。** 清空 YouTube 链接后，提交表单只显示本地参考和原口播。交付的 1920×1080 成片为 9.471 秒，显示近底部黄白字幕并保留原声，未出现旧链接风格的浮层或推近。编辑器显示一条带原声的视频轨、一条原文字幕轨和三段字幕。页面调用记录和文件哈希均表明本次复用了 STYLE-003 的现有成片，结果覆盖素材切换和交付。 [切换前](../../../reports/style-replication-20261209-p1/005-before-switch.png) · [提交表单](../../../reports/style-replication-20261209-p1/005-form.png) · [会话](https://app.cinlink.ai/c/d9f3a0f7-72c4-4005-b992-326d41c6c3d8) · [成片](../../../reports/style-replication-20261209-p1/005-result.mp4) · [时间轴](../../../reports/style-replication-20261209-p1/005-timeline.json) · [复用记录](../../../reports/style-replication-20261209-p1/005-tool-evidence.json)
- **STYLE-006 通过。** 补传后在原会话成功交付 9.471 秒黄白字幕成片，沿用原口播和原声。编辑器显示三段原文字幕及带原声的视频轨。页面明确记录复用，文件哈希与 STYLE-003 一致。 [补传后成片](../../../reports/style-replication-20261209-p1/006-recovered-result.mp4) · [时间轴](../../../reports/style-replication-20261209-p1/006-recovered-timeline.json) · [交付记录](../../../reports/style-replication-20261209-p1/006-recovered-terminal.json)
- **STYLE-008 A 中文旁白分支通过。** 成片为 1280×720，画面 480 帧，容器时长 20.031 秒。编辑器有一条 00:00.00～00:20.00 的视频轨，承载原声，另有一条含 8 段的原文字幕轨。「挺拔的仙人掌」「保持平稳步伐」均在相应中文原声中出现，近底部居中显示白字和随口播变化的黄色强调。抽样音频与中文源片的相关性约为 0.9950～0.9986，未测得时序偏移。 [会话](https://app.cinlink.ai/c/055deefa-3002-4d75-849f-3ee6c18ee50d) · [成片](../../../reports/style-replication-20261209-p1/008A-result.mp4) · [时间轴](../../../reports/style-replication-20261209-p1/008A-timeline.json) · [仙人掌抽帧](../../../reports/style-replication-20261209-p1/008A-caption-3.25.png) · [步伐抽帧](../../../reports/style-replication-20261209-p1/008A-caption-13.85.png)
- **STYLE-008 B 纯背景音乐分支通过。** 成片为 1280×720，画面 480 帧，容器时长 20.031 秒。时间轴只有一条 00:00.00～00:20.00 的视频轨，原声启用，有实际波形。未出现字幕或配音，成片也未识别到人声。三处音频与原背景音乐的波形相关性约为 0.9997～0.9998，采样未测得时序偏移，导出电平约高 3 dB。 [会话](https://app.cinlink.ai/c/31e2af40-1766-4ca0-89d1-2fe7de62136b) · [成片](../../../reports/style-replication-20261209-p1/008B-result.mp4) · [时间轴](../../../reports/style-replication-20261209-p1/008B-timeline.json) · [音频比对](../../../reports/style-replication-20261209-p1/008B-result-audio-match.txt)

## 云效缺陷

2026-12-09，STYLE-007（WLAX-1168）A 分支提交为 FWXC-969。负责人陈圣融，优先级低，严重程度 4-轻微，状态「🤔AI提缺陷」。已回读正文和 5 个附件，其中 3 张原始截图已嵌入。 [FWXC-969](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c5c767af030b0477f0b905e9f8) · [提交回执](../../../reports/style-replication-role-defect-20261209/submit-result.json)
