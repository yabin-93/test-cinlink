# ERYE237-020 六类形状改色生产复测

2026-12-01 20:49（北京时间），**未通过**。在 Ego Lite 有头浏览器的独立生产会话，用已保存的 ACME 原图及同一测试草稿复测。固定自动化登记为 `PLAN`。[现行用例](cases.md#erye237-020) · [生产复测会话](https://app.cinlink.ai/c/ce513db4-c88e-4217-bf6d-fcd74980f81c)

六类图形均以红色、8 源像素创建，收起并重开后均保留。重开截图显示六形齐全，第一轮改色前的六个稳定区域像素校验值与收起前一致。逐一确认目标选框后，再设置该行颜色。[重开截图](../../../../reports/erye237-020-ego-prod-20261201/reopened.png) · [画布及逐项读数](../../../../reports/erye237-020-ego-prod-20261201/result.json)

| 选中图形 | 设置颜色 | 已选图形实际颜色 | 新样笔颜色 |
| --- | --- | --- | --- |
| 直线 | `#0000FF` | 红色 | `#0000FF` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-1-default-stroke.png) |
| 箭头 | `#00FF00` | 红色 | `#00FF00` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-2-default-stroke.png) |
| 矩形 | `#800080` | 红色 | `#800080` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-3-default-stroke.png) |
| 圆形 | `#FFA500` | 红色 | `#FFA500` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-4-default-stroke.png) |
| 三角形 | `#00FFFF` | 红色 | `#00FFFF` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-5-default-stroke.png) |
| 星形 | `#FF69B4` | 红色 | `#FF69B4` [截图](../../../../reports/erye237-020-ego-prod-20261201/row-6-default-stroke.png) |

六次均未找到「应用到所选内容」入口。颜色设置对随后绘制的新笔迹生效，已选图形和其余图形的像素保持。用例中的已选图形改色未通过，改色后的撤销与重做分支未触发。每次新样笔撤销后均恢复原六形，放弃测试草稿后原图 V1 和产物列表均通过回读。[所选直线与颜色面板](../../../../reports/erye237-020-ego-prod-20261201/row-1-color-panel.png) · [复位后的原图](../../../../reports/erye237-020-ego-prod-20261201/restored-source.png)
