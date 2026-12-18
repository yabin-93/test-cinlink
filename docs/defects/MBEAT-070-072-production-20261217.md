# 首页自动卡点目标时长缺陷补充记录

2026-12-17 · CinLink 中文生产环境。两条 P0 用例均未通过。原缺陷已覆盖相同的表单问题，本次将提交后的实测结果写入对应评论，未新建重复缺陷。已核对两条评论、3 张内嵌截图和 2 份脱敏记录。原正文保留，状态均为「待确认」。

## MBEAT-070

[FWXC-1094](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92f57ca7e2752045463010871b)

Custom 缺少秒数入口和填写指引。提交后会话询问具体秒数或范围，澄清分支通过。未回复追问，无成片可评分。

[实测会话](https://app.cinlink.ai/c/551c4473-b3e7-469b-89b1-e429de64a1a1) · 评论 25140317 · [提交回执](../../reports/mbeat-070-072-defects-20261217/070/receipt.json)

- [图 1　选择 Custom 后无填写秒数的入口或指引，创建按钮可用。](../../reports/mbeat-070-072-defects-20261217/070/MBEAT-070-PROD-20261217-form.png)
- [脱敏执行记录](../../reports/mbeat-070-072-defects-20261217/070/MBEAT-070-PROD-20261217-evidence.json)

## MBEAT-072

[FWXC-1098](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=76e7ff14f162627d18aa0b9732)

切换 Full Track 后仍保留手动 5–20 秒，页面与会话都未说明最终范围。导出 1920×1080、15 秒视频，实测使用 W30.wav 的第 5–20 秒。编辑器轨道与成片一致，重开无变化。评分 7/10。

[实测会话](https://app.cinlink.ai/c/3717796f-78b3-4ced-8786-847522ab9e31) · 评论 25140703 · [提交回执](../../reports/mbeat-070-072-defects-20261217/072/receipt.json)

- [图 1　切换前选择 15s，音乐手动选段为 5–20 秒。](../../reports/mbeat-070-072-defects-20261217/072/MBEAT-072-PROD-20261217-before.png)
- [图 2　切换到 Full Track 后仍显示 5–20 秒，未说明生效范围。](../../reports/mbeat-070-072-defects-20261217/072/MBEAT-072-PROD-20261217-form.png)
- [脱敏执行记录](../../reports/mbeat-070-072-defects-20261217/072/MBEAT-072-PROD-20261217-evidence.json)
