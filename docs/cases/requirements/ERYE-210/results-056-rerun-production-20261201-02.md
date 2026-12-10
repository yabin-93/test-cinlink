# ERYE210-056 生产环境复测（2026-12-01）

2026-12-01 在生产环境 Chrome 单独重跑 056，报错后导航通过。ERYE-210 当前 56 条，55 通过、0 失败、1 阻塞。

确认一次 MP4 480P 导出后，页面报「找不到素材 003-subtitle.srt，请重新关联文件」。随后可正常切换素材、字幕和水印，导出停止后面板控件可用，原轨道和两类水印设置保持。报错后导航通过，导出未交付视频。

- 在本轮专用测试项目的新会话复制出独立 20 秒工程。工程记录包含原视频、原声、8 条字幕以及文字和图片水印。
- 确认一次原生 MP4 480P 导出。导出面板开始提交后，编辑区提示找不到 003-subtitle.srt。关闭导出面板后，依次切换素材、字幕、水印检查同一工程。
- 导出停止后，复核素材导入按钮、8 条字幕及时间编辑按钮、文字水印 WM056_BASE 和图片水印入口。保存的轨道及水印设置与导出前一致。项目引用保留，媒体缺失仍显示，预览与成片交付未验收通过。
- 审核直接采用本轮页面实际导出进度、错误提示及工程数据。未获得可下载成片。

[逐步核验](evidence-056-rerun-production-20261201-02/result.json) · [当前进度](execution-status-current.md) · [上轮报告](results-056-rerun-production-20261201.md)。

![真实导出错误](evidence-056-rerun-production-20261201-02/056-genuine-export-error-before-navigation.png)

![报错后素材](evidence-056-rerun-production-20261201-02/056-after-export-stopped-媒体.png)

![报错后字幕](evidence-056-rerun-production-20261201-02/056-after-export-stopped-字幕.png)

![报错后水印](evidence-056-rerun-production-20261201-02/056-after-export-stopped-水印.png)

## 正常导出对照

用户在手动复核会话中用 `9s.mp4`、两条英文字幕、文字及图片水印完成了导出。随后在同一工程确认一次新的 MP4 480P 导出，取得一个新的文件。实测为 854×480、9.45 秒，视频及音频流均存在。抽帧分别看到了 `Sample one` 和 `Sample two`，两种水印也在成片中。

另开空会话尝试导入自动化原片 `E196-A.mp4` 时，选择媒体后就提示找不到该原片，页面仍为空白工程，未进入导出步骤。正常导出的对照结果适用于用户准备的工程。原素材失败原因尚未确定，两次自动化报错后的导航结果仍为通过。

[对照核验记录](evidence-056-user-project-export-20261201/control.json) · [导出完成截图](evidence-056-user-project-export-20261201/056-normal-export-terminal.png) · [成片字幕抽帧](evidence-056-user-project-export-20261201/056-export-frame-024.png) · [原片导入报错截图](evidence-056-user-project-export-20261201/056-normal-first-import-error.png)。
