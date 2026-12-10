# ERYE210-052 生产环境复测（2026-12-01）

2026-12-01 在生产环境 Chrome 单独重跑 052，结果 Blocked。ERYE-210 当前 56 条，54 通过、0 失败、2 阻塞。

052 在新建翻译配音工程完成 2 处停顿清理、首句配音再生成和独立背景音量 50% 检查。此次 MP4 导出成功，导出完成后字幕和水印修改刷新仍保留。导出期间字幕正文及时间编辑控件禁用，运行中编辑与导出快照隔离仍阻塞。

- 生产环境 Windows Chrome，使用本轮新建项目及会话。配音 22.68 秒，按原任务的页面选项加速约 13.4%，保持原片 20 秒。
- 临时把源英语音轨调至 100% 做分析，清理 2 处停顿后恢复 0%。明确再生成首句，核对首句范围内只播放新声音、其他句播放区间不变，再把独立背景音量调到 50%。
- 一次确认 MP4 480P 导出。导出运行时切入字幕页，首句正文、编辑时间和添加、删除字幕控件均禁用。
- 原导出交付 854×480、18.730667 秒的 H.264/AAC 视频。第 1 秒实际画面保留 BEFORE052 水印和导出时的双语字幕。导出完成后恢复编辑，C1 原文及 AFTER052 水印刷新后仍存在。
- 旧脚本未捕获本次部署的导出任务回执。末段通过当前页面的真实导出进度、实际成片和保存后的项目完成核验，保留原脚本超时记录。

[逐步记录](evidence-052-rerun-production-20261201/result.json) · [当前测试进度](execution-status-current.md) · [上轮报告](results-blocked-rerun-production-20261201.md)。

![导出运行中字幕编辑禁用](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-export-editability.png)

![原导出完成](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-export-delivered.png)

![原导出视频第1秒抽帧](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-export-frozen-frame.png)

![导出完成后字幕编辑刷新保持](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-post-export-caption-after-refresh.png)

## 补充发现：原文和译文共用字幕编辑框

在本轮生产 Chrome 的双语工程里，进入「字幕」页并点击 `00:07.92–00:10.82` 的字幕正文。页面只打开一个「字幕文本」编辑框，同一输入值包含两行，分别是中文译文和英文原文。编辑时需要在同一输入框里手动区分语言。

用户确认：双语字幕的原文和译文应分别提供编辑控件。修改其中一种语言时，应保留另一种语言。双语预览正常显示两种语言。本次仅打开第二条字幕核对编辑控件，未修改内容。这个问题与导出期间控件禁用分别记录。

![同一字幕编辑框包含中文译文和英文原文](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-bilingual-shared-caption-field.png)

[页面核验记录](evidence-052-rerun-production-20261201/prod-052-rerun-20261201-02/052-bilingual-shared-caption-field.json)

已提交云效。缺陷包含新建工程的准备指令、实际补槽选择、定位到第二条字幕的复现步骤、预期和影响。已上传原片及字幕面板截图，正文嵌图回读通过。该条缺陷对应双语编辑控件，052 的导出并行编辑分支仍为阻塞。[FWXC-858](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd0339930b28f5a52ca41157c1) · [同步回执](evidence-052-rerun-production-20261201/yunxiao-FWXC-858-receipt.json)
