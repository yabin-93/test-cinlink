# FWXC-568 优化用例生产回归

2026-12-09，北京时间。**通过。** 使用有头 Google Chrome 和生产账号 `yabinc92`，在专用测试项目中创建独立会话，按优化后的用例重建基线、执行一次波纹删除并下载成片。原缺陷在本轮未复现。 [优化用例](../cases/requirements/ERYE-196/case-fwxc-568-ripple-delete.md) · [本轮生产会话](https://app.cinlink.ai/c/41647b13-75f2-4678-bcbc-0ed37668fea9)

| 验收点 | 本轮实际结果 |
|---|---|
| 删除前基线 | 新建 20.00 秒工程。视频和内嵌原声、独立 BGM 均为 0～5、5～10、10～20 秒三段。49 条字幕与原 SRT 的文本、词级时码全部一致。六段独立英文配音均可编辑，显示真实音频波形。基线任务页面用时 159 秒。 |
| 选区与提交 | 仅选中 5.00～10.00 秒的视频中段。发送一次「删除这个5～10秒片段，采用波纹删除，后续片段前移5秒，关联内容同步」。页面显示任务用时 121 秒，工程已保存。 |
| 视频、原声和 BGM | 工程为 15.00 秒。视频与独立 BGM 各保留 0.00～5.00 和 5.00～15.00 秒两段。视频原声启用，两段均有音频波形。 |
| 字幕 | 49→38 条。删除区内的 11 条移除，前段 12 条原文及时码保持。跨切点的 `opinions` 从 9.66～10.16 秒裁至 5.00～5.16 秒，后段 25 条均前移 5.00 秒。逐条比对文字和时码全部一致。 |
| 独立配音 | 6→5 段。删除区内的第 2 段移除，跨切点的第 3 段裁至 5.00～7.48 秒，其余按所在区间保持或前移 5.00 秒。 |
| 刷新回读 | 刷新 Chrome 后从同一会话重新打开视频编辑器。15.00 秒时长、各轨区间和 38 条词级字幕与刷新前一致。 |
| 实际成片 | Chrome 下载完成。1280×720、30 fps、450 帧，视频轨 15.00 秒，MP4 容器 15.04 秒。音视频完整解码，退出码 0。抽帧确认成片 4.80、5.20、13.10 秒分别对应源片 4.80、10.20、18.10 秒。接缝前后及后段字幕均可见。 |
| 云效回读 | FWXC-568 本轮开测与复测结束均通过官方 OpenAPI 回读为「✅AI通过」，状态写入 0 次。 |

## 六段配音时码

| 配音 | 删除前（秒） | 刷新重开后（秒） |
|---|---|---|
| 1 · Efforts to sabotage… | 0.16～4.20 | 0.16～4.20 |
| 2 · down the entirety… | 5.00～7.68 | 已移除 |
| 3 · Regardless of people's… | 8.60～12.48 | 5.00～7.48 |
| 4 · there's no single issue… | 12.52～16.52 | 7.52～11.52 |
| 5 · healthcare. | 16.56～17.08 | 11.56～12.08 |
| 6 · It's a personal issue… | 17.96～19.96 | 12.96～14.96 |

音频验收依据包括编辑器的原声状态、独立轨片段时码及波形，以及 MP4 混合音轨完整解码。本轮未另行逐段盲听配音。

## 本轮证据

- [20 秒基线截图](../../reports/fwxc-568-production-20261209-144156-optimized/prepare-terminal.jpg) · [唯一中段选区](../../reports/fwxc-568-production-20261209-144156-optimized/delete-draft.jpg) · [删除完成](../../reports/fwxc-568-production-20261209-144156-optimized/delete-terminal.jpg) · [刷新重开](../../reports/fwxc-568-production-20261209-144156-optimized/delete-after-refresh.jpg)
- [删除前 49 条实际词级字幕](../../reports/fwxc-568-production-20261209-144156-optimized/before-subtitle-cues.txt) · [刷新后 38 条实际词级字幕](../../reports/fwxc-568-production-20261209-144156-optimized/after-subtitle-cues.txt) · [轨道与时码比对](../../reports/fwxc-568-production-20261209-144156-optimized/track-ripple-audit.json)
- [成片下载完成](../../reports/fwxc-568-production-20261209-144156-optimized/export-download.jpg) · [本轮实际 MP4](../../reports/fwxc-568-production-20261209-144156-optimized/actual-ripple-15s.mp4) · [完整解码日志](../../reports/fwxc-568-production-20261209-144156-optimized/actual-ripple-decode.log) · [源画面比对](../../reports/fwxc-568-production-20261209-144156-optimized/source-frame-mapping.json)
- [接缝前 4.80 秒](../../reports/fwxc-568-production-20261209-144156-optimized/before-join.png) · [接缝后 5.20 秒](../../reports/fwxc-568-production-20261209-144156-optimized/after-join.png) · [后段 13.10 秒](../../reports/fwxc-568-production-20261209-144156-optimized/late-caption.png)
- [云效开测回读](../../reports/fwxc-568-production-20261209-144156-optimized/cloud/start-receipt.json) · [云效结束回读](../../reports/fwxc-568-production-20261209-144156-optimized/cloud/final-receipt.json) · [执行状态 JSON](../cases/requirements/ERYE-196/execution-status-fwxc-568-optimized-production-20261209.json)
