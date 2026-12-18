# CinLink CC 去口水词复验

2026 年 12 月 11 日复验 [CC 首页冒烟](results-smoke-20261211.md)中导出阻塞的去口水词用例。**结果未通过。** 同一工程的 Studio 已生成可下载 MP4，三句有效对白完整保留，六处口水词均有约 33～70 毫秒的开头声音残留。会话成片卡片在复验结束时仍显示「等待渲染结果」。

## 原会话回看与取件

1. 回到 `视频剪辑 · filler-speech` 原会话，核对页面已确认剪切 6 处、合计 1.72 秒。会话成片卡片仍在等待渲染。 [原会话回看](../../../reports/cc-cut-rerun-20261211/original-readback.png)
2. 在同一已剪切工程打开 Studio 导出面板。面板从编码变为出现一份 MP4 渲染记录。按原生下载按钮取得其 HTTP 200 文件响应。复验沿用本次剪切结果。 [渲染完成截图](../../../reports/cc-cut-rerun-20261211/render-complete.png) · [下载记录](../../../reports/cc-cut-rerun-20261211/download.json) · [最终会话回读](../../../reports/cc-cut-rerun-20261211/original-final.json)
3. 成片为 640×360、30fps、有声 MP4，完整解码成功。原片 13.67 秒，成片 11.95 秒，时长差与确认剪切的 1.72 秒一致。 [原片](../../../reports/cc-main-smoke-20261211/fixtures/filler-speech.mp4) · [成片](../../../reports/cc-cut-rerun-20261211/original-cut-output.mp4) · [文件核验](../../../reports/cc-cut-rerun-20261211/original-cut-output-audit.json)

## 音轨核验

离线转写完整识别出以下三句。将原片中每句对白的音频窗口与成片对应窗口对齐，三处波形相关系数在四位小数精度下均为 1.0000，采样窗口的有效对白音量一致。 [离线转写](../../../reports/cc-cut-rerun-20261211/original-cut-output-asr.json) · [波形比对](../../../reports/cc-cut-rerun-20261211/cut-audio-comparison.json)

- `A blue cup is on the desk.`
- `Put the yellow lemon beside it.`
- `Open the green notebook.`

离线转写只输出了三句完整对白。逐处波形比对进一步确认，六个 `Um`／`uh` 的开头在剪切区间之前已起声，成片中仍有与原声吻合的波形。下表给出已匹配的残留开头，时长为保守测量值。

| 原片在界面确认的剪切区间 | 成片中残留起点 | 匹配到的残留时长 |
| --- | --- | --- |
| 2.24–2.50 秒 | 2.188 秒 | 48 毫秒 |
| 2.82–3.12 秒 | 2.494 秒 | 63 毫秒 |
| 3.36–3.66 秒 | 2.764 秒 | 33 毫秒 |
| 6.88–7.16 秒 | 5.951 秒 | 65 毫秒 |
| 7.42–7.70 秒 | 6.242 秒 | 34 毫秒 |
| 8.02–8.32 秒 | 6.526 秒 | 70 毫秒 |

六处残留窗口的波形相关系数在四位小数精度下均为 1.0000，音量约为 −15 dBFS，证据见 [确认剪切区间](../../../reports/cc-main-smoke-20261211/CUT-confirmation-bottom.png)和[音轨对齐记录](../../../reports/cc-cut-rerun-20261211/cut-audio-comparison.json)。

## 云效缺陷

口水词开头残留和会话卡片长时间等待已分别提交为 OLEF-194、OLEF-195。两单附有用例步骤，正式 Testhub 关联因令牌 HTTP 403 待补。 [提交记录](../../defects/CC-SMOKE-CUT-yunxiao-20261211.md)
