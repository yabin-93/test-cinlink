# 首页视频翻译与配音缺陷记录

2026-12-17 · cinlink-WEB · 生产环境 · 迭代「12/16-11：40」

[首页功能分析](../design-cases/video-translation-dubbing/home-analysis-20261217.md) · [回读清单](../../reports/video-translation-dubbing-home-20261217/defects/verified.json)

只验证了中文首页的「视频翻译与配音」表单，未发送指令或生成视频。默认文案要求配音与开关冲突，实际合成和计费行为尚未验证。历史单 FWXC-216 针对修改参数后发送的内容，本次在初始表单即可复现。

| 发现 | 云效缺陷 | 优先级 | 严重程度 | 提交时状态 | 现象 |
|---|---|---|---|---|---|
| 05 | [FWXC-1103](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=802a37578e1adb15ef34a6ebce) | 中 | 3-一般 | 🤔AI提缺陷 | 关闭字幕、仅开启配音后仍可切换字幕样式 |
| 06 | [FWXC-1104](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3b86e5faaca58df879e5120c22) | 中 | 3-一般 | 🤔AI提缺陷 | 中文界面混用中英文，显示「选择Your Video」和「即时(可选)」 |
| 02 | [FWXC-1105](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f4fee6ea725b266594accc61c0) | 高 | 3-一般 | 🤔AI提缺陷 | 默认只开启字幕，预填提示词却要求配音 |

## 截图与附件核验

三单共嵌入 5 处截图，中文文案和默认配置两单共用同一张初始表单原图。另附 2 份表单状态记录。已核对云效正文中的图片引用和附件清单。

### FWXC-1103

- [图 1　仅开启配音后，「更多设置」仍显示字幕样式。](../../reports/video-translation-dubbing-home-20261217/defects/05/VTD-HOME-05-PROD-20261217-1.png)
- [图 2　字幕保持关闭，仍可选中「阿里巴巴普惠体」。](../../reports/video-translation-dubbing-home-20261217/defects/05/VTD-HOME-05-PROD-20261217-2.png)
- [表单值变化](../../reports/video-translation-dubbing-home-20261217/defects/05/VTD-HOME-05-PROD-20261217-states.json)
- [提交回执](../../reports/video-translation-dubbing-home-20261217/defects/05/defect-sync.json)

### FWXC-1104

- [图 1　中文首页弹窗中的上传按钮、语言字段、翻译选项及「即时(可选)」标签。](../../reports/video-translation-dubbing-home-20261217/defects/06/VTD-HOME-06-PROD-20261217-1.png)
- [提交回执](../../reports/video-translation-dubbing-home-20261217/defects/06/defect-sync.json)

### FWXC-1105

- [图 1　初始表单仅开启字幕，提示词中明确要求「并配音」。](../../reports/video-translation-dubbing-home-20261217/defects/02/VTD-HOME-02-PROD-20261217-1.png)
- [图 2　添加普通话视频并选择 English 后，仍只开启字幕。](../../reports/video-translation-dubbing-home-20261217/defects/02/VTD-HOME-02-PROD-20261217-2.png)
- [表单值变化](../../reports/video-translation-dubbing-home-20261217/defects/02/VTD-HOME-02-PROD-20261217-states.json)
- [提交回执](../../reports/video-translation-dubbing-home-20261217/defects/02/defect-sync.json)
