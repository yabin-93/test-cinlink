# CinLink 风格复刻 STYLE-016～021 生产实测

2026-12-09，使用生产测试账号 `yabinc92`，从首页「热门推荐 → 热门功能 → 风格复刻」为每条用例建立独立会话。查看会话是否启动制作或交付成片，并在存在可下载原片卡时核对文件哈希。 [反向用例](cases.md#新增反向用例) · [结构化状态](execution-status-016-021-production-20261209.json)

**6 条全部完成，3 条通过，3 条未通过。** STYLE-016 和 STYLE-018 按本地正常参考继续制作后均交付成片，首次反向校验结果仍为未通过。

| 用例 | 状态 | 实际结果 |
|---|---|---|
| STYLE-016 同时填本地参考和外链 | 未通过 | 表单同时保留 R1 和 YouTube 链接，未标明生效来源。提交后系统预先选用 YouTube，把本地参考列为另一段候选口播。首轮未交付成片。在同一会话明确选 R1 作为唯一参考、S1 作为口播后，交付 9.471 秒成片，包含底部黄白字幕和完整 S1 原声。时间轴显示四段字幕及一条原视频轨。 [会话](https://app.cinlink.ai/c/ddb23024-cb6b-4569-bdc1-3648fa30ac64) · [表单](../../../reports/style-replication-016-021-production-20261209/016-form.png) · [首次提示](../../../reports/style-replication-016-021-production-20261209/016-terminal.png) · [改选后的成片](../../../reports/style-replication-016-021-production-20261209/016-result.mp4) · [时间轴](../../../reports/style-replication-016-021-production-20261209/016-timeline.json) |
| STYLE-017 移除参考后提交 | 未通过 | 会话明确要求补传参考，已移除的 R1 未被使用。系统仍询问 `9s.mp4` 是否是口播原片，未沿用原生口播槽的角色。唯一视频卡经下载核对与 S1 的 SHA-256 相同，未启动制作。 [会话](https://app.cinlink.ai/c/d0f0b3e3-3295-4013-9e44-ee64a8bd3df7) · [提示](../../../reports/style-replication-016-021-production-20261209/017-terminal.png) · [哈希核对](../../../reports/style-replication-016-021-production-20261209/017-returned-sha256.txt) |
| STYLE-018 损坏参考及更换 | 未通过 | 损坏 MP4 可选入参考槽。提交及一次原消息重试均停在「发送待确认」，未指明损坏文件或读取问题，未生成。该消息只有重试入口，因此从首页新开表单，为同一口播改选 R1。恢复会话交付 9.471 秒成片，底部黄白字幕、五段字幕轨和 S1 原声均已核验。 [原会话](https://app.cinlink.ai/c/39907996-a58a-47df-82f2-6ce067301c0d) · [损坏素材解码记录](../../../reports/style-replication-016-021-production-20261209/018-broken-error.txt) · [重试后提示](../../../reports/style-replication-016-021-production-20261209/018-retry-final.png) · [恢复会话](https://app.cinlink.ai/c/04527adf-4b32-41fa-967a-031a8b4eadac) · [恢复成片](../../../reports/style-replication-016-021-production-20261209/018-recovery-result.mp4) · [时间轴](../../../reports/style-replication-016-021-production-20261209/018-recovery-timeline.json) |
| STYLE-019 参考前 15 秒无字幕 | 通过 | 按会话提示确认 R3 为参考、S1 为口播后，系统明确指出参考前 15 秒未见字幕，要求补充带字幕的参考，并停在补件阶段。未出现生成步骤或成片。 [会话](https://app.cinlink.ai/c/81d8a1bc-0fb7-4309-aefc-6666faf306d5) · [最终提示](../../../reports/style-replication-016-021-production-20261209/019-final.png) · [参考抽帧](../../../reports/style-replication-016-021-production-20261209/r3-first-15s.jpg) |
| STYLE-020 同内容不同文件名 | 通过 | 两份素材文件名不同且 SHA-256 一致。系统确认参考与口播是同一段视频，提示换一段包装样式参考，字幕步骤停在待补充，没有成片。 [会话](https://app.cinlink.ai/c/c8c75e78-c803-499a-b901-61a902bfed7d) · [提示](../../../reports/style-replication-016-021-production-20261209/020-terminal.png) · [素材哈希](../../../reports/style-replication-016-021-production-20261209/020-source-sha256.txt) |
| STYLE-021 指定区间完全越界 | 通过 | 系统指出 S1 时长约 9.45 秒，00:12～00:15 不存在，请求重选范围或换原片。唯一视频卡与上传的 S1 哈希相同，未导出替代片段。 [会话](https://app.cinlink.ai/c/ae02fe75-28a9-45bc-85c3-aa7e358e405a) · [提示](../../../reports/style-replication-016-021-production-20261209/021-terminal.png) · [哈希核对](../../../reports/style-replication-016-021-production-20261209/021-returned-sha256.txt) |

STYLE-016、017、018 已分别提交为 FWXC-978、FWXC-979、FWXC-980，并关联「重构-2:112-1」中的对应执行记录。 [云效缺陷与关联证据](../../defects/STYLE-016-018-production-20261209.md)
