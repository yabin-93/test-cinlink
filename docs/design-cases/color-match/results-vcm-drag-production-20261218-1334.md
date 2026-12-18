# 匹配视频色彩 · 拖拽上传复测

2026-12-18，CinLink 生产环境，Ego Lite。通过 2 条，未通过 1 条。[云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a8d757c7584b9600cbec0cdca0) · [完整进度](results-vcm-production-20261217-1608.md)

浏览器使用本地文件，通过 Chromium 拖放事件将文件送到对应上传区中央。未操作系统资源管理器。每轮从独立空表单开始，检查拖入前后、移除入口和关闭后的首页输入框。按用例只检验表单，未提交调色任务。

| 编号 | 云效编号 | 结果 | 实测 | 截图 |
|---|---|---|---|---|
| [VCM-011](cases.md#vcm-011) | WLAX-1827 | 通过 | 预选冷图，拖入 9s.mp4 后仅视频区增加该文件，展开设置后两区保持正确。关闭弹窗后首页无新增附件。 | [拖入视频](../../../reports/vcm-drag-production-20261218-1334/011-drop.png) · [展开设置](../../../reports/vcm-drag-production-20261218-1334/011-settings.png) · [首页](../../../reports/vcm-drag-production-20261218-1334/011-home.png) |
| [VCM-012](cases.md#vcm-012) | WLAX-1838 | 通过 | 两轮均预选 9s.mp4，分别拖入暖图和 7MB.mp4，仅参考区接收对应文件，原片不变。关闭两次弹窗后首页均无新增附件。 | [暖图](../../../reports/vcm-drag-production-20261218-1334/012a-drop.png) · [第一轮首页](../../../reports/vcm-drag-production-20261218-1334/012a-home.png) · [参考视频](../../../reports/vcm-drag-production-20261218-1334/012b-drop.png) · [第二轮首页](../../../reports/vcm-drag-production-20261218-1334/012b-home.png) |
| [VCM-013](cases.md#vcm-013) | WLAX-1839 | 未通过 | 原拖拽误入首页现象未复现。一次拖入冷、暖两图，单选参考区同时列出两项，无拒绝提示或唯一生效标记。9s.mp4 保持不变，逐一移除后单选暖图正常。按单参考预期仍未通过。 | [两图并存](../../../reports/vcm-drag-production-20261218-1334/013-drop.png) · [再次核对](../../../reports/vcm-drag-production-20261218-1334/013-check.png) · [移除两图](../../../reports/vcm-drag-production-20261218-1334/013-clear.png) · [单选恢复](../../../reports/vcm-drag-production-20261218-1334/013-recover.png) · [首页](../../../reports/vcm-drag-production-20261218-1334/013-home.png) |

## 判定和同步范围

4 次拖放均未向首页添加文件。013 参考区有两项独立移除入口，没有指明生效项。未验证提交后使用哪张图。

计划中 011、012 由未通过改为通过，013 保持未通过。回读 62 条，其他 59 条状态未变。保留三条原有的 [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) 关联，该单记录的是文件误入首页。原缺陷状态保持不变。

VCM-013 单选参考区同时接收两张图片，已提交 [FWXC-1127](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d519df99b60340dbac00d3a82f) 并关联 WLAX-1839。3 张截图已嵌入并回读核对，包括[013-drop.png](../../../reports/vcm-drag-production-20261218-1334/013-drop.png)、[013-start.png](../../../reports/vcm-drag-production-20261218-1334/013-start.png)、[013-recover.png](../../../reports/vcm-drag-production-20261218-1334/013-recover.png)。
