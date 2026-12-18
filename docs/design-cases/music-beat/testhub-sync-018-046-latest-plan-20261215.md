# 音乐踩点二次编辑与再加工用例同步记录

2026-12-15 17:20 已在[云效测试计划「重构-2:112-1」的音乐踩点目录](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b)核验 MBEAT-018～046。新增 29 条功能测试用例，编号为 WLAX-1343～1371。沿用同目录的用例负责人陈亚宾。

[用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=6c8da53fa7f5dbe8c189a2021b) · [生产测试报告](results-018-046-production-20261215.md) · [云效回读明细](../../../reports/testhub-mbeat-018-046-20261215/verified.json)

| 范围 | 已通过 | 未通过 | 暂缓 | 合计 |
|---|---:|---:|---:|---:|
| 新增 018～046 | 24 | 4 | 1 | 29 |
| 原有 001～017 | 17 | 0 | 0 | 17 |
| 音乐踩点目录 | 41 | 4 | 1 | 46 |

已核对每条的标题、前置条件、步骤、预期、优先级、计划结果标识与状态。原 17 条的执行状态、结果标识、执行人及缺陷数未变。041 执行时未取得增强成片，本地阻塞在计划中记为暂缓。本次沿用生产实测结论，未重新执行。

下表列出本地记录的对应缺陷，便于追溯。本次只写入用例和执行状态。

| 本地编号 | 用例库编号 | 用例 | 优先级 | 计划状态 | 对应缺陷 |
|---|---|---|---|---|---|
| [MBEAT-018](cases.md#mbeat-018) | [WLAX-1343](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f1f75f877bd72753c7b9d2c560) | 手动分割动作镜头并撤销、重做 | P0 | 已通过 | — |
| [MBEAT-019](cases.md#mbeat-019) | [WLAX-1344](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9a43642316ba094d9e31e44fa3) | 手动降低配乐并保留人声 | P0 | 已通过 | — |
| [MBEAT-020](cases.md#mbeat-020) | [WLAX-1345](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/156bc3165dfcf66561168876bc) | 补传新图替换中间静帧 | P0 | 已通过 | — |
| [MBEAT-021](cases.md#mbeat-021) | [WLAX-1346](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/3dd380a0b5bae807e9027be14b) | 只替换音乐并锁定画面 | P0 | 已通过 | — |
| [MBEAT-022](cases.md#mbeat-022) | [WLAX-1347](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/973c8271bcee9d0e30c1deb764) | 换歌后按新节奏重新踩点 | P0 | 未通过 | [FWXC-1044](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=812d8e074a49adb3bd0c3ac263) |
| [MBEAT-023](cases.md#mbeat-023) | [WLAX-1348](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/1f6410380365788dc8c6e17f7d) | 裁出中间 15 秒并同步裁音乐 | P0 | 已通过 | — |
| [MBEAT-024](cases.md#mbeat-024) | [WLAX-1349](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/b831e77e0eb9735cd33cf08306) | 只加快中段换镜节奏 | P1 | 未通过 | [FWXC-1046](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=382c851fbfdb9eeb680d473e30) |
| [MBEAT-025](cases.md#mbeat-025) | [WLAX-1350](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/674c830ff540dc96feb409e9b5) | 手动调音后连续两轮修改画面 | P0 | 已通过 | — |
| [MBEAT-026](cases.md#mbeat-026) | [WLAX-1351](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6accdf72fb5e21e6188cffd011) | 重新上传踩点成片并重排镜头 | P0 | 已通过 | — |
| [MBEAT-027](cases.md#mbeat-027) | [WLAX-1352](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/771dc4747ad6324e97dee6cf37) | 给踩点成片加字幕后再改文案 | P1 | 未通过 | [FWXC-1047](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=624849967c9c7fd330f8f91774) |
| [MBEAT-028](cases.md#mbeat-028) | [WLAX-1353](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6d239fecae8ec52dd6e5848163) | 换歌漏传后补传恢复 | P0 | 已通过 | — |
| [MBEAT-029](cases.md#mbeat-029) | [WLAX-1354](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f60871d1dc36971fafaeb5da19) | 二次裁剪越界后修正区间 | P1 | 已通过 | — |
| [MBEAT-030](cases.md#mbeat-030) | [WLAX-1355](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2c09727d852f000a6b6efb8fac) | 已有短版时指定首版继续加工 | P0 | 已通过 | — |
| [MBEAT-031](cases.md#mbeat-031) | [WLAX-1356](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c78353572adc28405ae2dc2eb9) | 手动裁短片尾后继续对话换图 | P0 | 已通过 | — |
| [MBEAT-032](cases.md#mbeat-032) | [WLAX-1357](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/064c02e210905f4ad7f3802ac5) | 把中间图片换成带原声的视频 | P0 | 已通过 | — |
| [MBEAT-033](cases.md#mbeat-033) | [WLAX-1358](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9d6df9247711005533a93db5ad) | 删掉中段图片后重新分配时长 | P0 | 已通过 | — |
| [MBEAT-034](cases.md#mbeat-034) | [WLAX-1359](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9a8867d836829e2a17af3672fa) | 延长结尾并续用同一原曲 | P1 | 已通过 | — |
| [MBEAT-035](cases.md#mbeat-035) | [WLAX-1360](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/a7aa2400c38b8c63f328b3730b) | 只换配乐并保留开场对白 | P0 | 已通过 | — |
| [MBEAT-036](cases.md#mbeat-036) | [WLAX-1361](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7ddf781b9c56ecdae0c553bc1f) | 只换后半段配乐，保留前半段 | P0 | 已通过 | — |
| [MBEAT-037](cases.md#mbeat-037) | [WLAX-1362](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/df5b4110a78c84d09c9b7bf404) | 反馈开场太慢后自动调整节奏 | P1 | 已通过 | — |
| [MBEAT-038](cases.md#mbeat-038) | [WLAX-1363](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8b260157f6c210afc4da2fa638) | 连续改图换歌后只撤销最后一次修改 | P0 | 已通过 | — |
| [MBEAT-039](cases.md#mbeat-039) | [WLAX-1364](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0e2b40fc399f7e71507051d751) | 两条踩点成片重新混剪并更换音乐 | P0 | 已通过 | — |
| [MBEAT-040](cases.md#mbeat-040) | [WLAX-1365](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/8a936b0ebf19b70d92c30d59db) | 从已混音的踩点成片分离人声 | P1 | 已通过 | — |
| [MBEAT-041](cases.md#mbeat-041) | [WLAX-1366](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/40e02d7de6f542b8a329bd02a5) | 对踩点成片做两倍画质增强 | P1 | 暂缓 | — |
| [MBEAT-042](cases.md#mbeat-042) | [WLAX-1367](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/96eaa53fdb2de7409466278ff8) | 切换会话后仅修改当前工程 | P0 | 未通过 | [FWXC-1045](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3c72cc791df4b318daa7f72ad1) |
| [MBEAT-043](cases.md#mbeat-043) | [WLAX-1368](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d13805e1ea579649a3ab3b60bd) | 补传损坏视频时保护工程，换正常文件恢复 | P0 | 已通过 | — |
| [MBEAT-044](cases.md#mbeat-044) | [WLAX-1369](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e1ae59e83767881ab4f4dab3e7) | 新镜头时长不足时禁止擅自补帧 | P0 | 已通过 | — |
| [MBEAT-045](cases.md#mbeat-045) | [WLAX-1370](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/07477169e7d343b2f3024a9992) | 修改意图不明确时澄清并取消 | P1 | 已通过 | — |
| [MBEAT-046](cases.md#mbeat-046) | [WLAX-1371](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/17800a12f499bc9a824d4138c0) | 换歌处理中刷新后恢复同一任务 | P0 | 已通过 | — |
