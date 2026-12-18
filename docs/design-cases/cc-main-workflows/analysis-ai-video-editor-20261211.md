# CC AI 生视频与 Studio 编辑页功能分析

2026 年 12 月 11 日检查 [CinLink CC](https://app.cinlink.cc/) 首页 AI 生视频参数，回看上轮蓝球视频。该会话打开后，右侧自动打开对应 Studio 工程。会话内的视频和 Studio 导出是两个交付入口。 [会话与 Studio](../../../reports/cc-ai-video-editor-20261211/video-editor-landing.png)

## AI 生视频

| 项目 | 页面实查 |
| --- | --- |
| 入口 | 首页点击「AI 生视频」，填写主体、动作、镜头、画面等描述，选择参数后发送。 |
| 模型 | 默认 Vega 1.5 Pro，另可选 Vega 1.5 Flash、Vega 1.5 Lite。这三个模型在当前页面展示相同的参数选项。 |
| 分辨率与比例 | 720P、1080P、2K、4K。画幅有 16:9、9:16、1:1、4:3、3:4、21:9。默认 720P、16:9。 |
| 时长 | 可选 4、5、8、10、12、15、20、30 秒，默认 5 秒。 |
| 参考素材 | 本次把一张 PNG 和一条 MP4 加入同一生视频草稿，页面显示两张素材卡。参考效果此次核查截至草稿添加。 |
| 成片与工程 | 蓝球样本实际交付 1280×720、5.04 秒、24fps MP4，会话播放器能加载，右侧打开对应 Studio 工程。上轮首次生成计划失败，一次原生重试后才交付。 |

[首页参数截图](../../../reports/cc-ai-video-editor-20261211/generation-home.png) · [三模型菜单回读](../../../reports/cc-ai-video-editor-20261211/generation-model-matrix.json) · [参考素材草稿](../../../reports/cc-ai-video-editor-20261211/generation-reference-draft.png) · [实际 MP4](../../../reports/cc-main-smoke-20261211/VID-output-1.mp4) · [文件规格](../../../reports/cc-main-smoke-20261211/VID-output-1-audit.json)

## Studio 编辑页

| 区域 | 页面能力与实查 |
| --- | --- |
| 预览 | 播放、暂停、拖动进度、预览倍速、循环、全屏、截取当前帧。工具区也有跳到指定帧、范围入点和出点。实测播放后暂停，预览位置从 0 秒前进到约 1.50 秒。 [播放记录](../../../reports/cc-ai-video-editor-20261211/studio-playback-check.json) |
| 时间轴 | 查看多层片段、选择片段、轨道可见性、显示缩略图和缩放。工具栏有分割、吸附、联动选择、波纹编辑、撤销和重做。右键片段可见定格、裁切、复制、粘贴、复制片段和删除，分割菜单显示当前播放头 1.50 秒。 [片段菜单截图](../../../reports/cc-ai-video-editor-20261211/studio-clip-menu.png) |
| 画布与检查器 | 选中视频片段后出现上下左右裁切手柄。Design 检查器显示所选对象类型和样式，Layers 面板用于定位各层。画布可显示安全线、标尺和网格。 [选中视频截屏](../../../reports/cc-ai-video-editor-20261211/studio-selected-clip.png) |
| 素材与合成 | Compositions 管理合成和根合成。Assets 可按当前工程或全部工程筛选、搜索、导入，本样本的当前工程素材列表计 1 个视频。Window 菜单还列出 Code、Catalog、Variables、Blur 和去口水词等面板。 [素材面板回读](../../../reports/cc-ai-video-editor-20261211/studio-素材.txt) · [窗口菜单](../../../reports/cc-ai-video-editor-20261211/studio-window.txt) |
| 外观和动画 | 片段有调色预设，如 Warm daylight、Mono 和 Deep contrast。时间轴有添加关键帧、自动记录关键帧和在播放头标记节拍的入口。 [外观菜单](../../../reports/cc-ai-video-editor-20261211/studio-looks.txt) |
| 导出 | Renders 面板提供 MP4、MOV（ProRes）、WebM、GIF。本工程可见 Auto 1280×720、1080p 和 4K，帧率可选 24、30、60fps，画质可选 Draft、Standard、High Quality。默认 MP4、Auto 1280×720、30fps、Standard，可切换 GPU 编码。 [导出面板](../../../reports/cc-ai-video-editor-20261211/studio-export-panel.png) · [格式选项](../../../reports/cc-ai-video-editor-20261211/studio-export-option-Format.txt) |

本次 Studio 操作覆盖页面进入、面板查看、选中片段和播放暂停。片段修改、关键帧动画及重新渲染的成功条件需通过实际输出另行核验。

## 样本的轨道警告

本次生成的是一段约 5 秒的视频。在 Studio 时间轴中，`Media 0` 和 `Output …` 均位于 0–约 5 秒，两条视频轨重叠。Studio Lint 显示 **0 个错误、1 个警告**，判定为两个视频节点的源文件、开始时间和时长相同。本次已复现轨道重复显示和诊断提示，原会话 MP4 可以播放。Studio 重新渲染后的影响仍待验证。 [诊断截图](../../../reports/cc-ai-video-editor-20261211/studio-lint.png) · [时间轴回读](../../../reports/cc-ai-video-editor-20261211/video-editor-landing.txt)
