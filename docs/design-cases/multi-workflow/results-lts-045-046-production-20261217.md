# 首页长视频转短视频 · LTS-045、046 新会话复测

2026-12-17 生产 Web。两条均导出成功，字幕样式均未通过。两次分别从首页打开卡片，独立上传同一原片，每条提交一次，未触发补槽。[逐条状态](execution-status-lts-045-046-production-20261217.json) · [上次结果](results-lts-production-20261216.md)

- 原片为 04_300秒_20镜头_有人声.mp4。字幕开启，剪辑长度 15～30 秒，数量 Auto，平台及画面比例 Original。
- 提示词均完整替换为「仅剪出黄色机器人场景，保留中文原声。」
- 两份成片均为 1280×720、24 fps、360 帧，容器时长 15.019 秒。各抽取 5 段原声对照，均匹配原片 90～105 秒，相关系数均高于 0.999。黄色机器人画面和四句中文字幕对应。
- 逐帧与原片对齐检查下半画面的变化，再查看字幕切换帧及每秒抽帧。每份均检出 317 帧字幕区域变化，4 句字幕均为同一种底色。按首页所选预览的可辨特征判定，不据此认定具体字体文件有误。

## [LTS-045 所选字幕样式实际应用](long-to-short-cases.md#lts-045) · 未通过

预览为浅绿圆底、深色文字，成片四句均为红底白字加黑描边。没有额外选择字幕样式的追问。

[新会话](https://app.cinlink.ai/c/7acf9ce7-c0e4-4b63-a003-ace5a0658aff) · [最终选择](../../../reports/lts-045-046-production-20261217-1133/045-优设好身体.png) · [动态预览](../../../reports/lts-045-046-production-20261217-1133/045-优设好身体.gif) · [提交前](../../../reports/lts-045-046-production-20261217-1133/045-before.png) · [交付页面](../../../reports/lts-045-046-production-20261217-1133/045-result.png) · [成片 1 秒](../../../reports/lts-045-046-production-20261217-1133/045-frame-1.png) · [字幕切换帧](../../../reports/lts-045-046-production-20261217-1133/045-transitions.png) · [每秒抽帧](../../../reports/lts-045-046-production-20261217-1133/045-contact.png) · [逐帧数据](../../../reports/lts-045-046-production-20261217-1133/045-checks.json) · [下载成片](../../../reports/lts-045-046-production-20261217-1133/045.mp4)

## [LTS-046 换样式后只应用最终选择](long-to-short-cases.md#lts-046) · 未通过

先选优设好身体，再切换为站酷快乐体。最终提交名称正确。预览为绿白字逐字变色，成片四句均为黄底黑字。未见前一套字幕残留、双层覆盖或重影。

[新会话](https://app.cinlink.ai/c/9a5c1087-bb01-47c2-8489-9c03c9f2a9cb) · [先选优设好身体](../../../reports/lts-045-046-production-20261217-1133/046-优设好身体.png) · [最终选择](../../../reports/lts-045-046-production-20261217-1133/046-站酷快乐体.png) · [动态预览](../../../reports/lts-045-046-production-20261217-1133/046-站酷快乐体.gif) · [提交前](../../../reports/lts-045-046-production-20261217-1133/046-before.png) · [交付页面](../../../reports/lts-045-046-production-20261217-1133/046-result.png) · [成片 1 秒](../../../reports/lts-045-046-production-20261217-1133/046-frame-1.png) · [字幕切换帧](../../../reports/lts-045-046-production-20261217-1133/046-transitions.png) · [每秒抽帧](../../../reports/lts-045-046-production-20261217-1133/046-contact.png) · [逐帧数据](../../../reports/lts-045-046-production-20261217-1133/046-checks.json) · [下载成片](../../../reports/lts-045-046-production-20261217-1133/046.mp4)

## 云效缺陷和计划关联

2026-12-17 合并提交 [FWXC-1099](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b0cf7886bb97d51019781047ca)，状态「🤔AI提缺陷」，负责人陈圣融，生产环境，中优先级，3-一般。LTS-045 对应 [WLAX-1497](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=f92e7c809d7a2cfcca308865d9)，LTS-046 对应 [WLAX-1498](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=5e8702b936c499ff21dec6dd49)。均为未通过，已分别回读计划结果中的缺陷关联。[全部 85 条映射](testhub-lts-production-20261217.md)

正文已嵌入以下四张截图，并附两条实际成片 045.mp4、046.mp4。

- [LTS-045 · 已选「优设好身体」，卡片预览为浅绿底深色字](../../../reports/lts-045-046-production-20261217-1133/045-优设好身体.png)
- [LTS-045 · 成片第 1 秒，红底白字带黑描边](../../../reports/lts-045-046-production-20261217-1133/045-frame-1.png)
- [LTS-046 · 最终选中「站酷快乐体」，左上方预览显示绿白字](../../../reports/lts-045-046-production-20261217-1133/046-before.png)
- [LTS-046 · 成片第 1 秒，黄底黑字](../../../reports/lts-045-046-production-20261217-1133/046-frame-1.png)
