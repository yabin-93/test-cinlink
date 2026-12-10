# 2026-11-30 五条缺陷生产补验

五条各自创建了独立生产项目及可编辑工程。FWXC-653 在其独立项目内创建人像与群鸟两个工程。本轮 3 条通过、2 条未通过，归档截图和成片抽帧共 14 张。

| 工单 | 本轮结果 | 实际观察 |
| --- | --- | --- |
| FWXC-246 | 通过（中文样片） | 使用核验为中文口播的 60 秒、1280×720 样片执行原七工作流提示词，规划超时未复现。已交付中文总结和两份 SRT，各 13 条且时码逐条一致。下载的 MP4 为 29.833 秒、2560×1440，音视频完整解码。三处抽帧核对了英文烧录字幕，895 帧均检测到右上角 E2E-TEST 水印。首选同规格样片经核验实际为英文，保留 32.8 秒的对照草稿。 [中文草稿](evidence-five-followup-production-20261130/246-Chinese-review.png) [交付截图](evidence-five-followup-production-20261130/246-Chinese-delivery.png) [成片抽帧](evidence-five-followup-production-20261130/246-Chinese-frame.png) [英文对照](evidence-five-followup-production-20261130/246-English-draft.png) |
| FWXC-495 | 通过 | 导入 49 条原逐词字幕，重建 6 段配音并加入固定 BGM。裁头 2 秒后，视频约 18.01 秒，保留的 45 条逐词字幕和 6 段配音均按预期前移。strike 移至 2.64～2.94 秒，第二段配音移至 3.00～5.68 秒，BGM 保持 0～20 秒。刷新后仍一致。按用户确认，验收覆盖裁剪后的时间位置及刷新保持，配音与原片绑定移出验收范围。 [基线](evidence-five-followup-production-20261130/495-baseline.png) [刷新后](evidence-five-followup-production-20261130/495-reopened.png) |
| FWXC-575 | 一次撤销失败 | 工程含原 49 条字幕、重建 6 段配音和独立 BGM。裁头、改「欢迎使用 CinLink」及降 6 dB 都成功。一次撤销只恢复 strike，视频仍为 18 秒、BGM 仍为 50%。重做恢复修改后状态。配音与原片绑定仍待验。 [三项修改后](evidence-five-followup-production-20261130/575-edits-applied.png) [一次撤销后](evidence-five-followup-production-20261130/575-single-undo.png) |
| FWXC-590 | 通过 | 使用原 V.mp4。A 从 0～5 秒裁至 0～3 秒后，时间线保留 3～5 秒空档，B 仍在 5～10 秒。刷新后轨道位置一致，4 秒黑屏，7 秒显示 B 对应的原片第 2 秒画面。按用户确认，原声绑定移出本缺陷验收范围。 [裁剪前](evidence-five-followup-production-20261130/590-unlinked-baseline.png) [4 秒空档](evidence-five-followup-production-20261130/590-gap-4s.png) [7 秒 B 段画面](evidence-five-followup-production-20261130/590-source-2s.png) |
| FWXC-653 | 未通过，原尺寸未达标 | 人像任务进行时提交群鸟问答及编辑。人像正确回答红衣、黄包，冷蓝背景应用到群鸟。使用同图的 1000×666 样片，补槽选定备选尺寸 1008×672。编辑器导出明确设置 1000×666 后，实际两次下载均为 1008×672，输出名仍为默认名。应用提示鸟身和前景也偏冷，遮挡细节未确认。 [尺寸选择](evidence-five-followup-production-20261130/653-size-prompt.png) [导出设置](evidence-five-followup-production-20261130/653-export-options.png) [实际 PNG](evidence-five-followup-production-20261130/653-actual-1008x672.png) |

FWXC-495 按用户确认的范围复核为通过。2026-11-30 19:18，云效由「已修复」改为「AI通过」，已回读确认。 [云效 FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1)

FWXC-590 按用户确认的范围复核为通过。2026-11-30 19:24，云效由「已修复」改为「AI通过」，已回读确认。 [云效 FWXC-590](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df4df4dc44a01c0fa27b75c627)

## 生产会话

- [FWXC-246 中文素材](https://app.cinlink.ai/c/5f1a454e-46d7-44fc-bf37-5a137e60cc03)
- [FWXC-495](https://app.cinlink.ai/c/05b14654-a46e-44ac-b9c2-d3ffb0c1b5d9)
- [FWXC-575](https://app.cinlink.ai/c/9760e203-4a73-47fc-a608-62e627cd80e6)
- [FWXC-590](https://app.cinlink.ai/c/114fe82e-4d6d-46f4-b32f-cb1c15a646aa)
- [FWXC-653 人像](https://app.cinlink.ai/c/100433c2-c495-4333-be04-1422233af89a) · [群鸟](https://app.cinlink.ai/c/a04b57e0-6fd6-432c-bb11-ec85fcc7f4b6)

## 未通过项同步云效

两条生产复测记录均已补充到对应的云效缺陷，包含前置操作、原提示词、复现步骤、预期和实际结果。5 份证据已上传并嵌入评论，评论、附件及缺陷状态均已回读验证。

| 工单 | 复测问题 | 评论编号 | 嵌入证据 | 当前状态 |
| --- | --- | --- | --- | --- |
| [FWXC-575](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9bc07c8eb8dc0d94121ace240) | 一次撤销仅恢复字幕 | 24664895 | 三项修改后、一次撤销后 | AI未通过 |
| [FWXC-653](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35bb24e720c2715360dfff0f94) | 原尺寸交付失败，导出设置 1000×666，实际下载为 1008×672 | 24663555 | 尺寸补槽、导出设置、实际 PNG | AI未通过 |
