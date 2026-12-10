# FWXC-967 · 智能粗剪 0 字节 MP4 校验

2026-12-08 生产实测，2026-12-09 提交缺陷。优先级为中，严重程度为 3-一般，迭代为「重构11-30」。 [云效缺陷 FWXC-967](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3d7648af3076fb10157ecc3940) · [实测报告](../design-cases/smart-rough-cut/results-018-024-production-20261208.md)

在新会话打开「智能粗剪」，加入可播放的 `A-近景.mp4` 和 0 字节的 `M-BAD-ZERO.mp4`，要求依次取两份必需素材的前 4 秒，点击「开始创作」。消息出现「发送待确认」后，点击一次「核对并重试原消息」。 [原始会话](https://app.cinlink.ai/c/9f342849-4d73-415f-b0e4-fbbc4c0105bb) · [素材大小记录](../../reports/rcut-018-024-production-20261208/024-fixture-size.txt)

- 预期结果。界面明确指出 `M-BAD-ZERO.mp4` 无法使用并提示重新上传或替换。若返回第一段预览，需明确标注为部分结果。
- 实际结果。表单接受两份素材并允许提交。核对重试后仍显示「发送待确认」，未指出无效文件或提示补传，且未生成成片或时间轴。发送停在待确认的具体原因尚待排查。

云效回读确认缺陷侧关联用例 WLAX-1184，测试计划「重构-2:112-1」的同一条用例执行记录显示「未通过」，关联缺陷数为 1。 [云效用例 WLAX-1184](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/833963ee994a71f306d0c80d2f) · [云效计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe) · [关联回执](../../reports/rcut-024-defect-20261209/relationship-verified.json)

两张原始截图均已上传并嵌入缺陷正文。

- 表单列出两份素材且允许「开始创作」。 [024-form.png](../../reports/rcut-018-024-production-20261208/024-form.png)
- 核对重试后仍显示「发送待确认」。 [024-terminal.png](../../reports/rcut-018-024-production-20261208/024-terminal.png)
