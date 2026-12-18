# ERYE199-127 文本框快捷键生产复测

2026-12-11，CinLink 生产环境，macOS Chromium。使用两套已核对的独立六轨测试工程，完成译文 X1、双语 X2 各自的字幕与配音输入框测试。**2 项通过、2 项未通过，整条用例未通过。** 固定自动化登记为 PLAN。 [结构化执行状态](execution-status-127-rerun-production-20261211.json) · [云效用例 WLAX-1092](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=2e35272a94d39b5a5fd1f69b59)

| 工程 | 输入框 | 暂停位置 | 按键与刷新 | 结论 |
|---|---|---|---|---|
| X1 译文 | 字幕 | 进入文字编辑时从 10.0 秒跳到目标字幕起点 8.6 秒 | 8.6 秒处空格和光标按键均正确，刷新后保留新增空格 | 未通过 |
| X1 译文 | 配音文案 | 全程暂停于 10.0 秒 | 空格、左右箭头、Home 均正确，刷新后保留新增空格 | 通过 |
| X2 双语 | 译文字幕 | 文字框获焦时从 10.0 秒跳到目标字幕起点 8.6 秒 | 8.6 秒处空格和光标按键均正确，刷新后保留新增空格 | 未通过 |
| X2 双语 | 配音文案 | 全程暂停于 10.0 秒 | 空格、左右箭头、Home 均正确，刷新后保留新增空格 | 通过 |

点时间尺可回到 10 秒，字幕文字框随之失焦。经预览进度条回到 10 秒再聚焦同句，播放头仍回到 8.6 秒。跳转发生在进入字幕编辑时；后续按快捷键时，播放头在 8.6 秒保持暂停。配音文案按 Ctrl+Enter 后失焦保存。两组原配音音频和各轮非目标媒体均保持，未观察到新增生成任务。所有目标文字已恢复基线，刷新回读通过。云效未写入。

## 证据

- X1 译文。 [测试会话](https://app.cinlink.ai/c/e2df067b-90b2-43b0-b194-2d502f652f52) · [字幕按键时播放头](../../../../reports/erye199-127-rerun-production-20261211-1531/X1/127-caption-keyboard-result.png) · [配音文案重开](../../../../reports/erye199-127-rerun-production-20261211-1531/X1/127-voice-reopened-text.png)
- X2 双语。 [测试会话](https://app.cinlink.ai/c/bc320e50-e45b-45a2-a581-75b87d85fe84) · [译文字幕按键时播放头](../../../../reports/erye199-127-rerun-production-20261211-1531/X2/127-caption-keyboard-result.png) · [配音文案重开](../../../../reports/erye199-127-rerun-production-20261211-1531/X2/127-voice-reopened-text.png)
