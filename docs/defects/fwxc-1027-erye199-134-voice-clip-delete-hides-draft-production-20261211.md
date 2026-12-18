# FWXC-1027 删除首句译声后首句配音文案消失

2026-12-11 在 CinLink 生产环境复现。云效状态为「🤔AI提缺陷」。缺陷正文已包含复现步骤及用例入口，6 张截图已上传、嵌入并回读验证。 [云效缺陷 FWXC-1027](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=67a06589ccf399cc44e0ef3add) · [测试用例 WLAX-1099](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=0e23089c7bf83ad562dcbecd12)

测试计划「重构-2:112-1」的 WLAX-1099 执行记录已关联 FWXC-1027，云效官方接口回读确认关联缺陷数为 1，执行结果为「未通过」。 [云效关联回执](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211/testhub-association-verified.json)

1. 打开 F20 译文或双语配音工程，展开「配音」面板。
2. 在时间轴「配音」轨单独选中首句译声，按 Delete。
3. 确认首条字幕仍在，配音面板从第 2 句开始显示。
4. 撤销恢复后重做删除，保存并重开工程，核对首句文案是否仍可访问。

译文和双语均复现。删除该句声音后，首句文案同时从配音面板消失，重开仍缺失。预期该句文案继续在配音面板显示并可编辑。 [生产复测报告](../cases/requirements/ERYE-199/results-134-rerun-production-20261211.md)

| 模式 | 删除前 | 删除后 | 保存重开 |
| --- | --- | --- | --- |
| 译文 | [首句译声与文案](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X1-before.png) | [首句文案消失](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X1-after-delete.png) | [首句文案仍缺失](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X1-after-reopen.png) |
| 双语 | [首句译声与文案](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X2-before.png) | [首句文案消失](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X2-after-delete.png) | [首句文案仍缺失](../../reports/yunxiao/ERYE199-134-VOICE-CLIP-DELETE-HIDES-DRAFT-20261211-input/134-X2-after-reopen.png) |
