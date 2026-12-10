# FWXC-786 字幕重排对时生产回归

2026-12-02，按修订版 ERYE196-008 B 组在生产环境新建独立会话，通过有头 Google Chrome 执行。**原字幕错位未复现，回归通过。** 30、80 两档扩散通过。云效由「已修复」更新为「✅AI通过」，北京时间 19:26 官方回读确认。另观察到 6 档有部分字幕超出预览画布。

[修订用例](../cases/requirements/ERYE-196/cases.md#erye196-008) · [生产会话](https://app.cinlink.ai/c/660ee0c3-2468-4607-8d1b-ef7ab77ddd2e) · [云效状态回读](../../reports/fwxc-786-revised-production-20261202/cloud/FWXC-786/status-sync/result.json)

## 源工程

使用生产测试账号 `yabinc92`，从「ERYE196-全量回归-20261130」项目的新会话入口导入原 32 秒 MP4 和四条长句 SRT。准备请求提交一次，53 秒完成，任务 `run_07bf5df2-ec4a-40b6-9296-47774a2e474a` 回读为 `done`。

> 用本次附加的 32 秒原片建立独立可编辑工程，保留完整视频、1 倍速和可听原声。将附加 SRT 的四条长句按原文和起止时间导入为唯一原文字幕轨，不翻译。保存并打开工程。

页面读到一段连续视频、启用的原声和一条含四句的原文字幕轨。原片实际为 1280×720、31.999 秒，959 帧视频与完整音轨解码成功。预览使用实际可用的 sans-serif、38 px 和 1 倍速。词时码表留在本地作独立参照。

[素材与词时码](../cases/requirements/ERYE-196/test-data.md#008-b-组长句字幕与讲话对齐) · [原片解码](../../reports/fwxc-786-revised-production-20261202/source-full-decode.json)

## 原验收

| 滑块实值 | 2.68 秒 | 4.74 秒 | 8.10 秒 | 13.21 秒 | 对时 |
| ---: | --- | --- | --- | --- | --- |
| 6 | 可见 `by` | 可见 `strike` | 无字幕 | 可见 `single` | 通过 |
| 60 | 可见 `by` | 可见 `strike` | 无字幕 | 可见 `single` | 通过 |
| 100 | 可见 `by` | 可见 `strike` | 无字幕 | 可见 `single` | 通过 |

两端各向外再拖一次，实值保持 6 和 100。各档均保留四条字幕的文字、标点、顺序和时码。13.21 秒处，6、60、100 档的预览分别排为 20、5、3 行。恢复 60 并刷新重开同一工程后，数值、排版和四条源字幕一致，4.74 秒仍可见 `strike`。

每档均实际开启预览原声，在三个关键点附近播放，浏览器读到视频在未静音、1 倍速状态下经过采样点。讲话词和时间以同一份源片的独立词时码表核对。浏览器通道无法传出试听音讯，因此本轮口播识别依据独立词时码表，并保留从实际原片解码的音频片段以供试听。

[生产预览读数](../../reports/fwxc-786-revised-production-20261202/preview-readback.json) · [原声 by](../../reports/fwxc-786-revised-production-20261202/source-by.wav) · [原声 strike](../../reports/fwxc-786-revised-production-20261202/source-strike.wav) · [原声 single](../../reports/fwxc-786-revised-production-20261202/source-single.wav)

## 扩散与显示偏差

| 扩散 | 实际结果 |
| --- | --- |
| 同一保存稿拖到 30，在 4.79 秒暂停并播放附近原声 | 画面可见 `strike`，四条源字幕保持。通过。 |
| 同一保存稿拖到 80，在 4.74 秒暂停并播放附近原声 | 画面可见 `strike`，四条源字幕保持。通过。 |

6 档在 13.21 秒将第二条长句排成 20 行。抽查词 `single` 在画布内，后续 `more to hardworking families than healthcare` 的六个词落在画布下方。字幕轨仍保留完整原文。此处是预览可读性偏差，指定的对时抽查点都通过。

本轮覆盖 ERYE196-008 B 组的长句导入后排版与预览，没有触发 A 组改时或导出交付步骤。固定自动化登记为 PLAN。

[结构化结论](../../reports/fwxc-786-revised-production-20261202/FWXC-786-original-result.json) · [执行检查点](../../reports/fwxc-786-revised-production-20261202/progress.json)
