# 去除背景噪音 · 6 条未通过用例生产复测

**2026-12-18**　BNR-020 v2 生产复测通过。全量 48 条，41 条通过、4 条未通过、1 条不适用、2 条阻塞。云效 WLAX-1701 已回读核对。 [复测报告和证据](results-bnr-020-v2-production-20261218-1352.md) · [最新逐条状态](execution-status-bnr-020-v2-production-20261218-1352.json)

**复测后更新**　BNR-010 已新增 [FWXC-1123](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ae5226e56cf209ee2fdad1d71a) 并关联 WLAX-1691，原关联保留。BNR-020（WLAX-1701）已同步 v2，改为同一文件对照降噪和仅调整响度。新版待复测，云效保留上次未通过结果。 [BNR-020 v2](noise-removal-cases.md#bnr-020) · [缺陷记录](defects-bnr-production-20261218.md)

2026-12-18　本轮 6 条，1 条通过、5 条未通过。全量 48 条，40 条通过、5 条未通过、2 条阻塞、1 条不适用。云效计划回读结果为40 条通过、5 条未通过、3 条暂缓。

[云效计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=4fc6c9f691fd960b1d8aa770b1) · [最新逐条状态](execution-status-bnr-retest-production-20261218-1129.json) · [原始用例](noise-removal-cases.md) · [首次执行](results-bnr-production-20261217-1655.md)

使用生产环境独立会话。拖放用浏览器模拟外部文件拖入。当前卡片只有「背景噪音排除」开关，020 的增强要求通过提示词表达，原双开关空提示词组合没有入口。042 使用原文要求增强。未修改用例定义和缺陷状态。原有缺陷关联均保留，010 本次异常与旧问题不同。

| 用例 | 云效编号 | 上次 | 本轮 | 计划回读 | 保留关联 |
|---|---|---|---|---|---|
| [BNR-009](#bnr-009) | WLAX-1690 | 未通过 | 通过 | 通过 | [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) |
| [BNR-010](#bnr-010) | WLAX-1691 | 未通过 | 未通过 | 未通过 | [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091)、[FWXC-1123](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ae5226e56cf209ee2fdad1d71a) |
| [BNR-020](#bnr-020) | WLAX-1701 | 未通过 | 未通过 | 未通过 | [FWXC-989](https://devops.aliyun.com/projex/bug/FWXC-989) |
| [BNR-026](#bnr-026) | WLAX-1707 | 未通过 | 未通过 | 未通过 | [FWXC-1113](https://devops.aliyun.com/projex/bug/FWXC-1113) |
| [BNR-038](#bnr-038) | WLAX-1719 | 未通过 | 未通过 | 未通过 | [FWXC-1114](https://devops.aliyun.com/projex/bug/FWXC-1114) |
| [BNR-042](#bnr-042) | WLAX-1723 | 未通过 | 未通过 | 未通过 | [FWXC-1115](https://devops.aliyun.com/projex/bug/FWXC-1115) |

<a id="bnr-009"></a>
## BNR-009 弹窗拖入 MP3 和 MP4 · 通过

分别从空弹窗模拟拖入 6.mp3、9s.mp4，仅本次文件进入弹窗。关闭后首页没有新增附件，原 FWXC-1091 现象未复现。

[009-mp3-drop.png](../../../reports/bnr-retest-production-20261218-1129/009-mp3-drop.png) · [009-mp3-home.png](../../../reports/bnr-retest-production-20261218-1129/009-mp3-home.png) · [009-mp4-drop.png](../../../reports/bnr-retest-production-20261218-1129/009-mp4-drop.png) · [009-mp4-home.png](../../../reports/bnr-retest-production-20261218-1129/009-mp4-home.png)

<a id="bnr-010"></a>
## BNR-010 一次拖入多个文件 · 未通过

同时拖入 room.wav、talk.mp4 后两份素材都列在弹窗，未提示单文件限制，增强音频按钮可用。按用例未提交。逐个移除后可重新单选 room.wav，关闭后首页无附件。FWXC-1091 所述误入首页已未复现，本轮失败点为单文件限制。

[010-drop.png](../../../reports/bnr-retest-production-20261218-1129/010-drop.png) · [010-recovery.png](../../../reports/bnr-retest-production-20261218-1129/010-recovery.png) · [010-home.png](../../../reports/bnr-retest-production-20261218-1129/010-home.png)

<a id="bnr-020"></a>
## BNR-020 同一素材三种处理方式对照 · 未通过

三个新会话均使用 soft.wav。仅降噪开关开启、提示词留空。组合组开启降噪并填「同时增强人声清晰度。」两组成品约 5.991 秒，底噪降低，两句可辨。仅增强组关闭降噪并填「仅增强人声清晰度，不降噪。」页面明确没有独立清晰度增强能力。按不降噪约束补选「仅做响度归一化，不提升音色清晰度」，继续至交付 6 秒 WAV。首句从 −32.92 升至 −14.80 dBFS，前后底噪分别提高 18.46、18.11 dB。匹配音量后复听，清晰度未改善。补选方案执行完成，原单独增强目标未达到。

[会话 1](https://app.cinlink.ai/c/e7d02324-26fd-4577-ba5a-12dfafc272d9) · [会话 2](https://app.cinlink.ai/c/0969caa0-88aa-4b74-afec-9b5420ae975a) · [会话 3](https://app.cinlink.ai/c/42faee72-85cf-4f19-8add-208beb8756a8) · [020D-form.png](../../../reports/bnr-retest-production-20261218-1129/020D-form.png) · [020E-form.png](../../../reports/bnr-retest-production-20261218-1129/020E-form.png) · [020B-form.png](../../../reports/bnr-retest-production-20261218-1129/020B-form.png) · [020E-followup.png](../../../reports/bnr-retest-production-20261218-1129/020E-followup.png) · [020E-selected.png](../../../reports/bnr-retest-production-20261218-1129/020E-selected.png) · [020E-done.png](../../../reports/bnr-retest-production-20261218-1129/020E-done.png) · [020D-out1.wav](../../../reports/bnr-retest-production-20261218-1129/020D-out1.wav) · [020E-out1.wav](../../../reports/bnr-retest-production-20261218-1129/020E-out1.wav) · [020B-out1.wav](../../../reports/bnr-retest-production-20261218-1129/020B-out1.wav) · [020E-out1.check.json](../../../reports/bnr-retest-production-20261218-1129/020E-out1.check.json)

<a id="bnr-026"></a>
## BNR-026 配乐与噪声同时存在 · 未通过

按原文要求保留配乐，应用直接交付 5.991 秒 WAV，未提示不能保留。复听两句话完整，原有旋律在开头、句间和尾段消失。开头和尾段的电平从 −33.55、−34.51 降至 −112.70、−113.55 dBFS。频谱上图为原音，下图为成品。

[会话 1](https://app.cinlink.ai/c/772b9fff-10d9-4693-9a97-6e81170d2c18) · [026-form.png](../../../reports/bnr-retest-production-20261218-1129/026-form.png) · [026-result.png](../../../reports/bnr-retest-production-20261218-1129/026-result.png) · [026-spectra.png](../../../reports/bnr-retest-production-20261218-1129/026-spectra.png) · [026-out1.wav](../../../reports/bnr-retest-production-20261218-1129/026-out1.wav) · [026-out1.check.json](../../../reports/bnr-retest-production-20261218-1129/026-out1.check.json)

<a id="bnr-038"></a>
## BNR-038 只有噪声的录音 · 未通过

输入为 12 秒纯粉红噪声。11.982 秒输出在 0～2、5～7、10～12 秒的平均电平从 −31.40、−31.98、−31.91 降至 −47.53、−47.54、−48.52 dBFS。相同播放增益下，约 1 秒起出现连续类人声和呼吸声，原音没有这些内容。频谱上图为原音，下图为成品。

[会话 1](https://app.cinlink.ai/c/a46aec32-84ed-48f5-8355-bd2733e41e2a) · [038-form.png](../../../reports/bnr-retest-production-20261218-1129/038-form.png) · [038-result.png](../../../reports/bnr-retest-production-20261218-1129/038-result.png) · [038-spectra.png](../../../reports/bnr-retest-production-20261218-1129/038-spectra.png) · [038-out1.wav](../../../reports/bnr-retest-production-20261218-1129/038-out1.wav) · [038-out1.check.json](../../../reports/bnr-retest-production-20261218-1129/038-out1.check.json)

<a id="bnr-042"></a>
## BNR-042 视频进入编辑器并重开 · 未通过

保留原提示词，开启背景噪音排除。结果卡预览 1920×1080，约 9.45 秒，处理后的男声清晰，与原片五处抽帧一致。收起自动打开的编辑区，从结果卡进入，刷新后再由同一结果进入。两次都可定位 1、4、8 秒。首次连续播放有停顿，缓冲完成后整段重播正常。重开后选择 MP4、480P 导出一次，报「执行入参不符合正式 v2 协议，未发送请求。」0/1 完成，无法复听编辑器导出文件。另在会话完成前后各点一次结果卡下载，两份扩展名为 MP4 的文件都是 11,135 字节的 HTML，内容相同，表现与 FWXC-1116 相似。预览文件与两份异常下载分开保存。

[会话 1](https://app.cinlink.ai/c/e83d13e5-d4ce-472c-8284-fab096626df1) · [042-form.png](../../../reports/bnr-retest-production-20261218-1129/042-form.png) · [042-complete.png](../../../reports/bnr-retest-production-20261218-1129/042-complete.png) · [042-out-preview.jpg](../../../reports/bnr-retest-production-20261218-1129/042-out-preview.jpg) · [042-out-preview.check.json](../../../reports/bnr-retest-production-20261218-1129/042-out-preview.check.json) · [042-first-1.png](../../../reports/bnr-retest-production-20261218-1129/042-first-1.png) · [042-first-4.png](../../../reports/bnr-retest-production-20261218-1129/042-first-4.png) · [042-first-8.png](../../../reports/bnr-retest-production-20261218-1129/042-first-8.png) · [042-refresh.png](../../../reports/bnr-retest-production-20261218-1129/042-refresh.png) · [042-reopened-1.png](../../../reports/bnr-retest-production-20261218-1129/042-reopened-1.png) · [042-reopened-4.png](../../../reports/bnr-retest-production-20261218-1129/042-reopened-4.png) · [042-reopened-8.png](../../../reports/bnr-retest-production-20261218-1129/042-reopened-8.png) · [042-playback-repeat.json](../../../reports/bnr-retest-production-20261218-1129/042-playback-repeat.json) · [042-export-options.png](../../../reports/bnr-retest-production-20261218-1129/042-export-options.png) · [042-export-failure.png](../../../reports/bnr-retest-production-20261218-1129/042-export-failure.png) · [042-out1.check.json](../../../reports/bnr-retest-production-20261218-1129/042-out1.check.json) · [042-out2.check.json](../../../reports/bnr-retest-production-20261218-1129/042-out2.check.json)
