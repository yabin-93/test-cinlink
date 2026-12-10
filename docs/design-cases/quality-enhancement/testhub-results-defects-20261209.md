# 画质增强 QENH-001～018 云效执行状态与缺陷

2026-12-09 向「重构-2:112-1」的「首页模块卡片 → 画质增强」同步本轮结果。计划回读显示 3 条已通过、8 条未通过、7 条暂缓。报告中的阻塞结果在计划中登记为暂缓。

[云效计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=684c6e7e3eeed7a19590cba16d) · [计划状态回执](../../../reports/qenh-testhub-results-defects-20261209/status-verified.json) · [缺陷关联回执](../../../reports/qenh-testhub-results-defects-20261209/relations-verified.json) · [生产实测](results-001-018-production-20261209.md)

## 缺陷与关联范围

| 云效缺陷 | 现象 | 未通过用例 | 暂缓用例 | 截图及对照图 |
|---|---|---|---|---:|
| [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) | F20 2 倍超分导出超时 | QENH-001、QENH-009、QENH-016 | QENH-002、QENH-008、QENH-018 | 4 |
| [FWXC-996](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c91af05dc6e953d1d94930d756) | 低清动作视频压缩色块无明显改善 | QENH-006 | — | 3 |
| [FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81) | 损坏附件停在发送待确认且缺少换件反馈 | QENH-011、QENH-012、QENH-017 | — | 5 |
| [FWXC-997](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50cfd6f3424910d505f183260e) | TXT 被保留为附件且无格式错误提示 | QENH-013 | — | 2 |
| [FWXC-998](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=064dd0b827eeb4c40c5be42545) | 有效图片或多素材停在发送待确认 | — | QENH-003、QENH-004、QENH-005、QENH-007 | 6 |

## 计划状态回读

| 用例 | 云效编号 | 计划状态 | 关联缺陷 |
|---|---|---|---|
| QENH-001 | [WLAX-1211](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/066329f75aa1dc6955029c365b) | 未通过 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
| QENH-002 | [WLAX-1212](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/927d5d78c519f1577b0e48322b) | 暂缓 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
| QENH-003 | [WLAX-1213](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/446c0fbaa5ef55122fa830b556) | 暂缓 | [FWXC-998](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=064dd0b827eeb4c40c5be42545) |
| QENH-004 | [WLAX-1214](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/b3a2c33b89154d8f0f25179f73) | 暂缓 | [FWXC-998](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=064dd0b827eeb4c40c5be42545) |
| QENH-005 | [WLAX-1215](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/18ff084ed62b9d3129edf7c4b8) | 暂缓 | [FWXC-998](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=064dd0b827eeb4c40c5be42545) |
| QENH-006 | [WLAX-1216](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d70e62664e9c582356c9a03d5b) | 未通过 | [FWXC-996](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c91af05dc6e953d1d94930d756) |
| QENH-007 | [WLAX-1217](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9871eda4ec9fb95a101d751923) | 暂缓 | [FWXC-998](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=064dd0b827eeb4c40c5be42545) |
| QENH-008 | [WLAX-1218](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9b0283e28e8a0e75bef6be1d35) | 暂缓 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
| QENH-009 | [WLAX-1219](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/1c6802c0536bc09fee400bbed0) | 未通过 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
| QENH-010 | [WLAX-1220](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/eec8b0bd4c4d749e68dc5650ae) | 已通过 | — |
| QENH-011 | [WLAX-1221](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/22b3dcb9c9df2b5e0c80ca4d36) | 未通过 | [FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81) |
| QENH-012 | [WLAX-1222](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/274c22b63b02854956008e801f) | 未通过 | [FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81) |
| QENH-013 | [WLAX-1223](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/af7534e1ee04e4975e10ade313) | 未通过 | [FWXC-997](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50cfd6f3424910d505f183260e) |
| QENH-014 | [WLAX-1224](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9d1a0cf61e116f4de89771445b) | 已通过 | — |
| QENH-015 | [WLAX-1225](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/6def7e6ab3963d9323d65ca0a5) | 已通过 | — |
| QENH-016 | [WLAX-1226](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/95a13d77a088902784a5e002a9) | 未通过 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
| QENH-017 | [WLAX-1227](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c9425b26a8bc162a26a278aae7) | 未通过 | [FWXC-995](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7c42649b7ad7187909dc2a1a81) |
| QENH-018 | [WLAX-1228](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0a0f9a00650dc3b0a54b337270) | 暂缓 | [FWXC-994](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9078c6294be9d59bd7a62fcf5a) |
