# ERYE210-056 生产环境复测（2026-12-01）

2026-12-01 在生产环境 Chrome 单独重跑 056，报错后导航通过。ERYE-210 当前 56 条，55 通过、0 失败、1 阻塞。

确认一次 MP4 480P 导出后，页面报「找不到素材 003-subtitle.srt，请重新关联文件」。随后可正常切换素材、字幕和水印，导出停止后面板控件可用，原轨道和两类水印设置保持。报错后导航通过，导出未交付视频。

- 在本轮专用测试项目的新会话复制出独立 20 秒工程。工程记录包含原视频、原声、8 条字幕以及文字和图片水印。
- 确认一次原生 MP4 480P 导出。导出面板开始提交后，编辑区提示找不到 003-subtitle.srt。关闭导出面板后，依次切换素材、字幕、水印检查同一工程。
- 导出停止后，复核素材导入按钮、8 条字幕及时间编辑按钮、文字水印 WM056_BASE 和图片水印入口。保存的轨道及水印设置与导出前一致。项目引用保留，媒体缺失仍显示，预览与成片交付未验收通过。
- 审核直接采用本轮页面实际导出进度、错误提示及工程数据。未获得可下载成片。

[逐步核验](evidence-056-rerun-production-20261201/result.json) · [当前进度](execution-status-current.md) · [上轮报告](results-blocked-rerun-production-20261201.md)。

![真实导出错误](evidence-056-rerun-production-20261201/056-genuine-export-error-before-navigation.png)

![报错后素材](evidence-056-rerun-production-20261201/056-after-export-stopped-媒体.png)

![报错后字幕](evidence-056-rerun-production-20261201/056-after-export-stopped-字幕.png)

![报错后水印](evidence-056-rerun-production-20261201/056-after-export-stopped-水印.png)
