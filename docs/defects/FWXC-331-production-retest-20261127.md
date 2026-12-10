# FWXC-331 生产回归 · 2026-11-27

**原验收未通过。** 生产 `app.cinlink.ai`、有头 Google Chrome、`yabinc18`，固定脚本 PLAN。原缺陷的两张正文内嵌图读取返回 401。测试采用已授权的 20 秒标记英文样片，覆盖标题明确的翻译配音进入编辑、译声分段和段内译文要求。原图中的精确素材或页面状态未覆盖。

在新会话 `54d2acc4-4f54-44ec-9ecd-d8286a2d9795` 一次提交英文到普通话的真实翻译配音。110 秒后「部分完成」。实际下载独立译文 SRT、19.79 秒合成配音 WAV 和 8 个真实分段 WAV，所有 WAV 完整解码，SRT 八条。前两段文件分别为 3.390、2.183 秒，末段 0.410 秒。

按结果「编辑字幕」可查看八条可编辑译文。原生「加入工作区」显示「字幕修改已保存」。从同一结果会话打开「视频编辑器」，仍是 0 秒空白工程，只显示「选择媒体」，没有自动进入原片时间线，无法查看逐段可编辑的译声与对应译文。因此本轮未通过。云效已由官方 OpenAPI 更新并回读「❌AI未通过」。

两项独立对照待执行。

[文件审计](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-331/original-artifact-audit.json) · [进入编辑证据](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-331/native-open-translated-workspace-terminal.json) · [云效回读](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-331/status-update/result.json)
