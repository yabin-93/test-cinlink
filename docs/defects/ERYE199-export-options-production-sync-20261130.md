# ERYE-199 导出选项缺陷同步

2026-11-30，通过云效官方 OpenAPI 检查 cinlink-WEB 的 658 条缺陷标题，并回读 48 条候选的正文。按触发入口、所选格式和表现匹配，未发现覆盖本轮相同问题的记录。

| 缺陷 | 现象 | 实际状态 | 查重结论 |
| --- | --- | --- | --- |
| [FWXC-846](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1c2db5d2311d6e60c7bf109b08) | MKV、AVI 作为输出格式可选，提交后仅支持 MP4 或 MOV | 🤔AI提缺陷 | FWXC-766 的 AVI 是输入素材，缺陷为清理后预览卡住。FWXC-841 是选择 MP3 后音频导出失败。FWXC-578 是普通 MP4 原生导出协议错误。 |
| [FWXC-847](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8eacf0599b0b41c27586c456b6) | TXT 在仅字幕面板可选，提交后仅支持 SRT | 🤔AI提缺陷 | FWXC-193 的 SRT/VTT 已交付，问题是返回文件类型。FWXC-517 走聊天组合请求 SRT 与 ASS/SSA，失败表现为字段错误。 |
| [FWXC-848](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=eb5c2633316fda3f098fae0c26) | MP4 的 1080P、4K 双语字幕相对预览缩小，英文由两行变一行 | 🤔AI提缺陷 | FWXC-338 是在编辑器修改字幕时的自动换行。FWXC-713 是成片缺少字幕，FWXC-743 是竖屏成片尺寸不符。 |

新增 3 条缺陷。6 张图片已嵌入正文，另有 1 份 MKV 批次界面回读作为附件。已校验云效正文、附件名称、字节数及嵌图引用。

[原始执行报告](../cases/requirements/ERYE-199/results-export-options-production-20261130.md)
