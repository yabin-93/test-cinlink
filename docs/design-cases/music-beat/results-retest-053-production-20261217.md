# MBEAT-053 可选提示词留空创建

**P0 复测未通过**。2026-12-17 14:06（北京时间），CinLink Web 中文生产首页。提示词标注可选。素材齐全，参数不变，清空并失焦后创建按钮禁用。点击后仍停留首页，未见必填提示或新任务。

[用例](cases.md#mbeat-053) · [上次执行](results-047-100-production-20261217.md) · [实测数据](../../../reports/mbeat-053-production-retest-20261217-1405/result.json) · 已有缺陷 [FWXC-1093](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95c307fb56575b1c838a65c7b8)

从热门工具打开「自动卡点」，选择 A-近景.mp4、C-动作.mp4 和 W30.wav。已校验三份素材可读。目标 15 秒，手动选取音乐 0–15 秒，画幅 16:9。按「可选」标识，提示词留空时应允许按上述设置创建。

| 步骤 | 实测结果 | 证据 |
|---|---|---|
| 保留默认提示词 | 创建按钮可用 | [清空前](../../../reports/mbeat-053-production-retest-20261217-1405/before.png) |
| 清空并移开焦点 | 字符数为零，按钮禁用，未出现必填或参数错误提示 | [清空后](../../../reports/mbeat-053-production-retest-20261217-1405/empty.png) |
| 点击禁用的创建按钮 | 弹窗未关闭，未进入会话 | [点击后](../../../reports/mbeat-053-production-retest-20261217-1405/after.png) |
| 复核素材 | 两段视频和一首音乐仍保留，设置未变 | [素材列表](../../../reports/mbeat-053-production-retest-20261217-1405/materials.png) |

未补填文字或绕过按钮限制。没有生成 MP4 或可供检查的时间轴，本例不评分。未修改云效状态。
