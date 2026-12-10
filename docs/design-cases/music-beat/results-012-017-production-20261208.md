# 音乐踩点 MBEAT-012～017 生产测试报告

2026-12-08 在 CinLink 生产环境，使用账号 `yabinc18` 和 Ego Lite 有头浏览器，在 `FWXC-370 生产复测 20261204` 项目的独立会话执行。业务请求逐轮发起并回读。固定自动化均为 PLAN。 [CinLink 生产](https://app.cinlink.ai/) · [执行时的结构化状态](execution-status-012-017-production-20261208.json)

**本轮共 6 条。5 条通过，0 条未通过，1 条前置阻塞。**

## 现行编号对照

双音频同片用例已从现行范围移除。其余五条沿用本轮实测结果，编号调整时未重新执行。下方实测表及证据文件使用执行时的编号。 [现行用例](cases.md) · [按现行编号查看状态](execution-status-012-016-current-20261208.json)

| 执行时编号 | 现行编号 | 场景 |
|---|---|---|
| MBEAT-012～014 | MBEAT-012～014 | 沿用原编号 |
| MBEAT-015 | 已移除 | 两首音乐分段驱动同一成片 |
| MBEAT-016 | MBEAT-015 | 移除图片后按最终素材混剪 |
| MBEAT-017 | MBEAT-016 | 提交前换歌后按最终音乐生成 |

## 执行时记录

| 执行时编号 | 场景 | 结果 | 开始创作次数 | 实测 | 证据 |
|---|---|---|---:|---|---|
| MBEAT-012 | 两段视频和两张图片自动踩点 | 通过 | 1 | MP4 画面 30.000 秒、24 fps、720 帧，按 A→B→C→D 各出现一次。两段静帧分别停留 3.750 秒、7.958 秒。三个硬切在 8.000、11.750、22.042 秒，距对应重拍约 9、6、35 ms。六处波形与目标 M4 高度匹配，无明显原视频声音混入。 | [012-form.png](../../../reports/mbeat-012-017-production-20261208/012-form.png) · [012-terminal.png](../../../reports/mbeat-012-017-production-20261208/012-terminal.png) · [012-editor.png](../../../reports/mbeat-012-017-production-20261208/012-editor.png) · [012-timeline.json](../../../reports/mbeat-012-017-production-20261208/012-timeline.json) · [012-result.mp4](../../../reports/mbeat-012-017-production-20261208/012-result.mp4) · [012-measure.txt](../../../reports/mbeat-012-017-production-20261208/012-measure.txt) · [会话](https://app.cinlink.ai/c/e9093e00-3a99-4ca2-8dde-688fb689fb79) |
| MBEAT-013 | 视频与静帧按固定切点轮换 | 通过 | 1 | 表单按 D→C→B→A 加入素材。预览与实际 30 秒画面均按 A→B→C→D 排列，逐帧硬切时刻为 8.458、15.958、25.333 秒，距指令时码约 4.3、1.3、2.3 ms。B、D 分别稳定显示 7.500、4.667 秒，M4 背景音乐连续。 | [013-form.png](../../../reports/mbeat-012-017-production-20261208/013-form.png) · [013-terminal.png](../../../reports/mbeat-012-017-production-20261208/013-terminal.png) · [013-editor.png](../../../reports/mbeat-012-017-production-20261208/013-editor.png) · [013-timeline.json](../../../reports/mbeat-012-017-production-20261208/013-timeline.json) · [013-result.mp4](../../../reports/mbeat-012-017-production-20261208/013-result.mp4) · [013-measure.txt](../../../reports/mbeat-012-017-production-20261208/013-measure.txt) · [会话](https://app.cinlink.ai/c/dfd0a9f0-84ee-410a-bfc8-8c9255b21391) |
| MBEAT-014 | 重复选择音乐与多选反馈 | 通过 | 0 | 音乐槽为单选。已实际选择 EDM Detection Mode，然后重新选择 Funkorama，音乐槽仅保留 Funkorama，原两份视觉素材保持。 | [014-before.png](../../../reports/mbeat-012-017-production-20261208/014-before.png) · [014-form.png](../../../reports/mbeat-012-017-production-20261208/014-form.png) · [014-selection.json](../../../reports/mbeat-012-017-production-20261208/014-selection.json) |
| MBEAT-015 | 两首音乐分段驱动同一成片 | 阻塞 | 0 | 当前音乐踩点表单只能保留一首音乐。已用本例四份视觉素材再次验证，多次选择始终只保留最后一首。双音频同一次创作的前置未满足。 | [015-before.png](../../../reports/mbeat-012-017-production-20261208/015-before.png) · [015-form.png](../../../reports/mbeat-012-017-production-20261208/015-form.png) · [015-selection.json](../../../reports/mbeat-012-017-production-20261208/015-selection.json) |
| MBEAT-016 | 移除图片后按最终素材混剪 | 通过 | 1 | 表单从四份素材中移除 B-工厂.png 后提交。时间线只有两段视频和一段图片，MP4 的 720 帧只匹配 A→C→D，各出现一次，B 未出现。D 停留 4.208 秒，两处硬切在 13.625、25.792 秒，分别距对应 M4 重拍约 6、27 ms。 | [016-before.png](../../../reports/mbeat-012-017-production-20261208/016-before.png) · [016-form.png](../../../reports/mbeat-012-017-production-20261208/016-form.png) · [016-terminal.png](../../../reports/mbeat-012-017-production-20261208/016-terminal.png) · [016-editor.png](../../../reports/mbeat-012-017-production-20261208/016-editor.png) · [016-timeline.json](../../../reports/mbeat-012-017-production-20261208/016-timeline.json) · [016-result.mp4](../../../reports/mbeat-012-017-production-20261208/016-result.mp4) · [016-measure.txt](../../../reports/mbeat-012-017-production-20261208/016-measure.txt) · [会话](https://app.cinlink.ai/c/66c20378-e913-4573-9256-506b771f2167) |
| MBEAT-017 | 提交前换歌后按最终音乐生成 | 通过 | 1 | 提交前将 M4 改为 M1，视频编辑器只有一段 BGM。MP4 全长 720 帧，按 A→B→C 播放，工厂静帧停留 4.792 秒。两处换镜在 11.917、16.708 秒，距 Funkorama 重拍约 4、34 ms。六处采样与指定 M1 源段的相关系数为 0.993～0.999，未检出明显的旧音轨 EDM 混入。 | [017-form.png](../../../reports/mbeat-012-017-production-20261208/017-form.png) · [017-terminal.png](../../../reports/mbeat-012-017-production-20261208/017-terminal.png) · [017-editor.png](../../../reports/mbeat-012-017-production-20261208/017-editor.png) · [017-timeline.json](../../../reports/mbeat-012-017-production-20261208/017-timeline.json) · [017-result.mp4](../../../reports/mbeat-012-017-production-20261208/017-result.mp4) · [017-measure.txt](../../../reports/mbeat-012-017-production-20261208/017-measure.txt) · [会话](https://app.cinlink.ai/c/0e9308f5-c08a-434b-be1e-a172d7f5580f) |

## 测试素材与判定

画面采用两段《CHARGE》源视频和两张静帧，音频采用 M4 或 M1 的原版 MP3。以页面表单、实际工程和导出 MP4 判定。014 验证音乐槽选择行为，015 需要入口能同时保留两首音乐。
