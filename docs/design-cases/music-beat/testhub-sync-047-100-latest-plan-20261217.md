# 首页音乐踩点 MBEAT-047～100 云效同步记录

2026-12-17 14:31（北京时间）已在[重构-2:112-1 · 音乐踩点](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b)新增并核验 54 条功能测试用例。云效编号为 WLAX-1582～1635，逐条对应关系见下表。沿用同目录用例负责人，执行状态采用最新生产测试结果，本次未重新执行。

[用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b) · [测试报告](results-047-100-production-20261217.md) · [缺陷对照](home-regression-map-047-100.md) · [云效回读明细](../../../reports/testhub-mbeat-047-100-20261217/verified.json)

| 范围 | 已通过 | 未通过 | 暂缓 | 待测试 | 合计 |
|---|---:|---:|---:|---:|---:|
| 本批 P0 | 32 | 5 | 0 | 0 | 37 |
| 本批 P1 | 15 | 2 | 0 | 0 | 17 |
| 本批合计 | 47 | 7 | 0 | 0 | 54 |
| 原有 001～046 | 44 | 1 | 1 | 0 | 46 |
| 音乐踩点目录 | 91 | 8 | 1 | 0 | 100 |

已核对标题、前置条件、步骤、预期结果、优先级、功能测试类型和计划状态。原 46 条用例的标题、执行记录标识、状态和关联缺陷数保持不变。

本批 7 条未通过用例均已在用例库与计划执行记录中关联缺陷，共涉及 5 个缺陷。055、060、061 共用 FWXC-1102。072 未澄清即按局部选段生成 15 秒视频，保持未通过并关联 FWXC-1098。048、079、080、082、083、085 按更新后的验收标准记为通过。未给已通过用例新增缺陷关联。

## 逐条核验

| 用例编号 | 云效编号 | 场景 | 优先级 | 计划状态 | 关联缺陷 |
|---|---|---|---|---|---|
| [MBEAT-047](cases.md#mbeat-047) | [WLAX-1582](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/30f50fe9ce2d0ae8eeed565bd4) | 快捷入口只填入模板 | P0 | 已通过 | — |
| [MBEAT-048](cases.md#mbeat-048) | [WLAX-1585](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a49178e24d31f579b80dc5a79d) | 已有草稿时点击音乐卡点 | P0 | 已通过 | — |
| [MBEAT-049](cases.md#mbeat-049) | [WLAX-1583](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c263b2b8a0015d97904e4cbd95) | 通过对话入口完成卡点 | P0 | 已通过 | — |
| [MBEAT-050](cases.md#mbeat-050) | [WLAX-1584](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/efc2bd7f6a454425f6c05ccdcc) | 检查卡片默认值和本地化 | P0 | 未通过 | [FWXC-1095](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfd39cbb4599fcb6c96f6b62bb) |
| [MBEAT-051](cases.md#mbeat-051) | [WLAX-1587](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/4d9bdcc27e4338ff579ff09171) | 折叠设置不丢输入 | P1 | 已通过 | — |
| [MBEAT-052](cases.md#mbeat-052) | [WLAX-1586](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d810bab5a20932d22421dac2e4) | 关闭重开隔离未提交配置 | P1 | 已通过 | — |
| [MBEAT-053](cases.md#mbeat-053) | [WLAX-1588](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0a0debee7e2574dba1f7b99983) | 可选提示词留空创建 | P0 | 未通过 | [FWXC-1093](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95c307fb56575b1c838a65c7b8) |
| [MBEAT-054](cases.md#mbeat-054) | [WLAX-1589](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/19d4e0cb0c2f8952dc8092479e) | 纯空白与有效文字切换 | P1 | 已通过 | — |
| [MBEAT-055](cases.md#mbeat-055) | [WLAX-1590](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c4834c2c6330d72bc0f515aa4a) | 拖入视频、图片与音乐 | P0 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [MBEAT-056](cases.md#mbeat-056) | [WLAX-1591](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/66a0fe547f198982d69e7652a0) | 纯图片按重拍切换 | P0 | 已通过 | — |
| [MBEAT-057](cases.md#mbeat-057) | [WLAX-1594](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a1b4c3019423a35bbe399881cb) | 分批追加与单项移除 | P1 | 已通过 | — |
| [MBEAT-058](cases.md#mbeat-058) | [WLAX-1593](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/81b24edc615be767a77fa9fc0c) | 同一文件重复选择后只移除一项 | P1 | 已通过 | — |
| [MBEAT-059](cases.md#mbeat-059) | [WLAX-1592](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d18ad661448d51fa8500050eda) | 同名视频按内容区分 | P0 | 已通过 | — |
| [MBEAT-060](cases.md#mbeat-060) | [WLAX-1597](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/77b89ef95ff4726e29f629d357) | 文件放错素材槽 | P1 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [MBEAT-061](cases.md#mbeat-061) | [WLAX-1595](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7fb1f6a1df2afcc9c61620fd5d) | 一次拖入两首音乐 | P1 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [MBEAT-062](cases.md#mbeat-062) | [WLAX-1596](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f9c01775d66c3590039027fcd4) | 空音频和损坏音频 | P0 | 已通过 | — |
| [MBEAT-063](cases.md#mbeat-063) | [WLAX-1598](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/267f0d21146c8855d5b21cfd58) | 损坏视频替换后恢复 | P0 | 已通过 | — |
| [MBEAT-064](cases.md#mbeat-064) | [WLAX-1599](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9fad42b363d538edbbd1572ef9) | 清空两槽后提交 | P0 | 已通过 | — |
| [MBEAT-065](cases.md#mbeat-065) | [WLAX-1600](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/06b22f3ccf9ab3eff1f027ddcc) | 默认 Auto 自动定长 | P0 | 已通过 | — |
| [MBEAT-066](cases.md#mbeat-066) | [WLAX-1601](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f253eb2ea81852b70a3101dc32) | 15 秒预设自动选段 | P0 | 已通过 | — |
| [MBEAT-067](cases.md#mbeat-067) | [WLAX-1604](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ae8798fac55212bed84bbe0b0a) | 30 秒手动取段与固定切点 | P0 | 已通过 | — |
| [MBEAT-068](cases.md#mbeat-068) | [WLAX-1602](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/dfd9a71764baa746d2b17d29cd) | 60 秒多视频连续踩点 | P0 | 已通过 | — |
| [MBEAT-069](cases.md#mbeat-069) | [WLAX-1603](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/fa67d521fd9a89835a4e69a692) | Full Track 使用完整非整秒 WAV | P0 | 已通过 | — |
| [MBEAT-070](cases.md#mbeat-070) | [WLAX-1607](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e6495990bbde8266a18c37b334) | Custom 未指定秒数时的引导 | P0 | 未通过 | [FWXC-1094](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92f57ca7e2752045463010871b) |
| [MBEAT-071](cases.md#mbeat-071) | [WLAX-1605](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e27be13aaa7f3e75d18abaf313) | Custom 指定 23 秒 | P0 | 已通过 | — |
| [MBEAT-072](cases.md#mbeat-072) | [WLAX-1606](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/dca811060c8c97fdbbbce4dddc) | 整曲与局部选段并存 | P0 | 未通过 | [FWXC-1098](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=76e7ff14f162627d18aa0b9732) |
| [MBEAT-073](cases.md#mbeat-073) | [WLAX-1610](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7912536988a62fa98622aab17a) | 目标时长与较短区间冲突 | P0 | 已通过 | — |
| [MBEAT-074](cases.md#mbeat-074) | [WLAX-1609](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ff38ee00768df6e59a14cb4cbd) | 预设时长超过整首歌 | P1 | 已通过 | — |
| [MBEAT-075](cases.md#mbeat-075) | [WLAX-1608](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7fc8a4906c373cde32c2421233) | 零秒起点 | P0 | 已通过 | — |
| [MBEAT-076](cases.md#mbeat-076) | [WLAX-1611](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f736483b44cacaed4689155cf4) | 结束恰好等于曲长 | P0 | 已通过 | — |
| [MBEAT-077](cases.md#mbeat-077) | [WLAX-1614](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/81816837c53ba0083e488befb2) | 合法最小步长偏移 | P1 | 已通过 | — |
| [MBEAT-078](cases.md#mbeat-078) | [WLAX-1613](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/491019145482f39b017e9012d3) | 起点或终点为负数 | P1 | 已通过 | — |
| [MBEAT-079](cases.md#mbeat-079) | [WLAX-1612](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/52290c3a87e3a5ebfaa00a32f6) | 零长音乐选段 | P0 | 已通过 | — |
| [MBEAT-080](cases.md#mbeat-080) | [WLAX-1615](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/791080af07822eb51602fb3d4f) | 结束早于开始 | P0 | 已通过 | — |
| [MBEAT-081](cases.md#mbeat-081) | [WLAX-1616](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e2037ad7c03f23b806d731ae82) | 超出文件末尾 | P0 | 已通过 | — |
| [MBEAT-082](cases.md#mbeat-082) | [WLAX-1617](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2fcdef70041e55bbb7c9170106) | 手动选段缺起止值 | P1 | 已通过 | — |
| [MBEAT-083](cases.md#mbeat-083) | [WLAX-1618](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/cce3973c57072c6f0c8f2f1e23) | 毫秒输入与步长校验 | P1 | 已通过 | — |
| [MBEAT-084](cases.md#mbeat-084) | [WLAX-1620](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8ba34e8da9a73c511e9f313fe8) | 自动选段忽略隐藏旧值 | P0 | 已通过 | — |
| [MBEAT-085](cases.md#mbeat-085) | [WLAX-1619](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c451b64d6c2195bd48491afdd7) | 换短曲后原区间整体越界 | P0 | 已通过 | — |
| [MBEAT-086](cases.md#mbeat-086) | [WLAX-1621](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/796f2debbb53e38ce8bdac0922) | 换歌后以最终有效区间生成 | P0 | 已通过 | — |
| [MBEAT-087](cases.md#mbeat-087) | [WLAX-1624](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/4023272088c191b234ad5ea539) | 修正无效区间后恢复创建 | P0 | 已通过 | — |
| [MBEAT-088](cases.md#mbeat-088) | [WLAX-1623](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/37b3a54164817641db4738fff0) | Original 保留单一来源比例 | P0 | 已通过 | — |
| [MBEAT-089](cases.md#mbeat-089) | [WLAX-1622](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a4197f994159ecea5728b4d428) | 横屏与竖屏混剪为竖版 | P0 | 已通过 | — |
| [MBEAT-090](cases.md#mbeat-090) | [WLAX-1625](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/4ff2f783950c9b0031dd65bf4d) | 竖屏原片适配横版 | P0 | 已通过 | — |
| [MBEAT-091](cases.md#mbeat-091) | [WLAX-1627](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a32e3352103025c9bf41c26374) | 方形画布保留圆形与静帧 | P1 | 已通过 | — |
| [MBEAT-092](cases.md#mbeat-092) | [WLAX-1626](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/694880d0afc9b87c7a8fa50c53) | 多次修改画幅采用末次选择 | P1 | 已通过 | — |
| [MBEAT-093](cases.md#mbeat-093) | [WLAX-1630](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/71c54e555223810e9f28c0d85d) | 画幅选项与提示词冲突 | P1 | 已通过 | — |
| [MBEAT-094](cases.md#mbeat-094) | [WLAX-1628](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/473b76a4694f38bdb570416e1b) | 保留人声并降低同期配乐 | P0 | 已通过 | — |
| [MBEAT-095](cases.md#mbeat-095) | [WLAX-1629](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/189e12cbb6c703150204adda58) | 明确用音乐覆盖原声 | P0 | 已通过 | — |
| [MBEAT-096](cases.md#mbeat-096) | [WLAX-1631](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2e12e6c340cac893f7e38a23d1) | 参考音乐节奏但不混入配乐 | P0 | 已通过 | — |
| [MBEAT-097](cases.md#mbeat-097) | [WLAX-1633](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8f4f6e01534551086e9509d049) | 无节拍的静音 WAV | P1 | 已通过 | — |
| [MBEAT-098](cases.md#mbeat-098) | [WLAX-1634](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/900bbc270eec1850d78a1232ce) | 提示词片长与预设时长冲突 | P1 | 已通过 | — |
| [MBEAT-099](cases.md#mbeat-099) | [WLAX-1632](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e7f4d056267dc6adc5eb8114d2) | 创建处理中防止重复提交 | P0 | 已通过 | — |
| [MBEAT-100](cases.md#mbeat-100) | [WLAX-1635](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/4de4ab26d8982dec177437f4fe) | 重开后移动切点再导出 | P0 | 已通过 | — |
