# 首页 AI 素材搜索未通过用例与云效缺陷

2026-12-16 · CinLink 生产环境 · [全部 100 条执行结果](../design-cases/smart-find/results-001-100-production-20261216.md) · [用例状态](../design-cases/smart-find/execution-status-001-100-production-20261216.json)

8 条未通过用例对应 7 条缺陷。新增 6 条，沿用 1 条。SFIND-030 与 035 的拖入文件均落到首页输入框，合并登记。3 条阻塞、3 条待执行及复测已通过的 SFIND-049 未提交。

| SFIND 编号 | 云效缺陷 | 本次核验状态 | 问题 | 提交记录 |
|---|---|---|---|---|
| [025](../design-cases/smart-find/cases.md#sfind-025) | [FWXC-1058](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7869f1c7640c504cd96b500439) | 已有 · 待确认 | 关店决定原声在“关掉”说完前停止 | [初测、复测与音频对照](SFIND-025-production-20261216.md) |
| [030](../design-cases/smart-find/cases.md#sfind-030)、[035](../design-cases/smart-find/cases.md#sfind-035) | [FWXC-1068](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=13db8784284208f45ab55e5505) | 新建 · 🤔AI提缺陷 | 弹窗拖入的文件进入首页输入框，混入非视频也无提示 | [回执](../../reports/sfind-failed-production-20261216/030-035/defect-sync.json) |
| [032](../design-cases/smart-find/cases.md#sfind-032) | [FWXC-1069](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5ae610f85cbaf6fbadec0b00cb) | 新建 · 🤔AI提缺陷 | 取消追加文件后弹窗关闭，已选视频和要求丢失（偶现） | [回执](../../reports/sfind-failed-production-20261216/032/defect-sync.json) |
| [039](../design-cases/smart-find/cases.md#sfind-039) | [FWXC-1070](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d913070878fa67251969480528) | 新建 · 🤔AI提缺陷 | 允许选择的 12 种视频中有 6 种无法完成检索或预览 | [回执](../../reports/sfind-failed-production-20261216/039/defect-sync.json) |
| [062](../design-cases/smart-find/cases.md#sfind-062) | [FWXC-1071](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9aa92b863a5aa50c7d20e72e51) | 新建 · 🤔AI提缺陷 | 按指定顺序拼接时首次无法访问已选视频，需再次上传 | [回执](../../reports/sfind-failed-production-20261216/062/defect-sync.json) |
| [083](../design-cases/smart-find/cases.md#sfind-083) | [FWXC-1072](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3866e1f0adb263b8f5f7e15c3c) | 新建 · 🤔AI提缺陷 | 两张工程结果卡只能下载，点击另一张后编辑器仍显示原工程 | [回执](../../reports/sfind-failed-production-20261216/083/defect-sync.json) |
| [099](../design-cases/smart-find/cases.md#sfind-099) | [FWXC-1073](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=fe594a13fea882ebcdb4b4288e) | 新建 · 🤔AI提缺陷 | 放宽同框条件后未按时间分列三段，并撤回首轮无同框结论 | [回执](../../reports/sfind-failed-production-20261216/099/defect-sync.json) |

本次新建项按同模块 FWXC-1058 当前设置，负责人为陈圣融，迭代为「12/16-11：40」，标签为「生产环境」「首页模板类-生产」，优先级中，严重程度 3-一般。FWXC-1058 仅回读，原提交记录保留当时字段。未修改云效测试计划。

## 回归时需区分的情况

- **032** 首次取消事件后丢失草稿，无法确认是否先点选第二份视频。空选返回未复现，需在系统选择器分别复核。
- **039** 6 种可播，AVI 命中后无法预览，FLV、MPEG、MPG 无法读取，MTS、M2TS 提交后被拒。具体编码支持范围待确认。
- **062** 首次访问素材失败，补传后 4.25 秒成片和时间轴正确。
- **083** ZIP 内片段和菜单切换均正确，问题限于从结果卡直接打开工程。
- **099** 两种颜色没有同框，追问提及全部三次事件，但未按时间分段并撤回了初次结论。

## 新建缺陷的截图及附件

云效回读校验了 6 条新缺陷的标题、正文、字段和 34 个附件，其中 19 张原始截图已嵌入正文。另核对 FWXC-1058 原有的两张嵌图和三份音频。

### FWXC-1068 · 弹窗拖入的文件进入首页输入框，混入非视频也无提示

- [图 1　同时拖入两个 MP4 后，视频素材区仍为空。](../../reports/sfind-failed-production-20261216/030-035/030-retest-proof.png)
- [图 2　继续混入 PNG 后，搜索弹窗无文件和校验提示。](../../reports/sfind-failed-production-20261216/030-035/035a-event-proof.png)
- [图 3　关闭弹窗，首页消息框出现三组共六个附件。](../../reports/sfind-failed-production-20261216/030-035/035-closed.png)
- [图 4　对照操作中，选择器明确指出 PNG 后缀不合规。](../../reports/sfind-failed-production-20261216/030-035/035a-pair-proof.png)
- 补充附件　[G1-屏显近似编号.mp4](../../reports/sfind-failed-production-20261216/030-035/G1-屏显近似编号.mp4) · [G2-短时视觉事件.mp4](../../reports/sfind-failed-production-20261216/030-035/G2-短时视觉事件.mp4) · [take.mp4](../../reports/sfind-failed-production-20261216/030-035/take.mp4) · [SFIND-030-035-checks.json](../../reports/sfind-failed-production-20261216/030-035/SFIND-030-035-checks.json)

### FWXC-1069 · 取消追加文件后弹窗关闭，已选视频和要求丢失（偶现）

- [图 1　取消前，G1 和搜索要求均存在。](../../reports/sfind-failed-production-20261216/032/032-before-proof.png)
- [图 2　收到取消事件后，页面回到首页。](../../reports/sfind-failed-production-20261216/032/032-post-proof.png)
- [图 3　重新打开搜索，原文件和搜索要求均未保留。](../../reports/sfind-failed-production-20261216/032/032-reopen.png)
- 补充附件　[G1-屏显近似编号.mp4](../../reports/sfind-failed-production-20261216/032/G1-屏显近似编号.mp4) · [G2-短时视觉事件.mp4](../../reports/sfind-failed-production-20261216/032/G2-短时视觉事件.mp4) · [SFIND-032-checks.json](../../reports/sfind-failed-production-20261216/032/SFIND-032-checks.json)

### FWXC-1070 · 允许选择的 12 种视频中有 6 种无法完成检索或预览

- [图 1　AVI 定位到 12 秒，但系统无法生成预览。](../../reports/sfind-failed-production-20261216/039/039avi-reply.png)
- [图 2　FLV 提示无法读取，要求重新上传或转码。](../../reports/sfind-failed-production-20261216/039/039flv-reply.png)
- [图 3　首页已选中 G2.mts，可以提交。](../../reports/sfind-failed-production-20261216/039/039mts-form.png)
- [图 4　同一 MTS 文件在提交后被拒绝。](../../reports/sfind-failed-production-20261216/039/039mts-reply.png)
- 补充附件　[G2.mp4](../../reports/sfind-failed-production-20261216/039/G2.mp4) · [SFIND-039-checks.json](../../reports/sfind-failed-production-20261216/039/SFIND-039-checks.json)

### FWXC-1071 · 按指定顺序拼接时首次无法访问已选视频，需再次上传

- [图 1　提交前已选中 G2，时间和顺序要求完整。](../../reports/sfind-failed-production-20261216/062/062-form.png)
- [图 2　首轮在创建工程时提示无法访问素材。](../../reports/sfind-failed-production-20261216/062/062-end.png)
- [图 3　补传后生成两段时间轴，先紫后黄。](../../reports/sfind-failed-production-20261216/062/062r-timeline.png)
- 补充附件　[G2-短时视觉事件.mp4](../../reports/sfind-failed-production-20261216/062/G2-短时视觉事件.mp4) · [SFIND-062-checks.json](../../reports/sfind-failed-production-20261216/062/SFIND-062-checks.json)

### FWXC-1072 · 两张工程结果卡只能下载，点击另一张后编辑器仍显示原工程

- [图 1　点击 4028 卡片后，工程名与预览仍是 4780。](../../reports/sfind-failed-production-20261216/083/083-4028-timeline.png)
- [图 2　顶部工程菜单可以找到两份工程。](../../reports/sfind-failed-production-20261216/083/083-menu-proof.png)
- [图 3　用菜单切换后，编辑器正确显示 4028。](../../reports/sfind-failed-production-20261216/083/083-menu-4028-timeline.png)
- 补充附件　[G1-屏显近似编号.mp4](../../reports/sfind-failed-production-20261216/083/G1-屏显近似编号.mp4) · [SFIND-083-checks.json](../../reports/sfind-failed-production-20261216/083/SFIND-083-checks.json)

### FWXC-1073 · 放宽同框条件后未按时间分列三段，并撤回首轮无同框结论

- [图 1　首轮给出未发现同框的答复。](../../reports/sfind-failed-production-20261216/099/099a-reply.png)
- [图 2　放宽条件后回复撤回前一结论，并展示紫色片段。](../../reports/sfind-failed-production-20261216/099/099b-reply.png)
- 补充附件　[G2-短时视觉事件.mp4](../../reports/sfind-failed-production-20261216/099/G2-短时视觉事件.mp4) · [SFIND-099-checks.json](../../reports/sfind-failed-production-20261216/099/SFIND-099-checks.json)
