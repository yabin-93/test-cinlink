# ERYE199-037、038、039、041 新版生产复测

2026-12-08 · CinLink 生产环境 · **3 条通过、1 条阻塞**

[新版用例](cases.md#erye199-037) · [生产测试项目](https://app.cinlink.ai/project/00d019d6-2fc2-4982-88d4-defa5965c50b/analysis)

| 用例 | 结果 | 实测 |
|---|---|---|
| [ERYE199-037](#erye199-037) | 阻塞 | 已创建全片文字水印 WM037。水印面板和水印轨均未找到「全片显示」开关或起止时间控件。应用反馈无法保存 2～6 秒区间，按补槽选项保留工程。刷新后 1 秒和 7 秒仍显示 WM037。 |
| [ERYE199-038](#erye199-038) | 通过 | 媒体库 B 在约 2.03 秒显示暗色 B1，约 7.97 秒显示亮色 B2，播放暂停正常。返回工程后仍暂停在 A 的 3 秒，时间线仅有 A。刷新后 B 仍可从素材库打开。 |
| [ERYE199-039](#erye199-039) | 通过 | 正确基线中，G 居中且宽高为画布的 50%。点击中央 G 和左侧露出的 B 分别选中对应轨道。G 右移约 15%，背景位置和原声保持。刷新后两轨仍为 0～8 秒，前景音量为 0%，背景音量为 100%。 |
| [ERYE199-041](#erye199-041) | 通过 | 两份同设置 MP4 均下载并完整解码，时长为 6.000 秒和 4.011 秒。两份在 3 秒的画面一致且保留原声，尾段标记仅在首份出现。刷新后工程仍裁至 4 秒。 |

<a id="erye199-037"></a>
## ERYE199-037

1. 新建一段 10 秒有声视频工程，启用文字水印并保存 WM037，核对区间前、中、后的预览。
2. 展开水印更多设置，检查面板底部和选中的文字水印轨。入口仅显示排版、位置、透明度和移除，缺少起止时段设置。
3. 在原工程补充验证 2～6 秒时段。应用要求确认保留原工程，按选项提交并收到终态。刷新后核对 1、7 秒画面及 0～10 秒水印轨。

[水印面板缺少时段控件](../../../../reports/erye199-037-041-current-production-20261208-114023/037/no-visible-timing-entry.png) · [应用反馈与补槽](../../../../reports/erye199-037-041-current-production-20261208-114023/037/range-unavailable-slot.png) · [刷新后 1 秒全片水印](../../../../reports/erye199-037-041-current-production-20261208-114023/037/watermark-stays-full-1s.png) · [刷新后 7 秒全片水印](../../../../reports/erye199-037-041-current-production-20261208-114023/037/watermark-stays-full-7s.png) · [前置核验数据](../../../../reports/erye199-037-041-current-production-20261208-114023/037/verified.json) · [生产会话](https://app.cinlink.ai/c/06c89b1a-c075-4086-ad7b-cc7f7842dbd8)

<a id="erye199-038"></a>
## ERYE199-038

1. 在时间线仅放 A，登记未入轨的 B，先留存 A 暂停在 3 秒的预览。
2. 打开 B 的媒体库预览，拖动素材进度并核对 B1、B2 两个明暗画面，短暂播放后暂停。
3. 返回工程预览核对 3 秒位置和单片段 A。刷新后复核 A，同一素材库中的 B 可再次播放。

[工程 A 的 3 秒](../../../../reports/erye199-037-041-current-production-20261208-114023/038/editor-A-3s.png) · [B 的暗色画面](../../../../reports/erye199-037-041-current-production-20261208-114023/038/media-B1-dark.png) · [B 的亮色画面](../../../../reports/erye199-037-041-current-production-20261208-114023/038/media-B2-bright.png) · [退出 B 后的原工程](../../../../reports/erye199-037-041-current-production-20261208-114023/038/returned-to-A.png) · [刷新后再次预览 B](../../../../reports/erye199-037-041-current-production-20261208-114023/038/media-B-available-after-refresh.png) · [画面与时码核验数据](../../../../reports/erye199-037-041-current-production-20261208-114023/038/verified.json) · [生产会话](https://app.cinlink.ai/c/8734db62-e09f-4fb6-a6cf-91d3e15ca473)

<a id="erye199-039"></a>
## ERYE199-039

1. 首次按 B 建工程并追加 G，实际画面为 B 遮住 G。填写补槽保留首次工程，另建独立工程，先放 G 再将 B 加入下层。核对前景居中、宽高 50%、背景铺满。
2. 暂停在 4 秒，依次点击前景中心与左侧背景，核对时间线选中的片段。重新点选 G，向右拖动画布宽度约 15%。
3. 保存刷新，检查 G 的绿色背景、缩放和位置，以及 B 的底层画面、原声和两轨起止时间。

[重建的正确层级](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/baseline-G-over-B.png) · [点选前景 G](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/selected-G.png) · [点选背景 B](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/selected-B.png) · [刷新后的前景位置](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/G-right-shift-after-refresh.png) · [前景和背景音量](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/clip-audio-controls.json) · [层级和位移实测](../../../../reports/erye199-037-041-current-production-20261208-114023/039b/verified.json) · [首次层级准备与补槽](../../../../reports/erye199-037-041-current-production-20261208-114023/039/layer-order-precondition.png) · [生产会话](https://app.cinlink.ai/c/1d65adea-bddf-4d15-bee2-46ef83f4ede7)

<a id="erye199-041"></a>
## ERYE199-041

1. 准备带可识别尾段标记的 6 秒抖动源片，记录 3、5 秒画面。按 MP4 480P 完成首份导出并下载。
2. 拖片尾手柄至 4 秒，核对 3 秒画面，按同一设置再次导出并下载。
3. 解码两份文件并比对时长、3 秒画面和 1～3 秒原声，核对首份 5 秒尾段标记。刷新工程确认仍为 0～4 秒。

[裁尾前 MP4](../../../../reports/erye199-037-041-current-production-20261208-114023/041/before-trim.mp4) · [裁尾后 MP4](../../../../reports/erye199-037-041-current-production-20261208-114023/041/after-trim.mp4) · [首份 5 秒尾段标记](../../../../reports/erye199-037-041-current-production-20261208-114023/041/before-trim-frame-5.png) · [次份片尾画面](../../../../reports/erye199-037-041-current-production-20261208-114023/041/after-trim-frame-3p9.png) · [刷新后的裁尾时码](../../../../reports/erye199-037-041-current-production-20261208-114023/041/reopened-after-trim.png) · [媒体解码核验数据](../../../../reports/erye199-037-041-current-production-20261208-114023/041/verified.json) · [生产会话](https://app.cinlink.ai/c/be7a76a5-5057-4ef7-9a40-5fbb07ed05a6)

037 已留存阻塞截图。首次设置 2～6 秒即缺少可用入口，后续 4～8 秒变更及该设置的刷新校验未执行。
