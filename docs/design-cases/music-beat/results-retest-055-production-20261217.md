# MBEAT-055 拖入视频、图片与音乐

**P0 复测未通过**。2026-12-17 14:09（北京时间），CinLink Web 中文生产首页。两次拖放均命中目标且文件字节与源文件一致，但五份附件进入背后的首页输入框，弹窗画面槽与音乐槽均为空。点击一次创建后，会话明确显示两类素材均未选中，要求补传。

[用例](cases.md#mbeat-055) · [前次记录](results-047-100-production-20261217.md) · [本次会话](https://app.cinlink.ai/c/0d61e51c-24cf-43d6-b8f8-cffe36e99ba5) · [实测数据](../../../reports/mbeat-055-production-retest-20261217-1408/result.json)

| 操作 | 实际结果 | 证据 |
|---|---|---|
| 从空白首页打开自动卡点 | 无旧附件，弹窗两槽均为空。 | [初始状态](../../../reports/mbeat-055-production-retest-20261217-1408/initial.png) |
| 向画面槽拖入 A-近景.mp4、B-工厂.png、C-动作.mp4、D-离场.png | 四个文件可读。画面槽未显示文件，首页输入框增加 4 份附件。 | [落点与字节](../../../reports/mbeat-055-production-retest-20261217-1408/visual-proof.json) · [附件归属](../../../reports/mbeat-055-production-retest-20261217-1408/visual.json) |
| 向音乐槽拖入 W30.wav | 音乐槽仍空。首页输入框附件增至 5 份，未出现错误提示。 | [落点与字节](../../../reports/mbeat-055-production-retest-20261217-1408/music-proof.json) · [附件归属](../../../reports/mbeat-055-production-retest-20261217-1408/music.json) · [弹窗](../../../reports/mbeat-055-production-retest-20261217-1408/slots.png) |
| 设 30 秒、手动 0–30 秒、16:9，按用例输入提示词，点击创建一次 | 已发送的参数正确。消息中显示「已选视频或图片素材: 无」「已选音乐: 无」。 | [配置](../../../reports/mbeat-055-production-retest-20261217-1408/configured.png) · [请求内容](../../../reports/mbeat-055-production-retest-20261217-1408/request.json) |
| 检查交付 | 会话等待补充素材，要求四张图片及一首音乐。原组实际为两段视频、两张图片和一首音乐。 | [回复](../../../reports/mbeat-055-production-retest-20261217-1408/last.png) · [交付检查](../../../reports/mbeat-055-production-retest-20261217-1408/delivery.json) |

本次保留拖放路径，未改用手动选择、补传或重复创建。未交付 MP4，没有可复核的成片时间轴，不评分。

后续与 060、061 合并提交 [FWXC-1102](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=019693a1078ff9648e990cc0b9)，见[缺陷记录与 6 张截图](../../defects/MBEAT-055-060-061-production-20261217.md)。云效测试计划状态未变。
