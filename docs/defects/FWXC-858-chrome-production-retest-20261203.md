# FWXC-858 双语字幕独立编辑生产回归

2026-12-03，原场景与两条扩散均执行通过。云效已由「待确认」更新为「✅AI通过」，评论和 4 张截图已回读核验。 [FWXC-858](https://devops.aliyun.com/projex/bug/FWXC-858) · 评论 24751308

## 环境和准备

使用 macOS 的有头 Chrome 直连生产环境，账号陈亚宾。沿用已有测试项目，在新会话中单独创建可编辑译配工程。原工单环境为 Windows Chrome，本轮覆盖 macOS Chrome。原素材来自工单附件并与本地测试副本的 SHA-256 一致。

按工单原提示词提交一次。任务 225 秒完成，本轮未出现时长补槽。实际下载的 MP4 为 1920×1080、约 20.03 秒，有 1 条音轨，600 帧完整解码。

> 将本次唯一上传的20秒英语原片 E196-A.mp4 翻译成简体中文普通话配音。使用系统默认音色，不克隆、不做口型同步。保留原始完整画面、20秒时长及1920×1080分辨率；提供中英双语字幕。保留原英语人声的原始音轨文件在工程中供后续源文稿分析，仅将原英语音轨静音；另建普通话配音轨及背景声轨，不删除或覆盖原英语音频。不剪辑、不添加水印。请生成目标语言为简体中文、可继续编辑的翻译配音工程，并交付MP4。

## 验收结果

| 场景 | 操作 | 结果 |
|---|---|---|
| 原场景 | 从任务结果进入编辑器，打开右侧「字幕」，点击 08.60～11.50 秒条目正文。先改译文并按 Enter，再改原文并按 Enter，刷新后重开工程。 | 通过。该行有独立原文和译文控件，每次提交另一栏保留当时内容。刷新后双栏修改、条目时码及中英双显均可核对。 |
| 扩散一 | 从字幕面板选择 17.96～19.00 秒条目，仅把英文改成 `This issue is personal.`，按 Enter 并刷新。 | 通过。译文「这关乎每个人。」和时码保持。 |
| 扩散二 | 从时间轴选中 19.38～19.82 秒条目，再到字幕面板仅把译文改成「这也会影响到」，按 Enter 并刷新。 | 通过。原文 `It affects` 保持，时间轴显示新译文，相邻条目不变。 |

**原场景改动**

译文从「不管人们对《平价医疗法案》怎么看，」改为「无论人们如何看待《平价医疗法案》，」。原文从 `Regardless of people's opinions of the Affordable Care Act,` 改为 `Whatever people think of the Affordable Care Act,`。

## 证据与范围

本次为 FWXC-858 的手动专项回归。ERYE210-052 的清理、配音再生成和导出版本冻结属于原完整用例，既有运行记录与自动化状态继续保留。

[生产会话](https://app.cinlink.ai/c/49f88f30-c323-4a6f-bca5-7fe5720e792e) · [原场景回读](../../reports/fwxc-858-chrome-prod-20261203/original-reloaded.json) · [扩散一回读](../../reports/fwxc-858-chrome-prod-20261203/expansion1-reloaded.json) · [扩散二回读](../../reports/fwxc-858-chrome-prod-20261203/expansion2-reloaded.json) · [成片核验](../../reports/fwxc-858-chrome-prod-20261203/original-delivered-media.json) · [原场景截图](../../reports/fwxc-858-chrome-prod-20261203/original-reloaded.jpg) · [扩散一截图](../../reports/fwxc-858-chrome-prod-20261203/expansion1-reloaded.jpg) · [扩散二截图](../../reports/fwxc-858-chrome-prod-20261203/expansion2-reloaded.jpg)
