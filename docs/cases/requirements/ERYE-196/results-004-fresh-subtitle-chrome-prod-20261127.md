> 2026-11-27后续范围调整：用户确认本版本不做引用，004当前为Not Applicable；以下Failed为调整前真实执行记录，原事实和证据保留，不表示当前仍按引用缺失提缺陷。云效状态未改。参见[范围修订](revision-reference-deferred-20261127.md)。

# ERYE196-004 Chrome生产复测（2026-11-27）

**结果：Failed**。按用户最新要求，新建项目及添加字幕会话后实际重跑。视频、49条原文字幕和独立BGM基线齐备；真实三对象同时选中后输入框仍无视频/字幕/BGM对象引用，未找到仅移除BGM引用入口，整例Failed。4～6秒视频批注引用及单独移除已通过。

环境：Chrome生产环境；执行方式：有头CUA，直接连接Chrome扩展。
会话：https://app.cinlink.ai/c/4c29f866-6263-447d-9372-28112ef9fac3
工程：`0a7dc346-8665-4eb6-bd43-6b0ea04877b5`；账号：yabinc18。

固定自动化：**PLAN / —**。本次页面执行不计为固定脚本接入。

## 实际结果与覆盖边界

### 前置准备

```json
{
  "project": "ERYE196-004-独立复测-20261127 / a69c19bf-72b7-49b2-90c9-93e32037c6a0",
  "subtitleFlow": {
    "entry": "原生添加字幕；不翻译；原文",
    "prompt": "添加字幕：识别本条20秒英语视频讲话并添加可编辑英文字幕，返回字幕视频并打开对应可编辑工程。保留完整0～20秒、原声和原素材，不翻译、不配音。",
    "run": "run_v2_ce7249b9ab2b4693b298954bd0d54281",
    "result": "132秒已完成，返回editor-export.mp4和generated-subtitles.srt；当前工程含完整20秒视频/原声及49条实际原文字幕。"
  },
  "bgm": {
    "prompt": "仅把本条E196-BGM20.wav加入当前工程，作为0～20秒独立背景音乐，音量100%。视频、原声和全部字幕不变，不重新识别或导出。",
    "run": "run_v2_a601429b897e4200bdd27ae7f9f7cce7",
    "result": "42秒已完成，独立BGM0～20秒100%，波形可见。"
  },
  "priorPreparation": "首次只写项目文件名导致搜索无匹配及resource port video has no file，仅形成空工程；附真实视频后转码43秒完成。后按用户指示在同一新项目另建原生添加字幕会话作为正式004测试工程。所有任务均单次提交，旧工程不复用。",
  "fixtureBoundary": "E196-004-source.srt仅已上传但未导入本轮工程；本轮实际49条字幕来自新增字幕流程的generated-subtitles.srt。"
}
```

### 已通过的单项

- 新建项目、独立添加字幕会话及可编辑工程已完成并保存，非旧工程复用
- 时间轴真实同时选中视频、字幕strike4.64～4.94秒及BGM；不将高亮当引用通过
- 4.00～6.00秒视频批注可添加到待引用项，显示人中、说明及时间
- 移除批注后待引用项和本次批注草稿均清空
- 刷新后49条字幕全文/时间及视频、原声、BGM片段与基线完全一致

### 实际观察

- 三对象同时选中时输入框及其容器均为空，没有对应名称/时间标签；选择工具、片段上下文和字幕列表未出现对象引用操作
- 视频中心被播放头遮挡、音乐中心命中音量线属于操作定位问题；避开后真实选中三项，未据这些操作问题判产品失败
- 处理时曾出现正式v2协议提示；保存其截图后关闭提示继续检查，引用结论不依赖该内部提示
- 本轮未操作其他会话工程，也未把文件附件或视频画面批注当作三种编辑对象引用的替代

### 未执行步骤

- 同时加入视频片段、C1字幕、BGM和4～6秒范围四项对象引用
- 仅移除BGM引用并保留其余对象
- 依赖引用的正式C1改文及其保存验收

## 正式提示词

仅把已引用的C1原文改为欢迎使用 CinLink，其他内容不变

是否发送：未发送；未以手写对象名或文件附件绕过引用检查。

## 刷新回读

```json
{
  "sameClips": true,
  "captionCount": 49,
  "target": {
    "label": "原文字幕 strike 00:04.64–00:04.94",
    "sliders": []
  },
  "video": {
    "label": "视频 视频 00:00.00–00:20.00",
    "sliders": []
  },
  "bgm": {
    "label": "背景音乐 音频 00:00.00–00:20.00",
    "sliders": [
      "100"
    ]
  },
  "prompt": "",
  "annotationReferences": 0
}
```

## 证据

- [input-manifest.json](../../../../reports/erye196-004-fresh-chrome-prod-20261127/input-manifest.json)
- [case-definition.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/case-definition.txt)
- [prep-name-only-failed.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/prep-name-only-failed.txt)
- [prep-name-only-failed.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/prep-name-only-failed.jpg)
- [prep-attached-video-completed.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/prep-attached-video-completed.txt)
- [prep-attached-video-completed.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/prep-attached-video-completed.jpg)
- [subtitle-engine-ready.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/subtitle-engine-ready.txt)
- [subtitle-engine-ready.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/subtitle-engine-ready.jpg)
- [baseline.json](../../../../reports/erye196-004-fresh-chrome-prod-20261127/baseline.json)
- [baseline.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/baseline.txt)
- [baseline.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/baseline.jpg)
- [video-selected.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/video-selected.jpg)
- [objects-selected.json](../../../../reports/erye196-004-fresh-chrome-prod-20261127/objects-selected.json)
- [objects-selected.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/objects-selected.txt)
- [objects-selected.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/objects-selected.jpg)
- [video-context.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/video-context.jpg)
- [range-reference.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/range-reference.txt)
- [range-reference.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/range-reference.jpg)
- [range-removed.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/range-removed.txt)
- [range-removed.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/range-removed.jpg)
- [subtitle-context.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/subtitle-context.txt)
- [subtitle-context.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/subtitle-context.jpg)
- [after-refresh.json](../../../../reports/erye196-004-fresh-chrome-prod-20261127/after-refresh.json)
- [after-refresh.txt](../../../../reports/erye196-004-fresh-chrome-prod-20261127/after-refresh.txt)
- [after-refresh.jpg](../../../../reports/erye196-004-fresh-chrome-prod-20261127/after-refresh.jpg)

仅更新本例独立执行报告、状态和进度。用例正文、统一入口README及其他164条结果保持。已有云效关联保留，本轮未写云效、未提交或推送Git。
