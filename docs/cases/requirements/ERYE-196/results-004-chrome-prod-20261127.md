> 2026-11-27后续范围调整：用户确认本版本不做引用，004当前为Not Applicable；以下Failed为调整前真实执行记录，原事实和证据保留，不表示当前仍按引用缺失提缺陷。云效状态未改。参见[范围修订](revision-reference-deferred-20261127.md)。

# ERYE196-004 Chrome生产复测（2026-11-27）

**结果：Failed**。重跑确认4～6秒视频批注可加入待引用项并单独移除；视频片段、原文字幕和BGM分别选择及多选检查后仍无对象引用入口、名称/时间引用标签或BGM单独移除入口。未能构成四项引用，正式改文及依赖验收未执行，整例Failed。

环境：Chrome生产环境；执行方式：有头CUA，直接连接Chrome扩展。
会话：https://app.cinlink.ai/c/e3b2baf3-176f-421e-967c-9b10b3981546
工程：`82d982a1-752b-4709-bacf-d3a9c4678a54`；账号：yabinc18。

固定自动化：**PLAN / —**。本次页面执行不计为固定脚本接入。

## 实际结果与覆盖边界

### 已通过的单项

- 视频批注时间轴实际拖选4.00～6.00秒
- 填写4～6秒时间范围后添加到待引用项，显示对象名/说明及4.00～6.00s
- 移除批注后待引用项清空，批注时间轴草稿一并清空

### 实际观察

- C1为strike4.64～4.94秒，独立BGM0～20秒100%
- 视频单选、字幕单选、BGM避开音量线单选、字幕与BGM多选均检查，输入框未形成这些对象的引用
- 选择工具及字幕列表/视频右键检查未出现对应对象引用操作
- 没有将文件附件或单纯高亮作为对象引用

### 未执行步骤

- 同时保留视频/字幕/BGM/4～6秒范围四项引用
- 仅移除BGM引用并保留其余三项
- 依赖C1引用的正式改文
- 正式改文保存与刷新保持

## 正式提示词

仅把已引用的C1原文改为欢迎使用 CinLink，其他内容不变

是否发送：未发送；未以手写对象名或文件附件绕过引用检查。

## 刷新回读

```json
{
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
  "prompt": ""
}
```

## 证据

- [before.txt](../../../../reports/erye196-004-chrome-prod-20261127/before.txt)
- [video-context.jpg](../../../../reports/erye196-004-chrome-prod-20261127/video-context.jpg)
- [objects-selected.txt](../../../../reports/erye196-004-chrome-prod-20261127/objects-selected.txt)
- [objects-selected.jpg](../../../../reports/erye196-004-chrome-prod-20261127/objects-selected.jpg)
- [bgm-selected.jpg](../../../../reports/erye196-004-chrome-prod-20261127/bgm-selected.jpg)
- [range-reference.txt](../../../../reports/erye196-004-chrome-prod-20261127/range-reference.txt)
- [range-reference.jpg](../../../../reports/erye196-004-chrome-prod-20261127/range-reference.jpg)
- [subtitle-context.jpg](../../../../reports/erye196-004-chrome-prod-20261127/subtitle-context.jpg)
- [range-removed.txt](../../../../reports/erye196-004-chrome-prod-20261127/range-removed.txt)
- [range-removed.jpg](../../../../reports/erye196-004-chrome-prod-20261127/range-removed.jpg)
- [after-refresh.json](../../../../reports/erye196-004-chrome-prod-20261127/after-refresh.json)
- [after-refresh.txt](../../../../reports/erye196-004-chrome-prod-20261127/after-refresh.txt)
- [after-refresh.jpg](../../../../reports/erye196-004-chrome-prod-20261127/after-refresh.jpg)

仅更新本例独立执行报告、状态和进度。用例正文、统一入口README及其他164条结果保持。已有云效关联保留，本轮未写云效、未提交或推送Git。
