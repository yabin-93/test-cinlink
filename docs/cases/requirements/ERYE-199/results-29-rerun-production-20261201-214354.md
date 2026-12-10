# ERYE-199 指定 29 条用例生产复测

2026-12-01 · CinLink 生产环境 · Ego Lite 有头浏览器

本轮使用新建的测试项目，记录 10 通过、19 失败、0 阻塞。任一满足前置的变体出现偏差即判用例失败；阻塞区分前置缺口、试听和工程重开等验收缺口。

添加字幕及其他非配音工作流按原声内嵌视频轨的预期验收。翻译配音验收视频和独立 BGM 的双向联动，原声、译声及字幕独立。SRT 结果卡以字幕文件下载交付。

[本轮项目记录](../../../../reports/erye199-29-rerun-production-20261201-214354/project.json) · [批次原始数据](../../../../reports/erye199-29-rerun-production-20261201-214354/retest-index.json)

变体 S0/S1 为添加原文/译文字幕，T1/T2 为译文/双语配音，X1/X2 在相应配音基线上增加独立音频，E/C/H/G 分别为画质增强、去口水词、高光、AI 生视频。

043 按修订后采样率验收，立体声允许 44.1 kHz 或 48 kHz。075 按 29.8～30.2 秒验收成片。

## 用例结果

| 用例 | 场景 | 本轮结果 | 实际观察 |
|---|---|---|---|
| [ERYE199-042](#erye199-042) | 对白与音乐的片段音量 | 通过 | 对白 58% → 0% → 58%，音乐 30% → 15% → 30%。两次刷新值正确。对照 WAV 确认对白 0% 时只剩音乐，音乐降至 15% 后信号约减半。 |
| [ERYE199-043](#erye199-043) | 声道映射与 WAV 导出 | 通过 | 单声道 实际 WAV 为 1 声道、48000 Hz，验收采样率 48 kHz，声道主频和顺序一致。六声道 工程混音支持单声道或双声道。立体声 实际 WAV 为 2 声道、44100 Hz，验收采样率 44.1 或 48 kHz，声道主频和顺序一致。 |
| [ERYE199-045](#erye199-045) | 独立恢复中段配乐 | 通过 | 中段配乐调到 15% 并保存，恢复 50% 后刷新仍为 50%。前后段保持 50%，对白保持 100%。三组 WAV 证实仅中段音乐减弱，恢复后回到基线。 |
| [ERYE199-053](#erye199-053) | 异常 SRT 导入 | 失败 | 异常 SRT 缺少明确拒绝反馈。原 A/B 字幕保持，后续合法编辑可保存。 |
| [ERYE199-054](#erye199-054) | 组合修改、撤销和重做 | 通过 | 一次修改两项、一次撤销及重做均保留手动静音；150%非法组合被整批拒绝，未留下部分变化。 |
| [ERYE199-075](#erye199-075) | 30 秒高光时长及源映射 | 通过 | 成片 30.144 秒，符合 29.8～30.2 秒。两段画面与原声匹配，接缝可播放，返回后重进同一工程。 |
| [ERYE199-083](#erye199-083) | 视频分割 | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」。 |
| [ERYE199-085](#erye199-085) | 视频裁头及裁尾 | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」。 |
| [ERYE199-086](#erye199-086) | 视频跨轨 | 失败 | 片段换轨后的业务角色、源范围或原有轨道发生偏差。实际拖到空白轨区后，指定片段未换到新的同类型轨。 |
| [ERYE199-091](#erye199-091) | BGM 发起分割 | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期。 |
| [ERYE199-093](#erye199-093) | BGM 发起裁剪 | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期。 |
| [ERYE199-094](#erye199-094) | BGM 跨轨 | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 |
| [ERYE199-096](#erye199-096) | 原声独立平移 | 失败 | 原声片段由 19.38 秒实际到 19.38 秒，预期 20.38 秒。其他轨保持原样。 页面提示「片段超出原素材时长」。 |
| [ERYE199-097](#erye199-097) | 原声独立裁剪 | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 |
| [ERYE199-099](#erye199-099) | 译声分割 | 失败 | 选中译声句后分割未生成两段，页面出现「请选择可分割的音频片段」。已触发编辑，目标片段的数量、起点或源范围不符合预期。 |
| [ERYE199-101](#erye199-101) | 译声独立裁剪 | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 |
| [ERYE199-103](#erye199-103) | 字幕编辑隔离 | 失败 | 首条译文改为核验文本后，中文内容重新分配到相邻字幕条；英文原文仍可见。 |
| [ERYE199-104](#erye199-104) | 四类声音分别调为 50% | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True。 |
| [ERYE199-107](#erye199-107) | 视频及 BGM 双向裁剪 | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期。 |
| [ERYE199-108](#erye199-108) | 独立音频剪辑隔离 | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期。 |
| [ERYE199-111](#erye199-111) | 四步组合编辑恢复 | 失败 | 四步复合历史校验未通过，先在「move-linked」步骤出现结果偏差。 |
| [ERYE199-114](#erye199-114) | 四路混音 | 通过 | 三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.03%。三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.02%。 |
| [ERYE199-117](#erye199-117) | 六轨多选与取消 | 失败 | Ctrl 增减计数正确，点时间轴空白后仍保留 3 个选中对象。 |
| [ERYE199-119](#erye199-119) | 关联复制粘贴 | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。粘贴未形成预期副本，页面提示「片段超出原素材时长」。 |
| [ERYE199-120](#erye199-120) | 六类目标批量复制 | 失败 | 粘贴未形成预期副本，页面提示「Copied voice parent is absent from target project」。 |
| [ERYE199-121](#erye199-121) | 关联剪切粘贴 | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。粘贴未形成预期副本，页面提示「片段超出原素材时长」。 |
| [ERYE199-122](#erye199-122) | 重复粘贴后副本独立 | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。 |
| [ERYE199-124](#erye199-124) | 字幕框 Delete 与 Backspace | 通过 | 字幕文字独立编辑，非目标轨、时码、撤销重做及刷新保持。 |
| [ERYE199-127](#erye199-127) | 文字框快捷键与时间轴隔离 | 失败 | 文字按键独立=True，音视频保持=False，重开后保存=True；输入前播放头为 10 秒。 |

## 每条用例核验记录

<a id="erye199-042"></a>

### ERYE199-042 对白与音乐的片段音量

**通过**。对白 58% → 0% → 58%，音乐 30% → 15% → 30%。两次刷新值正确。对照 WAV 确认对白 0% 时只剩音乐，音乐降至 15% 后信号约减半。

[对白 58%／音乐 30% WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/042/mix-58-30.wav) · [对白 0% 对照 WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/042/mix-0-30.wav) · [音乐 15% 对照 WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/042/mix-58-15.wav)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 通过 | 对白 58% → 0% → 58%，音乐 30% → 15% → 30%。两次刷新值正确。对照 WAV 确认对白 0% 时只剩音乐，音乐降至 15% 后信号约减半。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/042/verified-outcome.json) |

<a id="erye199-043"></a>

### ERYE199-043 声道映射与 WAV 导出

**通过**。单声道 实际 WAV 为 1 声道、48000 Hz，验收采样率 48 kHz，声道主频和顺序一致。六声道 工程混音支持单声道或双声道。立体声 实际 WAV 为 2 声道、44100 Hz，验收采样率 44.1 或 48 kHz，声道主频和顺序一致。

[单声道 WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/mono/audio.wav) · [立体声 WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/stereo/audio.wav) · [5.1 提示截图](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/multi/unsupported.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| mono | 通过 | 实际 WAV 为 1 声道、48000 Hz，验收采样率 48 kHz，声道主频和顺序一致 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/mono/actual-channel-result.json) |
| multi | 通过 | 工程混音支持单声道或双声道 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/multi/actual-channel-result.json) |
| stereo | 通过 | 实际 WAV 为 2 声道、44100 Hz，验收采样率 44.1 或 48 kHz，声道主频和顺序一致 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/043/isolated/stereo/actual-channel-result.json) |

<a id="erye199-045"></a>

### ERYE199-045 独立恢复中段配乐

**通过**。中段配乐调到 15% 并保存，恢复 50% 后刷新仍为 50%。前后段保持 50%，对白保持 100%。三组 WAV 证实仅中段音乐减弱，恢复后回到基线。

[基线 WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/045/mix-baseline-50.wav) · [中段 15% WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/045/mix-mid-15.wav) · [恢复 50% WAV](../../../../reports/erye199-29-rerun-production-20261201-214354/045/mix-restored-50.wav)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 通过 | 中段配乐调到 15% 并保存，恢复 50% 后刷新仍为 50%。前后段保持 50%，对白保持 100%。三组 WAV 证实仅中段音乐减弱，恢复后回到基线。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/045/verified-outcome.json) |

<a id="erye199-053"></a>

### ERYE199-053 异常 SRT 导入

**失败**。异常 SRT 缺少明确拒绝反馈。原 A/B 字幕保持，后续合法编辑可保存。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/053/failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 失败 | 异常SRT的拒绝反馈、原字幕保护或后续合法编辑至少一项未符合预期。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/053/outcome.json) |

<a id="erye199-054"></a>

### ERYE199-054 组合修改、撤销和重做

**通过**。一次修改两项、一次撤销及重做均保留手动静音；150%非法组合被整批拒绝，未留下部分变化。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/054/invalid-transaction-after.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 通过 | 一次修改两项、一次撤销及重做均保留手动静音；150%非法组合被整批拒绝，未留下部分变化。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/054/outcome.json) |

<a id="erye199-075"></a>

### ERYE199-075 30 秒高光时长及源映射

**通过**。成片 30.144 秒，符合 29.8～30.2 秒。两段画面与原声匹配，接缝可播放，返回后重进同一工程。

[高光成片](../../../../reports/erye199-29-rerun-production-20261201-214354/075/native-product.mp4) · [画面与原声对照](../../../../reports/erye199-29-rerun-production-20261201-214354/075/result.json)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 通过 | 成片 30.144 秒，符合 29.8～30.2 秒。两段画面与原声匹配，接缝可播放，返回后重进同一工程。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/075/verified-outcome.json) |

<a id="erye199-083"></a>

### ERYE199-083 视频分割

**失败**。配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/083/T1-V-split-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/083/T2-V-split-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| C／V／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/C-V-split-retest.json) |
| E／V／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/E-V-split-retest.json) |
| G／V／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/G-V-split-retest.json) |
| H／V／split | 阻塞 | 目标步骤已完成，刷新持久化证据不足 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/H-V-split-retest.json) |
| S0／V／split | 阻塞 | 目标步骤已完成，刷新持久化证据不足 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/S0-V-split-retest.json) |
| S1／V／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/S1-V-split-retest.json) |
| T1／V／split | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/T1-V-split-retest.json) |
| T2／V／split | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/083/T2-V-split-retest.json) |

<a id="erye199-085"></a>

### ERYE199-085 视频裁头及裁尾

**失败**。配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T1-V-trim-head-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T2-V-trim-head-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| C／V／trim-head | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/C-V-trim-head-retest.json) |
| C／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/C-V-trim-tail-retest.json) |
| E／V／trim-head | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/E-V-trim-head-retest.json) |
| E／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/E-V-trim-tail-retest.json) |
| G／V／trim-head | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/G-V-trim-head-retest.json) |
| G／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/G-V-trim-tail-retest.json) |
| H／V／trim-head | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/H-V-trim-head-retest.json) |
| H／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/H-V-trim-tail-retest.json) |
| S0／V／trim-head | 阻塞 | 目标步骤已完成，刷新持久化证据不足 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/S0-V-trim-head-retest.json) |
| S0／V／trim-tail | 阻塞 | 目标步骤已完成，刷新持久化证据不足 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/S0-V-trim-tail-retest.json) |
| S1／V／trim-head | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/S1-V-trim-head-retest.json) |
| S1／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/S1-V-trim-tail-retest.json) |
| T1／V／trim-head | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T1-V-trim-head-retest.json) |
| T1／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T1-V-trim-tail-retest.json) |
| T2／V／trim-head | 失败 | 配音工程中目标片段和关联片段未完成本次编辑，现场出现「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T2-V-trim-head-retest.json) |
| T2／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/085/T2-V-trim-tail-retest.json) |

<a id="erye199-086"></a>

### ERYE199-086 视频跨轨

**失败**。片段换轨后的业务角色、源范围或原有轨道发生偏差。实际拖到空白轨区后，指定片段未换到新的同类型轨。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/086/C-V-cross-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/086/T1-V-cross-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/086/T2-V-cross-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| C／V／cross | 失败 | 片段换轨后的业务角色、源范围或原有轨道发生偏差。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/C-V-cross-retest.json) |
| E／V／cross | 通过 | 纵向换轨、重开及后续平移已核验。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/E-V-cross-retest.json) |
| G／V／cross | 通过 | 纵向换轨、重开及后续平移已核验。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/G-V-cross-retest.json) |
| H／V／cross | 通过 | 纵向换轨、重开及后续平移已核验。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/H-V-cross-retest.json) |
| S0／V／cross | 阻塞 | page.goto timed out after 28000ms waiting for domcontentloaded; the navigation to "https://app.cinlink.ai/c/2c4e7593-31c7-4c1d-a061-efeb239ed720" had not committed and was stopped, so the Page still shows its previous document. Retry page.goto(url, { timeout }) with a longer timeout, or continue on a new Page from task.newPage(). | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/S0-V-cross-retest.json) |
| S1／V／cross | 阻塞 | 换轨已发生，后续撤销重做或刷新核验待补齐。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/S1-V-cross-retest.json) |
| T1／V／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/T1-V-cross-retest.json) |
| T2／V／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/086/T2-V-cross-retest.json) |

<a id="erye199-091"></a>

### ERYE199-091 BGM 发起分割

**失败**。已触发编辑，目标片段及关联片段均未达到用例预期。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/091/T1-B-split-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/091/T2-B-split-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/091/X1-B-split-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/091/X2-B-split-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／B／split | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/091/T1-B-split-retest.json) |
| T2／B／split | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/091/T2-B-split-retest.json) |
| X1／B／split | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/091/X1-B-split-retest.json) |
| X2／B／split | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/091/X2-B-split-retest.json) |

<a id="erye199-093"></a>

### ERYE199-093 BGM 发起裁剪

**失败**。已触发编辑，目标片段及关联片段均未达到用例预期。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T1-B-trim-head-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T2-B-trim-head-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X1-B-trim-head-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X2-B-trim-head-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T1-B-trim-head-retest.json) |
| T1／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T1-B-trim-tail-retest.json) |
| T2／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T2-B-trim-head-retest.json) |
| T2／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/T2-B-trim-tail-retest.json) |
| X1／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X1-B-trim-head-retest.json) |
| X1／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X1-B-trim-tail-retest.json) |
| X2／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X2-B-trim-head-retest.json) |
| X2／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/093/X2-B-trim-tail-retest.json) |

<a id="erye199-094"></a>

### ERYE199-094 BGM 跨轨

**失败**。实际拖到空白轨区后，指定片段未换到新的同类型轨。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/094/T1-B-cross-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/094/T2-B-cross-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/094/X1-B-cross-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/094/X2-B-cross-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／B／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/094/T1-B-cross-retest.json) |
| T2／B／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/094/T2-B-cross-retest.json) |
| X1／B／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/094/X1-B-cross-retest.json) |
| X2／B／cross | 失败 | 实际拖到空白轨区后，指定片段未换到新的同类型轨。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/094/X2-B-cross-retest.json) |

<a id="erye199-096"></a>

### ERYE199-096 原声独立平移

**失败**。原声片段由 19.38 秒实际到 19.38 秒，预期 20.38 秒。其他轨保持原样。 页面提示「片段超出原素材时长」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/096/X1-qualified-zoom3-O-move-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/096/X2-qualified-zoom3-O-move-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／O／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/096/T1-O-move-retest.json) |
| T2／O／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/096/T2-O-move-retest.json) |
| X1／O／move | 失败 | 原声片段由 19.38 秒实际到 19.38 秒，预期 20.38 秒。其他轨保持原样。 页面提示「片段超出原素材时长」。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/096/X1-qualified-zoom3-O-move-retest.json) |
| X2／O／move | 失败 | 原声片段由 19.38 秒实际到 19.38 秒，预期 20.38 秒。其他轨保持原样。 页面提示「片段超出原素材时长」。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/096/X2-qualified-zoom3-O-move-retest.json) |

<a id="erye199-097"></a>

### ERYE199-097 原声独立裁剪

**通过**。同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。

[X1 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X1-audio/result.json) · [X2 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X2-audio/result.json)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／O／trim-head | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/T1-O-trim-head-retest.json) |
| T1／O／trim-tail | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/T1-O-trim-tail-retest.json) |
| T2／O／trim-head | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/T2-O-trim-head-retest.json) |
| T2／O／trim-tail | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/T2-O-trim-tail-retest.json) |
| X1／O／trim-head | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X1-O-trim-head-retest.json) |
| X1／O／trim-tail | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X1-O-trim-tail-retest.json) |
| X2／O／trim-head | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X2-O-trim-head-retest.json) |
| X2／O／trim-tail | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/097/X2-O-trim-tail-retest.json) |

<a id="erye199-099"></a>

### ERYE199-099 译声分割

**失败**。选中译声句后分割未生成两段，页面出现「请选择可分割的音频片段」。已触发编辑，目标片段的数量、起点或源范围不符合预期。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/099/T1-T-split-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/099/T2-T-split-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/099/X1-T-split-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/099/X2-T-split-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／T／split | 失败 | 选中译声句后分割未生成两段，页面出现「请选择可分割的音频片段」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/099/T1-T-split-retest.json) |
| T2／T／split | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/099/T2-T-split-retest.json) |
| X1／T／split | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/099/X1-T-split-retest.json) |
| X2／T／split | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/099/X2-T-split-retest.json) |

<a id="erye199-101"></a>

### ERYE199-101 译声独立裁剪

**通过**。同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。

[X1 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X1-audio/result.json) · [X2 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X2-audio/result.json)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| T1／T／trim-head | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/T1-T-trim-head-retest.json) |
| T1／T／trim-tail | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/T1-T-trim-tail-retest.json) |
| T2／T／trim-head | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/T2-T-trim-head-retest.json) |
| T2／T／trim-tail | 通过 | 同一源音轨已在配对工程通过 WAV 对照；本工程裁剪、撤销重做与重开均验证。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/T2-T-trim-tail-retest.json) |
| X1／T／trim-head | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X1-T-trim-head-retest.json) |
| X1／T／trim-tail | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X1-T-trim-tail-retest.json) |
| X2／T／trim-head | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X2-T-trim-head-retest.json) |
| X2／T／trim-tail | 通过 | 裁去指定 0.5 秒后，同源 WAV 在保留区间及其他语句不变，被裁区域静音；本轮编辑和重开证据见记录。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/101/X2-T-trim-tail-retest.json) |

<a id="erye199-103"></a>

### ERYE199-103 字幕编辑隔离

**失败**。首条译文改为核验文本后，中文内容重新分配到相邻字幕条；英文原文仍可见。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/103/X2-editing.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/103/X2-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1 | 阻塞 | 首条编辑、轨道隔离和撤销重做已核对；从会话重开后的对应编辑结果仍待复核 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/103/X1-result.json) |
| X2 | 失败 | 首条译文改为核验文本后，中文内容重新分配到相邻字幕条；英文原文仍可见 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/103/X2-result.json) |

<a id="erye199-104"></a>

### ERYE199-104 四类声音分别调为 50%

**通过**。页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True。

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／B | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X1-B-native-audio-role-result.json) |
| X1／D | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X1-D-native-audio-role-result.json) |
| X1／O | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X1-O-native-audio-role-result.json) |
| X1／T | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X1-T-native-audio-role-result.json) |
| X2／B | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X2-B-native-audio-role-result.json) |
| X2／D | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X2-D-native-audio-role-result.json) |
| X2／O | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X2-O-native-audio-role-result.json) |
| X2／T | 通过 | 页面音量 50%，其他轨保持=True，静音隔离=True，重开保持=True | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/104/X2-T-native-audio-role-result.json) |

<a id="erye199-107"></a>

### ERYE199-107 视频及 BGM 双向裁剪

**失败**。已触发编辑，目标片段及关联片段均未达到用例预期。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-B-trim-head-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-V-trim-head-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-B-trim-head-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-V-trim-head-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-B-trim-head-retest.json) |
| X1／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-B-trim-tail-retest.json) |
| X1／V／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-V-trim-head-retest.json) |
| X1／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X1-V-trim-tail-retest.json) |
| X2／B／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-B-trim-head-retest.json) |
| X2／B／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-B-trim-tail-retest.json) |
| X2／V／trim-head | 失败 | 已触发编辑，目标片段及关联片段均未达到用例预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-V-trim-head-retest.json) |
| X2／V／trim-tail | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/107/X2-V-trim-tail-retest.json) |

<a id="erye199-108"></a>

### ERYE199-108 独立音频剪辑隔离

**失败**。已触发编辑，目标片段的数量、起点或源范围不符合预期。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-D-move-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-T-split-failure.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-D-move-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-T-split-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／D／move | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-D-move-retest.json) |
| X1／D／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-D-split-retest.json) |
| X1／O／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-O-move-retest.json) |
| X1／O／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-O-split-retest.json) |
| X1／T／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-T-move-retest.json) |
| X1／T／split | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X1-T-split-retest.json) |
| X2／D／move | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-D-move-retest.json) |
| X2／D／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-D-split-retest.json) |
| X2／O／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-O-move-retest.json) |
| X2／O／split | 通过 | 片段与关联、非目标核验后检查撤销重做 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-O-split-retest.json) |
| X2／T／move | 阻塞 | 首轮右移后可能与同轨后段重叠，需用无碰撞片段核验 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-T-move-retest.json) |
| X2／T／split | 失败 | 已触发编辑，目标片段的数量、起点或源范围不符合预期 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/108/X2-T-split-retest.json) |

<a id="erye199-111"></a>

### ERYE199-111 四步组合编辑恢复

**失败**。四步复合历史校验未通过，先在「move-linked」步骤出现结果偏差。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/111/compound-steps-at-T-split.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| 本轮 | 失败 | 四步复合历史校验未通过，先在「move-linked」步骤出现结果偏差。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/111/outcome.json) |

<a id="erye199-114"></a>

### ERYE199-114 四路混音

**通过**。三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.03%。三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.02%。

[X1 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X1-audio/result.json) · [X2 音频核验](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X2-audio/result.json) · [X1 原字幕与预览核验](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X1-audio/caption-review.json) · [X2 原字幕与预览核验](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X2-audio/caption-review.json)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1 | 通过 | 三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.03%。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X1-mix-result.json) |
| X2 | 通过 | 三段 WAV 与译声、BGM、独立音频的叠加结果一致；原声静音，独立音频仅在 6～18 秒，核对两处原始字幕和 0～20 秒预览，逐项撤销重做与刷新均保持。三段混音误差 0.02%, 0.03%, 0.02%。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/114/X2-mix-result.json) |

<a id="erye199-117"></a>

### ERYE199-117 六轨多选与取消

**失败**。Ctrl 增减计数正确，点时间轴空白后仍保留 3 个选中对象。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/117/X1-117-confirmed-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/117/X2-117-confirmed-failure.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1 | 失败 | Ctrl 增减计数正确，点时间轴空白后仍保留 3 个选中对象 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/117/X1-117-confirmed-result.json) |
| X2 | 失败 | Ctrl 增减计数正确，点时间轴空白后仍保留 3 个选中对象 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/117/X2-117-confirmed-result.json) |

<a id="erye199-119"></a>

### ERYE199-119 关联复制粘贴

**失败**。粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。粘贴未形成预期副本，页面提示「片段超出原素材时长」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X1-B-30-after-paste.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X1-V-30-after-paste.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X2-B-30-after-paste.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X2-V-30-after-paste.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X1-B-retest-clipboard.json) |
| X1／V | 失败 | 粘贴未形成预期副本，页面提示「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X1-V-retest-clipboard.json) |
| X2／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X2-B-retest-clipboard.json) |
| X2／V | 失败 | 粘贴未形成预期副本，页面提示「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/119/X2-V-retest-clipboard.json) |

<a id="erye199-120"></a>

### ERYE199-120 六类目标批量复制

**失败**。粘贴未形成预期副本，页面提示「Copied voice parent is absent from target project」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X1-all-failure.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X1-all-verified-30-after-paste.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X2-all-failure.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X2-all-verified-30-after-paste.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／all | 失败 | 粘贴未形成预期副本，页面提示「Copied voice parent is absent from target project」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X1-all-retest-clipboard.json) |
| X2／all | 失败 | 粘贴未形成预期副本，页面提示「Copied voice parent is absent from target project」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/120/X2-all-retest-clipboard.json) |

<a id="erye199-121"></a>

### ERYE199-121 关联剪切粘贴

**失败**。粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。粘贴未形成预期副本，页面提示「片段超出原素材时长」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-B-30-after-paste.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-D-30-after-paste.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-V-30-after-paste.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-B-30-after-paste.png) · [截图 5](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-D-30-after-paste.png) · [截图 6](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-V-30-after-paste.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-B-retest-clipboard.json) |
| X1／D | 失败 | 粘贴未形成预期副本，页面提示「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-D-retest-clipboard.json) |
| X1／V | 失败 | 粘贴未形成预期副本，页面提示「粘贴弹窗未提供可用轨道或确认按钮禁用」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X1-V-retest-clipboard.json) |
| X2／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-B-retest-clipboard.json) |
| X2／D | 失败 | 粘贴未形成预期副本，页面提示「片段超出原素材时长」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-D-retest-clipboard.json) |
| X2／V | 失败 | 粘贴未形成预期副本，页面提示「粘贴弹窗未提供可用轨道或确认按钮禁用」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/121/X2-V-retest-clipboard.json) |

<a id="erye199-122"></a>

### ERYE199-122 重复粘贴后副本独立

**失败**。粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X1-B-30-after-paste.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X1-B-60-after-paste.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X2-B-30-after-paste.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X2-B-60-after-paste.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X1-B-retest-clipboard.json) |
| X2／B | 失败 | 粘贴未形成预期副本，页面提示「原声片段只能随关联视频一起粘贴」 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/122/X2-B-retest-clipboard.json) |

<a id="erye199-124"></a>

### ERYE199-124 字幕框 Delete 与 Backspace

**通过**。字幕文字独立编辑，非目标轨、时码、撤销重做及刷新保持。

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1 | 通过 | 字幕文字独立编辑，非目标轨、时码、撤销重做及刷新保持。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/124/X1-result.json) |
| X2 | 通过 | 字幕文字独立编辑，非目标轨、时码、撤销重做及刷新保持。 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/124/X2-result.json) |

<a id="erye199-127"></a>

### ERYE199-127 文字框快捷键与时间轴隔离

**失败**。文字按键独立=True，音视频保持=False，重开后保存=True；输入前播放头为 10 秒。

[截图 1](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X1-dubbing-after-open.png) · [截图 2](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X1-dubbing-native-focus.png) · [截图 3](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X2-dubbing-after-open.png) · [截图 4](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X2-dubbing-native-focus.png)

| 变体 | 本轮结果 | 实测 | 核验数据 |
|---|---|---|---|
| X1／caption | 阻塞 | 文字按键独立=True，音视频保持=True，重开后保存=False；输入前播放头为 8.6 秒 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X1-caption-text-focus-result.json) |
| X1／dubbing | 失败 | 文字按键独立=True，音视频保持=False，重开后保存=True；输入前播放头为 10 秒 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X1-dubbing-text-focus-result.json) |
| X2／caption | 阻塞 | 文字按键独立=True，音视频保持=True，重开后保存=False；输入前播放头为 5 秒 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X2-caption-text-focus-result.json) |
| X2／dubbing | 失败 | 文字按键独立=True，音视频保持=False，重开后保存=True；输入前播放头为 10 秒 | [核验记录](../../../../reports/erye199-29-rerun-production-20261201-214354/127/X2-dubbing-text-focus-result.json) |
