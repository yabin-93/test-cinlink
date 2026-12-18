# VTD-046 复测后另行登记的问题

2026-12-18 13:36 · [测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=94a012a350993e5310695f719c) · [复测报告](../design-cases/video-translation-dubbing/results-046-new-production-20261218.md) · [同步回执](../../reports/vtd-046-new-20261218/yunxiao/verified.json)

VTD-046（WLAX-1775）验证英语转韩语后是否残留旧字幕或配音。该项已通过，计划状态已从暂缓调整为已通过。本次只修改该条执行状态。另有两项问题独立跟踪，不影响语言切换结论。

| 问题 | 云效记录 | 处理 | 证据 |
|---|---|---|---|
| 切换韩语后，自动生成的工程标题和再次导出名仍标为英语版 | [FWXC-1122](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ee285dae2ca65d3395922619a2) | 新建，🤔AI提缺陷 | [图 1](../../reports/vtd-046-new-20261218/yunxiao/title/VTD-046-PROD-LANGUAGE-NAME-20261218-ko-confirm-subtitles-timeline.png) · [图 2](../../reports/vtd-046-new-20261218/yunxiao/title/VTD-046-PROD-LANGUAGE-NAME-20261218-ko-export.png) · [对照记录](../../reports/vtd-046-new-20261218/yunxiao/title/VTD-046-PROD-LANGUAGE-NAME-20261218-versions.json) |
| 导出视频卡可播放，下载按钮保存的 MP4 实际为 HTML | [FWXC-1116](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b861a8a8195286f8769559be0) | 在原单追加评论，保留待确认状态 | [图 1](../../reports/vtd-046-new-20261218/yunxiao/download/VTD-046-DOWNLOAD-20261218-en-export.png) · [图 2](../../reports/vtd-046-new-20261218/yunxiao/download/VTD-046-DOWNLOAD-20261218-ko-export.png) · [对照记录](../../reports/vtd-046-new-20261218/yunxiao/download/VTD-046-DOWNLOAD-20261218-files.json) |

查重覆盖 cinlink-WEB 项目原有的 931 条缺陷。FWXC-1018 涉及明确指定文件名后未按要求命名，FWXC-863 涉及初次创建时没有保留源文件名。此次未手动命名，更新语种后系统自动添加的标识未更新，单独登记。

FWXC-1116 已记录降噪结果卡下载到 11,135 字节 HTML 的情况。本次从翻译工程的编辑器下载英语和韩语两版，两个文件同为 11,135 字节，文件头和哈希一致。以跨入口复现补充到原单，未确认根因。
