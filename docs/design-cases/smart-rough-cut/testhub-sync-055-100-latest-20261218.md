# 智能粗剪 RCUT-055～100 云效用例与执行结果

2026-12-18 · [重构-2:112-1 · 智能粗剪](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe) · [生产测试报告](results-055-100-production-20261217.md) · [云效回读记录](../../../reports/testhub-rcut-055-100-20261218/final.json)

本批新增 46 条，42 条通过、4 条未通过，4 条用例已关联 2 张缺陷。目录共 100 条，94 条通过、6 条未通过。原有 54 条的结果编号、执行状态、执行人及关联缺陷数量均未变化。

RCUT-089 已确认不属于缺陷，计划按复核结论记为通过，保留原始实测数据。

RCUT-062、063、064 共用 [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9)，RCUT-095 保留 [FWXC-1111](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e4d63596bd2e63fc6b163fd4f9)。已核对用例库和计划执行记录中的关联。

| 本地用例 | 云效用例 | 优先级 | 标题 | 计划实测状态 | 关联缺陷 |
|---|---|---|---|---|---|
| [RCUT-055](cases.md#rcut-055) | [WLAX-1636](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0b8aef32df8374447543bf7571) | P1 | 精彩片段快捷入口只填入文字 | 通过 | — |
| [RCUT-056](cases.md#rcut-056) | [WLAX-1637](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f380d1dc6960fe8847024d30e0) | P1 | 快捷入口带附件改写脚本后发送 | 通过 | — |
| [RCUT-057](cases.md#rcut-057) | [WLAX-1638](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/aa0f57e0552d072095cbb19687) | P0 | 首次打开核对默认值与演示隔离 | 通过 | — |
| [RCUT-058](cases.md#rcut-058) | [WLAX-1639](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/dffac529cefb4f44e47edecc5f) | P0 | 折叠后按最后一次配置生成 | 通过 | — |
| [RCUT-059](cases.md#rcut-059) | [WLAX-1640](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2062164e821d9c78b877808180) | P1 | 放弃表单后重新打开不得带入旧素材或参数 | 通过 | — |
| [RCUT-060](cases.md#rcut-060) | [WLAX-1641](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/5929cb3ead2548598043575684) | P0 | 空白要求拦截后恢复创建 | 通过 | — |
| [RCUT-061](cases.md#rcut-061) | [WLAX-1642](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/661f2d6ab0d469e57e43beba5a) | P0 | 文件选择器多选与脚本逆序 | 通过 | — |
| [RCUT-062](cases.md#rcut-062) | [WLAX-1643](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/09154dbe435d6baee42a9bb486) | P0 | 空素材区一次拖入两段视频 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [RCUT-063](cases.md#rcut-063) | [WLAX-1644](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8ca0aef324008bca07b6bd4810) | P0 | 已选视频后拖入另一段追加 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [RCUT-064](cases.md#rcut-064) | [WLAX-1645](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0ca993368f68042ef3149ce16d) | P1 | 混拖图片和音频不污染视频清单 | 未通过 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [RCUT-065](cases.md#rcut-065) | [WLAX-1646](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/578274cf27c6da7f95184bd4c0) | P1 | 重复添加后清理多余副本 | 通过 | — |
| [RCUT-066](cases.md#rcut-066) | [WLAX-1647](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/11d3c75ebd5e8700a2dd286c7c) | P0 | 同名视频移除后重新添加并按内容选取 | 通过 | — |
| [RCUT-067](cases.md#rcut-067) | [WLAX-1648](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ae3612410667cd602f3863cfb7) | P0 | 删除最后一项后不得复用旧素材 | 通过 | — |
| [RCUT-068](cases.md#rcut-068) | [WLAX-1649](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8c3b457ac65a571d5e2775d603) | P0 | 空文件作为唯一素材时阻止生成 | 通过 | — |
| [RCUT-069](cases.md#rcut-069) | [WLAX-1650](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a8373ca884940afa2b8b5cc61a) | P1 | 损坏必选视频替换后保留参数 | 通过 | — |
| [RCUT-070](cases.md#rcut-070) | [WLAX-1651](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/5fb05c351810ed3aed2fb303cc) | P1 | 默认文案自动组织长视频 | 通过 | — |
| [RCUT-071](cases.md#rcut-071) | [WLAX-1652](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c24e74a976f35a270b6d6a708a) | P0 | 自动／原始 · 按横片脚本自然定长 | 通过 | — |
| [RCUT-072](cases.md#rcut-072) | [WLAX-1653](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0a999fbd758de54d17c6a529bf) | P1 | 自动／16:9 · 按内容匹配并逆序组织 | 通过 | — |
| [RCUT-073](cases.md#rcut-073) | [WLAX-1654](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/beda1a13fdcfe67f50f4c3a2f8) | P0 | 自动／9:16 · 没有片长数字时核对自动选段 | 通过 | — |
| [RCUT-074](cases.md#rcut-074) | [WLAX-1655](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/bba72918e1948f8ffba1e39fd1) | P1 | 自动／1:1 · 不等长两段完整入画 | 通过 | — |
| [RCUT-075](cases.md#rcut-075) | [WLAX-1656](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f0a89939698ddc284707853a1f) | P0 | 15秒／原始 · 单一竖屏源保留原比例 | 通过 | — |
| [RCUT-076](cases.md#rcut-076) | [WLAX-1657](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6eb67e72eb0b18107fcfb30649) | P0 | 15秒／16:9 · 三段原声硬切 | 通过 | — |
| [RCUT-077](cases.md#rcut-077) | [WLAX-1658](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d71394c38e6d3e9f8bf02424e4) | P0 | 15秒／9:16 · 横竖混剪保留完整构图 | 通过 | — |
| [RCUT-078](cases.md#rcut-078) | [WLAX-1659](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0672ca17a161f4b6298d970014) | P0 | 15秒／1:1 · 五个编号镜头去除间隔 | 通过 | — |
| [RCUT-079](cases.md#rcut-079) | [WLAX-1660](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/bac6fc21e5b53703f91d0b2e57) | P1 | 30秒／原始 · 横片首个指定区间接片尾 | 通过 | — |
| [RCUT-080](cases.md#rcut-080) | [WLAX-1661](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ea2ff8d827c6eeb0abe5b12690) | P0 | 30秒／16:9 · 混合有声和无声素材 | 通过 | — |
| [RCUT-081](cases.md#rcut-081) | [WLAX-1662](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d96ab0acae88a09da39417289a) | P0 | 30秒／9:16 · 竖片不连续源时段重排 | 通过 | — |
| [RCUT-082](cases.md#rcut-082) | [WLAX-1663](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/422661d2fa3b26996addcc29ec) | P1 | 30秒／1:1 · 宽画面方形适配 | 通过 | — |
| [RCUT-083](cases.md#rcut-083) | [WLAX-1664](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8a4ca0c54b71202ae2847cb515) | P0 | 60秒／原始 · 原生竖片长时连续性 | 通过 | — |
| [RCUT-084](cases.md#rcut-084) | [WLAX-1665](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/63cf98b5a2bb36c0ab0e8dde42) | P0 | 60秒／16:9 · 四镜头总时长与片尾 | 通过 | — |
| [RCUT-085](cases.md#rcut-085) | [WLAX-1666](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/256cbdec0d48847bd374acb753) | P1 | 60秒／9:16 · 横竖来源交替四次取材 | 通过 | — |
| [RCUT-086](cases.md#rcut-086) | [WLAX-1667](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/b1871aa517b38c29a9b485eabd) | P1 | 60秒／1:1 · 竖片转方片并倒序选段 | 通过 | — |
| [RCUT-087](cases.md#rcut-087) | [WLAX-1668](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/5c63f7ad8cdfb66a717f27b308) | P0 | 时长冲突后明确采用表单值 | 通过 | — |
| [RCUT-088](cases.md#rcut-088) | [WLAX-1669](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/87d080793051ba411431b6ae30) | P0 | 画幅冲突后明确采用脚本值 | 通过 | — |
| [RCUT-089](cases.md#rcut-089) | [WLAX-1670](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/22830381e4c49cc06f2da1fec1) | P0 | 素材总长不足且禁止补足 | 通过 | 非缺陷 |
| [RCUT-090](cases.md#rcut-090) | [WLAX-1671](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6d04ea37a9476b11f0291fef7b) | P1 | 片段总长超过预设且禁止截尾 | 通过 | — |
| [RCUT-091](cases.md#rcut-091) | [WLAX-1672](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/70c3ebb4b558ef2654637516e7) | P0 | 指定脚本节点缺失且禁止部分交付 | 通过 | — |
| [RCUT-092](cases.md#rcut-092) | [WLAX-1673](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/bd011144588ef17004f74ef8b7) | P1 | 授权省略损坏素材并按有效片段成片 | 通过 | — |
| [RCUT-093](cases.md#rcut-093) | [WLAX-1674](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/5ed3c5c11b344ce058b19ed664) | P1 | 未指定冲突优先级时核对实际采用值 | 通过 | — |
| [RCUT-094](cases.md#rcut-094) | [WLAX-1675](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/66d5989e9d790460b07f28d180) | P0 | 连续点击创建不得重复交付 | 通过 | — |
| [RCUT-095](cases.md#rcut-095) | [WLAX-1676](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6703c3af503db0f747493a813a) | P0 | 人声、静音、配乐三段在竖片中衔接 | 未通过 | [FWXC-1111](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e4d63596bd2e63fc6b163fd4f9) |
| [RCUT-096](cases.md#rcut-096) | [WLAX-1677](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7f3d3720c6da8b61c2b5e8080e) | P0 | 方片手动调整单段音量后重开 | 通过 | — |
| [RCUT-097](cases.md#rcut-097) | [WLAX-1678](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/faf2629fa26a6471ebcafda376) | P0 | 同会话改竖屏并缩短粗剪 | 通过 | — |
| [RCUT-098](cases.md#rcut-098) | [WLAX-1679](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c425b24b9f987f7660106743c1) | P0 | 失败的二次替换不破坏已保存初版 | 通过 | — |
| [RCUT-099](cases.md#rcut-099) | [WLAX-1680](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7e3883e020420a2b46d006aee9) | P1 | 手动缩短中段后让 AI 仅调整画幅 | 通过 | — |
| [RCUT-100](cases.md#rcut-100) | [WLAX-1681](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/982425541855dd090ed2e5337e) | P1 | 相同素材的两个会话不得串用画幅和版本 | 通过 | — |
