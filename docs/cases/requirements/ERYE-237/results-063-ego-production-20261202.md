# ERYE237-063 生产复测

2026-12-02 11:42（北京时间），用 Ego Lite 有头浏览器在生产环境复测，**未通过**。单击主工具栏「移除背景」后，只出现「去背景」待发项。观察约 40 秒，未见处理状态、结果卡片或新版本，画布仍为不透明 V1。全程未点击发送，原图和已有完成版重开校验一致。 [用例](cases.md#erye237-063) · [生产会话](https://app.cinlink.ai/c/4a9fd685-cae1-4eab-84db-9400b98045d7)

| 检查项 | 结果 | 证据 |
| --- | --- | --- |
| 原图及初始状态 | 通过。选中 1254 × 1254 ACME 香水原图，画布 1,572,516 像素均不透明，已有一个完成版，待发区为空。 | [点击前](../../../../reports/erye237-063-ego-prod-20261202/before-click.png) · [基线读数](../../../../reports/erye237-063-ego-prod-20261202/click-intent.json) |
| 单击直接执行 | 未通过。点击一次只出现「去背景」待发项，到观察结束仍无处理状态、版本及结果卡变化。 | [点击后](../../../../reports/erye237-063-ego-prod-20261202/after-click.png) · [复查截图](../../../../reports/erye237-063-ego-prod-20261202/observation.png) · [复查读数](../../../../reports/erye237-063-ego-prod-20261202/observation.json) |
| PNG 成品 | 无交付，无法解码核验透明度及保留项。 | — |
| 历史保留 | 通过。移除本轮测试待发项后，重开原图和已有完成版，两者画布指纹均与点击前一致。 | [版本回读](../../../../reports/erye237-063-ego-prod-20261202/history-readback.json) |

本轮只执行 UI 主路径。[结构化结果](../../../../reports/erye237-063-ego-prod-20261202/result.json)

## 云效同步

2026-12-02，项目 Bug 分页检索共 688 条，回读 11 条候选。旧单 FWXC-607 记录点击后自动处理并产生完成版，本轮点击后停在待发。查重未发现相同问题，已新建 FWXC-876，状态「🤔AI提缺陷」。已回读核对带用例编号的标题、正文、2 张嵌入截图和 1 份操作读数。[FWXC-876](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d8cb8f1461178b090aa71e3695) · [查重记录](../../../../reports/yunxiao/erye237-063-prod-20261202/dedup/decision.json) · [回读回执](../../../../reports/yunxiao/ERYE237-063-REMOVE-BG-WAITS-FOR-SEND-PROD-20261202/result.json)
