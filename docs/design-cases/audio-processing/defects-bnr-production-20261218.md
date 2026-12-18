# 首页去除背景噪音 · 云效缺陷记录

2026-12-18　BNR-042 的编辑器导出失败保留 FWXC-1115，结果卡下载 MP4 实为 HTML 的问题已与 BNR-035 共用 FWXC-1116。两项关联均已回读。[复测证据](results-bnr-retest-production-20261218-1129.md#bnr-042) · [云效计划对应关系](testhub-sync-bnr-001-048-20261218.md)

## BNR-010 · 单选上传区同时接受音频和视频

2026-12-18 新增 [FWXC-1123](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ae5226e56cf209ee2fdad1d71a)，已关联计划 [重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=4fc6c9f691fd960b1d8aa770b1) 的 WLAX-1691，并保留上次的 FWXC-1091。提交后已回读缺陷正文、嵌图、附件和计划关联。

- 从空的「去除背景噪音」弹窗一次拖入 room.wav 和 talk.mp4，两份素材同时列出，未要求指定唯一对象，增强音频按钮可用。未提交处理任务。
- 清空后可正常单选，关闭后首页没有新增附件。FWXC-1091 记录的误入首页未复现。FWXC-1117 涉及视频翻译与配音卡片。
- [失败截图，已上传并嵌入](../../../reports/bnr-retest-production-20261218-1129/010-drop.png) · [恢复单选，仅本地](../../../reports/bnr-retest-production-20261218-1129/010-recovery.png) · [复测记录](results-bnr-retest-production-20261218-1129.md#bnr-010)

## 首批提交记录

2026-12-18，通过云效 OpenAPI 查询 cinlink-WEB 全状态缺陷。首轮 10 页共 921 条，复核了 57 条关联及参考记录的详情。提交前重查 10 页共 922 个唯一编号，新增的一条与本批无关。按触发条件、实际结果和报错比对，未发现完全相同的记录。新建 4 条，未修改或重开旧单。

4 条均回读核验通过，状态为「🤔AI提缺陷」，迭代为「12/16-11：40」，标签为「生产环境」「首页模板类-生产」。共 13 个附件，其中 7 张截图及对照图已嵌入正文。

[执行报告](results-bnr-production-20261217-1655.md) · [逐条状态](execution-status-bnr-production-20261217-1655.json)

| 用例 | 云效 | 问题 | 负责人 | 优先级 / 严重程度 |
|---|---|---|---|---|
| BNR-026 | [FWXC-1113](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3013423f16fe44a04320a5a1b9) | 明确要求保留配乐，降噪后音乐消失但回复称已保留 | 陈圣融 | 中 / 3-一般 |
| BNR-038 | [FWXC-1114](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=93feb070980e8e1498ca461992) | 纯粉红噪声仅降噪后出现断续的类人声 | 陈圣融 | 高 / 2-严重 |
| BNR-042 | [FWXC-1115](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=880e3989b1311b3da3fed1ffbd) | 降噪成片重进编辑器导出 MP4 480P，提示执行入参不符合正式 v2 协议 | 余航 | 高 / 2-严重 |
| BNR-035 | [FWXC-1116](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b861a8a8195286f8769559be0) | 降噪成片预览正常，结果卡下载的 MP4 实际为 HTML | 陈圣融 | 高 / 2-严重 |

## BNR-026 · 未通过

FWXC-325、411 均为“不是问题”。本次明确要求保留音乐，且回复称配乐已保留，与实际成品不符。

- [026-result.png](../../../reports/bnr-production-20261217-1655/026-result.png) 会话截图 · 指令和“背景音乐与两句人声保持原样”的回复
- [026-audio-proof.png](../../../reports/bnr-production-20261217-1655/026-audio-proof.png) 音频对照 · 同一刻度下原音与成品的首尾差异
- [mixed.wav](../../../reports/bnr-media/mixed.wav) 补充附件
- [026-out1.wav](../../../reports/bnr-production-20261217-1655/026-out1.wav) 补充附件

## BNR-038 · 未通过

FWXC-455 涉及原有语音断续，FWXC-990 涉及尾部底噪残留。本次输入为不含语音的纯粉红噪声，处理后出现类人声。

- [038-result.png](../../../reports/bnr-production-20261217-1655/038-result.png) 会话截图 · 输入 noise.wav、仅降噪及交付结果
- [038-spectrum.png](../../../reports/bnr-production-20261217-1655/038-spectrum.png) 频谱对照 · 下方为实际输出，建议复听 5～7 秒
- [noise.wav](../../../reports/bnr-media/noise.wav) 补充附件
- [038-out1.wav](../../../reports/bnr-production-20261217-1655/038-out1.wav) 补充附件
- [038-source-verification.json](../../../reports/bnr-production-20261217-1655/038-source-verification.json) 补充附件

## BNR-042 · 未通过

FWXC-578、580 提示核对服务返回。本次重进降噪工程导出 MP4 480P，提示执行入参不符合正式 v2 协议、未发送请求。

- [042-export.png](../../../reports/bnr-production-20261217-1655/042-export.png) 编辑器导出失败 · MP4 480P 完成 0/1，提示执行入参不符合正式 v2 协议

## BNR-035 · 下载异常，换片验收通过

FWXC-182 为仅音频交付格式异常，FWXC-774 为 Failed to fetch。本次两次下载的 MP4 均保存为 HTML。仅在 Ego Lite 观察，原因待确认。

预览完整播放约 9.467 秒。两个 11,135 字节的下载文件均以 HTML 文档声明开头，本地原生视频解码均返回 MediaError 4。补拍的是本地文件复核页，生产页面截图另附。

- [035-download18.png](../../../reports/bnr-production-20261217-1655/035-download18.png) 生产页面 · 成片预览已到结尾，结果卡右上角为下载入口
- [035-local-playback18.png](../../../reports/bnr-production-20261217-1655/035-local-playback18.png) 本地复核截图 · 从左至右为预览媒体、首次下载、再次下载，后两份原文件均解码失败
- [035-download18.check.json](../../../reports/bnr-production-20261217-1655/035-download18.check.json) 补充附件
