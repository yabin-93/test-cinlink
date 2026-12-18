# MBEAT-048 已有草稿时点击音乐卡点

**复测通过（P0）**。2026-12-17 13:56（北京时间），CinLink Web 生产首页。首次点击直接替换了原文，未弹出确认框。与上次结果一致。

[用例](cases.md#mbeat-048) · [上次执行](results-047-100-production-20261217.md) · [FWXC-1096](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=aa0aed4da66e583f99a1ddd01c) · [本次记录](../../../reports/mbeat-048-production-retest-20261217-1355/result.json)

按用户澄清，允许模板直接替换草稿，无需确认提示。依据原有截图和页面记录，将 048 从未通过调整为通过。 本次仅更新验收标准和判定，沿用 13:56 的实测记录。

| 步骤 | 实际输入框内容 | 附件 | 证据 |
|---|---|---|---|
| 上传图片，输入草稿 | 保留人物原声。 | B-工厂.png × 1 | [截图](../../../reports/mbeat-048-production-retest-20261217-1355/before.png) |
| 首次点击音乐卡点 | 帮我剪一条适合发社交平台的音乐卡点视频。 | B-工厂.png × 1 | [截图](../../../reports/mbeat-048-production-retest-20261217-1355/after1.png) |
| 再次点击音乐卡点 | 帮我剪一条适合发社交平台的音乐卡点视频。 | B-工厂.png × 1 | [截图](../../../reports/mbeat-048-production-retest-20261217-1355/after2.png) |

第二次点击后模板仍只有一份。发送按钮可用，页面始终停留在首页，未出现用户消息或生成任务。已清理本次测试草稿与附件。本例不涉及成片或编辑器评分，未修改云效状态。
