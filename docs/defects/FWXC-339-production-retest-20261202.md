# FWXC-339 生产波纹裁头复测

2026-12-02 20:26 至 20:52（北京时间），使用有头 Google Chrome、生产账号 `yabinc92`，新建专用项目「FWXC-339 生产波纹裁头 20261202」。复测范围为原缺陷关联的旧版 ERYE196-013 波纹裁头。固定自动化为 PLAN，本轮通过有头浏览器执行。

**原夹具场景阻塞，原生音频基线上的裁头通过。** 本轮实际执行了原裁头指令，未出现原报的批量编辑缺少 `commands` 错误。视频正确裁头，字幕和配音分别前移 2 秒，BGM 保持原位，刷新重开与实际成片均验证通过。原场景需要预先关联的视频原声，以及两份各 2 秒、逐句绑定且为 `ready` 的配音。当前工程以原生内嵌原声和两段时长较短的原生配音建立可验证基线，Agent 明确提示配音轨在裁剪前未与视频建立关联，完整原场景尚未覆盖。云效官方接口 20:52 回读「已修复」（ID `29`）。

[原缺陷与完整步骤](CINLINK-ERYE196-RIPPLE-TRIM-001.md) · [旧版用例 013](../cases/requirements/ERYE-196/retired-cases-001-165-20261127.md#erye196-013) · [云效回读](../../reports/fwxc-339-production-retest-20261202/cloud/FWXC-339/final-status-readback.json)

## 准备与覆盖范围

| 路径 | 实际结果 |
| --- | --- |
| 原片与独立音频文件 | 20 秒 1920×1080 原片完整解码。第一新会话附加原片、两份 SRT、控制声、两份配音和固定 BGM。准备任务保存了视频、控制声和 BGM 三条 0～20 秒轨道。选择继续要求真实关联后，任务明确失败，控制 WAV 未与视频联动，两句字幕和逐句配音未建立。该会话未提交裁头。 |
| 保持相同画面的原生音频夹具 | 第二新会话使用相同的 600 帧视频画面，将原控制 WAV 内嵌为视频原声，其余沿用两份 SRT 和固定 BGM。输入以 AVFoundation 完整解码，600 帧解码像素哈希与原片相同；控制音频编码为 AAC。准备任务保存了两组原译文字幕和 0～20 秒独立 BGM，但只生成一段 0～12 秒合成配音。 |
| 原生编辑器逐句生成 | 分别从配音面板两句各提交一次「重新生成这句配音」，清理这轮准备产生的两段残余合成片段。实测两条独立可播放的配音为 Welcome 4.00～4.51 秒和 Second caption 10.00～11.02 秒，均有真实波形，刷新后保持。该准备建立了逐句配音片段和准确起点，成片长度不同于历史两段各 2 秒的夹具，界面没有可回读的 `ready` 标识。 |

[原夹具会话](https://app.cinlink.ai/c/2f479576-599a-4b89-92be-5f413f2c29a2) · [执行裁头的会话](https://app.cinlink.ai/c/e4233a78-7a58-46de-9393-921abd81c89a) · [第一会话轨道与终态](../../reports/fwxc-339-production-retest-20261202/baseline-external-audio-readback.json) · [裁前轨道](../../reports/fwxc-339-production-retest-20261202/baseline-native-audio-readback.json) · [画面一致性](../../reports/fwxc-339-production-retest-20261202/mux-proof.json) · [控制音频对照](../../reports/fwxc-339-production-retest-20261202/embedded-audio-control-proof.json)

## 执行裁头和重开

实际提交一次，工程以“当前已保存工程”指代。本轮 Agent 运行 35 秒，终态完成。

> 只编辑当前已保存工程，不要新建工程或生成替代视频。当前A片段20秒，源0～20秒，原文字幕Welcome位于4～6秒，关联配音轨与A同源定位，背景音乐轨固定从0秒开始。只从A片段当前开头删除2秒，采用波纹裁剪；保留视频从时间线0秒开始，关联原声音频、字幕和配音同步前移2秒，删去已删除区间的对白；固定背景音乐保持原位置和范围。

| 对象 | 裁前 | 裁后及刷新重开 |
| --- | --- | --- |
| 视频 | 时间线 0～20 秒 | 时间线 0～18 秒，沿用同一视频轨 |
| Welcome／欢迎 | 4～6 秒 | 2～4 秒 |
| Second caption／第二条字幕 | 10～12 秒 | 8～10 秒 |
| 两段逐句配音 | 4.00～4.51、10.00～11.02 秒 | 2.00～2.51、8.00～9.02 秒 |
| 固定 BGM | 0～20 秒 | 同一轨，仍是 0～20 秒，工程总长仍为 20 秒 |

[裁头运行、轨道与刷新回读](../../reports/fwxc-339-production-retest-20261202/ripple-trim-readback.json)

## 成片验证

刷新后通过原生导出单独提交一次 1080P MP4。实际文件 1920×1080、20.031 秒、600 帧，完整音视频解码通过。成片 0.2～17.4 秒的 8 个抽样画面均与原片对应时间加 2 秒的画面最接近。首秒音频与控制词 Keep 的波形相关系数为 0.997968，与已删除的 Intro、Remove 参考波形明显低于 Keep。时间线 18 秒后的成片尾部仍有固定 BGM。成片实测及原生音频基线的裁剪结果可独立确认，原先已绑定配音随动的两秒夹具仍待原前置可用时验收。

[1080P 实际成片](../../reports/fwxc-339-production-retest-20261202/trim-output.mp4) · [完整解码](../../reports/fwxc-339-production-retest-20261202/trim-output-full-decode.json) · [画面时间映射](../../reports/fwxc-339-production-retest-20261202/trim-output-video-mapping.json) · [声音对照](../../reports/fwxc-339-production-retest-20261202/trim-output-audio-mapping.json) · [任务检查点](../../reports/fwxc-339-production-retest-20261202/progress.json)
