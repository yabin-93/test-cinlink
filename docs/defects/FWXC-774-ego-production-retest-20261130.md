# FWXC-774 · 原生工作流成品卡下载生产复测

## 2026-11-30 生产复测

**画质增强按 F20 原场景核验，去口水词使用重建 F60 对照；原 F60 场景仍缺素材。**

原单要求原生画质增强及去口水词工作流完成后，从同一成品卡直接下载可播放的 MP4。生产测试采用 Ego Lite，按功能分别开独立会话，下载时直接点击当轮成品卡。

F20 使用仓库留存的 20 秒、1280×720、30 fps 英文原片。原单的去口水词历史会话在当前环境显示「会话不存在」，原 F60 未取得，使用按原夹具脚本重建的 60 秒、1280×720、30 fps 测试素材。重建保留话题文本、口水词和停顿结构，使用 macOS 合成语音。

- ERYE199-073 画质增强，原提示词「将这条视频的画质增强2倍，保留完整时长和原音。」 [生产会话](https://app.cinlink.ai/c/25e64e46-3cd3-4f7b-9972-baf44300b5cf)

ERYE199-073 画质增强，运行标识 `run_83a8b68c-306e-43ec-9e3e-39464d540e8e`，页面回执「将原视频进行2倍超分辨率增强，保留完整时长和原音并导出成片。 原视频编入工程 2倍超分辨率增强 增强成片导出 已完成总耗时 188s 2560 × 1440  已完成2倍画质增强，保留完整时长和原音。」。

- ERYE199-074 去口水词对照，原提示词「去掉这条视频中的口水词和多余停顿，保留其余内容与原音。」 [生产会话](https://app.cinlink.ai/c/189d7993-9fc4-4a7c-aa17-21c4f572c0c4)

ERYE199-074 去口水词对照，运行标识 `run_d1b3b397-ba7e-491c-a4c0-56e435f334f4`，页面回执「我将清理视频中的口水词和多余停顿，保留其余内容与原音并导出成片。 识别口水词与停顿 审核口水词与停顿 剪除口水词与停顿 导出视频成片 已完成总耗时 120s 1280 × 720  已清理口水词和多余停顿，保留其余内容与原音。」。

画质增强的首次提交显示「发送待确认」。通过当前会话「核对并重试原消息」恢复同一条消息，待正式任务完成后再测下载。

重建素材审核实际勾选 3 处口水词、3 处停顿。按实际检测项点击「移除」继续导出。原单使用的 F60 曾勾选 3 处口水词和 6 处停顿。

ERYE199-073 画质增强已在编辑器中看到 1280×720 画面，预览到 2.26 秒，随后使用成品卡下载。

ERYE199-074 去口水词对照已在编辑器中看到 1280×720 画面，预览到 3.19 秒，随后使用成品卡下载。

| 场景 | 下载入口 | 文件与核验 | 结果 |
| --- | --- | --- | --- |
| ERYE199-073 画质增强 | 完成后从成品卡进入编辑器核对预览，再点击当前成品卡下载。 | 20.000 秒、2560×1440、30 fps，12,065,050 字节，完整解码，含音频流 | 执行通过 |
| ERYE199-074 去口水词对照 | 确认本轮实际检测项，成品交付后进编辑器核对，再点击当前成品卡下载。 | 44.760 秒、1280×720、30.02 fps，28,595,979 字节，完整解码，含音频流 | 执行通过 |
| 扩展一，刷新后下载增强成片 | 刷新到同一完成会话，保留成品卡入口并下载。 | 20.000 秒、2560×1440、30 fps，12,065,050 字节，完整解码，含音频流 | 执行通过 |
| 扩展二，播放后下载清理成片 | 打开同一清理成片的结果卡预览，播放后点击该卡下载。 | 44.760 秒、1280×720、30.02 fps，28,595,979 字节，完整解码，含音频流 | 执行通过 |

ERYE199-073 画质增强的扩展文件与主下载 SHA-256 一致。

ERYE199-074 去口水词对照的扩展文件与主下载 SHA-256 一致。

ERYE199-073 与 ERYE199-074 既有固定自动化为 AUTO。本轮结论限成品卡下载与可播放交付，其他用例原执行记录保留。

## 现场证据

- [ERYE199-073 画质增强，原始请求及唯一附件](../../reports/fwxc-774-ego-prod-20261130/cloud-evidence/enhance-before.png)
- [ERYE199-073 画质增强，进入本轮编辑器](../../reports/fwxc-774-ego-prod-20261130/enhance-editor.png)
- [ERYE199-073 画质增强，原生下载回执现场](../../reports/fwxc-774-ego-prod-20261130/enhance-download-after.png)
- [ERYE199-073 画质增强，下载视频抽帧](../../reports/fwxc-774-ego-prod-20261130/enhance-frame-0.50.png)
- [ERYE199-074 去口水词对照，原始请求及唯一附件](../../reports/fwxc-774-ego-prod-20261130/cloud-evidence/clean-before.png)
- [ERYE199-074 去口水词对照，进入本轮编辑器](../../reports/fwxc-774-ego-prod-20261130/clean-editor.png)
- [ERYE199-074 去口水词对照，审核内容与确认入口](../../reports/fwxc-774-ego-prod-20261130/clean-review-observation.png)
- [ERYE199-074 去口水词对照，成品卡预览播放](../../reports/fwxc-774-ego-prod-20261130/clean-result-playing.png)
- [ERYE199-074 去口水词对照，原生下载回执现场](../../reports/fwxc-774-ego-prod-20261130/clean-download-after.png)
- [ERYE199-074 去口水词对照，下载视频抽帧](../../reports/fwxc-774-ego-prod-20261130/clean-frame-0.50.png)
- [扩展一，刷新后下载增强成片，原生下载回执现场](../../reports/fwxc-774-ego-prod-20261130/extension-enhance-download-after.png)
- [扩展二，播放后下载清理成片，原生下载回执现场](../../reports/fwxc-774-ego-prod-20261130/extension-clean-download-after.png)
- [ERYE199-073 画质增强实际文件](../../reports/fwxc-774-ego-prod-20261130/enhance-product.mp4)
- [ERYE199-073 画质增强下载回执](../../reports/fwxc-774-ego-prod-20261130/enhance-download-result.json)
- [ERYE199-073 画质增强解码核验](../../reports/fwxc-774-ego-prod-20261130/enhance-audit.json)
- [ERYE199-074 去口水词对照实际文件](../../reports/fwxc-774-ego-prod-20261130/clean-product.mp4)
- [ERYE199-074 去口水词对照下载回执](../../reports/fwxc-774-ego-prod-20261130/clean-download-result.json)
- [ERYE199-074 去口水词对照解码核验](../../reports/fwxc-774-ego-prod-20261130/clean-audit.json)
- [扩展一，刷新后下载增强成片实际文件](../../reports/fwxc-774-ego-prod-20261130/extension-enhance-product.mp4)
- [扩展一，刷新后下载增强成片下载回执](../../reports/fwxc-774-ego-prod-20261130/extension-enhance-download-result.json)
- [扩展一，刷新后下载增强成片解码核验](../../reports/fwxc-774-ego-prod-20261130/extension-enhance-audit.json)
- [扩展二，播放后下载清理成片实际文件](../../reports/fwxc-774-ego-prod-20261130/extension-clean-product.mp4)
- [扩展二，播放后下载清理成片下载回执](../../reports/fwxc-774-ego-prod-20261130/extension-clean-download-result.json)
- [扩展二，播放后下载清理成片解码核验](../../reports/fwxc-774-ego-prod-20261130/extension-clean-audit.json)
- [本轮源素材 SHA-256](../../reports/fwxc-774-ego-prod-20261130/source-hashes.txt)

## 云效

云效评论 24661888 和 12 张截图已回读。原单当前状态「🤔AI提缺陷」。 [FWXC-774](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=077cfa8cf3199cedcc0a28c2bc)
