# CinLink CC Studio 时间轴测试报告

2026 年 12 月 11 日在 [CinLink CC](https://app.cinlink.cc/) 实跑 14 项，**8 项通过，6 项未通过**。通过项包括播放头联动、缩放、轨道显隐、移动、裁头裁尾、开关状态、重开后读回和新工程删除。

## 入口与测试数据

- AI 生视频交付场景从「首页 → AI 生视频 → 生成会话的成片 → Studio → Timeline」进入。读取 5.04 秒蓝球成片的轨道和 Lint。
- 手动编辑从「首页 → 新建会话 → 上传 `filler-speech.mp4` → 创建独立 Studio 工程 → Timeline」进入。源视频长 13.67 秒，带原声。分割、移动和裁切独立于 AI 生视频原会话执行。由于首个测试工程重开后轨道不可交互，删除在另一独立单片段工程复测。
- 时间范围以 Studio 轨道显示为准，播放头数值读到秒的小数位。未执行导出或混音验收。

## 逐项结果

| 用例 | 结果 | 实测与证据 |
| --- | --- | --- |
| T01 AI 生视频交付轨道 | 未通过 | 单次 AI 生成的同一视频在两条轨道各占 0.0–5.0 秒。Studio Lint 报 1 个警告，确认两个视频条目的来源、开始时间和时长相同。 [Lint 截图](../../../reports/cc-studio-timeline-20261211/T01-ai-timeline-lint.png) · [轨道读回](../../../reports/cc-studio-timeline-20261211/T01-ai-duplicate.json) |
| T02 播放头定位与片段选择 | 通过 | 选中片段后在标尺点约 4 秒，预览读回 3.990 秒，片段保持选中，范围保持 0.0–13.7 秒。 [截图](../../../reports/cc-studio-timeline-20261211/T02-scrub-selection.png) · [读回](../../../reports/cc-studio-timeline-20261211/T02-scrub-selection.json) |
| T03 放大与适应宽度 | 通过 | 片段显示宽度由约 631 px 放大至 1262 px，适应宽度后回到约 631 px。起止时间和轨道位置一致。 [对照](../../../reports/cc-studio-timeline-20261211/T03-comparison.json) |
| T04 轨道隐藏与恢复 | 通过 | 在约 4 秒隐藏视频轨道后预览变黑，恢复显示后绿色原画面回来，片段仍为 0.0–13.7 秒。 [隐藏截图](../../../reports/cc-studio-timeline-20261211/T04-hidden.png) · [恢复截图](../../../reports/cc-studio-timeline-20261211/T04-restored.png) |
| T05 播放头分割 | 未通过 | 首轮在约 4 秒分割时，界面仍显示整段。再次尝试出现「切点超出片段范围」提示，后续操作后可见 4 秒切点。独立复测在 4.0–13.7 秒片段内的 8.975 秒只点一次分割，Studio 提示成功，约 10 秒内仍显示未分割。重开后回读为 4.0–9.0 秒及 9.0–13.7 秒两段。 [首次提示](../../../reports/cc-studio-timeline-20261211/T05-split-menu.json) · [单次复测](../../../reports/cc-studio-timeline-20261211/T05-single-action-poll.json) · [重开截图](../../../reports/cc-studio-timeline-20261211/T12-reopened-settled.png) |
| T06 撤销与重做 | 未通过 | 移动和裁切后，撤销、重做按钮均禁用，按 ⌘Z 后移动结果保持。独立工程删除片段后提示可用 ⌘Z 恢复，但按键后片段仍为空，重做无法进入可执行状态。 [移动后读回](../../../reports/cc-studio-timeline-20261211/T06-moved-undo-disabled.json) · [删除提示截图](../../../reports/cc-studio-timeline-20261211/T13-isolated-delete-early.png) · [删除后撤销](../../../reports/cc-studio-timeline-20261211/T06-delete-control-undo.json) |
| T07 同轨拖动平移 | 通过 | 单片段向右拖动约 2.2 秒，0.0–13.7 秒变为 2.2–15.9 秒，轨道和片段时长保持。 [拖动前](../../../reports/cc-studio-timeline-20261211/T07-before.json) · [拖动后](../../../reports/cc-studio-timeline-20261211/T07-after.json) |
| T08 裁头与裁尾 | 通过 | 目标从 0.0–4.0 秒裁尾到 0.0–2.6 秒，再裁头到 1.1–2.6 秒。相邻片段保持 4.0–13.7 秒。 [裁尾](../../../reports/cc-studio-timeline-20261211/T08-tail.json) · [裁头截图](../../../reports/cc-studio-timeline-20261211/T08-head.png) |
| T09 复制并粘贴 | 未通过 | 复制和粘贴均有成功提示。在约 8 秒粘贴后约 6 秒内无新片段。重开后出现 8.0–9.4 秒副本，显示时长与源裁切段相符，按 0.1 秒读回。 [操作采样](../../../reports/cc-studio-timeline-20261211/T09-poll.json) · [重开截图](../../../reports/cc-studio-timeline-20261211/T12-reopened-settled.png) |
| T10 制作副本 | 未通过 | 右键「Duplicate」后提示成功，约 6 秒内无新片段。重开后出现紧接源片段末尾的 2.6–4.1 秒副本。 [成功提示截图](../../../reports/cc-studio-timeline-20261211/T10-duplicate-early.png) · [操作采样](../../../reports/cc-studio-timeline-20261211/T10-duplicate-poll.json) |
| T11 时间轴模式开关 | 通过 | 吸附、波纹编辑和联动选择均可关闭、再恢复开启。此项验收开关状态。 [吸附和波纹关闭](../../../reports/cc-studio-timeline-20261211/T11-modes-off.json) · [联动关闭](../../../reports/cc-studio-timeline-20261211/T11-linked-off.json) · [恢复状态](../../../reports/cc-studio-timeline-20261211/T11-modes-restored.json) |
| T12 重开后读回已保存编辑 | 通过 | 刷新 CC，从最近会话进入同一个 Studio 工程。保留裁切后的 1.1–2.6 秒片段，并读到分割和复制生成的条目，共 5 段。 [重开读回](../../../reports/cc-studio-timeline-20261211/T12-reopened-settled.json) |
| T13 右键删除片段 | 通过 | 首个工程在重开后无法打开目标片段的右键菜单。在新开的独立单片段工程右键「Delete」，唯一的 0.0–13.7 秒片段立即从时间轴消失。删除后撤销见 T06。 [删除前](../../../reports/cc-studio-timeline-20261211/T13-isolated-before.png) · [删除后](../../../reports/cc-studio-timeline-20261211/T13-isolated-delete-early.png) |
| T14 重开后继续编辑 | 未通过 | 首个编辑工程重开后可见 5 个片段，但标尺和片段区域不可操作。预览播放和定位控件均禁用，再点「Open composition index」仍无法选中片段。 [禁用状态](../../../reports/cc-studio-timeline-20261211/T14-reopen-inert.json) · [重开根合成后截图](../../../reports/cc-studio-timeline-20261211/T14-open-composition-final.png) |

## 主要问题

1. **AI 生视频产物重复上轨。** 同一源视频同时占用两条轨道，Lint 标记了两个重复条目。
2. **分割、粘贴和制作副本成功后，当前时间轴未及时更新。** 同一工程重开后读到对应片段，实时编辑视图仍停在操作前的状态。三项现象来自同一工程，内部原因待定位。
3. **撤销不可用。** 移动、裁切和删除后均观察到撤销按钮禁用，独立工程删除后的恢复快捷键也没有效果。
4. **重开后有轨道却无法继续编辑。** 在本轮已分割、裁切、复制的工程上复现，影响再次选中和调整片段。

[逐项结构化状态](execution-status-studio-timeline-20261211.json)

## 云效缺陷

6 项未通过已合并提交为 OLEF-200、OLEF-201、OLEF-202、OLEF-203，均已回读入口、复现步骤和附件。 [提交记录](../../defects/CC-STUDIO-TIMELINE-yunxiao-20261211.md)
