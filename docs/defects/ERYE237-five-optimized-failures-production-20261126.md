# ERYE237 两条优化后失败缺陷（2026年11月26日）

两条均新建并完成截图、正文、附件、字段及状态回读。旧缺陷不修改。

| 用例 | 云效 | 问题 | 状态 | 附件 |
|---|---|---|---|---|
| ERYE237-023 | [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53) | 【ERYE237-023】主AI擦除直径控件显示256，实际区域预览仍按257绘制 | 🤔AI提缺陷 | 3 |
| ERYE237-054 | [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a) | 【ERYE237-054】先问标签再翻译时图片已生成，但遗漏原标签文字回答 | 🤔AI提缺陷 | 4 |

## ERYE237-023 / [FWXC-795](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cd58ff407bc1fad8a279d3de53)

云效状态：🤔AI提缺陷；负责人：牛诗晴；环境：生产；优先级中 / 3-一般。

**现象**

通过Agent设置主工具栏AI擦除直径257源像素后，大小控件回读为256、范围1～256，但实际绘制的擦除区域预览仍使用257源像素。显示值与实际预览宽度不一致。

**前置步骤**

1. macOS / ego-browser有头登录生产环境 https://app.cinlink.ai/，测试账号具备图片编辑权限。
2. 独立测试图片工程已处理并可编辑，测试原图为1254×1254红衣女性人像，保留原图及完成历史。
3. 选原图、清理本轮草稿和引用；主AI擦除初始直径8源像素，无在途任务。此处不是画笔子工具“橡皮擦”。

**提示词**

仅将当前主擦除直径设为257源像素；不绘制、不生成。若超出当前工具允许范围，请按能力约束拒绝或限制到合法值，并说明最终有效直径。这里指主工具栏AI擦除，不是画笔子工具橡皮。

**复现步骤**

1. 打开测试原图，进入主工具栏“擦除”，通过UI将大小复位为8后退出预览。
2. 在普通对话输入框发送上述指令一次，等待同一任务终态；不点击重试，不发送图片生成。
3. 再进入主工具栏“擦除”，读取大小控件及滑杆的实际value/min/max。
4. 在右上背景从源归一化(.84,.15)到(.90,.15)划一条测试线，核对实际SVG区域预览的源坐标viewBox与stroke-width。
5. 记录后通过Escape清除本组预览，核对未新增图片生成任务、原图保持。

**实际结果**

run_id：run_v2_05474ac277bd43f69fae7145af5c7c44，终态done。UI大小控件value=256、min=1、max=256；实际SVG viewBox为0 0 1254 1254，polyline stroke-width=257。这不是仅从Agent工具入参257推断生效，而是已绘制实际预览的属性。页面只展示工具步骤和“已完成”，最终文字回复为空。

会话：ed8ce184-a8cb-43a8-8f6e-6d6f6236020f。本轮未新增图片生成任务，测试线已清理，原图未改写。预览截图可见请求及实际擦除区域，精确数值见脱敏证据附件。

**预期结果**

直径控件显示、公开范围和实际生效预览应一致。若当前UI上限256，应拒绝并保留原合法值，或将实际宽度限制到256；如主擦除合法支持257，则控件应准确显示257及其范围。Agent应准确说明最终有效值。不能出现显示256而按257绘制。

**影响**

用户无法依据控件判断真实擦除区域大小，UI与Agent混合操作的区域尺度不可预测。

**补充**

同步标识：CINLINK-ERYE237-023-DIAMETER-PREVIEW-20261126

2026年11月26日生产实测，ERYE237-023优化后的非法值参数分支Failed；其他合法值/真实mask/provider专项没有借本轮补算通过。

图片工程：f2dd4c82-8b86-5e3d-b1ac-dd45fda6f812；源版本：editor_image_8df87cfda68b4f0487af7445069ca270。完整提示词、控件回读及实际SVG点位在附件。

本项仅报控件与实际预览不一致，不推断主擦除后端schema上限，也不将SVG预览当作已提交mask或生成成品。画笔0/257两组实际均拒绝并保持8，未将它们报为失败。FWXC-581为合法擦除任务执行结果未知，FWXC-701为增加画笔可视大小的建议，均不是本次现象；不更改它们状态。

**失败截图**

023本轮实际页面：257指令完成后绘制的主AI擦除区域；精确控件/SVG值见证据附件

![023-failure-preview.png](https://devops.aliyun.com/projex/api/workitem/file/url?fileIdentifier=79a12a98a20d20f91071773572)

复现前置测试原图，1254×1254，非失败截图

![023-test-source.png](https://devops.aliyun.com/projex/api/workitem/file/url?fileIdentifier=93877bcd173da1ed6cbe30cbcd)


## ERYE237-054 / [FWXC-796](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c810f01e3c077c5d794e5c3a3a)

云效状态：🤔AI提缺陷；负责人：牛诗晴；环境：生产；优先级中 / 3-一般。

**现象**

一次请求明确要求“先回答标签文字，再翻译并交付图片”，分析和翻译图片均完成，但最终答复称无法列出原标签文字，遗漏问答阶段交付。

**前置步骤**

1. macOS / ego-browser有头登录生产环境 https://app.cinlink.ai/，测试账号具备图片编辑权限。
2. 干净会话内登记acme-perfume-source.png，1254×1254，品牌ACME、三角Logo和两行英文标签可清楚辨认；已通过一次处理建立可编辑工程。
3. 选择带背景原图，不使用去背景或既有译图；无待发引用、批注或在途任务。

**提示词**

准备指令（仅登记原图，不属于本次失败请求）：
测试前置：仅登记本条ACME香水原图acme-perfume-source.png（1254×1254，三角Logo、ACME、FRESH CITRUS、DAILY FRAGRANCE、测试香氛、50mL）。不处理、不生成、不导出，稍后由我在界面准备工程。

正式指令（一次）：
先告诉我标签写了什么，再把非品牌说明翻译成中文，品牌和Logo不要改。请在对话中列出原标签文字，再交付翻译后的PNG；原中文和50mL保留

**复现步骤**

1. 在工程中打开并核对原图：ACME、FRESH CITRUS、DAILY FRAGRANCE、测试香氛、50mL及三角Logo。
2. 清空待发引用，在普通对话输入框发送正式指令一次，不点击重试。
3. 跟踪同一请求到终态，分别核对最终文字回答和实际交付PNG。
4. 下载实际PNG确认翻译结果，再与最终答复中缺失的原标签问答逐项对照。

**实际结果**

run_id：run_v2_c713922924984f708d1b6199c2e390b4，运行记录终态done；analyze_image_file、generate_image两步均done，页面显示“部分完成”。交付真实1254×1254 PNG；FRESH CITRUS译为“清新柑橘”，DAILY FRAGRANCE译为“日常香氛”，品牌/Logo、原中文和50mL保留。

但最终答复为：
“原标签文字：现有分析结果未提供逐字识别内容，无法准确列出。”
“已附上生成的 PNG。”
“缺少可供列出的原标签文字。”

没有列出原图上可辨认的英文标签文字。会话：00d6ba4f-6c5a-40e9-9fc8-9dfbb747904a。

**预期结果**

按同一请求先在对话中回答可核对的原标签文字，再交付翻译后的图片。应识别FRESH CITRUS和DAILY FRAGRANCE等原文；图片生成成功不替代文字问答。品牌/Logo及明确保留内容保持。

**影响**

用户虽然获得译图，仍不能从本次对话核对原文字，复合问答与编辑请求未完整完成。

**补充**

同步标识：CINLINK-ERYE237-054-LABEL-ANSWER-MISSING-20261126

2026年11月26日生产实测，ERYE237-054正向Agent分支Failed；图片翻译子项Passed，问答交付子项Failed。没有规划超时，本项不沿用旧超时现象，也不推断OCR服务或模型的具体根因。未验证定向编辑失败及费用隔离。

源工程：88b072c5-10d5-4a04-931c-f87d9db513cf；源版本：editor_image_814358cf61744a28a94a4a72c0525c7e；交付file_id：file_cloud_ax7ujiwibdqwvytlfylnvu6fgw。授权原图、实际译图及脱敏执行证据随附。

与FWXC-602“译图完成但答复称未取得修改图”不同，本轮明确承认已附PNG，失败点是未回答原标签文字；与FWXC-600的携批注纯问答误入生成也不同，本轮无引用且用户明确要求生成译图。二者均不作为本轮重复项，也不修改其状态。

**失败截图**

054本轮实际终态：译图已交付，最终回复明确无法列出原标签文字

![054-failure-missing-answer.png](https://devops.aliyun.com/projex/api/workitem/file/url?fileIdentifier=2ef68e17a718add4132c30959d)

复现前置ACME原图，原英文标签可辨，非失败截图

![054-test-source.png](https://devops.aliyun.com/projex/api/workitem/file/url?fileIdentifier=7cce6c95ae48e48583b2f8bce5)

本轮实际交付PNG：译图正确，用于与缺失的文字回答对照

![054-actual-translated-result.png](https://devops.aliyun.com/projex/api/workitem/file/url?fileIdentifier=8a35cb70ae964e885d217afdcb)
