# ERYE196-028～032 生产环境缺陷同步

2026-11-27，云效 cinlink-WEB 项目已通过官方 OpenAPI 新建 4 条缺陷，并向既有 FWXC-767 补充 031。共 9 张实际截图已嵌入新缺陷正文或原缺陷评论，标题均含当前用例编号。逐条回读核验了编号、正文或评论及附件。

| 用例 | 复现问题 | 云效缺陷 | 处理 | 回读状态 | 截图 |
|---|---|---|---|---|---|
| ERYE196-028 | 翻译配音报参数校验错误，未生成可编辑中文配音和译文 | [FWXC-819](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=747132a548991066e0bc30ee95) | 新建 | 🤔AI提缺陷 | 2 |
| ERYE196-029 | 20 秒视频允许字幕保存到第 21 秒，并占用一次撤销 | [FWXC-820](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4974c994fc88ea2676f76ad0c1) | 新建 | 🤔AI提缺陷 | 2 |
| ERYE196-030 | 同一会话刷新后未发送的自然语言草稿丢失 | [FWXC-821](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=800c2063f546131b6591a9132c) | 新建 | 🤔AI提缺陷 | 2 |
| ERYE196-031 | 单工程保存成功后，结果卡无法定位目标字幕 | [FWXC-767](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b62eed2930df8ed174cbd57362) | 补充单工程复现 | 待设计 | 1 |
| ERYE196-032 | 上传中的追加请求被受理，素材就绪后自动写入时间线 | [FWXC-822](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6ce3c24ed48dc57ec690e005d6) | 新建 | 🤔AI提缺陷 | 2 |

031 与 FWXC-767 的结果卡定位问题一致，本次补充单工程复现和对应原图。原正文及流程状态保留。

028 使用最新复测错误与轨道缺失证据。曾以 ERYE196-028 登记的 FWXC-786 属于旧编号下的长句字幕重新分组场景。029 补拍确认字幕写到第 21 秒会把预览总长拉到 21 秒。032 补拍确认 84% 上传时已启动任务，刷新后仍保留 30 秒时间线。

[028 复测报告](../cases/requirements/ERYE-196/results-028-chrome-prod-retest-20261127.md) · [028～032 执行报告](../cases/requirements/ERYE-196/results-tp-028-032-chrome-prod-20261127.md) · [执行状态](../cases/requirements/ERYE-196/execution-status.md)
