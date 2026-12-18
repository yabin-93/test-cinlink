# ERYE199-134 生产复测

2026-12-11 在 CinLink 生产环境的译文和双语配音工程执行 8 个变体，**6 通过、2 未通过**。两次未通过均来自同一个行为，删除首句译声后「配音」面板同时缺失该句文案。 [用例定义](cases.md#erye199-134) · [结构化结果](execution-status-134-rerun-production-20261211.json) · [云效用例 WLAX-1099](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=0e23089c7bf83ad562dcbecd12)

## 逐项结果

| 单独删除的目标 | X1 译文 | X2 双语 | 核验结果 |
| --- | --- | --- | --- |
| 首条字幕 | 通过 | 通过 | 删除后字幕 5→4，撤销 4→5，重做及重开保持 4。配音和其他音轨保持。 |
| 首句译声 | 未通过 | 未通过 | 目标声音移除，首条字幕仍在，旁句和其他轨保持。首句文案也从配音面板消失，重开仍缺失。 |
| 独立原声 | 通过 | 通过 | 只有原声片段删除，视频/关联 BGM、字幕、译声和独立音频保留。 |
| 独立音频 | 通过 | 通过 | 只删除 6–18 秒的目标，同源的 18–30 秒片段留在原位。 |

每次从恢复后的六轨基线开始，仅选中一个目标并按 Delete。8 组的时间轴撤销、重做、重开和源素材库核验均符合预期。上一轮译文工程重做后字幕轨仍显示 5 条的现象本轮未复现。两套工程最终都已撤销测试编辑并回读确认。

## 失败复现

1. 打开六轨译文或双语工程，展开「配音」面板，确认首句文案和时间轴上对应的首句译声均存在。
2. 单独选中时间轴上的首句译声片段并按 Delete。
3. 比较「配音」面板与字幕轨。时间轴译声从 5 段变为 4 段，首条字幕还在，配音面板从第 2 句开始显示。
4. 撤销恢复、再重做删除，保存重开。确认首句文案仍未出现在配音面板。

用例预期删除该句声音后仍可查看和编辑该句配音文案。此轮观察的是配音面板中的文案可见性。F20 原片及源库中的文稿文件仍可见。

| 模式 | 删除前 | 删除后 | 保存重开 |
| --- | --- | --- | --- |
| 译文 | [首句文案和译声](../../../../reports/erye199-134-rerun-production-20261211/X1/T-before-editor.png) | [面板从第 2 句开始](../../../../reports/erye199-134-rerun-production-20261211/X1/T-draft-after-delete-editor.png) | [首句文案仍缺失](../../../../reports/erye199-134-rerun-production-20261211/X1/T-draft-saved-editor.png) |
| 双语 | [首句文案和译声](../../../../reports/erye199-134-rerun-production-20261211/X2/T-before-editor.png) | [面板从第 2 句开始](../../../../reports/erye199-134-rerun-production-20261211/X2/T-draft-after-delete-editor.png) | [首句文案仍缺失](../../../../reports/erye199-134-rerun-production-20261211/X2/T-draft-saved-editor.png) |

8 个变体的预览均能推进，12 段预览混音录音已解码并检出音频信号。工程原声预设音量为 0，原声分支核对片段删除和其他声音的混音预览，原声保留分支核对原片段、范围和音量。 [音频核验数据](../../../../reports/erye199-134-rerun-production-20261211/preview-verification.json) · [译文工程](https://app.cinlink.ai/c/e2df067b-90b2-43b0-b194-2d502f652f52) · [双语工程](https://app.cinlink.ai/c/bc320e50-e45b-45a2-a581-75b87d85fe84)
