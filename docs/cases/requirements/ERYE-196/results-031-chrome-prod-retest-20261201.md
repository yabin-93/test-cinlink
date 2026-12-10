# ERYE196-031 Chrome 生产复测

2026-12-01，有头 Chrome 直连 CinLink 生产环境。**未通过（Failed）**。编辑内容和保存反馈正确，结果卡仍无法定位到已修改的 4～6 秒字幕。固定自动化为 PLAN，无独立脚本。[生产复测会话](https://app.cinlink.ai/c/11a98c63-db42-44cf-ad41-d02127189012) · [现行用例](cases.md#erye196-031)

| 步骤 | 实测结果 |
|---|---|
| 准备 | 在测试项目的新会话上传 `ERYE196-A20-30fps-marked.mp4`。37 秒创建 20 秒独立保存稿。原文 `Welcome` 分别在 4.00～6.00 秒和 10.00～12.00 秒。 |
| 正式修改 | 只提交一次。28 秒完成。结果文字准确说明 4～6 秒已改为 `Card check`，10～12 秒的 `Welcome` 及两条时码保持。时间轴回读一致。 |
| 结果卡定位 | 将播放头移到 10.50 秒，保持媒体面板打开。本次卡片只有任务标题、选择现有工程、修改指定字幕并保存三个展开或折叠控件。点击两条步骤及卡片标题后，播放头仍在 10.50 秒，面板仍是媒体，4～6 秒目标未选中。 |
| 刷新检查 | 刷新后同一工程仍显示 `Card check` 4.00～6.00 秒及 `Welcome` 10.00～12.00 秒。 |

**实测提示词**

准备工程

> 用本次上传的 20 秒视频创建独立可编辑视频工程，保留完整画面和原声。只添加两条可编辑的英文原文字幕，两条文字都为 Welcome，起止时间分别是 4～6 秒、10～12 秒。请保存并打开工程，不需要导出。

修改字幕

> 只把 4～6 秒的原文字幕 Welcome 改为 Card check，保留起止时间和 10～12 秒的同文字幕，保存。

本轮再次复现结果卡定位问题，单工程复现仍关联既有 [FWXC-767](https://devops.aliyun.com/projex/bug/FWXC-767)。

[结果卡截图](../../../../reports/erye196-031-chrome-prod-retest-20261201/031-result-card.jpg) · [播放头截图](../../../../reports/erye196-031-chrome-prod-retest-20261201/031-preview-still-at-10.50.jpg) · [逐步回读](../../../../reports/erye196-031-chrome-prod-retest-20261201/verification.json)

已在云效 [FWXC-767](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b62eed2930df8ed174cbd57362) 追加本轮复测，评论编号 24682745。两张截图已嵌入并回读确认，状态「待设计」。
