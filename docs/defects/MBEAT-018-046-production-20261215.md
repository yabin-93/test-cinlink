# 音乐踩点二次编辑与再加工缺陷记录

2026-12-15 在云效 cinlink-WEB 新建 4 条缺陷，迭代为「重构11-30」，负责人为陈圣融。正文、11 张嵌图、4 份实测记录及 1 份带字幕 MP4 均已回读核验。

[生产测试报告](../design-cases/music-beat/results-018-046-production-20261215.md) · [逐例执行状态](../design-cases/music-beat/execution-status-018-046-production-20261215.json)

| 用例与会话 | 云效 | 优先级 | 严重程度 | 提交时状态 | 问题 |
|---|---|---|---|---|
| [MBEAT-022](https://app.cinlink.ai/c/ba855566-389d-4184-9b4f-64ba7f695b1b) | [FWXC-1044](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=812d8e074a49adb3bd0c3ac263) | 高 | 3-一般 | 🤔AI提缺陷 | 音乐踩点换歌重剪后，末次硬切晚于指定窗口 4 帧 |
| [MBEAT-042](https://app.cinlink.ai/c/3904cd52-9020-4933-953d-187bbbfe66ec) | [FWXC-1045](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3c72cc791df4b318daa7f72ad1) | 高 | 2-严重 | 🤔AI提缺陷 | 音乐踩点切回原会话裁短成片，工程已保存为 12 秒但自动交付中断 |
| [MBEAT-024](https://app.cinlink.ai/c/73c5cbb5-5844-47e4-8524-0fc37e9066b5) | [FWXC-1046](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=382c851fbfdb9eeb680d473e30) | 中 | 3-一般 | 🤔AI提缺陷 | 音乐踩点在工厂图中间插入硬切后，前后两段仍共用同一图片片段 |
| [MBEAT-027](https://app.cinlink.ai/c/5e045bbe-6f83-43fc-a58f-b47c832cfae3) | [FWXC-1047](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=624849967c9c7fd330f8f91774) | 中 | 3-一般 | 🤔AI提缺陷 | 音乐踩点成片手动改中文字幕后，预览与导出未显示字幕轨中的逗号和感叹号 |

024 的画面输出符合要求，缺陷关注时间轴的独立编辑能力。027 的相关历史单 FWXC-933 涉及英文字幕烧录，本次复现包含中文手动改字与预览。042 的甲乙工程隔离通过，问题发生在甲的自动交付阶段。

041 在测试结束时仍阻塞，未作为失败提交。

## 复测后缺陷状态

2026-12-15 18:26 依据生产复测结果，已关闭 MBEAT-022（FWXC-1044）、MBEAT-024（FWXC-1046）、MBEAT-042（FWXC-1045）对应的缺陷。MBEAT-027（FWXC-1047）的字幕标点问题仍能复现，保留「待确认」，未解决。4 条状态均已回读。

[复测报告](../design-cases/music-beat/results-retest-022-024-027-042-production-20261215.md) · [云效回执](../../reports/mbeat-018-046-defects-20261215/closure/verified.json)

## 附件核对

### MBEAT-022 · FWXC-1044

- [MBEAT-022-form.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-022/MBEAT-022-form.png)
- [MBEAT-022-preview-29.5.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-022/MBEAT-022-preview-29.5.png)
- [MBEAT-022-end-reload-timeline.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-022/MBEAT-022-end-reload-timeline.png)
- [MBEAT-022-verification.json](../../reports/mbeat-018-046-defects-20261215/MBEAT-022/MBEAT-022-verification.json)

### MBEAT-042 · FWXC-1045

- [MBEAT-042-interrupt.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-042/MBEAT-042-interrupt.png)
- [MBEAT-042-interrupt-timeline.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-042/MBEAT-042-interrupt-timeline.png)
- [MBEAT-042-verification.json](../../reports/mbeat-018-046-defects-20261215/MBEAT-042/MBEAT-042-verification.json)

### MBEAT-024 · FWXC-1046

- [MBEAT-024-preview-12.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-024/MBEAT-024-preview-12.png)
- [MBEAT-024-preview-14.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-024/MBEAT-024-preview-14.png)
- [MBEAT-024-reload-timeline.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-024/MBEAT-024-reload-timeline.png)
- [MBEAT-024-verification.json](../../reports/mbeat-018-046-defects-20261215/MBEAT-024/MBEAT-024-verification.json)

### MBEAT-027 · FWXC-1047

- [MBEAT-027-timeline.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-027/MBEAT-027-timeline.png)
- [MBEAT-027-rendered-preview-1.5.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-027/MBEAT-027-rendered-preview-1.5.png)
- [MBEAT-027-rendered-preview-2.1.png](../../reports/mbeat-018-046-defects-20261215/MBEAT-027/MBEAT-027-rendered-preview-2.1.png)
- [MBEAT-027-verification.json](../../reports/mbeat-018-046-defects-20261215/MBEAT-027/MBEAT-027-verification.json)
- [MBEAT-027-subtitles-export.mp4](../../reports/mbeat-018-046-defects-20261215/MBEAT-027/MBEAT-027-subtitles-export.mp4)
