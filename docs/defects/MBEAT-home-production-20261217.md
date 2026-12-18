# 首页音乐卡点与自动卡点缺陷记录

2026-12-17 · cinlink-WEB · 生产环境 · 迭代「12/16-11：40」 · 负责人 陈圣融

[原始分析](../design-cases/music-beat/home-music-beat-analysis-20261217.md) · [逐单核验清单](../../reports/mbeat-home-analysis-20261217/defects/verified.json)

8 项发现合并为 7 条缺陷，提交时云效状态均为「🤔AI提缺陷」。标题、正文、项目字段、13 张嵌图和 1 份字段校验记录均已回读核验。序号沿用本次分析的问题清单，与 MBEAT 用例编号无关。

2026-12-17 按更新后的验收标准，提示缺失不计为缺陷，已将 [FWXC-1092](../../reports/mbeat-close-1092-1097-20261217/FWXC-1092-receipt.json) 和 [FWXC-1097](../../reports/mbeat-close-1092-1097-20261217/FWXC-1097-receipt.json) 从「待确认」改为「已关闭」并回读核实。MBEAT-072 仍未通过，对应的 FWXC-1098 保持「待确认」。

| 发现 | 云效缺陷 | 优先级 | 严重程度 | 复现现象 | 核验 |
|---|---|---|---|---|---|
| 04、05 | [FWXC-1092](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfb332ac19d399422996a1d857) | 高 | 3-一般 | 【首页自动卡点】换短曲后保留越界选段，起止相同或倒置也没有即时提示 | [4 张截图](../../reports/mbeat-home-analysis-20261217/defects/04-05/defect-sync.json) |
| 01 | [FWXC-1093](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95c307fb56575b1c838a65c7b8) | 中 | 3-一般 | 【首页自动卡点】提示词标为可选，素材齐全时清空文字却无法创建 | [2 张截图](../../reports/mbeat-home-analysis-20261217/defects/01/defect-sync.json) |
| 02 | [FWXC-1094](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92f57ca7e2752045463010871b) | 中 | 3-一般 | 【首页自动卡点】目标时长选择 Custom 后没有填写秒数的入口或指引 | [1 张截图](../../reports/mbeat-home-analysis-20261217/defects/02/defect-sync.json) |
| 03 | [FWXC-1095](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfd39cbb4599fcb6c96f6b62bb) | 低 | 4-轻微 | 【首页自动卡点】手动选段开关在中文界面显示为「音乐 汽车」 | [2 张截图](../../reports/mbeat-home-analysis-20261217/defects/03/defect-sync.json) |
| 06 | [FWXC-1096](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=aa0aed4da66e583f99a1ddd01c) | 中 | 3-一般 | 【首页音乐卡点】点击快捷按钮直接覆盖输入框中未发送的剪辑要求 | [2 张截图](../../reports/mbeat-home-analysis-20261217/defects/06/defect-sync.json) |
| 07 | [FWXC-1097](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=751a379fba715b4e1aa397c79f) | 中 | 3-一般 | 【首页自动卡点】音乐区间未说明 0.1 秒步长，输入毫秒级起止时间被判无效 | [1 张截图](../../reports/mbeat-home-analysis-20261217/defects/07/defect-sync.json) |
| 08 | [FWXC-1098](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=76e7ff14f162627d18aa0b9732) | 中 | 3-一般 | 【首页自动卡点】选择 Full Track 后仍保留手动选段，未说明生效范围 | [1 张截图](../../reports/mbeat-home-analysis-20261217/defects/08/defect-sync.json) |

## 复现和回归边界

- 04、05 合并跟踪手动区间校验。365.69 秒的原曲选取 240–270 秒，换成约 201.46 秒的短曲后，区间仍保留。另核对了 165–135 秒和 135–135 秒，均未出现即时提示。
- 07 按步长说明缺失提报，是否要求支持毫秒输入仍需产品确认。08 按 Full Track 与手动取段同时存在时未说明生效范围提报。
- 本次仅检查生产首页和创建前的表单，未发送提示词、未生成成片，未验证提交后拦截、成片或时间轴。未修改测试计划、既有用例状态或历史缺陷。

## 截图清单

- FWXC-1092　[图 1　长曲的 240–270 秒可用。](../../reports/mbeat-home-analysis-20261217/defects/04-05/MBEAT-HOME-04-05-PROD-20261217-1.png) · [图 2　换成约 201 秒的短曲后仍显示 240–270 秒。](../../reports/mbeat-home-analysis-20261217/defects/04-05/MBEAT-HOME-04-05-PROD-20261217-2.png) · [图 3　起点 165 秒晚于终点 135 秒。](../../reports/mbeat-home-analysis-20261217/defects/04-05/MBEAT-HOME-04-05-PROD-20261217-3.png) · [图 4　起止均为 135 秒，创建按钮仍可用。](../../reports/mbeat-home-analysis-20261217/defects/04-05/MBEAT-HOME-04-05-PROD-20261217-4.png)

- FWXC-1093　[图 1　默认文字存在，创建按钮可用。](../../reports/mbeat-home-analysis-20261217/defects/01/MBEAT-HOME-01-PROD-20261217-1.png) · [图 2　清空可选文字后，创建按钮禁用。](../../reports/mbeat-home-analysis-20261217/defects/01/MBEAT-HOME-01-PROD-20261217-2.png)

- FWXC-1094　[图 1　目标时长为 Custom，下方未显示时长数值输入或说明。](../../reports/mbeat-home-analysis-20261217/defects/02/MBEAT-HOME-02-PROD-20261217-1.png)

- FWXC-1095　[图 1　默认勾选状态显示「音乐 汽车」。](../../reports/mbeat-home-analysis-20261217/defects/03/MBEAT-HOME-03-PROD-20261217-1.png) · [图 2　取消勾选后出现起止秒数。](../../reports/mbeat-home-analysis-20261217/defects/03/MBEAT-HOME-03-PROD-20261217-2.png)

- FWXC-1096　[图 1　点击前已有保留原声的要求。](../../reports/mbeat-home-analysis-20261217/defects/06/MBEAT-HOME-06-PROD-20261217-1.png) · [图 2　点击后仅剩快捷模板。](../../reports/mbeat-home-analysis-20261217/defects/06/MBEAT-HOME-06-PROD-20261217-2.png)

- FWXC-1097　[图 1　开始和结束字段保留三位小数，未提示步长。](../../reports/mbeat-home-analysis-20261217/defects/07/MBEAT-HOME-07-PROD-20261217-1.png)

- FWXC-1098　[图 1　Full Track 与手动 135–165 秒区间同时显示。](../../reports/mbeat-home-analysis-20261217/defects/08/MBEAT-HOME-08-PROD-20261217-1.png)
