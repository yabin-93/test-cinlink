# ERYE199-141 生产环境第二轮复测

2026-12-14 在 CinLink 生产 Web 的复测项目中新建两个测试会话，按云效「重构-2:112-1」的 ERYE199-141（WLAX-1105）执行。未通过，2 个通过、2 个未通过、0 个阻塞、0 个待执行。 [云效计划用例](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6a6948d8fb948d5e2815239c59&openWorkitemIdentifier=e0a4db3febfcbbd7b75a3b983b) · [生产项目](https://app.cinlink.ai/?project_id=3a67e72d-78d2-4e09-b21f-22eb97b62ffc)

基线为 20 秒英语视频及关联原生 BGM。将独立音频 D 放在 6～18 秒，4 秒无声视频 Q、独立音频 N 分别放在各自目标轨 8～12 秒。每次从 0 秒的关联视频或 BGM 主体拖到目标轨 8 秒，按实际源文件、片段范围、轨道身份和关联对象核验，两个方向之间撤销复位。

| 配音模式 | 拖动对象 | 结果 | 实测 | 撤销重做和重开 | 证据 |
|---|---|---|---|---|---|
| 译文 X1 | 视频 | 未通过 | 视频 8～28 秒、BGM 8～28 秒，关联保持，视频未进入新增同类型轨，固定片段被挪出目标原轨，其余音画及字幕片段保持 | 撤销、重做、重开一致 | [拖拽后](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/video-after.png) · [重开](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/video-reopened.png) · [撤销](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/video-undo.png) · [重做](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/video-redo.png) · [核验数据](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/video-verified.json) |
| 译文 X1 | BGM | 通过 | 视频 8～28 秒、BGM 8～28 秒，关联保持，BGM进入新增同类型轨，固定片段保持原轨和范围，其余音画及字幕片段保持 | 撤销、重做、重开一致 | [拖拽后](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/bgm-after.png) · [重开](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/bgm-reopened.png) · [撤销](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/bgm-undo.png) · [重做](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/bgm-redo.png) · [核验数据](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/bgm-verified.json) |
| 双语 X2 | 视频 | 未通过 | 视频 8～28 秒、BGM 8～28 秒，关联保持，视频未进入新增同类型轨，固定片段被挪出目标原轨，其余音画及字幕片段保持 | 撤销、重做、重开一致 | [拖拽后](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/video-after.png) · [重开](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/video-reopened.png) · [撤销](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/video-undo.png) · [重做](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/video-redo.png) · [核验数据](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/video-verified.json) |
| 双语 X2 | BGM | 通过 | 视频 8～28 秒、BGM 8～28 秒，关联保持，BGM进入新增同类型轨，固定片段保持原轨和范围，其余音画及字幕片段保持 | 撤销、重做、重开一致 | [拖拽后](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/bgm-after.png) · [重开](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/bgm-reopened.png) · [撤销](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/bgm-undo.png) · [重做](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/bgm-redo.png) · [核验数据](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/bgm-verified.json) |

[译文 X1会话](https://app.cinlink.ai/c/c4193687-d282-4074-87fa-839910356560) · [操作前截图](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/starting-positions.png) · [工程准备记录](../../../../reports/erye199-141-production-20261214-r2/x1-preparation.json) · [译文字幕预览](../../../../reports/erye199-141-production-20261214-r2/evidence/x1/translated-caption-preview.png)

[双语 X2会话](https://app.cinlink.ai/c/4c798100-ba10-4888-8e12-3c16e48dda39) · [操作前截图](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/starting-positions.png) · [工程准备记录](../../../../reports/erye199-141-production-20261214-r2/x2-preparation.json) · [译文字幕预览](../../../../reports/erye199-141-production-20261214-r2/evidence/x2/translated-caption-preview.png)

双语会话首次提示未找到视频，已在同一会话补传同一原片。 [补槽截图](../../../../reports/erye199-141-production-20261214-r2/evidence/x2-slot.png) · [补传截图](../../../../reports/erye199-141-production-20261214-r2/evidence/x2-slot-answer.png)

云效计划回读状态为「未通过」。 [计划回读](../../../../reports/erye199-141-production-20261214-r2/plan-after.json)
