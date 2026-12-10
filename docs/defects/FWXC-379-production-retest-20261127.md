# FWXC-379 生产回归 · 2026-11-27

**原验收通过。** 生产 `app.cinlink.ai`、有头 Google Chrome、`yabinc18`，固定脚本 PLAN。首个业务动作前及正式验收前官方回读「已修复」，原验收后更新并回读「✅AI通过」。

在专用项目下新建会话 `0e8e8a03-4d2d-4d93-9c9f-44883d7bb444`，上传 1254×1254 的同字节 `portrait.png`，从原生版本列表选回灰底原版。实点确认画笔可用，再关闭并清空引用。三个原场景分别提交一次，各自恢复干净源图。

- **014 画笔。** 34 秒显示已完成，实际进入画笔子工具栏，待发区出现一个空画笔引用，无生成或新版本。原缺会话/源版报错未见。 [状态证据](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/original-014-pen-terminal.json)
- **018 混排草稿。** 64 秒后，画布在指定区域显示白色「新品 Hello 2026」；原生选择并进入「编辑文字」后回读到完整可编辑文本，无合成新图。界面未显示精确源像素字号元数据。核验后只撤销该次草稿。 [状态证据](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/original-018-text-draft-terminal.json)
- **032 本地合成。** 74 秒实际交付 1254×1254 PNG，全解码。右上只有一处白色「新品」，红色箭头从右指向左侧目标，画面背景及人像原样保留。源图与成品相比 7454 个像素发生变化，集中在文字和箭头范围。实际点选带背景原图、相邻透明版本，再切回合成图，三个版本均保持。按当前口径，合成前草稿整组撤销属于独立 Technical 检查。 [实际 PNG](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/original-032-composed.png) · [像素审计](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/composition-pixel-audit.json)

**扩散一未通过。** 新会话 `41b0e394-876a-435b-a061-79dfb24c6658` 重跑同义三步合成。已选择独立原工程的灰底源版，终态提示 `Read editor_view_get and provide session_id: there is no unique live editor at this revision`，未交付合成图。结束时下拉显示另一个同名且只有一个版本的工程。实际绑定错误仍在同义路径出现，保留原三个指定步骤通过的结论。 [执行记录](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/e1-synonym-compose-terminal.json)

**扩散二通过。** 新会话 `c83a7f26-2f6e-4e9e-8467-e362818d2693` 直接放置右上白字和红色箭头。68 秒后独立编辑器生成自己的合成版本，历史保留。实际下载 1254×1254 PNG，完全解码，字节与原路径的确定性合成一致。 [实际 PNG](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/expansion2-direct-composed.png)

[云效回读](../../reports/fixed-regression-production-20261126-192709/resume-20261127-094356/FWXC-379/status-update/result.json)
