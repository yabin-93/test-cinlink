# ERYE199-140 生产环境复测

2026-12-14 在 CinLink 生产 Web 新建专项项目和独立会话，按「重构-2:112-1」中 ERYE199-140（WLAX-1104）的步骤验证视频、独立音频片段首尾相接和完全重叠。 [云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59) · [生产会话](https://app.cinlink.ai/c/77410f76-d2d7-4629-9520-dd5f7f9cc8ba)

**未通过。4 个变体均执行，2 个通过、2 个失败。**

素材为 20 秒带英语原声和背景音乐的视频、4 秒无音轨橙色视频 Q、12 秒独立音频 D、4 秒音频 N1 和从 D 第 8～12 秒提取的 4 秒音频 K。两次配音工程准备都生成了独立背景音乐轨，均未生成计划 P2 要求的视频与原生 BGM 关联。四个拖拽变体使用独立目标片段，已核对其他轨保持原状。本次结果覆盖独立片段的放置规则。 [操作前轨道截图](../../../../reports/erye199-140-production-20261214/evidence/fixture-baseline.png)

| 变体 | 实测结果 | 保存、重开 | 截图 |
|---|---|---|---|
| 视频首尾相接 | 通过。固定片段 8～12 秒，移动片段 12～16 秒，同轨首尾相接，无重叠。撤销和重做通过。 | 与拖拽后状态一致 | [拖拽后](../../../../reports/erye199-140-production-20261214/evidence/video-touch-after.png) · [重开](../../../../reports/erye199-140-production-20261214/evidence/video-touch-reopened.png) · [起止与轨道核验](../../../../reports/erye199-140-production-20261214/evidence/video-touch-result.json) |
| 视频完全重叠 | 失败。两片段均在 8～12 秒，移动片段落在原目标轨，固定片段被挪到新增轨。两个 4 秒片段均保留。 | 与拖拽后状态一致 | [拖拽后](../../../../reports/erye199-140-production-20261214/evidence/video-overlap-after.png) · [重开](../../../../reports/erye199-140-production-20261214/evidence/video-overlap-reopened.png) · [起止与轨道核验](../../../../reports/erye199-140-production-20261214/evidence/video-overlap-result.json) |
| 音频首尾相接 | 通过。固定片段 2～6 秒，移动片段 6～10 秒，同轨首尾相接，无重叠。撤销和重做通过。 | 与拖拽后状态一致 | [拖拽后](../../../../reports/erye199-140-production-20261214/evidence/audio-touch-after.png) · [重开](../../../../reports/erye199-140-production-20261214/evidence/audio-touch-reopened.png) · [起止与轨道核验](../../../../reports/erye199-140-production-20261214/evidence/audio-touch-result.json) |
| 音频完全重叠 | 失败。两片段均在 2～6 秒，移动片段落在原目标轨，固定片段被挪到新增轨。两个 4 秒片段均保留。 | 与拖拽后状态一致 | [拖拽后](../../../../reports/erye199-140-production-20261214/evidence/audio-overlap-after.png) · [重开](../../../../reports/erye199-140-production-20261214/evidence/audio-overlap-reopened.png) · [起止与轨道核验](../../../../reports/erye199-140-production-20261214/evidence/audio-overlap-result.json) |

其他轨道保持原状；每个变体结束后均恢复到操作前基线。

云效按用例编号回读，计划状态为「未通过」。 [回读记录](../../../../reports/erye199-140-production-20261214/testhub-case-after.json)

视频和音频完全重叠的落轨问题合并提交至 [FWXC-1036](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b6f189ee76d96b71328003b1c)，已上传并嵌入 4 张拖拽前后截图，云效回读状态为「🤔AI提缺陷」。

FWXC-1036 已关联到「重构-2:112-1」中的用例 WLAX-1104，计划执行结果仍为「未通过」。
