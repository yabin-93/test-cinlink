# FWXC-778 · 原声片段独立编辑生产复测

## 现行用例范围和执行结论

2026-11-30，用户确认本版去口水词工程无独立原声轨要求。097、098 移除该分支，现行范围为译文、双语配音各自的五轨和六轨工程。

| 用例 | 已有生产证据 | 现行结果 |
| --- | --- | --- |
| [ERYE199-097](../cases/requirements/ERYE-199/cases.md#erye199-097) | 四套译配工程分别检查原声裁头、裁尾各 0.5 秒，8 个变体通过 | Passed |
| [ERYE199-098](../cases/requirements/ERYE-199/cases.md#erye199-098) | 四套译配工程分别检查原声独立换轨，4 个变体通过 | Passed |

现行结果沿用下方已实跑的生产证据，本次为验收范围调整。原去口水词分支的 3 项阻塞记录保留在原始复测中。固定自动化状态为 PLAN。

### 云效同步

云效备注 24665581 已添加并回读，记录 097、098 移除去口水词分支及保留的译配场景全部通过。接口拒绝从「🤔AI提缺陷」转为「✅AI通过」。随后回读状态为「测试完成」，原单菜单显示「无可流转的状态」。 [官方接口回读](../../reports/fwxc-778-ego-prod-20261130/cloud-revised-scope/final-readback.json)

## 原始复测记录（范围调整前）

**原缺陷专项结论为阻塞。** 21 个适用操作变体中，18 通过、0 未通过、3 阻塞。

| 用例 | 本轮验证的原声场景 | 结论 |
| --- | --- | --- |
| ERYE199-096 | 五轨及六轨工程，仅拖动原声右移 1 秒 | **通过** |
| ERYE199-097 | 分别将原声裁头和裁尾 0.5 秒 | **阻塞** |
| ERYE199-098 | 将原声纵向拖入空音频位置，保留起点、声源和原声角色 | **阻塞** |
| ERYE199-108 | 译文、双语六轨中，仅移动原声，检查视频/BGM、译声、D 和字幕 | **通过** |
| ERYE199-134 | 分别在两套六轨中，仅选中一个原声片段，按 Delete | **通过** |

| 实测工程 | 右移 1 秒 | 裁头 0.5 秒 | 裁尾 0.5 秒 | 纵向换轨 | 单选删除 |
| --- | --- | --- | --- | --- | --- |
| 简体中文字幕的配音工程 | 通过 | 通过 | 通过 | 通过 | — |
| 中英双语字幕的配音工程 | 通过 | 通过 | 通过 | 通过 | — |
| 译文配音工程加独立音频 D | 通过 | 通过 | 通过 | 通过 | 通过 |
| 双语配音工程加独立音频 D | 通过 | 通过 | 通过 | 通过 | 通过 |
| 去口水词结果工程 | — | 阻塞 | 阻塞 | 阻塞 | — |

- F20 / D。使用官方 FWXC-717 附件中的 F20（20 秒、1280×720、30 fps）及独立 D（12 秒）。F20 文件名、画面时间码与原单一致。
- 清理对照。使用官方 FWXC-699 附件中的 60 秒 F60 英文素材。与历史去口水词用例 ERYE199-074 的原始 SHA-256 完全一致，附件文件名不同。
- 画质增强。只读重开同日 FWXC-774 的同一 F20 画质增强工程。进入编辑器为 0～20 秒原片单轨，原声内嵌。已按当前确认的单轨口径记为不适用独立原声编辑。

- X1 的 D 位于 5.96～17.96 秒，源区间 0～12 秒。
- X2 的 D 位于 5.96～17.96 秒，源区间 0～12 秒。

去口水词工程从成品卡进入及刷新重开后，均只显示带原声波形的视频轨。时间轴没有可选的独立原声行，裁头、裁尾及换轨三个变体因此阻塞。

#### 扩展和保存检查

- E1。在译文六轨工程中，按住 Alt 将原声末段向右移动 2 秒并刷新。预期只有目标原声的位置变化，源范围和其余轨保持。 实测通过，目标范围和源对应、非目标轨及同轨其他片段均符合预期。
- E2。在双语六轨工程中，按住 Alt 将第二段原声裁尾 0.5 秒。预期只有该段原声的源出点减少 0.5 秒，其余轨、原声旁段及起点保持。 实测通过，目标范围和源对应、非目标轨及同轨其他片段均符合预期。
- 双语六轨中的删除经过撤销和重做，刷新后目标原声仍已移除，其他轨及其他原声片段保持。
- 译文六轨补测中，原声末段从 19.38 秒移到约 21.37 秒，刷新仍保持。
- 独立原声试听。播放指针连续推进，临时启停状态已恢复。 原声隔离录音平均音量 -24.6 dBFS。

#### 测试会话及准备提示词

- 译文配音。 `将这条视频翻译成简体中文配音，并显示简体中文字幕。` [会话](https://app.cinlink.ai/c/dd0cb9a0-25f0-4399-8cff-d4111bddbff3)
- 双语配音。 `将这条视频翻译成简体中文配音，并显示中英双语字幕。` [会话](https://app.cinlink.ai/c/740d1731-0108-464b-91bc-38ce4012c7ea)
- 去口水词。 `去掉这条视频中的口水词和多余停顿，保留其余内容与原音。` [会话](https://app.cinlink.ai/c/aa069a97-3c2f-439b-85b8-920341ab1621)
- 增强编辑页对照。 `将这条视频的画质增强2倍，保留完整时长和原音。` [会话](https://app.cinlink.ai/c/25e64e46-3cd3-4f7b-9972-baf44300b5cf)

108 和 134 的结论对应本缺陷中的原声操作。译声、独立 D、字幕发起的操作及原声分割属于其他验收。

## 执行记录

在 Ego Lite 有头浏览器中使用三条新独立测试会话，五轨基线检查后在同一译配会话添加 D，形成六轨变体。所有写操作通过原生界面完成。用当前编辑器所渲染的工程数据只读核对素材引用、源区间、时间位置与静音状态。以 30 fps 的时间轴帧精度核对目标位置及范围。固定自动化状态为 PLAN，本轮脚本及全部可复查截图在专项证据目录。

## 证据

- [译文五轨实际工程基线](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/translated-baseline.png)
- [译文五轨原声单独右移](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/T1-move-after.png)
- [双语五轨原声裁头](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/T2-trim-head-after.png)
- [译文六轨原声换轨后其余轨保持](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/X1-cross-after.png)
- [双语六轨单独删除原声后重开](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/X2-delete-persisted.png)
- [去口水词成品进入编辑器只显示带内嵌原声的视频轨](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/C-native-baseline.png)
- [去口水词工程刷新后仍无独立可选的原声行](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/C-refreshed-no-separate-source.png)
- [画质增强原片单轨对照](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/E-original-single-track.png)
- [扩展一原声右移后重开](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/E1-X1-alt-move-move-persisted.png)
- [扩展二换一段原声裁尾](../../reports/fwxc-778-ego-prod-20261130/cloud-evidence/E2-X2-other-source-cue-trim-tail-after.png)
- [操作变体与扩展结论](../../reports/fwxc-778-ego-prod-20261130/rollup.json)
- [F20、F60 和 D 素材哈希校验](../../reports/fwxc-778-ego-prod-20261130/source-check.json)
- [云效写入回读](../../reports/fwxc-778-ego-prod-20261130/cloud-reread.json)
- [T1 · move 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T1-move-result.json)
- [T1 · trim-head 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T1-trim-head-result.json)
- [T1 · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T1-trim-tail-result.json)
- [T1 · cross 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T1-cross-result.json)
- [T2 · move 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T2-move-result.json)
- [T2 · trim-head 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T2-trim-head-result.json)
- [T2 · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T2-trim-tail-result.json)
- [T2 · cross 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/T2-cross-result.json)
- [X1 · move 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X1-move-result.json)
- [X1 · trim-head 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X1-trim-head-result.json)
- [X1 · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X1-trim-tail-result.json)
- [X1 · cross 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X1-cross-result.json)
- [X1 · delete 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X1-delete-result.json)
- [X2 · move 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X2-move-result.json)
- [X2 · trim-head 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X2-trim-head-result.json)
- [X2 · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X2-trim-tail-result.json)
- [X2 · cross 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X2-cross-result.json)
- [X2 · delete 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/X2-delete-result.json)
- [C · trim-head 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/C-trim-head-result.json)
- [C · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/C-trim-tail-result.json)
- [C · cross 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/C-cross-result.json)
- [E1-X1-alt-move · move 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/E1-X1-alt-move-move-result.json)
- [E2-X2-other-source-cue · trim-tail 轨道前后记录](../../reports/fwxc-778-ego-prod-20261130/E2-X2-other-source-cue-trim-tail-result.json)
- [translated 工作流任务与终态](../../reports/fwxc-778-ego-prod-20261130/translated-terminal.json)
- [bilingual 工作流任务与终态](../../reports/fwxc-778-ego-prod-20261130/bilingual-terminal.json)
- [cleaned 工作流任务与终态](../../reports/fwxc-778-ego-prod-20261130/cleaned-terminal.json)
- [独立原声试听录音](../../reports/fwxc-778-ego-prod-20261130/X1-source-audition.webm)

## 云效

云效评论 24663918 与 10 张截图已回读。原单当前状态「🤔AI提缺陷」。 [FWXC-778](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7a7ce8bc964253de2c9a615f29)
