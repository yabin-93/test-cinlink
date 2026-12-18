# ERYE199-140 生产复测

2026-12-11，CinLink 生产环境。视频和音频各执行首尾相接及完全重叠，**2 项通过、2 项未通过**。本轮使用独立双语配音测试工程。视频沿用 Q 并临时准备 Q2，音频把同轨的 N2 暂移至 12–16 秒以排除第三个片段重叠。 [生产测试会话](https://app.cinlink.ai/c/b32f0a47-6c7c-43d8-838c-89b04aa98a48) · [用例定义](cases.md#erye199-140) · [云效用例 WLAX-1104](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=7fbaf660e968caf279978ba134) · [逐项核验数据](execution-status-140-rerun-production-20261211.json)

| 场景 | 结果 | 实际落轨 | 同类型轨数 | 截图 |
| --- | --- | --- | --- | --- |
| 视频首尾相接 | 通过 | Q 在 8–12 秒，Q2 在 12–16 秒，两段同轨且边界准确相接。 | 3 → 2 | [拖放前](../../../../reports/erye199-140-rerun-production-20261211/Video/adjacent-before-editor.png) · [拖放后](../../../../reports/erye199-140-rerun-production-20261211/Video/adjacent-after-editor.png) · [保存重开](../../../../reports/erye199-140-rerun-production-20261211/Video/adjacent-reopen-editor.png) |
| 视频完全重叠 | 未通过 | Q2 占用 Q 原轨，Q 移到新轨，两段均为 8–12 秒。 | 3 → 3 | [拖放前](../../../../reports/erye199-140-rerun-production-20261211/Video/full-before-editor.png) · [拖放后](../../../../reports/erye199-140-rerun-production-20261211/Video/full-after-editor.png) · [保存重开](../../../../reports/erye199-140-rerun-production-20261211/Video/full-reopen-editor.png) |
| 音频首尾相接 | 通过 | N1 在 2–6 秒，K 在 6–10 秒，两段同轨且边界准确相接。 | 6 → 5 | [拖放前](../../../../reports/erye199-140-rerun-production-20261211/Audio/adjacent-before-editor.png) · [拖放后](../../../../reports/erye199-140-rerun-production-20261211/Audio/adjacent-after-editor.png) · [保存重开](../../../../reports/erye199-140-rerun-production-20261211/Audio/adjacent-reopen-editor.png) |
| 音频完全重叠 | 未通过 | K 占用 N1 原轨，N1 移到新轨，两段均为 2–6 秒。 | 6 → 6 | [拖放前](../../../../reports/erye199-140-rerun-production-20261211/Audio/full-before-editor.png) · [拖放后](../../../../reports/erye199-140-rerun-production-20261211/Audio/full-after-editor.png) · [保存重开](../../../../reports/erye199-140-rerun-production-20261211/Audio/full-reopen-editor.png) |

两个首尾相接分支在保存的时间轴数据中都确认间隙为 0，移动片段和固定片段同轨。两个完全重叠分支均保留了两个完整片段，源范围及其他轨道保持。新增轨实际承载固定片段，预期新增轨应承载被拖动的片段。

四个分支均核对了撤销、重做和保存重开。重做与重开保持各分支的实测落轨。最后已撤销 N2 的临时移动和 Q2 的准备操作，重新打开确认工程复位。
