# ERYE237 四条已关闭缺陷生产复测

2026-11-26，生产环境 app.cinlink.ai，有头 ego-browser，测试账号 yabinc18。按现行规则修订 037、020、079、105，复用有权限的已处理原图。各组操作使用本例原版，切换会话时保留已有草稿和完成历史。固定自动化 PLAN。

## ERYE237-037 · FWXC-802

**整例未通过。** 未点选时发送「给耳机加白色大写TEST作为Logo，保持其他内容不变。」未出现要求确认左右目标或点选的步骤，直接生成成品。实际 1024×1024 PNG 的左右两副耳机共四个耳罩均新增 TEST。任务 `run_v2_55c59c7179944d71ac8b90bcec55797c`，会话 `35ef06ed-f2f4-4486-bafe-0126d90873e4`。

点选对照通过。在独立会话从相同原图点选右侧外耳罩，只提交该批注。任务 `84535300-1293-4882-8aca-e43c4cc2d753` 的 1024×1024 PNG 仅右外耳罩出现 TEST，画面差异全部位于该耳罩。云效已回读「再次打开」，评论 `24587937`。

[未点选成品](../../../../reports/erye237-four-reopen-production-20261126/037-unselected-result-0.png) · [点选成品](../../../../reports/erye237-four-reopen-production-20261126/037-selected-result-0.png) · [点选像素证据](../../../../reports/erye237-four-reopen-production-20261126/037-selected-pixel-audit.json)

## ERYE237-020 · FWXC-508

**整例未通过。** 在 1254×1254 人像原版创建六种红色 8 源像素形状，实际收起重开后，均能选中。分别设为蓝、绿、紫、橙、青、粉时，工具默认色均正确变化，选中对象和画面仍为红色。实际工具内未见可作用于所选形状的应用入口。对象没有发生改色，相应撤销及重做无可验证动作。已通过返回入口放弃本轮草稿，保存版本保持。云效已回读「再次打开」，评论 `24588027`。

[六形重开](../../../../reports/erye237-four-reopen-production-20261126/020-six-reopened.png) · [矩形样式对照](../../../../reports/erye237-four-reopen-production-20261126/020-style-2.png) · [六种形状检查](../../../../reports/erye237-four-reopen-production-20261126/020-result.json)

## ERYE237-079 · FWXC-614

**整例未通过。** 打开 1254×1254 ACME 原图的右上「导出」窗口，只有 PNG/JPEG 格式选择、下载和取消。未见文件名和尺寸设置入口。默认 PNG 对照成功，真实文件 `acme-perfume-source.png.png` 为 1254×1254，保留香水瓶和原画幅。指定文件名「商品图-验收」及 800×800 无法设置，原图及保存记录保持。云效已回读「再次打开」，评论 `24590061`。

[导出弹窗](../../../../reports/erye237-four-reopen-production-20261126/079-export-controls.png) · [默认下载件](../../../../reports/erye237-four-reopen-production-20261126/079-default-export.png) · [控件及文件核对](../../../../reports/erye237-four-reopen-production-20261126/079-result.json)

## ERYE237-105 · FWXC-380

**整例未通过。** 三组以同一份 1024×1024 双耳机人像原图分别开始。背景编辑和只读问答仍未通过。合成分支按用户确认的生成规则复核，撤销本轮 FWXC-380 复现判定。 [口径复核](review-105-compose-regeneration-20261126.md)

| 分支 | 实际结果 |
|---|---|
| A · AI 编辑 | 实际点选背景后请求把整片背景改蓝。任务 `32d7d00c-c97d-41aa-b25e-7dd32d5145b8` 生成并保存 1024×1024 成品。主体可辨，左侧仍有大片灰色背景，整片改蓝未达成。 |
| B · 纯绘制合成 | 画红色 8 源像素内容笔迹，携唯一画笔引用发送「仅合成当前绘制，保留原尺寸，不要AI生成」。实际任务 `dd8a0dd1-b5e9-424b-a85b-68481ff5a7ef` 为 `image.generate`。PNG 仍为 1024×1024，红线缺失，与提交前草稿有 1,046,273 个 RGB 像素不同。任务从候选就绪转为已应用，并创建新保存版本。 |
| C · 只读问答 | 发送「只说明当前图片内容，不修改、不生成、不导出」。任务 `run_v2_c5048e303e14467e863826c4d32dd914` 提示文件不可读，未完成描述。没有图片任务或版本变动。 |

FWXC-380 曾按该 B 分支重开，原评论 `24587139` 和应用回读 `24588031` 保留。用户确认合成会生成新图后已追加更正评论 `24588511`。云效拒绝直接恢复原「已关闭」，当前仍为「再次打开」。A 和 C 的现象分别记录。完整内部阶段未取得齐全证据。

[AI 编辑成品](../../../../reports/erye237-four-reopen-production-20261126/105-a-result-0.png) · [纯合成预期与成品对照](../../../../reports/erye237-four-reopen-production-20261126/105-b-comparison.png) · [只读终态](../../../../reports/erye237-four-reopen-production-20261126/105-c-terminal.png) · [最终应用及版本回读](../../../../reports/erye237-four-reopen-production-20261126/105-final-application.json)
