# FWXC-975 · 智能粗剪可选空 MP4 阻断交付

2026-12-09 生产实测 RCUT-033 未通过，已提交并回读云效缺陷。负责人陈圣融，迭代「重构11-30」，优先级中，严重程度 3-一般。 [云效缺陷 FWXC-975](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a5f6cc512e9adbc8911355bcf) · [实测报告](../design-cases/smart-rough-cut/results-031-034-production-20261209.md)

在无项目的空白会话打开「智能粗剪」，同时选择可播放的 `A-近景.mp4` 与 0 字节的 `M-BAD-ZERO.mp4`。提示词指定 A 为必选，允许跳过无效的可选文件并用 A 的前 4 秒交付。提交后只显示「发送待确认」，没有点名跳过的文件，也没有生成 4 秒粗剪或时间轴。 [实测会话](https://app.cinlink.ai/c/bebabfeb-78b5-446d-b9c1-5f71ba9cd7f6)

正文引用 FWXC-967 的必需素材场景供排查。两次测试都出现「发送待确认」，根因尚未确认。 [参考缺陷 FWXC-967](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3d7648af3076fb10157ecc3940)

两张实测原图均已上传、嵌入正文并回读。

- 表单列出有效素材和可选空 MP4，「开始创作」可点击。 [033-form.png](../../reports/rcut-031-034-production-20261209/033-form.png)
- 会话显示「发送待确认」，结果区只有有效素材原片预览。 [033-terminal.png](../../reports/rcut-031-034-production-20261209/033-terminal.png)

<!-- RCUT-006-033-YUNXIAO-20261214 -->
2026-12-14 新会话复测确认已交付有效素材的 4 秒 MP4，点名跳过文件的提示仍缺失。复测结论和 2 张嵌图已提交到 [FWXC-975](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a5f6cc512e9adbc8911355bcf) 的评论 25038898，并完成回读。 [本轮提交记录](RCUT-006-033-feedback-production-20261214.md)
<!-- /RCUT-006-033-YUNXIAO-20261214 -->
