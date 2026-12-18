# ERYE199-120 六类片段复制粘贴生产复测

2026-12-11，CinLink 生产环境，macOS Chromium 有头浏览器。结论为 **未通过**，正式用例的译文、双语两个变体均失败。另在两个变体使用 macOS Command 快捷键复核，结果相同。用例自动化登记仍为 PLAN，本轮使用浏览器执行并取证。

[云效用例 WLAX-1086](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=b3e05f601f1d5f3c51477576cc) · [结构化执行状态](execution-status-120-rerun-production-20261211.json)

## 基线与检查

一次新会话的译文工程准备显示 `Failed to write blobs (IOError)`，未观察到生成任务编号。复测转用既有译文和双语测试工程，重开后分别核验与已保存的六轨基线一致。独立音频 D 位于 6～18 秒，未选中的定位片段截止 30 秒，30 秒后为空。两种工程均选中视频、原生 BGM、独立音频 D、原声、首句译声和首条字幕，移动播放头后再次核对六类选区仍完整，时间轴选择工具获得键盘焦点。每轮在 30.000 秒粘贴一次。

| 变体 | 预期副本 | Ctrl 实际 | Command 实际 | 保存重开 |
|---|---:|---:|---:|---|
| X1 译文 | 6 | 0 | 0 | 原片段和字幕保持，未出现副本 |
| X2 双语 | 6 | 0 | 0 | 原片段和字幕保持，未出现副本 |

视频、原生 BGM、原声预期落在 30.000 秒，首句译声和首条字幕约在 30.160 秒，独立音频 D 在 36.000 秒。两种快捷键的实际结果均为 0 个媒体副本、0 条字幕副本。页面没有显示提示或目标轨道对话框。Command 轮次观察到浏览器 `copy` 和 `paste` 事件，时间轴仍未新增内容。副本试听和预览、粘贴撤销重做及字幕副本编辑隔离因缺少副本无法执行；已另行重开工程确认没有新增内容。

历史缺陷 FWXC-780 覆盖该用例的多选粘贴漏复制 BGM。本轮表现为六类副本均未生成，云效用例和缺陷未写入。 [历史缺陷 FWXC-780](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44a06a9f2fb29b2a07330fd6b5)

## 证据

- X1 译文。 [复测会话](https://app.cinlink.ai/c/e2df067b-90b2-43b0-b194-2d502f652f52) · [30 秒粘贴前](../../../../reports/erye199-120-rerun-production-20261211-1141/X1/120-before-paste-30s.png) · [Ctrl 粘贴后](../../../../reports/erye199-120-rerun-production-20261211-1141/X1/120-after-paste.png) · [Command 粘贴后](../../../../reports/erye199-120-rerun-production-20261211-1141/X1-macos/120-after-paste.png)
- X2 双语。 [复测会话](https://app.cinlink.ai/c/bc320e50-e45b-45a2-a581-75b87d85fe84) · [30 秒粘贴前](../../../../reports/erye199-120-rerun-production-20261211-1141/X2/120-before-paste-30s.png) · [Ctrl 粘贴后](../../../../reports/erye199-120-rerun-production-20261211-1141/X2/120-after-paste.png) · [Command 粘贴后](../../../../reports/erye199-120-rerun-production-20261211-1141/X2-macos/120-after-paste.png)
