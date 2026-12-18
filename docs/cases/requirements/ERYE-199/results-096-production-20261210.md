# ERYE199-096 · 独立原声右移 1 秒

2026-12-10，生产正常路径复测 **通过，4/4 个变体通过**，片尾精度补测 **1/1 通过**。在两个新测试会话分别用 20 秒英语原片生成译文配音和双语配音工程。确认原声独立存在、BGM 与视频关联后，从原声片段主体发起右移。基础场景完成后恢复原工程，再加入 12 秒独立音频 D。 [译文测试会话](https://app.cinlink.ai/c/5be46961-ad35-44a7-8bf8-3785031d8ea2) · [双语测试会话](https://app.cinlink.ai/c/374cbb70-9889-484a-aa70-2d07147e58c1)

| 场景 | 结果 | 原声时间线 | 独立音频 D | 证据 |
|---|---|---|---|---|
| 译文配音 | 通过 | 0.00～20.00 秒 → 1.00～21.00 秒 | — | [移动后](../../../../reports/erye199-096-production-20261210/T1/source-move-after.png) · [重开](../../../../reports/erye199-096-production-20261210/T1/source-move-reopened.png) |
| 双语配音 | 通过 | 0.00～20.00 秒 → 1.00～21.00 秒 | — | [移动后](../../../../reports/erye199-096-production-20261210/T2/source-move-after.png) · [重开](../../../../reports/erye199-096-production-20261210/T2/source-move-reopened.png) |
| 译文配音＋独立音频 | 通过 | 0.00～20.00 秒 → 1.00～21.00 秒 | 6.00～18.00 秒，保持原位 | [移动后](../../../../reports/erye199-096-production-20261210/X1/source-move-after.png) · [重开](../../../../reports/erye199-096-production-20261210/X1/source-move-reopened.png) |
| 双语配音＋独立音频 | 通过 | 0.00～20.00 秒 → 1.00～21.00 秒 | 6.00～18.00 秒，保持原位 | [移动后](../../../../reports/erye199-096-production-20261210/X2/source-move-after.png) · [重开](../../../../reports/erye199-096-production-20261210/X2/source-move-reopened.png) |

四组原声均从 0～20 秒移至 1～21 秒，片段身份、20 秒时长及原有音量和静音状态保持。视频和 BGM 仍在 0～20 秒，字幕、配音以及 6～18 秒的独立音频没有随动。所有场景的撤销、重做、刷新重开均与预期一致。

在两个含独立音频的场景中，临时调高原声并静音其他音轨，抽查移位后 7～9 秒的原声。两份录音均能与源片 6～8 秒内的片段波形匹配，随后还原原声至 0% 并复核其他音轨状态。 [X1 试听](../../../../reports/erye199-096-production-20261210/X1/original-voice-preview-7-to-9s.webm) · [X2 试听](../../../../reports/erye199-096-production-20261210/X2/original-voice-preview-7-to-9s.webm) · [录音与源片波形核验](../../../../reports/erye199-096-production-20261210/audio-preview-verification.json)

## 片尾移动精度补测

上轮记录为 19.380 秒移至 20.333 秒，目标为 20.380 秒。本轮在译文含 D 的工程中准备起点为 19.380 秒的原声片尾片段，右移后页面显示 **20.370 秒**，与目标相差 **0.010 秒**，在 30 fps 下的一帧容差内。其他轨保持，补测操作已撤销。 [移动后截图](../../../../reports/erye199-096-production-20261210/X1/late-original-move-after.png) · [实测时码](../../../../reports/erye199-096-production-20261210/X1/late-original-verdict.json)

本轮以生产 Ego Browser 执行，本地 ERYE-199 台账更新为 **121 通过、20 未通过**。固定自动化登记仍为 PLAN，云效「重构-2:112-1」中的 WLAX-1062 已从未通过更新为通过，并已回读。 [云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59) [执行状态](execution-status-096-production-20261210.json)
