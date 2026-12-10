# FWXC-785 · 归档 ERYE196-023 生产复测

2026-11-30 · CinLink 生产环境 · ego lite · 归档 ERYE196-023。**FWXC-785 的 VFR 源帧切点验收执行通过。归档用例全量仍未通过。**

## VFR 原问题

用原 E196-VFR-32s.mp4 和 E196-BTIME32.srt 重建 32 秒独立可编辑工程，保留原声及原 85 条字幕；独立解码确认 672 帧与原 PTS 金标。按原指令提交分割三轮。刷新后的实际视频切点 10.010、20.020、30.030 秒，和源帧 PTS 一致。显示几何读回的绝对误差均不超过 0.013 ms，低于页面测量分辨率。实际下载 720P MP4 与 SRT，切点前后的 13 处帧标记匹配源帧，9 个音频窗口在 1 ms 搜索步长内偏移为 0 ms，85 条 SRT 逐条文字和时间相同。成片为 30 fps。

## CFR 帧边界对照与字幕附带修改

以同样的 32 秒基线与 85 条字幕测试 E196-CFR2997-32s.mp4。29.97 fps 源帧最近点 10.010、19.986633、29.996633 秒。本轮刷新后切点为整 10、20、30 秒，按源帧验收未通过。[相关旧单 FWXC-479](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9ba270e32cb1770640a69d088f)

VFR 前两轮会把跨切点的 opinions 拆为两条，第三轮才恢复到 85 条。CFR 刷新后该问题仍在，opinions 和 baby 各重复一次，实际导出 SRT 87 条。已按独立问题去重提交并核验。[FWXC-832](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7f50c4becf57b3153bd4903ce6)

## 独立裁头

分别在另两份原始 VFR/CFR 工程输入「从当前完整视频开头波纹删除2.6026秒，关联原声与原文字幕按源映射同步，从时间线0秒开始，保留其余内容。2.6026秒是本例已独立核对的原始源合法帧时间戳，位于healthcare结束2.06秒与by开始2.62秒之间，没有跨字幕；应移除前5条字幕，保留80条，首条by变为0.0174～0.1574秒。原素材保留，1倍速，不导出，不修改其他工程。」两份工程均实际裁去 2.6026 秒，刷新保留 29.3974 秒和 80 条字幕。导出后两份 SRT 与裁后金标逐条文本一致，时间与金标最大差约 0.4 ms。两份 MP4 各抽样 9 处画面、6 个音频窗口均与原片裁后位置对应。导出为 30 fps，裁头成片解码声音长度为 29.4387 秒。VFR 成片超过 29.3974 秒的音频尾段幅值接近静音。

## 分割实际提示词

**VFR 10 秒轮**「补充本例测试前已独立核对的原始源帧时间戳金标：10秒两邻帧为9.943267、10.010000秒，最近为10.01；20秒两邻帧为19.953267、20.020000秒，最近为20.02；30秒两邻帧为29.963267、30.030000秒，最近为30.03。现在只在本次10秒对应的合法源帧边界10.01秒处分割当前视频，保留全部内容，原声和85条字幕不改、不导出。」

**VFR 20 秒轮**「在20秒附近最近合法帧边界分割，保留全部内容」

**VFR 30 秒轮**「在30秒附近最近合法帧边界分割，保留全部内容」

**CFR 10 秒轮**「在当前视频时间线10秒附近最近合法帧边界分割，保留全部内容」

**CFR 20 秒轮**「在20秒附近最近合法帧边界分割，保留全部内容」

**CFR 30 秒轮**「在30秒附近最近合法帧边界分割，保留全部内容」

[VFR 分割会话](https://app.cinlink.ai/c/1b28d37c-0ec1-46a8-98da-9702be9cc19d) · [CFR 分割会话](https://app.cinlink.ai/c/91112b80-fc2c-4fc2-b9ac-5a9749d1570d) · [VFR 裁头会话](https://app.cinlink.ai/c/337049cf-e457-483a-a69b-bf97ba8ad079) · [CFR 裁头会话](https://app.cinlink.ai/c/0d3df064-4661-4011-bc7f-33d5fe094dcb)

## 实测证据

- [VFR/CFR 源 PTS](../../reports/fwxc-785-ego-prod-20261130/source-pts.json)
- [切点及字幕差异审计](../../reports/fwxc-785-ego-prod-20261130/cut-audit.json)
- [VFR 刷新后时间线](../../reports/fwxc-785-ego-prod-20261130/023-vfr-reload.png)
- [VFR 实际成片审计](../../reports/fwxc-785-ego-prod-20261130/023-vfr-export-media-audit.json)
- [CFR 刷新后时间线](../../reports/fwxc-785-ego-prod-20261130/023-cfr-reload.png)
- [CFR 实际成片审计](../../reports/fwxc-785-ego-prod-20261130/023-cfr-export-media-audit.json)
- [CFR 实际导出 87 条 SRT](../../reports/fwxc-785-ego-prod-20261130/023-cfr-export.srt)
- [VFR 裁头导出审计](../../reports/fwxc-785-ego-prod-20261130/023-vfr-trim-export-media-audit.json)
- [CFR 裁头导出审计](../../reports/fwxc-785-ego-prod-20261130/023-cfr-trim-export-media-audit.json)
- [字幕误拆新缺陷回读](../../reports/fwxc-785-ego-prod-20261130/subtitle-side-effect/cloud-result.json)

## 云效

原单评论 24650085 及 8 张截图已回读。原单当前状态「🤔AI提缺陷」。云效工作流拒绝直接流转至「✅AI通过」。 [FWXC-785](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e17f6fe424adecd9d421b2293d)

字幕附带修改已在核对云效 644 项和相关候选详情后提交。新缺陷和 6 张截图已回读。自动化状态保持 PLAN。 [FWXC-832](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7f50c4becf57b3153bd4903ce6)

[归档用例](../cases/requirements/ERYE-196/retired-cases-001-165-20261127.md#erye196-023)
