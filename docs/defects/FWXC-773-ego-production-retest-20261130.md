# FWXC-773 · 清空已保存工程生产复测

### 2026-11-30 生产复测 · ERYE199-068

**原场景、空工程导出入口、单片段删除三项均未通过。** 已保存工程清空后，时间轴确实归零，空态引导和「选择媒体」入口仍缺失，「导出」仍可操作。原单的旧素材名残留在本轮未覆盖。

新建独立测试会话，在生产环境按原单截图中的「为这条视频添加原文字幕。」提交，选「不翻译」和「原文」。原始文件 `ERYE199-A-10s-Timecode.mp4` 本机未找到，改用同类带时间码的 10 秒英文片段 `FWXC773-A-10s-Timecode.mp4`。将从该视频提取的原声 WAV 放到独立音轨。刷新确认视频、原声和原文字幕三类轨道共 5 个片段均已保存，再全选并按 Delete。测试会话 [打开现场](https://app.cinlink.ai/c/41a5ceda-8824-4001-9503-e256e2f9da5d)。

| 场景 | 预期 | 实际与结论 |
| --- | --- | --- |
| 原缺陷：清空已保存的多轨工程，再刷新及收起重开 | 时间轴为空，显示空态和「选择媒体」，导出不可用 | 三个检查点均为 0 秒、0 片段且预览为黑屏。空态引导和选择媒体入口均缺失，导出按钮均启用。**未通过** |
| 扩展一：从已确认的空工程点击「导出」 | 空工程应拦截导出入口 | 实际打开「导出选项」，可看到视频、音频和仅字幕选项。测试止于选项弹窗，未提交导出。**未通过** |
| 扩展二：同会话恢复一个视频片段，刷新后单选并删除最后一个片段 | 删除最后一个片段后恢复空态引导和「选择媒体」，导出不可用 | 单选删除后及再次刷新后均为 0 秒、0 片段，选择媒体和空态引导仍缺失，导出仍启用。**未通过** |

旧素材名验证边界：原缺陷截图的清空前标题为素材文件名。本轮清空前后的工程标题均为「独立会话」，未覆盖旧素材名残留。

## 执行记录

本轮通过 Ego Lite 有头浏览器和专项目录中的脚本执行。ERYE199-068 既有固定自动化状态为 AUTO，覆盖新建空工程；原有 11 月 16 日结果保留。本次在独立会话执行，字幕准备任务为 `run_592c84f6-ce0a-4272-8481-2d060794fdf2`。证据截图裁去左侧项目和账号列表。

## 证据

- [原场景：刷新确认已保存的三类轨道](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/original-populated-saved.png)
- [原场景：全选删除后时间轴归零](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/original-cleared.png)
- [原场景：刷新后空态仍异常](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/original-refreshed.png)
- [原场景：收起重开后空态仍异常](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/original-reopened.png)
- [扩展一：空工程实际打开导出选项](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/extension-export-result.png)
- [扩展二：刷新后单个视频片段仍在](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/extension-single-filled.png)
- [扩展二：删除最后一个片段后的空态](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/extension-single-cleared.png)
- [扩展二：刷新后空态问题仍存在](../../reports/fwxc-773-ego-prod-20261130/cloud-evidence/extension-single-refreshed.png)
- [原场景逐项观察](../../reports/fwxc-773-ego-prod-20261130/original-result.json)
- [导出选项观察](../../reports/fwxc-773-ego-prod-20261130/extension-export-observation.json)
- [单片段删除逐项观察](../../reports/fwxc-773-ego-prod-20261130/extension-single-result.json)
- [素材校验值](../../reports/fwxc-773-ego-prod-20261130/source-hashes.txt)
- [云效回读](../../reports/fwxc-773-ego-prod-20261130/cloud-reread.json)

## 云效

云效评论 24662708 和 8 张截图已回读。原单当前状态为「🤔AI提缺陷」。云效工作流拒绝直接流转至「❌AI未通过」。 [FWXC-773](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c159d547b246e3e1458f229acb)
