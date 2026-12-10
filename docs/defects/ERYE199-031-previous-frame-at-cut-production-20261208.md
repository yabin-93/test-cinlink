# ERYE199-031 视频切点「上一帧」跳过末帧

2026-12-08 已同步至云效 cinlink-WEB，状态为「🤔AI提缺陷」。已核验正文、两张嵌入截图和两个复现视频。 [FWXC-948](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7552bfff24b8439efc7a061de3)

**现象**

同一视频轨上的两个 30 fps 视频在 5 秒首尾相接。暂停在切点点击「上一帧」，画面跳过第一段的最后一帧 A 149，显示 A 148。刷新重开同一工程后可复现。

**前置步骤**

1. 在生产环境登录 CinLink，账号可编辑视频工程。本次使用 Windows 上的 Ego Lite。
2. 下载附件 A.mp4 和 B.mp4。两段视频各 5 秒、30 fps，画面帧号均从 000 到 149。
3. 新建测试项目、会话和普通视频工程。用 A.mp4 建工程，从「媒体 → 导入素材」登记 B.mp4。

**提示词**

组接工程时提交以下指令。

> 将已登记的 B.mp4 完整放到当前视频轨 5～10 秒，紧接 A.mp4，保留两段原声和各自完整范围，保存当前工程。

**复现步骤**

1. 确认同一视频轨只有 A（0～5 秒）和 B（5～10 秒），均为 1 倍速，原声启用，工程已同步。
2. 暂停播放，将播放头定位到 5.00 秒，预览显示 B 000。
3. 在时间轴上方打开「更多播放控制」，点一次「上一帧」，记录预览画面的帧号。
4. 连点两次「下一帧」，依次记录返回切点及后续一帧的画面。
5. 刷新并重开同一工程，重复步骤 2～3。再直接将预览进度定位到 4.97 秒，对照 A.mp4 的末帧。

**实际结果**

两次从 5.00 秒点击「上一帧」均显示 A 148。随后两次「下一帧」依次显示 B 000、B 001。直接定位到 4.97 秒可看到 A 149，源文件最后一帧同样为 A 149。

**预期结果**

从 B 000 点击一次「上一帧」应显示 A 149。再点一次「下一帧」应回到 B 000，随后显示 B 001。

**影响**

逐帧检查相邻片段时，编辑人员可能漏看前一段的最后一帧，影响切点画面验收。连续播放抽样的声画按 A→B 切换。

**补充**

用例 ERYE199-031，2026-12-08 生产环境复现两次。附件包含复现素材、刷新后失败截图及源帧对照。失败截图仅截取编辑器区域。

[本轮测试会话](https://app.cinlink.ai/c/05642f0c-8b0e-454e-b8c1-dacf4f8f76f2)

**失败截图**

[刷新后从 5.00 秒点「上一帧」，编辑器显示 A 148。](../../reports/yunxiao/ERYE199-031-PROD-PREVIOUS-FRAME-AT-CUT-20261208-input/031-previous-frame-after-refresh.png) · [源文件末帧为 A 149。两次按「上一帧」均显示 A 148，直接定位到 4.97 秒显示 A 149。](../../reports/yunxiao/ERYE199-031-PROD-PREVIOUS-FRAME-AT-CUT-20261208-input/031-frame-comparison.png)

## 查重记录

全部状态共读取 759 条唯一缺陷。分页返回 200、200、200、159、0 条，回读 26 条候选的正文。未发现相同触发动作和实测表现。

- FWXC-479 涉及29.97 fps 工程执行分割时的帧对齐问题。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9ba270e32cb1770640a69d088f)
- FWXC-572 涉及多次分割后实际导出时的跳帧和黑帧。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=610b6e5c26545cf72f39c59305)
- FWXC-785 涉及VFR 源帧边界上的分割位置问题。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e17f6fe424adecd9d421b2293d)
- FWXC-525 涉及旧版未实现转场等能力的汇总。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1bea8a02a752c39eb065fe77f6)
- FWXC-517 涉及旧版 030 的组合字幕导出失败。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a8dc2ee87914e60ad64d64254c)
- FWXC-847 涉及独立 TXT 的导出选项与支持格式不一致。 [云效记录](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8eacf0599b0b41c27586c456b6)

[生产复测报告与原图](../cases/requirements/ERYE-199/results-031-033-current-production-20261208-102616.md#erye199-031) · [查重回执](../../reports/yunxiao/ERYE199-031-PROD-PREVIOUS-FRAME-AT-CUT-20261208-input/duplicates-prewrite.json) · [云效更新回执](../../reports/yunxiao/ERYE199-031-PROD-PREVIOUS-FRAME-AT-CUT-20261208/result.json)
