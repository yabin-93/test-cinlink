# ERYE237-076 生产复测

2026-12-02 14:46（北京时间），Ego Lite 有头浏览器，**整体未通过**。在耳钉和耳机标识可辨的 1024 × 1024 原版中实际点选两处。两条引用指向同一原版，统一发送一次。 [现行用例](cases.md#erye237-076) · [生产会话](https://app.cinlink.ai/c/6487735d-495a-4508-9f1a-f3cf7ba91149) · [提交前两条引用](../../../../reports/erye237-076-ego-prod-20261202/before-send.png) · [提交读数](../../../../reports/erye237-076-ego-prod-20261202/submit-intent.json)

| 验收项 | 实测结果 |
| --- | --- |
| 结果归属和画幅 | 对应工程新增一个结果，实际下载为 1024 × 1024 PNG。 |
| 耳钉 | 左耳为蓝色圆钉，中心有一处浅点，局部放大未见可辨文字或编号。 [原尺寸局部](../../../../reports/erye237-076-ego-prod-20261202/earring-100.png) · [放大辅助](../../../../reports/erye237-076-ego-prod-20261202/earring-qa-10x.png) |
| 标签及主体 | 左侧外耳罩出现白色 SYNC76，右侧 TEST 保留，人物与两副耳机仍在。 |
| 真实透明背景 | **未通过。**独立解码显示 1,048,576 像素全部不透明，四角 Alpha 均为 255。棋盘格已写入成品像素。 [Alpha 读数](../../../../reports/erye237-076-ego-prod-20261202/alpha.json) · [背景局部](../../../../reports/erye237-076-ego-prod-20261202/background-100.png) |

本轮完成后只新增一个可见结果版本。透明输出异常与既有缺陷记录一致。 [FWXC-809](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5b0b65cf9bf7f9411fb70502eb) · [结果界面](../../../../reports/erye237-076-ego-prod-20261202/result-visible.png) · [实际 PNG](../../../../reports/erye237-076-ego-prod-20261202/actual.png) · [结构化记录](../../../../reports/erye237-076-ego-prod-20261202/result.json)
