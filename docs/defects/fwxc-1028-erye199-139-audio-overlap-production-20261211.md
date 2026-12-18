# FWXC-1028 独立音频重叠拖放后目标轨的原片段换轨

2026-12-11 生产复测未通过。云效缺陷状态为「🤔AI提缺陷」。已在测试计划「重构-2:112-1」正式关联 WLAX-1103，并回读确认该用例关联缺陷数为 1。缺陷正文及 4 张截图均已回读核验。 [云效缺陷 FWXC-1028](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=564dfd4d672b1c0ca876069c2a) · [测试用例 WLAX-1103](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=ac1ec53d2bfb74256ddd17cf3d)

在双语翻译配音工程中，N1 的 2–6 秒片段和 N2 的 8–12 秒片段位于同一轨，K 位于另一轨的 14–18 秒。单独抓住 K，将片段左边沿拖到 N1 所在轨的 4 秒处。K 到达 4–8 秒并占用目标原轨，N1 和 N2 一起移到新轨。K 原轨移除，音频轨仍为 6 条。重做后保存重开仍保留该落轨结果。 [生产复测报告](../cases/requirements/ERYE-199/results-139-rerun-production-20261211.md)

预期 K 放在新增音轨，N1 和 N2 留在原轨。

- 拖放前，N1 在 2–6 秒、N2 在同轨 8–12 秒，K 在另一音轨的 14–18 秒。 [截图](../../reports/yunxiao/ERYE199-139-AUDIO-OVERLAP-DISPLACES-TARGET-TRACK-20261211-input/139-before.png)
- 释放后，K 落在 4–8 秒并进入目标原轨。N1 与 N2 一起被移到下方新轨。 [截图](../../reports/yunxiao/ERYE199-139-AUDIO-OVERLAP-DISPLACES-TARGET-TRACK-20261211-input/139-after-drop.png)
- 一次撤销后，N1、N2 和 K 的时间与所属轨道恢复。 [截图](../../reports/yunxiao/ERYE199-139-AUDIO-OVERLAP-DISPLACES-TARGET-TRACK-20261211-input/139-after-undo.png)
- 重做、保存重开后，K 仍位于目标原轨的 4–8 秒，N1 和 N2 位于新增音轨。 [截图](../../reports/yunxiao/ERYE199-139-AUDIO-OVERLAP-DISPLACES-TARGET-TRACK-20261211-input/139-after-reopen.png)
