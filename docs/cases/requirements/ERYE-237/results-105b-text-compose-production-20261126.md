# ERYE237-105-B 指定文字合成生产复测

2026-11-26，使用 ego-browser 有头浏览器在 CinLink 生产环境执行新版 105-B。**执行通过，FWXC-380 的合成成品偏离原图问题在本次场景未复现。**

从左侧历史打开 1024 × 1024 耳机人像原图，使用「画笔 → 文字」放置蓝色（`#0000FF`）可编辑文字「合成样例」。附当前单张画笔引用发送一次以下提示词。 [原图](../../../../reports/erye237-105b-text-compose-prod-20261126/source.png) · [草稿](../../../../reports/erye237-105b-text-compose-prod-20261126/draft-text.png) · [提交截图](../../../../reports/erye237-105b-text-compose-prod-20261126/105b-text-before.png)

> 将我在图上添加的蓝色文字‘合成样例’合成到图片，保留人物、两副耳机和原有方形构图，交付PNG。

| 验收点 | 实际结果 |
| --- | --- |
| 指定文字落入交付文件 | 下载的 `image-composition.png` 左上方有蓝色「合成样例」，四字完整可读。 |
| 原图主体和构图 | 红衣人物及左右两副耳机均保留，成品为 1024 × 1024 PNG。与原图比较，仅文字区域的 786 个像素发生变化。 |
| 保存和历史切换 | 新增一个已保存版本。左侧历史可切回原图，再切回成品。原图像素与提交前一致，成品版本的画布与下载文件像素一致。 |

[下载的成品 PNG](../../../../reports/erye237-105b-text-compose-prod-20261126/composed-result-0.png) · [历史原图](../../../../reports/erye237-105b-text-compose-prod-20261126/history-original.png) · [历史成品](../../../../reports/erye237-105b-text-compose-prod-20261126/history-composed.png) · [像素检查](../../../../reports/erye237-105b-text-compose-prod-20261126/pixel-check.json) · [历史回读](../../../../reports/erye237-105b-text-compose-prod-20261126/history-check.json)

会话 `894661fd-c84d-47c2-ba25-d35033cb8617`，执行 `run_v2_4ca118c2c0bd4aef9913ca0a9cff63c6` 已完成。原图版本 `editor_image_20a2da081fd64e898ecd73407b8542f1`，成品版本 `editor_image_c4c470a5544b48099332fe79a93dc41d`。 [测试会话](https://app.cinlink.ai/c/894661fd-c84d-47c2-ba25-d35033cb8617) · [执行回执](../../../../reports/erye237-105b-text-compose-prod-20261126/terminal.json)

ERYE237-105 整例仍为 Failed。此前 A 的背景未全部改蓝，C 的只读问答提示文件不可读。本次验收范围为 105-B。 [整例前次执行](results-four-closed-defects-production-20261126.md)

## FWXC-380 云效同步

2026-11-26 通过官方 OpenAPI 在原缺陷中补充 105-B 通过的结果和一张编辑器成品截图。评论 `24589498` 的正文和嵌图链接已回读，附件 `672d0f69c2a0b2c94f48b418fa` 的编号、文件名和字节数一致。截图取自本次成品版本的编辑区和版本列表。 [FWXC-380](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f83f190cfe0ef713c9414db2ba) · [截图](../../../../reports/erye237-105b-text-compose-prod-20261126/ERYE237-105-B-20261126-composition-screenshot.png) · [同步回执](../../../../reports/erye237-105b-text-compose-prod-20261126/cloud-sync/evidence-synced.json)

11 月 26 日同步时，由「再次打开」直接转到「已关闭」及转到「待确认」均被接口拒绝。11 月 27 日重新回读，FWXC-380 当前为「已关闭」，云效活动记录显示此前经「已修复」流转关闭。 [原关闭回执](../../../../reports/erye237-105b-text-compose-prod-20261126/cloud-sync/final-status.json) · [最新状态回读](../../../../reports/erye237-105b-text-compose-prod-20261126/cloud-sync/status-readback-20261127.json)
