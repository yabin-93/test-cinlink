# 匹配视频色彩 · VCM-051、052 修订与复测

2026-12-18 生产环境，Ego Lite。[用例](cases.md#vcm-051) · [计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a8d757c7584b9600cbec0cdca0) · [全量结果](results-vcm-production-20261217-1608.md)

## 验收范围

051 检查同一弹窗从空表单到可提交、清空、恢复，再到提交入口关闭的过程。052 检查提交前放弃整组素材，重开后能否用另一组素材完成处理。两项都核对会话中的原片、参考和实际交付。

旧版 051 快速双击和 052 上传时断网曾因缺少隔离环境暂缓。本次没有双击有效提交，也没有人为中断上传，未覆盖重复请求拦截或断点恢复。旧版的专项风险保留在用例备注中。

## VCM-051 清空素材后恢复提交与防止重复受理

[生产会话](https://app.cinlink.ai/c/c568ddb1-8e09-4c4e-9caf-41c4aa4a21a0) · WLAX-1828 · 未通过

12 月 18 日修订复测。空表单、移除原片和全部清空后按钮禁用，重新选齐后可提交。单击后弹窗关闭，重开原会话仍仅一条请求、一份 9.451 秒成片。原声匹配，但成片 283 帧均为同一灰褐色，未保留原片人物和动作。

**操作与交付**　[空表单](../../../reports/vcm-051-052-production-20261218-1349/051-empty.png) · [首次填齐](../../../reports/vcm-051-052-production-20261218-1349/051-filled.png) · [仅剩参考图](../../../reports/vcm-051-052-production-20261218-1349/051-partial.png) · [清空后](../../../reports/vcm-051-052-production-20261218-1349/051-clear.png) · [最终选择](../../../reports/vcm-051-052-production-20261218-1349/051-ready.png) · [提交后](../../../reports/vcm-051-052-production-20261218-1349/051-submit.png) · [会话受理](../../../reports/vcm-051-052-production-20261218-1349/051-linked.png) · [交付结果](../../../reports/vcm-051-052-production-20261218-1349/051-result.png)

**成片核验**　[播放 1 秒](../../../reports/vcm-051-052-production-20261218-1349/051-play1.png) · [播放 4 秒](../../../reports/vcm-051-052-production-20261218-1349/051-play4.png) · [播放 8 秒](../../../reports/vcm-051-052-production-20261218-1349/051-play8.png) · [播放器第 1 秒](../../../reports/vcm-051-052-production-20261218-1349/051-frame1.png) · [第 4 秒](../../../reports/vcm-051-052-production-20261218-1349/051-frame4.png) · [第 8 秒](../../../reports/vcm-051-052-production-20261218-1349/051-frame8.png) · [50 点像素范围](../../../reports/vcm-051-052-production-20261218-1349/051-samples.json) · [原声音频比对](../../../reports/vcm-051-052-production-20261218-1349/051-audio.json) · [成片对照](../../../reports/vcm-051-052-production-20261218-1349/051-1.jpg) · [画面及音频核验](../../../reports/vcm-051-052-production-20261218-1349/051-1.check.json) · [播放器成片](../../../reports/vcm-051-052-production-20261218-1349/051-1.mp4) · [逐帧校验](../../../reports/vcm-051-052-production-20261218-1349/051-frames.txt)


## VCM-052 提交前退出后重选素材并恢复处理

[生产会话](https://app.cinlink.ai/c/e2ff60d3-1c5d-461b-bd0a-3abd71f42ac4) · WLAX-1877 · 通过

12 月 18 日修订复测。选 300 秒视频及暖图后未提交即关闭，首页无新增附件，重开两区为空。换成 9s.mp4 和冷图提交一次，仅新组合进入会话。交付 9.451 秒男子口播，实播 1、4、8 秒画面及三段原声均匹配原片，无旧素材。

**操作与交付**　[最终选择](../../../reports/vcm-051-052-production-20261218-1349/052-ready.png) · [提交后](../../../reports/vcm-051-052-production-20261218-1349/052-submit.png) · [会话受理](../../../reports/vcm-051-052-production-20261218-1349/052-linked.png) · [初始首页](../../../reports/vcm-051-052-production-20261218-1349/052-home.png) · [放弃的组合](../../../reports/vcm-051-052-production-20261218-1349/052-abandoned.png) · [关闭后](../../../reports/vcm-051-052-production-20261218-1349/052-closed.png) · [重开卡片](../../../reports/vcm-051-052-production-20261218-1349/052-reopened.png) · [交付结果](../../../reports/vcm-051-052-production-20261218-1349/052-result.png)

**成片核验**　[播放 1 秒](../../../reports/vcm-051-052-production-20261218-1349/052-play1.png) · [播放 4 秒](../../../reports/vcm-051-052-production-20261218-1349/052-play4.png) · [播放 8 秒](../../../reports/vcm-051-052-production-20261218-1349/052-play8.png) · [播放器第 1 秒](../../../reports/vcm-051-052-production-20261218-1349/052-frame1.png) · [第 4 秒](../../../reports/vcm-051-052-production-20261218-1349/052-frame4.png) · [第 8 秒](../../../reports/vcm-051-052-production-20261218-1349/052-frame8.png) · [50 点像素范围](../../../reports/vcm-051-052-production-20261218-1349/052-samples.json) · [成片对照](../../../reports/vcm-051-052-production-20261218-1349/052-1.jpg) · [画面及音频核验](../../../reports/vcm-051-052-production-20261218-1349/052-1.check.json) · [播放器成片](../../../reports/vcm-051-052-production-20261218-1349/052-1.mp4)

## 核验说明

051 的页面一度停在会话加载中，重开原会话后核对到一份成片。结果卡视频已完整缓冲，直接从播放器画面抽样，50 个时点均为同一灰褐色。首次读取文件返回 404，点击下载也未在等待期内取得文件。随后从结果卡的播放地址取得 MP4，独立解码后 283 帧的校验值完全一致，前中后三段原声与原片匹配。下载按钮本身未作通过判定。

052 的成片在 7 个采样点均保留原片人物和动作，三段音频与原片时间一致。两条请求使用不同会话，未重复提交。

## 云效缺陷

VCM-051 与 VCM-023 都出现成片全程纯色、原声保留。已在 [FWXC-1120](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2fba5f36798768f6e8acb0e1e) 补充清空后重选有效素材的复现步骤及 4 张图片，已核验计划关联 WLAX-1828。

查重覆盖项目全部 10 页、944 条缺陷。两条用例的触发路径不同，未推定技术根因。保留原缺陷正文、原附件及待确认状态。新增图片为清空、重新选材、播放器第 4 秒和原片对照。

## 同步核对

云效原编号不变，已回读两条用例的名称、前置、步骤、预期及执行状态。其余 60 条计划用例的标题和状态未变。当前 52 通过、10 未通过、0 暂缓。
