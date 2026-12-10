# ERYE-199 本轮失败缺陷云效同步

更新于北京时间 2026-11-26 10:03。
2026-11-26，ERYE-199 生产本轮 30 条失败归并为 20 个问题。云效新建 15 条，5 条已有工单补充复现评论及截图。41 张截图上传、嵌入及回读通过。实测仍为 87 通过、30 失败、3 阻塞，另 22 条版本暂缓。

[本轮实测结果](results-native-production-20261125.md) · [结构化同步回执](defect-sync-native-production-20261126.json)

通过云效 OpenAPI 核对 cinlink-WEB 项目全部状态，共 3 页 582 条既有缺陷，逐条读取正文确认已有问题。初次写入前再核对项目清单，并对每条新建做重复检查。 [云效工作项检索接口](https://help.aliyun.com/zh/yunxiao/developer-reference/searchworkitems)

053 同时复现空 SRT 新增空轨和损坏时码未给反馈。空 SRT 对应既有 FWXC-591，损坏时码独立新建。049、009、078、091 的本轮证据补入已有工单的评论。已有工单的标题、正文和状态均按原值回读。

| 云效缺陷 | 实测用例 | 问题 | 同步方式 | 已回读截图 |
| --- | --- | --- | --- | --- |
| [FWXC-770](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0ede8170c6085da3b22f34a833) | ERYE199-006, ERYE199-019, ERYE199-054 | 自然语言静态变换校验失败，位置、缩放、旋转或透明度未保存 | 新建并嵌图 | 3 |
| [FWXC-347](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=83eea6f9c327d3ab2a909205f7) | ERYE199-009 | 选中同源视频实例后设置不透明度丢失轨道和片段标识 | 既有项补图及评论 | 1 |
| [FWXC-771](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b079d9cc1e96dce64dafa61112) | ERYE199-017 | 同源双实例裁尾把选中视频识别为音轨，前段裁剪失败 | 新建并嵌图 | 1 |
| [FWXC-657](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f569c3849d62bbe138e442fc8e) | ERYE199-049 | 停止后重复导出返回旧结果链接，点击只打开同一会话 | 既有项补图及评论 | 2 |
| [FWXC-591](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cf695e0a8ad4e178279e339726) | ERYE199-053 | 导入零字节SRT无反馈并新增空字幕轨 | 既有项补图及评论 | 1 |
| [FWXC-772](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4d4335357c65dbb6dc46ff5cc7) | ERYE199-053 | 无效时码SRT拖入后没有明确拒绝或无有效字幕提示 | 新建并嵌图 | 1 |
| [FWXC-773](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c159d547b246e3e1458f229acb) | ERYE199-068 | 清空已保存工程后仍显示旧素材名，缺少空态引导且可点击导出 | 新建并嵌图 | 1 |
| [FWXC-774](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=077cfa8cf3199cedcc0a28c2bc) | ERYE199-073, ERYE199-074 | 画质增强和去口水词完成后成品卡下载报 Failed to fetch | 新建并嵌图 | 2 |
| [FWXC-775](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ed3f8fa571389ad5e39b8cf1d0) | ERYE199-075 | 30秒高光档在审核确认前只给出27.75秒选段 | 新建并嵌图 | 1 |
| [FWXC-776](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dcd3b6dae6f10a4abb5d9d192c) | ERYE199-076 | AI生视频提交后运行初始化文件缺失，没有视频产物 | 新建并嵌图 | 1 |
| [FWXC-694](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=c6fcf26c6c51304682eec70a9b) | ERYE199-078 | 同会话切换字幕和配音模式后多出英文字幕轨 | 既有项补图及评论 | 2 |
| [FWXC-777](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=787fbc6fed0158ec841b7c3660) | ERYE199-085 | 画质增强成片裁头保存后预览停在1.5秒 | 新建并嵌图 | 1 |
| [FWXC-700](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2bcaf2fdf68499e36c6bb14d74) | ERYE199-091 | 独立双语配音工程有两条同名译文字幕轨 | 既有项补图及评论 | 1 |
| [FWXC-778](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7a7ce8bc964253de2c9a615f29) | ERYE199-096, ERYE199-097, ERYE199-098, ERYE199-108, ERYE199-134 | 译配等工程的原声片段不能独立移动、裁剪、换轨或删除 | 新建并嵌图 | 8 |
| [FWXC-779](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e552a64750bd358c8811603e01) | ERYE199-117 | 点击时间轴空白后多选高亮仍保留 | 新建并嵌图 | 2 |
| [FWXC-780](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44a06a9f2fb29b2a07330fd6b5) | ERYE199-119, ERYE199-120, ERYE199-122 | 复制视频与BGM关联组并粘贴时漏复制一方 | 新建并嵌图 | 5 |
| [FWXC-781](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8beaa523777cec9b1706ad1786) | ERYE199-121 | 剪切视频或BGM只移除一方，剪切后粘贴缺少目标视频轨 | 新建并嵌图 | 2 |
| [FWXC-782](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d76ca2f606634dfa17a9ef4ca) | ERYE199-133, ERYE199-135, ERYE199-136 | 删除视频或BGM时关联组只删一边，批量删除还误删未选原声 | 新建并嵌图 | 3 |
| [FWXC-783](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0a83f5a947f915f14eab5c8222) | ERYE199-137 | 全选删除后原文字幕片段仍留在时间轴 | 新建并嵌图 | 1 |
| [FWXC-784](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f7a4ffc4a544e803ec184dfabb) | ERYE199-141 | 从BGM拖入已占用音频轨时关联组只平移，未新建目标音轨 | 新建并嵌图 | 2 |

## 查重依据

- ERYE199-009 的目标字段缺失与 FWXC-347 一致。049 的旧产物链接点击只回同一会话，与 FWXC-657 一致。
- ERYE199-078 与 FWXC-694 的三轮切换触发及轨数一致。091 与 FWXC-700 的首轮双语模式及两条同名轨一致，关联已作为重复关闭的 FWXC-719。
- ERYE199-141 使用已占用的目标音轨，视频与 BGM 都保存到 8 秒。FWXC-718 原场景使用空白落点，最近实际回归通过。
- ERYE199-075 的方案在审核前低于目标时长 2.25 秒。FWXC-471 的历史 29.42 秒方案在审核后渲染失败。
- ERYE199-017 的选中视频被当作音轨并拒绝裁剪。FWXC-590 的历史现象是实际裁短后错误推动后段。

上传截图裁去账号与会话侧栏。076 同时遮挡了内部文件路径，保留错误类型、执行阶段与任务终态。原图路径、哈希、附件ID及对应工单见结构化回执。
