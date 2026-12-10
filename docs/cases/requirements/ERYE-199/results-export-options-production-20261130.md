# 生产环境编辑器导出选项验证

2026-11-30，在 CinLink 生产环境使用编辑器原生「导出选项」，覆盖 12 个选项。容器统一用 480P 对比，其他分辨率使用 MP4，音频和字幕分别单独导出。9 项得到符合所选规格且可用的文件，3 项在导出时被拒绝。1080P 和 4K 的字幕布局与预览存在差异。

| 选项 | 执行结果 | 文件或界面实测 | 产物 |
| --- | --- | --- | --- |
| MP4 · 480P | 文件核验通过 | 854×480，20.03 秒，画面和音轨均完整解码 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/mp4-480p.mp4) |
| MOV · 480P | 文件核验通过 | 854×480，20.03 秒，画面和音轨均完整解码 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/mov-480p.mov) |
| MP4 · 720P | 文件核验通过 | 1280×720，20.03 秒，画面和音轨均完整解码 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/mp4-720p.mp4) |
| MP4 · 1080P | 文件核验通过 | 1920×1080，20.03 秒，画面和音轨均完整解码。字幕大小及换行与预览有差异 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/mp4-1080p.mp4) |
| MP4 · 4K | 文件核验通过 | 3840×2160，20.03 秒，画面和音轨均完整解码。字幕大小及换行与预览有差异 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/mp4-4k.mp4) |
| WAV | 文件核验通过 | 20.00 秒，48 kHz 双声道，与工程预览的音频抽样对照匹配 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/audio-wav.wav) |
| MP3 | 文件核验通过 | 20.00 秒，48 kHz 双声道，与工程预览的音频抽样对照匹配 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/audio-mp3.mp3) |
| M4A | 文件核验通过 | 20.03 秒，48 kHz 双声道，与工程预览的音频抽样对照匹配 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/audio-m4a.m4a) |
| SRT | 文件核验通过 | 5 条双语字幕，文字及时码逐条与当前工程一致 | [下载文件](../../../../reports/export-options-chrome-prod-20261130/files/subtitle-srt.srt) |
| MKV · 480P | 导出失败 | 本地视频导出当前支持 MP4 或 MOV | — |
| AVI · 480P | 导出失败 | 本地视频导出当前支持 MP4 或 MOV | — |
| TXT | 导出失败 | 本地字幕导出当前支持 SRT | — |

## 画面、音频和字幕对照

- 视频完整解码。逐份抽查 0.50 秒、9.50 秒和 18.50 秒，画面时间码符合抽帧位置，双语字幕均可见。三个 MP4 分辨率使用同一保存工程；该工程的 9.45 秒预览及 720P 成片中，英语字幕折为两行，1080P 和 4K 成片在同句位置为一行，字幕相对画面变小。字句和对应时段保持。 [五份视频抽帧](../../../../reports/export-options-chrome-prod-20261130/video-frame-review.png) · [同一工程预览](../../../../reports/export-options-chrome-prod-20261130/preview-video-9.5.png)
- 三份单独音频可完整解码，均有实际声音。同一工程预览混音与 WAV 的 4.8 秒波形相关系数为 0.937，MP3 和 M4A 与 WAV 的对应片段相关系数均超过 0.999。 [音频对照](../../../../reports/export-options-chrome-prod-20261130/audio-comparison.json)
- SRT 是 UTF-8 的 5 条中英双语字幕，第一条从 0.160 秒起，最后一条在 19.820 秒结束。字幕编号、起止顺序、内容及时间轴对应均通过。 [文件检查明细](../../../../reports/export-options-chrome-prod-20261130/audit.json)

## 工程和入口

- 在截图对应的 Chrome 工程完成 MP4 480P、MOV 480P 和 MKV 480P。MKV 失败后，关闭弹窗、刷新和换 Chrome 标签重新打开同一工程，均回到该失败批次。选项仍禁用，弹窗仅提供「重试未完成的导出」。原批次在 MKV 停止，随后单独执行了 AVI。 [原工程](https://app.cinlink.ai/c/b1f4959a-588e-415f-8840-0cbc6af296ce) · [Chrome 执行记录](../../../../reports/export-options-chrome-prod-20261130/chrome-results.json)
- 其余选项使用此前已准备的同源 20 秒 F20 译配测试工程，通过 Ego Lite 逐批验证。MP4 的 720P、1080P、4K 使用同一双语工程，WAV、MP3、M4A 使用同一双语工程，SRT 和 TXT 使用另一双语工程，AVI 单独从译文配音工程提交。 [分辨率工程](https://app.cinlink.ai/c/595fe95f-0811-499a-8f87-b09b046b7c7d) · [音频工程](https://app.cinlink.ai/c/857e0fa5-72ee-4918-9616-5b06dec934fb) · [字幕工程](https://app.cinlink.ai/c/740d1731-0108-464b-91bc-38ce4012c7ea) · [AVI 工程](https://app.cinlink.ai/c/6f74c15f-dbc4-462e-b990-0471d196c36e)

## 云效缺陷

- MKV、AVI 作为输出格式可选，提交后仅支持 MP4 或 MOV。 [FWXC-846](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1c2db5d2311d6e60c7bf109b08)
- TXT 在仅字幕面板可选，提交后仅支持 SRT。 [FWXC-847](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8eacf0599b0b41c27586c456b6)
- MP4 的 1080P、4K 双语字幕相对预览缩小，英文由两行变一行。 [FWXC-848](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=eb5c2633316fda3f098fae0c26)

[查重和回读记录](../../../defects/ERYE199-export-options-production-sync-20261130.md)
