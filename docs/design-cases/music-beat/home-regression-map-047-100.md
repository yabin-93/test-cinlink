# 首页音乐卡点缺陷回归对照

[用例正文](cases.md#mbeat-047) · [缺陷原始记录](../../defects/MBEAT-home-production-20261217.md) · [测试素材](../../../../音乐踩点测试素材-MBEAT-047-100/素材清单.md)

下表用于安排回归。主验用例复现原问题，对照用例检查相邻场景。编号均指 MBEAT 用例。前端即时反馈、提交后的处理和最终输出分别判定。仅复现了表单现象时，不推断已生成错误视频。

MBEAT-079、080、082、083、085 只按实际处理结果判定。提示是否出现、出现时机和措辞仅作记录。允许在表单或会话中拦截，无效区间不得用于生成。 其中 082 缺起止值的三组均通过。云效编号保留作历史对照。

| 缺陷 | 主验用例 | 对照用例 | 回归重点 |
|---|---|---|---|
| [FWXC-1092](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfb332ac19d399422996a1d857) · [已关闭](../../../reports/mbeat-close-1092-1097-20261217/FWXC-1092-receipt.json) | [079](cases.md#mbeat-079)、[080](cases.md#mbeat-080)、[081](cases.md#mbeat-081)、[085](cases.md#mbeat-085) | [075](cases.md#mbeat-075)、[076](cases.md#mbeat-076)、[087](cases.md#mbeat-087) | 079、080、085 已按新标准通过。核对拦截、换歌后素材和实际使用范围，缺少即时提示不计失败。081 保持原标准。 |
| [FWXC-1093](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95c307fb56575b1c838a65c7b8) | [053](cases.md#mbeat-053) | [054](cases.md#mbeat-054) | 标签、空值、纯空白和恢复有效文字的行为一致。 |
| [FWXC-1094](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92f57ca7e2752045463010871b) | [070](cases.md#mbeat-070)、[071](cases.md#mbeat-071) | [069](cases.md#mbeat-069) | 能找到自定义时长的指定方法。23 秒与整首 23.5 秒分开核对。 [MBEAT-070 实测与截图](../../defects/MBEAT-070-072-production-20261217.md#mbeat-070) |
| [FWXC-1095](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfd39cbb4599fcb6c96f6b62bb) | [050](cases.md#mbeat-050) | [051](cases.md#mbeat-051) | 中文标签能解释开关，切换后起止字段按预期显示。 |
| [FWXC-1096](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=aa0aed4da66e583f99a1ddd01c) | [048](cases.md#mbeat-048) | [047](cases.md#mbeat-047)、[049](cases.md#mbeat-049) | 允许直接替换草稿，无需确认提示。核对附件保留、不重复插入、不自动发送。[048 已按更新后的预期通过](results-retest-048-production-20261217.md)。 |
| [FWXC-1097](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=751a379fba715b4e1aa397c79f) · [已关闭](../../../reports/mbeat-close-1092-1097-20261217/FWXC-1097-receipt.json) | [083](cases.md#mbeat-083) | [067](cases.md#mbeat-067)、[077](cases.md#mbeat-077) | 083 已按新标准通过。核对超出步长的输入是否被拦截或按原值处理，禁止擅自取整。未说明步长不计失败。 |
| [FWXC-1098](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=76e7ff14f162627d18aa0b9732) | [072](cases.md#mbeat-072) | [069](cases.md#mbeat-069)、[073](cases.md#mbeat-073) | 整曲和局部取段同时配置时，用户能确认最终范围。 [MBEAT-072 实测与截图](../../defects/MBEAT-070-072-production-20261217.md#mbeat-072) |
| [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) | [055](cases.md#mbeat-055)、[060](cases.md#mbeat-060)、[061](cases.md#mbeat-061) | [057](cases.md#mbeat-057) | 核对拖入位置、错放和多曲提示。首页无残留，创建后会话收到全部素材。[实测证据](../../defects/MBEAT-055-060-061-production-20261217.md)。 |
