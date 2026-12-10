# FWXC-977 · 智能粗剪损坏 MP4 校验

2026-12-09 生产实测，RCUT-030 未通过。已提交并回读云效缺陷。负责人陈圣融，迭代「重构11-30」，优先级中，严重程度 3-一般。 [FWXC-977](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ed1351284df50dfc8a6c8cf713) · [实测报告](../design-cases/smart-rough-cut/results-025-030-production-20261209.md)

在空白会话的「智能粗剪」表单同时选入可播放的 `A-近景.mp4` 和 `M-BAD-TRUNCATED.mp4`。截断文件仅包含原片开头 16 字节，本地解码提示 `moov atom not found`。要求两份必需素材各取前 4 秒，并在文件无法读取时点名提示补传。提交后只显示「发送待确认」，未指出损坏文件，未生成粗剪或时间轴。 [实测会话](https://app.cinlink.ai/c/f57f5f88-9567-4fad-aaf2-5859f10b0298) · [本地解码结果](../../reports/rcut-025-030-production-20261209/030-fixture-decode.txt)

已回读缺陷侧的用例关联，计划中的同一执行记录为「未通过」，关联缺陷数为 1。 [WLAX-1194](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ea4aa62701bc34ece1294e2ee2) · [重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe) · [关联回执](../../reports/rcut-030-defect-20261209/relationship-verified.json)

两张原始截图均已上传并嵌入正文。

- 表单同时列出两份素材，允许开始创作。 [030-form.png](../../reports/rcut-025-030-production-20261209/030-form.png)
- 提交后显示「发送待确认」，只展示有效原片预览。 [030-terminal.png](../../reports/rcut-025-030-production-20261209/030-terminal.png)
