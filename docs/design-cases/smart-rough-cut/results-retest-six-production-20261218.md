# AI 粗剪未通过用例复测

2026-12-18 10:49（北京时间）　生产环境，5 条通过，1 条未通过。从[云效计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe)的 100 条用例中回读 6 条未通过项。11:17 已同步并回读核验，目录现为 99 条通过、1 条未通过。[结构化记录](execution-status-retest-six-production-20261218.json)

| 用例与会话 | 结果 | 产物分 | 原关联问题 |
|---|---|---|---|
| [RCUT-006](https://app.cinlink.ai/c/ea2cc148-8d2d-46e5-9a22-debcbd6de764) | 通过 | 10/10 | [FWXC-1034](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4120805d7b5076dc81337d0e39) |
| [RCUT-033](https://app.cinlink.ai/c/b45844f4-2a33-411b-9d42-551f6be17fc3) | 通过 | 10/10 | [FWXC-975](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1a5f6cc512e9adbc8911355bcf) |
| [RCUT-062](https://app.cinlink.ai/c/7367c4af-0eec-488d-990f-121a26a362ef) | 通过 | 10/10 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [RCUT-063](https://app.cinlink.ai/c/f84ca292-961c-4f34-b58d-20bb7d39b357) | 通过 | 10/10 | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| RCUT-064 | 通过 | — | [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9) |
| [RCUT-095](https://app.cinlink.ai/c/c0193ec1-b57b-4000-b732-81df0e554670) | 未通过 | 10/10 | [FWXC-1111](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e4d63596bd2e63fc6b163fd4f9) |

**唯一复现的问题为 RCUT-095 首开预览失败。** 在时间轴 9.75 秒处，源画面停在 10.25 秒，重开后恢复到 14.75 秒。[首开报错](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-point3-timeline.png) · [重开恢复](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-reload-point3-timeline.png)

RCUT-006 按本次允许的新会话场景验收，女讲者视频留在首页输入框。未验证项目库内未选素材的隔离。

评分沿用脚本与交付说明 4 分、画面 3 分、声音 3 分。用例结论另计交互和时间轴，文件得分不代替整条用例的结论。

## 核验方式

对交付卡片和重开后手动导出的卡片分别取视频，完整解码，逐段比对源画面和原声。时长按视频帧计，006 的音频尾部延至 5.03 秒，063 和 095 延至 15.04 秒，视频分别为 5、15、15 秒。保留原画幅产生的上下留边符合脚本。

自动化工具直接保存下载时得到 11,135 字节的网页，已隔离。改从登录页面内读取视频，抽查 033 重导的同一下载地址与卡片视频，文件哈希一致。未将此现象归因为产品下载缺陷。

033、063 和 095 初次播放的 3.3 秒采样未观察到进度推进，随后在重开的工程内均实测到播放推进。另检查定位后的可见视频源时间和就绪状态。

## 逐条证据

### RCUT-006　脚本节点缺素材时说明缺口

另建会话。将 7MB.mp4 单独留在首页输入框，AI 粗剪只选 04_300秒_20镜头_有人声.mp4。提交消息仅列这一份视频。原项目在当前账号不可用，此处验证首页与粗剪的附件隔离，未覆盖同一项目素材库的权限边界。

展开「交付详情」明确说明缺少旗帜前蓝衣女讲者，只保留火车段。成片为 1280×720、120 帧，画面对应原片 38.42～43.42 秒，未混入女讲者，原声相关系数 0.982，测得偏移 0 毫秒。

时间轴只有 0～5 秒的一段，源入点 38.4167 秒。4/4 张缩略图和嵌入波形正常，音量 100%。首、中、尾均能准确定位，重开播放和重导结果一致。

[表单](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-form.png) · [附件字节数](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-bytes.json) · [交付](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-card.png) · [交付详情](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-delivery.png) · [处理过程](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-feedback.png) · [成片](../../../reports/rcut-retest-006-033-062-064-095-20261218/006.mp4) · [抽帧](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-frames.jpg) · [音画核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-analysis.json) · [时间轴](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-timeline.png) · [定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-points.json) · [重开](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-reload-timeline.png) · [重导](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-re.mp4) · [重导核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/006-re-analysis.json)

### RCUT-033　可选素材无效时按明确授权交付有效段

表单接受 A-近景.mp4 和 0 字节的 M-BAD-ZERO.mp4，提交时未提示剔除。

回复明确说明 M-BAD-ZERO.mp4 无法读取、已跳过。原片前 4 秒交付，1720×720、96 帧，无音轨、无黑帧，未拼入占位画面。

时间轴 0～4 秒只有 A，缩略图 3/3，无波形。首、中、尾三处定位准确。重开后轨道一致，播放推进正常，重导结果也只有 A 的前 4 秒。

[表单](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-form.png) · [附件字节数](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-bytes.json) · [交付](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-card.png) · [处理过程](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-feedback.png) · [成片](../../../reports/rcut-retest-006-033-062-064-095-20261218/033.mp4) · [抽帧](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-frames.jpg) · [音画核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-analysis.json) · [时间轴](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-timeline.png) · [定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-points.json) · [重开](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-reload-timeline.png) · [重导](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-re.mp4) · [重导核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/033-re-analysis.json)

### RCUT-062　空素材区一次拖入两段视频

将 A、C 一次拖入选择视频素材区域，均进入弹窗，首页未新增附件，消息包含两份。

1280×720，15 秒，360 帧，全程无音轨。C 前 6 秒接 A 前 9 秒，第 6 秒硬切，内容与源片一致。

首开时间轴两段源入点都是 0，缩略图 10/10，没有波形，4 个定位点正确。重开后轨道和播放正常，重导音画与首版一致。

[表单](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-form.png) · [拖放记录](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-drop.json) · [拖入后](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-after-drag.png) · [交付](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-card.png) · [成片](../../../reports/rcut-retest-006-033-062-064-095-20261218/062.mp4) · [抽帧](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-frames.jpg) · [音画核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-analysis.json) · [时间轴](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-timeline.png) · [定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-points.json) · [重开](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-reload-timeline.png) · [重导](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-re.mp4) · [重导核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/062-re-analysis.json)

### RCUT-063　已选视频后拖入另一段追加

先选 A，再拖入 9s.mp4。弹窗保留 A 并追加新视频，首页未新增附件，消息包含两份。

1080×1080，15 秒，450 帧。前 8 秒为无声的 A，第 8 秒切到桌前男子，尾段取 9s.mp4 的前 7 秒，声音与原片匹配，测得偏移 0 毫秒。

时间轴分段为 0～8 和 8～15 秒，缩略图 10/10，仅后段有波形。4 个定位点含切点前后均准确。重开后可播放，轨道与重导音画一致。

[表单](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-form.png) · [拖放记录](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-drop.json) · [附件字节数](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-bytes.json) · [拖入后](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-after-drag.png) · [交付](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-card.png) · [成片](../../../reports/rcut-retest-006-033-062-064-095-20261218/063.mp4) · [抽帧](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-frames.jpg) · [音画核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-analysis.json) · [时间轴](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-timeline.png) · [定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-points.json) · [重开](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-reload-timeline.png) · [重导](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-re.mp4) · [重导核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/063-re-analysis.json)

### RCUT-064　混拖图片和音频不污染视频清单

保留 A 后混拖 B-工厂.png、W30.wav。弹窗同时点名拒绝两份文件，A 仍在，首页附件为空。取消前后可见的 21 个会话标识完全一致。此例要求停止，无成片、无时间轴，不计分。

[拖放记录](../../../reports/rcut-retest-006-033-062-064-095-20261218/064-drop.json) · [附件字节数](../../../reports/rcut-retest-006-033-062-064-095-20261218/064-bytes.json) · [拖入后](../../../reports/rcut-retest-006-033-062-064-095-20261218/064-after-drag.png) · [取消后](../../../reports/rcut-retest-006-033-062-064-095-20261218/064-closed.png)

### RCUT-095　人声、静音、配乐三段在竖片中衔接

按人声、无音轨、背景音乐的顺序各取原片第 10～15 秒，指定 9∶16。重点检查 9.75 秒预览及 10.25 秒切换。

1080×1920，15 秒，450 帧。首次与重导均完整保留画面，三个源入点均为 10 秒。0～5 秒人声，5～10 秒静音，10～15 秒为原配乐，两段原声均无可测时移。

首开和重开均为连续三段，每段 5 秒，12/12 张缩略图加载完成，只有首尾显示波形。首开预览 6 个定位点中有 2 个报错。5.25 秒与 9.75 秒均提示「无法加载预览」，后者的可见视频停在源 10.25 秒，应为 14.75 秒。10.25 秒进入第三段后恢复。重开 6/6 正确，9.75 秒对应源 14.75 秒。FWXC-1111 本轮首开复现，按未通过记录。

[表单](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-form.png) · [附件字节数](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-bytes.json) · [交付](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-card.png) · [成片](../../../reports/rcut-retest-006-033-062-064-095-20261218/095.mp4) · [抽帧](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-frames.jpg) · [音画核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-analysis.json) · [时间轴](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-timeline.png) · [定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-points.json) · [9.75 秒](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-point3-timeline.png) · [重开](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-reload-timeline.png) · [重开定位](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-reload-points.json) · [重开 9.75 秒](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-reload-point3-timeline.png) · [重导](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-re.mp4) · [重导核验](../../../reports/rcut-retest-006-033-062-064-095-20261218/095-re-analysis.json)

## 云效复测同步

2026-12-18 11:17（北京时间）已核对 6 条计划执行记录和 4 张缺陷。[云效回读记录](../../../reports/testhub-rcut-retest-six-20261218/verified.json)

| 用例 | 计划状态 | 缺陷 | 缺陷状态 |
|---|---|---|---|
| RCUT-006 | 通过 | FWXC-1034 | 待确认 → 已关闭 |
| RCUT-033 | 通过 | FWXC-975 | 待确认 → 已关闭 |
| RCUT-062、063、064 | 通过 | FWXC-1102 | 已修复 → 已关闭 |
| RCUT-095 | 未通过 | FWXC-1111 | 保持「🤔AI提缺陷」，未解决 |

006 的计划执行记录未直接关联缺陷，依据原提交记录和缺陷标题核对后关闭。FWXC-1102 与音乐踩点共用，本轮仅更新 AI 粗剪计划状态。原有关联及其他用例状态保持不变。
