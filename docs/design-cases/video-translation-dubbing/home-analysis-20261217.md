# CinLink 首页「视频翻译与配音」功能分析

2026-12-17 · [生产首页](https://app.cinlink.ai/home) · 中文桌面端 · [默认表单](../../../reports/video-translation-dubbing-home-20261217/default.png) · [36 组配置回读](../../../reports/video-translation-dubbing-home-20261217/matrix.json)

当前卡片处理单个视频，用户选择目标语言，并分别控制译文字幕和译语配音。最需要优先处理的是拖入视频后文件归属错误，其次是默认文案与选项冲突，以及翻译选项均关闭时的校验。

本次在已登录的首页完成表单检查，未点击「翻译视频」，未修改云效。目标语言、模板及开关仅验证到表单层。实际发送内容、翻译质量、音轨、导出与重开尚未验收。

## 一、功能与操作路径

从「首页 → 热门工具 → 视频翻译与配音」进入 Video Translator。右侧为 24 秒示例视频，左侧为输入表单。首页另有「AI 配音」卡片，本次范围仅含 Video Translator。

| 控件 | 默认值及行为 | 证据 |
|---|---|---|
| Your Video | 单文件选择。声明支持 MP4、MOV、M4V、AVI、FLV、MKV、WebM、MPEG、MPG、MTS、M2TS、3GP。本轮使用 MP4。重新选择英文视频后，清单仅保留英文视频，当前语言、模式、文字和样式保留。 | [文件属性](../../../reports/video-translation-dubbing-home-20261217/default.json) · [换片](../../../reports/video-translation-dubbing-home-20261217/en-replace.json) |
| From | 下拉框只有 Auto-detect，未提供手动指定源语言的选项。识别结果需在提交后核验。 | [设置记录](../../../reports/video-translation-dubbing-home-20261217/settings.json) |
| To * | 默认未选择，按钮禁用。9 个目标选项为阿拉伯语、普通话、英语、法语、德语、日语、韩语、葡萄牙语、西班牙语。每次单选一种。 | [取消语言](../../../reports/video-translation-dubbing-home-20261217/unset.json) · [组合检查](../../../reports/video-translation-dubbing-home-20261217/matrix.json) |
| Translation Options * | Subtitles 默认开，说明为添加目标语言字幕。Dubbing 默认关，说明为使用翻译后的音频替换原说话声。两个开关可独立操作。 | [仅字幕](../../../reports/video-translation-dubbing-home-20261217/zh.png) · [同时开启](../../../reports/video-translation-dubbing-home-20261217/both.json) · [仅配音](../../../reports/video-translation-dubbing-home-20261217/dub.json) |
| 更多设置 | 默认折叠。展开为字幕样式，含「自动」和 20 张样式卡，按文字去重有 11 个名称。同名样式卡可以分别选中。仅配音时仍可更改样式。 | [样式展示](../../../reports/video-translation-dubbing-home-20261217/styles-visible.png) · [同名样式一](../../../reports/video-translation-dubbing-home-20261217/style-eight.json) · [同名样式二](../../../reports/video-translation-dubbing-home-20261217/style-eleven.json) · [仅配音选样式](../../../reports/video-translation-dubbing-home-20261217/dub-style.json) |
| 即时(可选) | 可编辑、清空或只输入空格。目标语言已选时空文字不阻止点击。切换字幕或配音不会自动改写默认文案。 | [空文本](../../../reports/video-translation-dubbing-home-20261217/empty.json) · [纯空格](../../../reports/video-translation-dubbing-home-20261217/spaces.json) |
| 关闭重开 | 从右上角关闭后再进入，附件清空、源语言自动检测、目标语言未选、仅字幕开启，样式和文字恢复默认。 | [重开](../../../reports/video-translation-dubbing-home-20261217/reopened.json) |

本次在该弹窗未见自定义音色、说话人映射、男女声选择、语速、口型同步、独立背景音开关、字幕文件导入或导出格式选择。不能据此推断其他入口或会话不支持这些能力。

## 二、36 组表单组合

通过文件选择器选入中文短片，清空可选提示词，依次切换 9 种目标语言及 4 种开关组合。每组都记录了目标语言、附件、开关、按钮及浏览器表单有效性。[逐组原始记录](../../../reports/video-translation-dubbing-home-20261217/matrix.json)

| 字幕 | 配音 | 按钮可用 | 生成阶段需核对 |
|---|---|---:|---|
| 开 | 关 | 9/9 | 译文字幕与原语音同步，保留原声，无意外译语人声。 |
| 关 | 开 | 9/9 | 以目标语言替换原说话声，无重叠双声，无意外新增译文字幕。 |
| 开 | 开 | 9/9 | 译文字幕和配音使用同一语言，语义相符，逐句对齐。 |
| 关 | 关 | 9/9 | 无明确翻译输出。应在执行前要求选择或澄清，检查是否错误生成或扣费。 |

只有前三组表示明确的翻译需求。最后一组是 9 个反向检查。36 组均可点击，不能据此判定翻译任务成功。

## 三、问题与风险

### 高优先级 · 拖放文件进入首页输入框

测试前清空首页附件。两次均将同一份 43,711 字节中文视频拖入标有「or drag and drop」的弹窗区域，事件记录确认命中该区域且可读完整文件。通过选择器添加同一文件可正确进入弹窗。

| 操作 | 翻译弹窗 | 首页输入框 | 证据 |
|---|---|---|---|
| 文件选择器添加中文视频 | 中文视频一份 | 空 | [对照](../../../reports/video-translation-dubbing-home-20261217/zh.json) |
| 空弹窗拖入中文视频 | 仍为空 | 多出中文视频 | [落点](../../../reports/video-translation-dubbing-home-20261217/drag-zh-drop.json) · [附件归属](../../../reports/video-translation-dubbing-home-20261217/drag-wait.json) · [关闭后](../../../reports/video-translation-dubbing-home-20261217/drag-home.json) |
| 先选英文视频，再拖入中文视频 | 仍为原英文视频 | 多出中文视频 | [落点](../../../reports/video-translation-dubbing-home-20261217/replace-by-drop-drop.json) · [附件归属](../../../reports/video-translation-dubbing-home-20261217/replace-check.json) · [关闭后](../../../reports/video-translation-dubbing-home-20261217/replace-home.json) |

风险包括漏传、误用原视频和下一条首页消息误带附件。建议弹窗打开时由当前上传区处理拖放，已有文件时按单选规则替换或确认。当前可用文件选择器绕开问题。尚未提交，不能断言任务实际使用了错误视频。

### 高优先级 · 默认模式与提示词冲突

默认只开启字幕，预填文字却是「将对白译为指定语言并配音，保留原意与语气，让表达自然流畅。」该内容是输入框实际值。建议让默认文案与开关一致，并保留用户手写内容。回归时用同一中文视频、同一目标语言，对比保留默认文案、清空文案和明确要求只加字幕三组的消息、音轨和导出。[默认值](../../../reports/video-translation-dubbing-home-20261217/default.json) · [只要求字幕](../../../reports/video-translation-dubbing-home-20261217/custom.json)

### 高优先级 · 翻译选项和文件校验

只选目标语言，视频为空、两个开关关闭、提示词清空时按钮仍可用。移除最后一个文件、选择无音轨视频时也可点击。建议先核对点击后的拦截、补传、澄清、任务创建和积分变化，按最终行为判定。[无文件无选项](../../../reports/video-translation-dubbing-home-20261217/no-input.png) · [移除视频](../../../reports/video-translation-dubbing-home-20261217/after-remove.json) · [无音轨视频](../../../reports/video-translation-dubbing-home-20261217/silent.json)

### 一般优先级 · 文案与样式联动

中文首页混用 Video Translator、From、To、Translation Options、「选择Your Video」和「即时(可选)」。可统一为「视频翻译与配音」「源语言」「目标语言」「翻译内容」「选择视频」「补充要求（可选）」。仅配音时仍能选字幕模板，建议隐藏或禁用，保留用户在重新开启字幕时的上次选择。同名卡片可通过样式预览区分，不能仅凭名称判定重复效果。

## 四、下一轮成片与时间轴验收

| 验证对象 | 建议方法和判据 |
|---|---|
| 源语言与翻译 | 使用画面相同的[普通话短片](../../../../智能粗剪测试素材-RCUT-001-034/正常素材/M-SPEECH-ZH.mp4)与[英语短片](../../../../智能粗剪测试素材-RCUT-001-034/正常素材/M-SPEECH-EN.mp4)。前者为「你好，机器人」，后者为「Welcome to the train」。分别中译英、英译中，核对语音识别、翻译语义和文件归属。 |
| 语言与字体 | 用日语、韩语、阿拉伯语和西班牙语等交叉测试字符、从右向左排版、标点、换行、遮挡和超框。对比自动样式及同名不同预览的模板，检查成片真实效果。 |
| 音频 | 首、中、尾听审并与源片波形对照。检查该保留的环境声、背景音乐、静音间隙、多人交替、人声重复、截断和累计漂移。无音轨、纯音乐、无可辨语音分别测试，避免生成虚构对白。 |
| 成片 | 下载实际交付文件，完整播放并检查可解码性、时长、方向、画幅、首尾、画面顺序与音画同步。区分原有硬字幕、译文字幕和独立字幕文件，未声明的交付形式不作强制要求。 |
| 编辑器时间轴 | 从本次结果进入对应工程。分别记录视频、原音、译音、字幕的实际承载方式。检查片段边界、波形、音量、原人声是否重复、字幕文本和句间位置。区分可编辑分轨与已合成媒体，避免仅凭轨道条数判错。 |
| 重开与再编辑 | 等待保存后刷新重开，核对预览、轨道、选项效果与导出。可编辑时只修改一句译文，或只调整一段译音，复查相邻句、字幕与其他音频不被误改。 |

已有[剪辑、配音与字幕同步用例](../multi-workflow/editing-dubbing-sync-cases.md)可复用来检查多轮加工后的同步。当前首页的选择器、模式联动、附件归属和字幕模板需要独立验证。
