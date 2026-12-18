# FWXC-1026 字幕输入框获焦时播放头回跳

2026-12-11 在 CinLink 生产环境复现。云效缺陷状态为「🤔AI提缺陷」。测试计划「重构-2:112-1」已核对关联，WLAX-1092 执行结果为「未通过」。缺陷正文和 4 张嵌入截图已回读验证。 [云效缺陷 FWXC-1026](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1c53f83ce6622d0e25e9638008) · [用例 WLAX-1092](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=2e35272a94d39b5a5fd1f69b59)

1. 打开已保存的 F20 简体中文翻译配音工程，在编辑器中展开「字幕」面板。
2. 将播放头移动到 10.00 秒并保持暂停，确认第 2 条字幕覆盖当前时间。
3. 单击该条字幕的文字让输入框获焦。在双语模式下点击右侧简体中文译文。
4. 检查预览时间和时间轴播放头是否仍在 10.00 秒。

译文和双语模式均立即从 10.00 秒回跳到当前字幕的起点 8.60 秒，播放仍暂停。预期播放位置保持在 10.00 秒，同时允许正常编辑文字。 [生产复测报告](../cases/requirements/ERYE-199/results-127-repeat-production-20261211-1536.md)

| 模式 | 获焦前 | 获焦后 |
| --- | --- | --- |
| 译文 | [10.00 秒](../../reports/yunxiao/ERYE199-127-CAPTION-FOCUS-JUMP-20261211-input/X1/127-X1-before-focus-10s.png) | [8.60 秒](../../reports/yunxiao/ERYE199-127-CAPTION-FOCUS-JUMP-20261211-input/X1/127-X1-after-focus-8p6s.png) |
| 双语 | [10.00 秒](../../reports/yunxiao/ERYE199-127-CAPTION-FOCUS-JUMP-20261211-input/X2/127-X2-before-focus-10s.png) | [8.60 秒](../../reports/yunxiao/ERYE199-127-CAPTION-FOCUS-JUMP-20261211-input/X2/127-X2-after-focus-8p6s.png) |
