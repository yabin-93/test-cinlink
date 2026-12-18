# MBEAT-050 检查卡片默认值和本地化

**复测未通过（P0）**。2026-12-17 14:02（北京时间），CinLink Web 生产环境中文首页。功能检查通过，中文标签仍有歧义。

[用例](cases.md#mbeat-050) · [上次结果](results-047-100-production-20261217.md) · [实测记录](../../../reports/mbeat-050-production-retest-20261217-1400/result.json) · 已有缺陷 [FWXC-1095](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cfd39cbb4599fcb6c96f6b62bb)

从「热门工具」翻页打开「自动卡点」，展开「更多设置」，两次取消并恢复勾选。未上传素材或点击创建，未生成任务，未修改云效状态。

| 检查项 | 实测结果 | 判定 |
|---|---|---|
| [初始弹窗](../../../reports/mbeat-050-production-retest-20261217-1400/default.png) | 画面槽和音乐槽为空，「创建 自动卡点」按钮显示且可用。 | 通过 |
| [演示](../../../reports/mbeat-050-production-retest-20261217-1400/playing.png) | 视频约 17.90 秒，播放进度正常推进，可以暂停。 | 通过 |
| [默认参数](../../../reports/mbeat-050-production-retest-20261217-1400/auto-detail.png) | 时长 Auto，画幅 Original，自动选段已勾选。默认提示词为「让镜头切换与音乐重拍自然呼应，保持画面与节奏连贯。」 | 通过 |
| [取消勾选](../../../reports/mbeat-050-production-retest-20261217-1400/manual-detail.png)与[恢复勾选](../../../reports/mbeat-050-production-retest-20261217-1400/restored.png) | 取消后显示开始、结束两个秒数框，勾选后隐藏。两轮一致。 | 通过 |
| [中文标签](../../../reports/mbeat-050-production-retest-20261217-1400/manual-detail.png) | 自动选段仍显示「音乐 汽车」，剪辑提示词仍显示「即时(可选)」。建议分别改为「自动选择音乐片段」和「剪辑提示词」。 | 未通过 |
