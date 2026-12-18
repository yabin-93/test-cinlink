# 智能粗剪 RCUT-035 手动修剪、保存和导出

2026-12-15 在 CinLink 生产环境独立会话执行，**通过**。只提交一次粗剪请求，后续在编辑器中手动修剪、移动和导出。[测试会话](https://app.cinlink.ai/c/c221a6c6-a584-48d9-b03a-c3d46715e7c0) · [用例正文](cases.md#rcut-035) · [结构化结果](execution-status-035-production-20261215.json)

| 阶段 | 实测 | 证据 |
|---|---|---|
| 首版 | A-近景和 C-动作各取前 4 秒，依次排列在同一视频轨。8 秒共 192 帧。 | [时间轴](../../../reports/rcut-035-production-20261215/035-stable.png) · [首版 MP4](../../../reports/rcut-035-production-20261215/035-result.mp4) |
| 手动修剪 | 拖动 A 尾部至第 2 秒，C 仍从第 4 秒开始。按用例手动将 C 前移 2 秒，消除空隙。 | [裁短后](../../../reports/rcut-035-production-20261215/035-trim.png) · [手动贴齐后](../../../reports/rcut-035-production-20261215/035-manual-stable.png) |
| 保存并刷新 | 等待已同步，从会话顶部重开视频编辑器。轨道和两个片段的标识、顺序、边界与保存前一致。A 覆盖 0～2 秒，C 覆盖 2～6 秒，两个源入点均为 0 秒。 | [重开核对](../../../reports/rcut-035-production-20261215/035R-reopened.json) · [切点前](../../../reports/rcut-035-production-20261215/035R-preview-1.8.png) · [切点后](../../../reports/rcut-035-production-20261215/035R-preview-2.2.png) |
| 导出并播放 | 默认 480P MP4，1146×480，24 fps，6.000 秒。完整播放至结尾。两份原片和导出均无音轨。 | [导出面板](../../../reports/rcut-035-production-20261215/035R-editor-export.png) · [成片](../../../reports/rcut-035-production-20261215/035R-result.mp4) · [播放记录](../../../reports/rcut-035-production-20261215/035R-playback.json) |

将导出视频的 144 帧缩放至 64×36 灰度画面，与两份原片相应区间逐帧比对。前 48 帧来自 A，后 96 帧来自 C，最低画面相关系数为 0.9987。第 2 秒硬切，无空白帧或重叠。[逐帧数据](../../../reports/rcut-035-production-20261215/035R-compare.json) · [成片切点前](../../../reports/rcut-035-production-20261215/035R-play-1.72.png) · [成片切点后](../../../reports/rcut-035-production-20261215/035R-play-2.18.png)

[云效计划「重构-2:112-1」](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe)中的 [WLAX-1323](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/533f999d8bffade7caabbdd6eb) 已从未执行更新为已通过。回读确认其余 53 条执行状态未变，智能粗剪共 54 条，52 条通过、2 条未通过、0 条未执行。[同步记录](../../../reports/rcut-035-production-20261215/plan-verified.json)
