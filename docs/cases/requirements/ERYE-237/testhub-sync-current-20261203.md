# ERYE237 云效用例计划同步

2026-12-03，通过 TestHub OpenAPI 同步「用例批量回归」计划中的 106 条现行独立用例。比对后更新 30 条用例正文和 29 条现行用例的执行状态。回读核对标题、前置条件、步骤及预期、优先级、用例编号和计划执行人。 [现行用例](cases.md) · [同步回执](../../../../reports/testhub-erye237-current-20261203/verified.json)

| 计划目录 | 现行用例 |
| --- | ---: |
| [图片批注测试用例](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=b989aeac8cc90f9da51bdc8014) | 51 |
| [ERYE237 图像编辑](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=641033a23ba2561ebabb89f79c) | 55 |

| 本地最新结果 | 条数 | 云效计划状态 | 用例编号 |
| --- | ---: | --- | --- |
| 通过 | 94 | 已通过 | 逐条见同步回执 |
| 未通过 | 5 | 未通过 | 052、055、062、063、076 |
| 阻塞 | 3 | 暂缓 | 035、093、094 |
| 部分执行 | 3 | 暂缓 | 023、075、095 |
| 现版本暂缓 | 1 | 暂缓 | 011 |
| 未执行 | 0 | 未执行 | 无 |

035 未建立可核验的识别失败条件，093 未取得整组事务提交入口，094 未建立修订号冲突。023、075、095 已覆盖可执行的界面部分，分别缺少服务端蒙版参数、模型原生文件、内部写入时序的证据。011 的 Agent 画笔切换及设色在现版本暂缓。 [阻塞及部分执行证据](results-blocked-partial-ego-production-20261202.md) · [011 范围复核](results-011-v2-ego-production-20261201.md) · [云效接口状态](https://help.aliyun.com/zh/yunxiao/developer-reference/updatetestresult)

079（WLAX-841）和 087（WLAX-847）已经退出本地现行范围。云效仍有这两条旧计划项，本次将其从未通过改为暂缓，保留历史条目。064（WLAX-830）已从计划移除，回读确认无该条。13 个合并索引沿用对应主用例。 [回读汇总](../../../../reports/testhub-erye237-current-20261203/verification-summary.json)
