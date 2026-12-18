# AI 生图与图片编辑主功能冒烟

2026 年 12 月 11 日在 `.cc` 和原版 `cinlink.ai` 实跑。`.cc` 从首页 AI 生图入口验证单一 PNG 及明确要求可编辑工程的交付。原版在[独立图片测试工程](https://app.cinlink.ai/c/5128dbe9-1fad-4fb0-917b-aa487dc701d7)验证主要编辑工具。源图为此前真实生成的 1024×1024 蓝杯与柠檬 PNG。

**CC 2 项中 1 项通过、1 项未通过。原版 6 项中 4 项通过、2 项未通过。**

| 端与流程 | 结果 | 实测与证据 |
| --- | --- | --- |
| CC 单一 PNG 生图 | 通过 | 47 秒后交付 1024×1024 PNG。实际文件能解码，蓝杯、柠檬、浅灰背景和左上留白符合提示。 [实际 PNG](../../../reports/cc-ai-image-editor-smoke-20261211/CC-image-only-output.png) |
| CC 生图后进入编辑器 | 未通过 | 明确请求 PNG 和同一图片的可编辑工程。首次计划生成失败，原生重试提出水印文案澄清，按原要求回复后在计划阶段等待超时。纯生图对照的产物卡也未出现编辑入口。 [首次失败](../../../reports/cc-ai-image-editor-smoke-20261211/CC-terminal.png) · [最后状态](../../../reports/cc-ai-image-editor-smoke-20261211/CC-after-clarification.png) · [纯生图会话](../../../reports/cc-ai-image-editor-smoke-20261211/CC-image-only-result.png) |
| 原版编辑工程与原图下载 | 通过 | 独立工程打开成功，原图为 1024×1024。会话下载与上传文件字节相同，从编辑器导出的 PNG 与源图逐像素相同。 [编辑器](../../../reports/cc-ai-image-editor-smoke-20261211/AI-base-open.png) · [编辑器导出](../../../reports/cc-ai-image-editor-smoke-20261211/AI-base-export.png) |
| 原版画笔、撤销重做与合成 | 通过 | 左上红线只改变预期区域。撤销恢复源图像素，重做恢复原红线。正式提交得到一个新增版本，下载 PNG 与红线草稿逐像素一致。 [撤销画布](../../../reports/cc-ai-image-editor-smoke-20261211/AI-paint-undone-canvas.png) · [合成 PNG](../../../reports/cc-ai-image-editor-smoke-20261211/AI-paint-result.png) |
| 原版标注 | 通过 | 在柠檬附近添加文字标注。切到 50% 缩放后，原图相对坐标和文字保持。删除草稿后底图像素不变。该行覆盖标注草稿交互。 [标注截图](../../../reports/cc-ai-image-editor-smoke-20261211/AI-annotation-zoomed.png) · [坐标与文字](../../../reports/cc-ai-image-editor-smoke-20261211/AI-annotation-observations.json) |
| 原版移除背景 | 通过 | 从原图生成新版本，1024×1024 RGBA PNG 有真实透明背景，蓝杯和柠檬均保留，杯沿和杯柄可见细白边。 [实际 PNG](../../../reports/cc-ai-image-editor-smoke-20261211/AI-background-result.png) · [Alpha 检查](../../../reports/cc-ai-image-editor-smoke-20261211/AI-background-result.audit.json) |
| 原版 16:9 扩图 | 未通过 | 从无透明背景的原图选择 16:9。页面提示「扩图模型生成了明显黑边或透明边缘，请重新生成」，未新增版本或提供扩图文件。 [失败截图](../../../reports/cc-ai-image-editor-smoke-20261211/AI-ratio-observed.png) |
| 原版 AI 擦除 | 未通过 | 10 分 47 秒后交付 1024×1024 PNG。柠檬已移除，蓝杯和杯柄仍在，左下桌面留下明显矩形接缝，杯身左侧也有一段横向边界，未达到自然补齐要求。一次提交在同一工程新增四个版本，已切回源图和最终擦除版核对像素。 [选区截图](../../../reports/cc-ai-image-editor-smoke-20261211/AI-erase-mask-refined.png) · [擦除结果](../../../reports/cc-ai-image-editor-smoke-20261211/AI-erase-result.png) · [版本切换记录](../../../reports/cc-ai-image-editor-smoke-20261211/AI-version-switch-verified.json) |

## 云效缺陷

`.cc` 生图请求可编辑工程时计划失败或超时已提交 [OLEF-196](https://devops.aliyun.com/projex/project/0854f83ced171ed2af0155eeb4/bug#openWorkitemIdentifier=e4de077aa31bcc8b0532836d42)。 [提交记录](../../defects/CC-SMOKE-IMG-EDIT-yunxiao-20261211.md)
