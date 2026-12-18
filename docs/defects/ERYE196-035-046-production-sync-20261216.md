# ERYE196-035～046 生产环境缺陷同步

2026-12-16，核对云效 cinlink-WEB 项目的 874 条缺陷标题，并复核相关缺陷详情。5 条未通过用例对应 4 条新缺陷、1 条已有缺陷。5 个标题均包含本轮用例编号，已逐条回读正文或评论、12 张图片及 4 个补充附件。

4 条新单沿用项目默认负责人，归入 12 月 16 日迭代并标记生产环境。FWXC-848 补充复现评论和标题编号，保留“测试完成”。用例状态仍为 Failed。036、042、044 为阻塞，未提单。

补充截图时通过原工程历史查看修改前后状态。037、041 已恢复到撤销后，046 已恢复到导出后，未重新生成或导出。

| 用例 | 现象 | 云效缺陷 | 处理 | 回读状态 | 图片 |
|---|---|---|---|---|---|
| [ERYE196-035](#erye196-035) | 原声静音后多出独立原声轨，恢复后仍有三轨 | [FWXC-1064](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8592f939812e99bbf24d0adbc2) | 新建 | 🤔AI提缺陷 | 2 |
| [ERYE196-037](#erye196-037) | 描边颜色由 #000000 变为 #201923，宽度从 3 变为 2 | [FWXC-1065](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f4cd143022259e651b22d59fca) | 新建 | 🤔AI提缺陷 | 3 |
| [ERYE196-040](#erye196-040) | 用户确认前已将字幕背景不透明度设为 60% | [FWXC-1066](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bfa32a48b059906a9d82d74785) | 新建 | 🤔AI提缺陷 | 1 |
| [ERYE196-041](#erye196-041) | 卡拉 OK 逐词高亮已生效，重开面板仍显示常规 | [FWXC-1067](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1023fea6829e23534fb6c79997) | 新建 | 🤔AI提缺陷 | 1 |
| [ERYE196-046](#erye196-046) | 1080P MP4 字幕缩小并下移，顶部水印同步缩小 | [FWXC-848](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=eb5c2633316fda3f098fae0c26) | 补充原单 | 测试完成 | 5 |

## ERYE196-035

FWXC-794 记录独立背景音乐静音无效，FWXC-830 记录添加字幕后缺少原声轨。本次声音变化正确，异常发生在轨道结构及回复。

[本轮复现记录](../cases/requirements/ERYE-196/results-035-046-chrome-prod-20261216.md#erye196-035) · [云效回读记录](../../reports/yunxiao/ERYE196-035-PROD-20261216/result.json)

- [图 1　初始工程记录显示视频与独立背景音乐两轨。](../../reports/erye196-defect-sync-20261216/ERYE196-035-base.jpg)
- [图 2　修订 6 的回复与恢复后的时间轴对照，原声素材和第三条轨道仍在。](../../reports/erye196-defect-sync-20261216/ERYE196-035-tracks.jpg)
- [035-audio-audit.json](../../reports/erye196-035-046-chrome-prod-20261216/035-audio-audit.json)

## ERYE196-037

FWXC-1057、913、926 分别涉及描边暂不支持、组合指令未交付、标题描边控制。本次原文字幕描边生效，但写入了不同的颜色和宽度。

[本轮复现记录](../cases/requirements/ERYE-196/results-035-046-chrome-prod-20261216.md#erye196-037) · [云效回读记录](../../reports/yunxiao/ERYE196-037-PROD-20261216/result.json)

- [图 1　原始样式指令和对话回复。](../../reports/erye196-defect-sync-20261216/ERYE196-037-chat.jpg)
- [图 2　修改后描边已启用，色块对应 #201923，宽度为 2。](../../reports/erye196-defect-sync-20261216/ERYE196-037-stroke.jpg)
- [图 3　撤销后的对照，黄字、描边关闭，保留黑色及宽度 3。](../../reports/erye196-defect-sync-20261216/ERYE196-037-returned.jpg)
- [T37.srt](../../reports/erye196-035-046-chrome-prod-20261216/input/T37.srt)

## ERYE196-040

FWXC-770 涉及画面变换，FWXC-573 涉及单句样式。本次问题是用户尚未选择就写入替代值。

[本轮复现记录](../cases/requirements/ERYE-196/results-035-046-chrome-prod-20261216.md#erye196-040) · [云效回读记录](../../reports/yunxiao/ERYE196-040-PROD-20261216/result.json)

- [图 1　对话仍待选择，右侧保存稿的字幕背景已经开启。](../../reports/erye196-defect-sync-20261216/ERYE196-040-background.jpg)
- [T38.srt](../../reports/erye196-035-046-chrome-prod-20261216/input/T38.srt)

## ERYE196-041

FWXC-960、971 记录动态字幕生成或导出问题，FWXC-970 涉及局部高亮。本次实际逐词高亮正常，重开面板的动画选项与效果不符。

[本轮复现记录](../cases/requirements/ERYE-196/results-035-046-chrome-prod-20261216.md#erye196-041) · [云效回读记录](../../reports/yunxiao/ERYE196-041-PROD-20261216/result.json)

- [图 1　约 10.72 秒，Affordable 已变黄，右侧仍选中“常规”。](../../reports/erye196-defect-sync-20261216/ERYE196-041-mode.jpg)

## ERYE196-046

FWXC-848 已覆盖 1080P 输出相对预览缩小的问题。本次补充对话导出和文字下移的证据，保留原单 ERYE199-047 编号、描述、负责人、迭代和状态。本次未验证 4K 或双语换行。

[本轮复现记录](../cases/requirements/ERYE-196/results-035-046-chrome-prod-20261216.md#erye196-046) · [云效回读记录](../../reports/erye196-defect-sync-20261216/046/association/result.json)

- [图 1　导出前约 5.12 秒，顶部水印和底部字幕的初始大小。](../../reports/erye196-defect-sync-20261216/ERYE196-046-original.jpg)
- [图 2　任务记录显示画布切换至 1920×1080，文字随之缩小。](../../reports/erye196-defect-sync-20261216/ERYE196-046-resized.jpg)
- [图 3　相同预览区域对照，文字缩小、底部字幕下移。](../../reports/erye196-defect-sync-20261216/ERYE196-046-current.jpg)
- [图 4　原会话的单份 MP4 交付卡及时间轴。](../../reports/erye196-defect-sync-20261216/ERYE196-046-delivery.jpg)
- [图 5　已交付 MP4 的五帧抽样，供与原预览比对。](../../reports/erye196-035-046-chrome-prod-20261216/046-preview.png)
- [T46.srt](../../reports/erye196-035-046-chrome-prod-20261216/input/T46.srt)
