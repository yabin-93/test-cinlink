# 首页长视频转短视频 · LTS-003、059 生产复测

2026-12-17，生产 Web 复测 2 条，均通过。LTS-080 未执行，保留暂缓。云效[重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7) 仅更新 WLAX-1501、WLAX-1555 的执行状态。85 条回读与本地一致，80 通过、4 未通过、1 暂缓。

[逐条结果](execution-status-lts-003-059-production-20261217-1540.json) · [本机 85 条汇总](../../../reports/lts-003-059-production-20261217-1540/latest-85.json) · [云效编号映射](testhub-lts-production-20261217.md)

## [LTS-003 演示播放与表单隔离](long-to-short-cases.md#lts-003) · 通过

播放、暂停、拖至 5 秒正常。将窗口置于前台后，用播放器按钮进入并退出全屏，仍在同一表单，进度、素材区和参数保持不变。演示片无音轨，静音按钮禁用，该操作不适用。

- 演示总长 10 秒，暂停并拖至 5 秒。首次触发 fullscreenerror，将浏览器置于前台，重新打开工具并按相同步骤复测。点击播放器全屏按钮进入，再点击「退出全屏模式」。两次全屏状态变化均已记录，退出后未选中任何素材，时长、数量、平台、比例、字幕开关和提示词与操作前一致。
- 演示 MP4 仅含视频轨。静音按钮不可用，未将静音切换计为已验证。
- 另一次尝试中，双击视频进入全屏后按 Esc，同步关闭了工具弹窗。本次通过限于播放器按钮路径，Esc 行为单独保留观察。

[原表单](../../../reports/lts-003-059-production-20261217-1540/003-active-before.png) · [定位 5 秒](../../../reports/lts-003-059-production-20261217-1540/003-active-controls.png) · [全屏](../../../reports/lts-003-059-production-20261217-1540/003-active-full.png) · [退出](../../../reports/lts-003-059-production-20261217-1540/003-active-exit.png) · [状态变化](../../../reports/lts-003-059-production-20261217-1540/003-active-exit.json) · [音轨和表单核对](../../../reports/lts-003-059-production-20261217-1540/003-tracks.json) · [Esc 后页面](../../../reports/lts-003-059-production-20261217-1540/003-escape.png)

## [LTS-059 指定主题并排除相似画面](long-to-short-cases.md#lts-059) · 通过

将“升空”改为“漂浮”，与原片实际动作一致。新开首页卡片，选择 300 秒、20 镜头的有声视频，数量 Auto，时长 15～30 秒，平台与画幅 Original，字幕关闭。

1. 提交「只选热气球漂浮的画面，不要飞机或卫星，保留原音。」
2. 应用先返回原片 60～75 秒的选段方案，继续发送「确认，按照上述选段方案进行剪辑，保留原音，导出成片。」
3. 确认选段后导出一条 15.019 秒视频。全片 360 帧逐帧匹配原片 60～75 秒，主体为漂浮的热气球，无飞机、卫星或新增字幕。原声匹配，四句旁白完整。成片为 1280×720、24 fps。音频比对从原片第 60 秒起，相关系数为 0.9998。

[生产会话](https://app.cinlink.ai/c/1bf40fb9-2bfd-439e-adc3-b8d9a4cd02c8) · [表单](../../../reports/lts-003-059-production-20261217-1540/059-before.png) · [选段](../../../reports/lts-003-059-production-20261217-1540/059-plan.png) · [确认](../../../reports/lts-003-059-production-20261217-1540/059-confirm-answer.png) · [结果](../../../reports/lts-003-059-production-20261217-1540/059-result.png) · [画面抽样](../../../reports/lts-003-059-production-20261217-1540/059-sheet.jpg) · [音画核验](../../../reports/lts-003-059-production-20261217-1540/059-check.json) · [成片](../../../reports/lts-003-059-production-20261217-1540/059-1.mp4)
