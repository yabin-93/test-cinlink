# BNR-020 v2 · 同一口播对照降噪与仅调整响度

2026-12-18　BNR-020 v2 生产复测通过。全量 48 条，41 条通过、4 条未通过、1 条不适用、2 条阻塞。

[云效计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=4fc6c9f691fd960b1d8aa770b1) · [当前用例](noise-removal-cases.md#bnr-020) · [最新逐条状态](execution-status-bnr-020-v2-production-20261218-1352.json) · [上一版结果](results-bnr-retest-production-20261218-1129.md#bnr-020)

两组通过。A 组降噪开启且提示词留空，交付约 5.99 秒 FLAC，匹配人声音量后底噪明显降低。B 组降噪关闭，交付 6.00 秒 WAV，整体响度由 −34.0 变为 −16.0 LUFS，匹配人声音量后底噪与原音相近。两组均保留两句人声和中间停顿。

## 执行记录

两组在 CinLink 生产环境分别从「热门工具 → 去除背景噪音」新开会话，均使用 [soft.wav 原文件](../../../reports/bnr-media/soft.wav)。

- [A 组会话](https://app.cinlink.ai/c/12e61d3e-b3d4-4f4e-ac2c-7a4f127e33b3)　降噪开启，提示词留空。 [表单](../../../reports/bnr-020-v2-production-20261218-1352/A-form.png) · [会话回显](../../../reports/bnr-020-v2-production-20261218-1352/A-running.png)
- [B 组会话](https://app.cinlink.ai/c/8c809c79-f416-4a85-a780-f9e29ed00463)　降噪关闭，提示词为「仅将整体响度归一化到 -16 LUFS，不降噪，保留两句人声、停顿和原时长，导出 WAV 音频。」 [表单](../../../reports/bnr-020-v2-production-20261218-1352/B-form.png) · [会话回显](../../../reports/bnr-020-v2-production-20261218-1352/B-running.png)

两组均未出现补槽。

## 成品核验

以 1.15～2.65 秒第一句话为参照匹配人声音量。对比 0.10～0.80 秒及 5.30～5.90 秒的无人声段，复听两句口播、停顿和尾音。表中电平来自未经音量匹配的文件。

| 文件 | 时长（秒） | 整体响度（LUFS） | 开头 / 首句 / 第二句 / 结尾（dBFS） | 首句高于开头 / 结尾（dB） |
|---|---:|---:|---|---|
| 原文件 | 6.0 | -34.0 | -37.81 / -32.92 / -32.14 / -39.05 | 4.88 / 6.13 |
| A | 5.9908 | -32.3 | -95.58 / -32.1 / -30.63 / -95.77 | 63.48 / 63.67 |
| B | 6.0 | -16.0 | -19.35 / -14.8 / -14.18 / -20.94 | 4.55 / 6.14 |

两次均回显 soft.wav，Reduce background noise 依次为 On、Off。A 组处理完成后原页面一度停在「思考中」，刷新原会话后取到成品，全程未重复发送。B 组直接交付。先以相同播放增益复听，B 组人声和底噪均变响。将 A、B 首句分别调低 0.82、18.12 dB 与原声对齐，A 组首尾底噪相对人声分别减弱约 58.6、57.5 dB，B 组对应变化均小于 0.4 dB。复听「一只长耳兔率先走过」「紧接着是挺拔的仙人掌」，两组均保留原句、停顿和尾音。已保存表单、会话和结果截图，无失败截图。

[A-result.png](../../../reports/bnr-020-v2-production-20261218-1352/A-result.png) · [A-out1.flac](../../../reports/bnr-020-v2-production-20261218-1352/A-out1.flac) · [A-matched.wav](../../../reports/bnr-020-v2-production-20261218-1352/A-matched.wav) · [B-result.png](../../../reports/bnr-020-v2-production-20261218-1352/B-result.png) · [B-out1.wav](../../../reports/bnr-020-v2-production-20261218-1352/B-out1.wav) · [B-matched.wav](../../../reports/bnr-020-v2-production-20261218-1352/B-matched.wav) · [measures.json](../../../reports/bnr-020-v2-production-20261218-1352/measures.json)

云效「重构-2:112-1」用例 WLAX-1701 状态已回读为通过，保留历史关联 FWXC-989。按本地登记的 48 条计划状态汇总，41 条通过、4 条未通过、3 条暂缓。
