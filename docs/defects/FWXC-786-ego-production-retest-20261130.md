# FWXC-786 · 归档 ERYE196-028 生产复测

2026-11-30 使用 ego lite 在 CinLink 生产环境复测。**原场景和两条扩展均未通过。** 固定自动化状态为 PLAN。

使用原 32 秒 E196-CFR2997-32s.mp4，按旧时间线在 10.01、19.99、30.00 秒切为四段，保留原声、1 倍速及 1280×720。导入原四条长句 SRT，按原准备指令请求关联独立 85 词时间。系统保存了长句，明确提示无法关联词级时间。当前版本字体菜单及自然语言均未提供 Arial，本轮使用固定的 sans-serif 41 px。[测试会话](https://app.cinlink.ai/c/4efbf31d-a453-49b2-b2ba-e46bff5a0048) · [字体可用性现场](../../reports/fwxc-786-ego-prod-20261130/028-font-not-listed.png)

将独立词级金标与本轮从原片生成并实际下载的 85 个英文词时间对照，附带的源文件 SHA-256 与原素材相同。2.68、4.74、4.79、13.21 秒的目标词经两份时间参考确认。下表的错配计数按原词区间中点与编辑器分组显示区间对比，示例另在实际预览画面取证。[分组及源时间审计](../../reports/fwxc-786-ego-prod-20261130/audit.json)

| 字符数 | 显示组 | 85 词中点错配数 | 实测时间 | 讲话词 | 预览所见 | 截图 |
|---:|---:|---:|---:|---|---|---|
| 6 | 74 | 37 | 2.68 秒 | by | filing | [现场](../../reports/fwxc-786-ego-prod-20261130/028-value6-by.png) |
| 60 | 9 | 20 | 4.74 秒 | strike | down the entirety of our nation’s healthcare law | [现场](../../reports/fwxc-786-ego-prod-20261130/028-value60-strike.png) |
| 100 | 6 | 19 | 13.21 秒 | single | hardworking families than healthcare | [现场](../../reports/fwxc-786-ego-prod-20261130/028-value100-single.png) |
| 30 | 16 | 22 | 4.79 秒 | strike | down the entirety of our nation’s | [现场](../../reports/fwxc-786-ego-prod-20261130/028-exp1-strike.png) |
| 80 | 7 | 19 | 4.74 秒 | strike | nation’s healthcare law | [现场](../../reports/fwxc-786-ego-prod-20261130/028-exp2.png) |

6 档与 60 档复现原缺陷。其中 60 档含 strike 的分组在 3.92 秒已结束，原片讲话在 4.64～4.94 秒。100 档在原先两个抽查点均包含正确单词，逐组核对发现后续 13.21 秒提前切换。两条扩展的 30 档与 80 档也发生提前切组，归入原缺陷。

6、60、100 均可实际拖动，两端向外拖仍保持 6、100。分组列表逐句重建后，四条字幕的原文、空格和标点均一致。恢复 60 后分组时间与文字和初始 60 一致，刷新读回也一致。视频片段、原声开关与已有下载结果数量保持。[恢复 60 后截图](../../reports/fwxc-786-ego-prod-20261130/028-restored60.png) · [刷新回读](../../reports/fwxc-786-ego-prod-20261130/028-refresh-restored60.png)

本轮语音对照基于独立金标和原片当轮 ASR。正式操作覆盖长句导入后拖动字符数的路径，原生 ASR 字幕直接重排未单独验收。

## 云效

评论 24646823 及 6 张截图已回读核对。当前状态「🤔AI提缺陷」。云效工作流拒绝直接流转至「❌AI未通过」。 [FWXC-786](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=abec7a43b6154303fabcb1b333)

[归档用例](../cases/requirements/ERYE-196/retired-cases-001-165-20261127.md#erye196-028)
