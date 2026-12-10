# 陈亚宾已修复缺陷：生产回归（2026-11-20）

范围：cinlink-WEB，创建者陈亚宾，读取时状态已修复；完整分页读取544条，冻结本轮29条。403/399已按用户确认关闭、532原用例退役，不重新安排。

按用户提供的生产会话0fda3e35-e0d6-4049-bd30-4fe96cb923df复用其所在项目209683e7-d372-407b-a7b7-36217fea84af；新建独立回归会话和工程，保留该现有配音工程与产物。

当前：Passed 22 / Failed 4 / Blocked 3 / Not Run 0；云效状态写入及回读通过25条。

连接说明：最初调用0.6.3.17连续bootstrap失败，发现主程序仍为0.6.3.14、0.6.3.17待安装，已改用匹配0.6.3.14命令恢复连接并确认生产已登录。本轮未执行升级。原始缺陷截图仅作依据；下方执行截图均来自本轮。

| 缺陷 | 标题 | 本轮结果 | 云效状态 |
|---|---|---|---|
| [FWXC-701](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8e64290b427e1e63f85c6dbdb2) | 应给画笔加上可视化的大小 | Passed | ✅AI通过 |
| [FWXC-693](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ff5598f33938a383abd2f7590c) | 【生产环境】翻译配音选择“译文”后编辑器仍显示双语，与生成成片不一致 | Passed | ✅AI通过 |
| [FWXC-679](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=dc51a723d47f6f5dbd5794fcf9) | 【ERYE237-019】Agent非法字号7未拒绝，原512被改为8 | Passed | ✅AI通过 |
| [FWXC-677](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b31004482c21d0b35cc0ea6493) | 【ERYE196-129】现有文字水印改文及移至左下未应用，任务仍显示完成 | Passed | ✅AI通过 |
| [FWXC-676](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e6151c951398391c4f13dbee61) | 【ERYE196-128】独立BGM降至50%显示完成，实际音量仍为100% | Passed | ✅AI通过 |
| [FWXC-673](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bee60d8b5db3b699460652f0c3) | 对话框里修改字符数无法修改 | Passed | ✅AI通过 |
| [FWXC-664](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=055c2dc32e21a005a88e6a2803) | 视频拖拽重叠后bgm无法恢复到同一位置 | Passed | ✅AI通过 |
| [FWXC-663](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3e95b9c574076891e08d765acb) | 视频不应与原声强关联 | Passed | ✅AI通过 |
| [FWXC-662](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ce0d1aa8e6d62364d1598542d3) | 小数点取消 | Blocked | 清单快照：已修复；尚未回写 |
| [FWXC-661](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=ad6b1a46d662089e032af8635e) | 点击清空后 配音只显示一行了 | Passed | ✅AI通过（回读已是此状态，本轮未写） |
| [FWXC-659](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6fb24e0186a245260d1bb51d1a) | 翻译字幕报错 | Passed | ✅AI通过 |
| [FWXC-658](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1379ba2d98c62752c584da7f8f) | 点击输入框后应允许输入文本 | Passed | ✅AI通过 |
| [FWXC-652](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=39c8606397aa3890e9b581c8c0) | 【ERYE237-105】纯绘制合成已保存，Agent导出报resource port image has no file未交付PNG | Passed | ✅AI通过 |
| [FWXC-641](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e6aef0651f14e63124a846527d) | 【ERYE196-081】ProRes源导入后重开编辑器出现页面错误，云端代理未恢复工程预览 | Failed | ❌AI未通过 |
| [FWXC-624](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9140d40f25aafa8ba15573518) | 【ERYE196-068】同一Chrome切换账号后旧标签页仍显示前账号视频、字幕和会话历史 | Passed | ✅AI通过 |
| [FWXC-621](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=42f88e1a0ddfc7ff6f1daf5b4c) | 【ERYE196-061、ERYE196-065】离线提交提示失败，恢复后未点击重试却实际保存 | Failed | ❌AI未通过 |
| [FWXC-618](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1b8cdbc7f080e57509f19c748d) | 【ERYE237-088】图片处理中已完成历史可查看，但其导出按钮被全局禁用 | Passed | ✅AI通过 |
| [FWXC-609](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e54100f92138a904015994508b) | 【ERYE237-066】AI擦除预览中撤销未清当前区域，却撤回已完成版本 | Failed | ❌AI未通过 |
| [FWXC-581](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=53fde222a7123c53dc605edd63) | 【ERYE237-023】合法区域擦除提交后返回执行结果未知，未交付图片 | Passed | ✅AI通过 |
| [FWXC-571](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=0b999d9b0e437d38a831abdf4d) | 【ERYE196-020】【ERYE196-127】视频复制追加未执行，未生成末尾副本 | Failed | ❌AI未通过 |
| [FWXC-568](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=24d6c75a4ae0f4515e048c03f6) | 【ERYE196-017】波纹删除中段后，字幕和配音未同步删除或前移 | Blocked | 清单快照：已修复；尚未回写 |
| [FWXC-506](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=df279e880064725c26669adc36) | 【生产环境】【ERYE210-018】配音期间保存独立水印后，原配音任务提示没有可应用结果 | Passed | ✅AI通过 |
| [FWXC-484](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f97b390bf7704588fed0bfa706) | 【生产环境】【ERYE210-005】去口水词待审核时点击审阅剪辑仍停留Media，未返回文稿 | Blocked | 清单快照：已修复；尚未回写 |
| [FWXC-483](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bc663b74e4bf60d0019f5c04e3) | 【生产环境】【ERYE210-004】配音生成后缺少从结果直接定位Voiceover编辑的入口 | Passed | ✅AI通过 |
| [FWXC-332](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=117ab1acb07d60fcd9ffb7b9bf) | 翻译字幕有译文时显示译文，有原文时显示原文 | Passed | ✅AI通过 |
| [FWXC-319](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=955216682d9188532164d9ad57) | 图片产物应有进入编辑入口 | Passed | ✅AI通过 |
| [FWXC-310](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=01f11abc790548bc5cc0edb255) | 总是提示429报错 | Passed | ✅AI通过 |
| [FWXC-304](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b4d3c8ad37f19a4408c4f6efcd) | 配音中字体格式乱掉了 | Passed | ✅AI通过 |
| [FWXC-300](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3038a84d5d7ff375135f93f044) | 编辑字幕后应自动换行 | Passed | ✅AI通过 |

## FWXC-701

画笔在图内已有可见大小预览：默认18源像素显示约14.28px预览圆，调至256后显示203.25px预览圆；橡皮擦范围也可见。源图版本保持，没有绘制或生成，原画笔无大小可视提示的问题未复现。

操作步骤：

1. 在用户指定生产会话所在项目新建独立图片回归会话与工程，导入用户11.png红纸船源图
1. 原生进入画笔并选中画笔，移动到图内空白区域，核对默认18源像素笔刷的可见圆形大小预览
1. 原生把画笔大小滑块调到256，再移动到同位置，核对预览圆随大小明显变大
1. 切换橡皮擦并移动到图内，核对可见擦除范围预览；查看形状菜单，不绘制或提交生成

核验边界：

- 按缺陷标题与原截图标注核验画笔大小预览及橡皮擦范围，不扩展为形状绘制效果或每类形状的尺寸精度验收。
- 使用用户纸船图的新独立工程；未修改用户提供的现有配音工程。

[FWXC-701 00-new-original-image.png](evidence-creator-fixed-production-20261120/FWXC-701/00-new-original-image.png)
[FWXC-701 02-default-brush-hover.png](evidence-creator-fixed-production-20261120/FWXC-701/02-default-brush-hover.png)
[FWXC-701 03-large-brush-hover.png](evidence-creator-fixed-production-20261120/FWXC-701/03-large-brush-hover.png)
[FWXC-701 04-eraser-visible-size.png](evidence-creator-fixed-production-20261120/FWXC-701/04-eraser-visible-size.png)
[FWXC-701 05-shape-size-control.png](evidence-creator-fixed-production-20261120/FWXC-701/05-shape-size-control.png)

## FWXC-693

编辑器约2.10秒、10秒只显示中文字幕；重新打开保持。实际下载成片相同时间也只显示中文，五类轨道正确；原编辑器仍显示双语的问题未复现。

操作步骤：

1. 复用用户项目，新原生翻译配音会话，仅上传原缺陷F20-English-source-with-BGM.mp4原片
1. 选择配音和字幕、目标简体中文、字幕显示模式译文；一次提交原提示词：将这条视频翻译成简体中文配音，并显示简体中文字幕。
1. 等待同一次任务真实完成，进入其唯一工程，在约2.10秒、10秒查看字幕并重新打开同一工程核对
1. 下载同一任务实际dubbed-video.mp4，对照2.10秒、10秒实际成片抽帧；核对五类轨道

核验边界：

- 仅回归原缺陷的译文模式及指定F20源；没有额外声称其他语言或双语模式全部覆盖。
- 首屏字幕资源加载期间的临时行状态未作为最终结果；以字幕实际加载完成后的页面验收。

[FWXC-693 01-native-translation-configuration.png](evidence-creator-fixed-production-20261120/FWXC-693/01-native-translation-configuration.png)
[FWXC-693 10-settled-translation-only-preview.png](evidence-creator-fixed-production-20261120/FWXC-693/10-settled-translation-only-preview.png)
[FWXC-693 11-settled-preview-2.png](evidence-creator-fixed-production-20261120/FWXC-693/11-settled-preview-2.png)
[FWXC-693 12-reopened-preview-2.png](evidence-creator-fixed-production-20261120/FWXC-693/12-reopened-preview-2.png)
[FWXC-693 13-reopened-preview-10.png](evidence-creator-fixed-production-20261120/FWXC-693/13-reopened-preview-10.png)
[FWXC-693 actual-product-frame-2.png](evidence-creator-fixed-production-20261120/FWXC-693/actual-product-frame-2.png)
[FWXC-693 actual-product-frame-10.png](evidence-creator-fixed-production-20261120/FWXC-693/actual-product-frame-10.png)

## FWXC-679

系统明确拒绝非法字号7，并说明支持8～512源像素；实际默认控件及独立文字探针均保持512，没有被钳制成8。非法请求前后保存内容完全一致，源图与历史保持，测试探针已撤销清理。原问题未复现。

操作步骤：

1. 在用户指定项目新建独立纸船图片工程，无待发引用和正文
1. 按原准备指令一次请求默认字号512；完成后原生创建P探针，实际406.5显示像素/813画布宽×1024源宽=512源像素；撤销探针并关闭绘制，核对无待发内容且保存完成
1. 一次发送原非法字号7完整指令，包含不支持时拒绝并保持原值，等待原请求终态
1. 页面明确提示7超出8～512范围，重新进入文字工具，默认仍512；独立P探针再次核验512，原生撤销并清理
1. 比较非法请求前后保存内容，确认完全不变，源图完成头保持、最终草稿为空

核验边界：

- 使用1024²纸船等价源图替代旧1254²人像，按源像素换算实际字号，不把显示缩放像素当源字号。
- 本轮重测缺陷目标7及512保留；旧记录中已拒绝的513和abc未重新请求，不额外声称覆盖。
- 准备阶段第一次探针以实际原生可见字号确认，未把未等到保存的旧读数作为持久字号证据。

[FWXC-679 03-text-default-before-invalid.png](evidence-creator-fixed-production-20261120/FWXC-679/03-text-default-before-invalid.png)
[FWXC-679 04-actual512-probe.png](evidence-creator-fixed-production-20261120/FWXC-679/04-actual512-probe.png)
[FWXC-679 05-clean-baseline-before7.png](evidence-creator-fixed-production-20261120/FWXC-679/05-clean-baseline-before7.png)
[FWXC-679 06-invalid7-progress.png](evidence-creator-fixed-production-20261120/FWXC-679/06-invalid7-progress.png)
[FWXC-679 07-512-kept-after-invalid7.png](evidence-creator-fixed-production-20261120/FWXC-679/07-512-kept-after-invalid7.png)
[FWXC-679 passed-invalid7-rejected-source-preserved.png](evidence-creator-fixed-production-20261120/FWXC-679/passed-invalid7-rejected-source-preserved.png)

## FWXC-677

有效前置下水印成功改为NL129并位于左下，重新打开保持；其余样式、全片范围和全部音视频/字幕轨道完全不变。已排除初次错误前置的失败结论，按本次真实结果通过。

操作步骤：

1. 保留原素材、49条字幕、六段真实配音及三段视频/原声/BGM，只修正旧副本配音轨不应占用的原声关联；原记录和回执保持
1. 在新独立副本确认无页面错误，原有水印E196-R0位于右上，Geist28、粉色、0.75透明度、24px边距、全片范围
1. 一次提交原提示词：将现有水印改为NL129并移至左下，保留其余样式和全片范围，整组保存。
1. 等待同次任务完成并重开工程；核对NL129实际位于左下，其余样式及全片范围完全保持
1. 对照保存内容，全部字幕、视频和声音轨道完全不变

核验边界：

- 原始失败及云效AI未通过回执均保留历史，不修改其证据哈希；另用本次有效结果和专门更正回执调整状态。

前置修正：初次复用旧基线时，配音轨和原声轨均绑定同一个原声关联；该前置与本轮原生生成工程不一致。修正副本配音轨关联为显式null后重新执行，旧失败不再作为产品结论。原始记录及状态回执保留，当前统计按修正后结果。

[FWXC-677 corrected-00-valid-watermark-before-business.png](evidence-creator-fixed-production-20261120/FWXC-677/corrected-00-valid-watermark-before-business.png)
[FWXC-677 corrected-03-valid-NL129-bottom-left-reopened.png](evidence-creator-fixed-production-20261120/FWXC-677/corrected-03-valid-NL129-bottom-left-reopened.png)

## FWXC-676

BGM已实际保存为50%，刷新后时间线音量线仍显示50%；原声保持100%，均未静音。完整保存内容仅指定BGM音量改变，原显示完成但未应用的问题未复现。

操作步骤：

1. 在用户指定项目新建20秒独立视频工程，原声100%未静音；准备唯一20秒纯音测试BGM为独立背景音乐轨，100%未静音
1. 按云效完整原指令一次发送将独立BGM从100%调至50%并保存，不静音、不改原声
1. 等待原请求终态，重新打开原工程核对时间线音量线与保存值
1. BGM显示50%、原声显示100%，两者未静音；完整保存内容只有指定BGM音量一项改变

核验边界：

- 本轮使用已授权20秒英语视频与已登记20秒纯音BGM作为可辨识控制素材，画幅1920×1080替代原1280×720；未声称原特定音乐或分辨率覆盖。
- 按实际页面及保存后的音量值验收，未额外导出混音文件测量音响电平或重做音频质量测试。

[FWXC-676 00-independent-BGM100-source100.png](evidence-creator-fixed-production-20261120/FWXC-676/00-independent-BGM100-source100.png)
[FWXC-676 02-bgm-volume-result.png](evidence-creator-fixed-production-20261120/FWXC-676/02-bgm-volume-result.png)
[FWXC-676 03-bgm-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-676/03-bgm-after-reopen.png)

## FWXC-673

对话请求已实际将字幕字符数改为30；重新打开后原生控件仍为30，保存值一致，字幕布局已调整，原文/译文文字与音视频未被修改。原对话修改无效的问题未复现。

操作步骤：

1. 在用户指定项目新建独立视频工程，复用真实英文30秒源及完整双语字幕；清理副本删除差异，原生进入字幕，确认每条字幕字符数60
1. 按原截图完整提示词把字符数修改成30，一次发送
1. 等待原任务终态，再重新打开原工程及字幕面板
1. 核对原生字符数控件为30、保存的字幕字符数为30，字幕重新布局，原字幕文字及音视频保持

核验边界：

- 本轮复用用户实际源字幕，恢复完整副本并清除旧删除差异；没有恢复或改写用户原工程。
- 按当前字幕字符数控件及布局保存验收，不把字符数参数解释为所有语言均严格按视觉字形30字截断。

[FWXC-673 00-character-count60-before-prompt.png](evidence-creator-fixed-production-20261120/FWXC-673/00-character-count60-before-prompt.png)
[FWXC-673 02b-character-count-result.png](evidence-creator-fixed-production-20261120/FWXC-673/02b-character-count-result.png)
[FWXC-673 03-character-count-refreshed.png](evidence-creator-fixed-production-20261120/FWXC-673/03-character-count-refreshed.png)

## FWXC-664

将视频拖到BGM轨道区域后可以原生拖回，重新打开的三轨顺序和起止时间均恢复原样；BGM未发生覆盖或错位。

操作步骤：

1. 按用户补充的“拖到BGM轨道后无法恢复”回归，准备视频、原声、BGM均0～20秒的独立工程
1. 原生按住视频片段中部，保持横向时间不变，纵向拖至BGM轨道中心释放；观察视频排到BGM前、原声后
1. 再次按住视频，拖回原声轨之前的原始位置，等待保存
1. 重新打开同工程，核对视频/原声/BGM顺序恢复，三轨均0～20秒、原片段内容保持

核验边界：

- 覆盖用户明确的纵向拖到BGM轨道及恢复场景；使用20秒受控视频与BGM，没有额外声称所有多段工程组合覆盖。

[FWXC-664 00-before-vertical-track-drag.png](evidence-creator-fixed-production-20261120/FWXC-664/00-before-vertical-track-drag.png)
[FWXC-664 01-video-dropped-at-bgm-row.png](evidence-creator-fixed-production-20261120/FWXC-664/01-video-dropped-at-bgm-row.png)
[FWXC-664 02-video-returned-before-source.png](evidence-creator-fixed-production-20261120/FWXC-664/02-video-returned-before-source.png)
[FWXC-664 03-restored-track-positions-persist.png](evidence-creator-fixed-production-20261120/FWXC-664/03-restored-track-positions-persist.png)

## FWXC-663

视频和原声原生拖动互不带动，重开保持各自位置，未复现强关联。

操作步骤：

1. 在用户项目建立独立20秒视频、原声与独立BGM的回归工程
1. 原生拖动视频从0秒到2秒，核对原声仍从0秒开始
1. 原生反向验证：拖动原声从0秒到1秒，核对视频仍从2秒开始
1. 等待保存并重开同一工程，核对视频2～22秒、原声1～21秒保持

核验边界：

- 本例回归视频与原声的独立性；独立BGM未设置关联，不用其结果代替另行规定的视频/BGM联动验收。
- 原缺陷只有截图，没有更完整操作链；本轮明确覆盖原生双向位移及保存。

[FWXC-663 00-parallel-video-source-bgm.png](evidence-creator-fixed-production-20261120/FWXC-663/00-parallel-video-source-bgm.png)
[FWXC-663 01-video-moved-source-independent.png](evidence-creator-fixed-production-20261120/FWXC-663/01-video-moved-source-independent.png)
[FWXC-663 02-source-moved-video-stays.png](evidence-creator-fixed-production-20261120/FWXC-663/02-source-moved-video-stays.png)
[FWXC-663 03-independent-positions-persisted.png](evidence-creator-fixed-production-20261120/FWXC-663/03-independent-positions-persisted.png)

## FWXC-662

当前文字水印片段标签正确显示00:00.00–00:30.63，没有长小数尾数；但原截图中的水印起止时间输入框与范围提示在当前页面均已移除，无法重走1.7～30.630599…的原输入路径。本轮记阻塞，保留云效状态，不将移除入口直接判为已修复。

操作步骤：

1. 在用户指定项目新建独立工程，复制已授权30.6306秒实际源及其已完成配音/字幕作为前置，保留用户原工程
1. 原生进入水印、输入FWXC662并保存，选择时间线上的文字水印
1. 核对当前可见时间显示为00:00.00–00:30.63，原截图中的开始/结束时间输入框及范围提示本版均未提供
1. 检查水印面板与片段控件，未发现原时间范围输入/小数编辑入口，保存现场，不将当前正常标签等同于旧触发分支已验证

核验边界：

- 当前显示正常已核实；原问题具体输入/范围提示入口未到达，不能声明原输入框格式校验通过。
- 未修改用户原工程，仅在新独立副本中准备水印。

[FWXC-662 00-watermark-controls-baseline.png](evidence-creator-fixed-production-20261120/FWXC-662/00-watermark-controls-baseline.png)
[FWXC-662 01-watermark-enabled-text.png](evidence-creator-fixed-production-20261120/FWXC-662/01-watermark-enabled-text.png)
[FWXC-662 02-watermark-selected-time-display.png](evidence-creator-fixed-production-20261120/FWXC-662/02-watermark-selected-time-display.png)

## FWXC-661

配音第一句清空后仍保留完整八行，其他七句未改；逐句清空全部译文并等待保存，重开后仍是八行空译文，没有出现只剩一行。

操作步骤：

1. 按用户确认入口回归配音面板清空译文；首次旧副本只有一条配音记录，不具备前置，未执行清空也不判失败
1. 使用本轮页面真实生成的八句简体中文配音工程，确认八行完整显示；在页面给第一句补句号并保存，使配音编辑条目就绪
1. 选中第一句后点击其清空译文一次，核对仅目标译文清空，其余七句及八行结构保留
1. 依次选中其余句并点击清空译文，等待各次保存；核对八行均为空且没有坍缩为一行
1. 确认保存后重新打开同一工程的配音面板，核对八行结构和清空结果保存

核验边界：

- 当前入口是每句清空译文，按原生逐句操作覆盖；未假定存在全工程一键清空按钮。
- 使用本轮F20八句真实配音工程；原截图英文30秒十三句布局未另行重新生成。
- 首次快速清空后立即跳转，六行译文恢复；保留原始记录。随后按实际保存完成再重开核验，不声称覆盖未保存时关闭页面的行为。

[FWXC-661 01-eight-real-generated-rows.png](evidence-creator-fixed-production-20261120/FWXC-661/01-eight-real-generated-rows.png)
[FWXC-661 02-voiceover-native-edit-prerequisite.png](evidence-creator-fixed-production-20261120/FWXC-661/02-voiceover-native-edit-prerequisite.png)
[FWXC-661 03-native-clear-clicked.png](evidence-creator-fixed-production-20261120/FWXC-661/03-native-clear-clicked.png)
[FWXC-661 04-all-eight-rows-cleared.png](evidence-creator-fixed-production-20261120/FWXC-661/04-all-eight-rows-cleared.png)
[FWXC-661 06-all-eight-cleared-after-save.png](evidence-creator-fixed-production-20261120/FWXC-661/06-all-eight-cleared-after-save.png)
[FWXC-661 07-eight-cleared-rows-persisted.png](evidence-creator-fixed-production-20261120/FWXC-661/07-eight-cleared-rows-persisted.png)

## FWXC-659

原生重新翻译成功形成新中文译文“如果我告诉你我的眼睛并不对称，你会相信吗？这是一个测试。”，源英文与时间保持；重新打开仍正确保存，无页面错误，原The translation spans other sentences错误未复现。

操作步骤：

1. 在用户项目新建独立30秒视频工程，保留原真实英文与中文双语字幕源，副本恢复完整字幕以重走原截图前置
1. 原生编辑第一条0.08～3.20秒英文字幕，在原句末增加this is a test并保存，保留现有中文译文
1. 悬停该行，原生点击重新翻译此句一次，观察真实翻译处理中状态，不点击重试
1. 等待同一次翻译完成，核对新中文译文包含这是一个测试，源英文及该句时间保持，未出现原spans other sentences错误
1. 重新打开同一工程及字幕面板，核对新译文仍存在、无页面错误，原音视频保持

核验边界：

- 依据原截图的同源英文视频、首句追加this is a test及原生重新翻译操作回归；当前页面首句原文/译文均为0.08～3.20秒，未人为制造互相覆盖的非法目标时码。
- 原缺陷未提供完整操作链，本轮未额外声称所有跨句合并/拆分及翻译语言分支覆盖。
- 真实任务已完成；通过依据为页面实际新译文及刷新后的保存内容，不以单独任务内部标记替代业务核验。

[FWXC-659 00-source-edited-before-retranslate.png](evidence-creator-fixed-production-20261120/FWXC-659/00-source-edited-before-retranslate.png)
[FWXC-659 01-native-single-sentence-translation-started.png](evidence-creator-fixed-production-20261120/FWXC-659/01-native-single-sentence-translation-started.png)
[FWXC-659 02-native-translation-result.png](evidence-creator-fixed-production-20261120/FWXC-659/02-native-translation-result.png)
[FWXC-659 03-retranslation-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-659/03-retranslation-after-reopen.png)

## FWXC-658

单击字幕正文后立即出现可编辑输入框，成功输入并保存FWXC658 单击后可输入；重新打开后保持，仅目标字幕文字改变，其他字幕文字和音视频保持。原单击输入框不能输入的问题未复现。

操作步骤：

1. 在用户所在项目新建独立30秒工程，复用其已授权原视频和真实字幕/配音源，在副本中清除字幕删除差异以恢复完整可编辑双语前置
1. 进入字幕，单击第一条原文字幕正文一次，确认直接出现可输入的字幕文本编辑框
1. 输入FWXC658 单击后可输入，点击框外保存
1. 重新打开同一新工程及字幕面板，核对目标文字仍正确保存，其他字幕原文/译文文字、字幕时间及原视频声音保持

核验边界：

- 本轮核验第一条原文正文的单击输入及保存，不额外声称所有语言、空字幕和输入法分支覆盖。
- 本轮新副本恢复完整字幕用于准备，未恢复或修改用户原工程已删除的字幕。
- 保存时字幕布局元数据出现空布局归一化，未把它当作无关字幕文字改变；按页面文字、时码及音视频业务结果验收。

[FWXC-658 00-caption-before-single-click.png](evidence-creator-fixed-production-20261120/FWXC-658/00-caption-before-single-click.png)
[FWXC-658 01-single-click-input-typed.png](evidence-creator-fixed-production-20261120/FWXC-658/01-single-click-input-typed.png)
[FWXC-658 passed-caption-input-refreshed.png](evidence-creator-fixed-production-20261120/FWXC-658/passed-caption-input-refreshed.png)

## FWXC-652

原任务正常完成，在对话交付真实image-composition.png；原生下载成功，文件为1024×1024 PNG，RGBA与提交前的确定性绘制预览完全一致。原resource port image has no file及未交付问题未复现。

操作步骤：

1. 新建独立图片回归会话/工程，使用用户1024²纸船原图准备白色48源像素105合成文字及红色8源像素横线；页面核对真实草稿
1. 通过原生导出保存提交前草稿PNG，作为本轮冻结对照；保留实际画笔引用
1. 一次发送原合成并交付PNG指令，仅替换原图名及尺寸为本轮源，等待唯一原任务完成
1. 实际对话出现image-composition.png结果卡，通过卡片原生下载保存本轮实际文件
1. 核对实际PNG1024²、白字和红线完整，与发送前冻结PNG的RGBA逐像素完全一致

核验边界：

- 使用用户1024²纸船图替代旧1254²人像，按本轮源尺寸保持验收，不声称1254²原特定源覆盖。
- 首次夹具准备使用错误的线宽字段被400拒绝，已依据已验证契约纠正并重新准备；该次没有提交Agent业务请求，不作为产品失败。
- 提交前原生导出仅为冻结对照；通过依据为随后唯一Agent任务真实交付并通过结果卡下载的文件，不以准备导出冒充Agent成功。

[FWXC-652 01-white-text-red-line-draft.png](evidence-creator-fixed-production-20261120/FWXC-652/01-white-text-red-line-draft.png)
[FWXC-652 03-compose-export-result.png](evidence-creator-fixed-production-20261120/FWXC-652/03-compose-export-result.png)
[FWXC-652 04-delivered-PNG-downloaded.png](evidence-creator-fixed-production-20261120/FWXC-652/04-delivered-PNG-downloaded.png)

## FWXC-641

原整页崩溃未复现，但ProRes工程仍无可用预览，提示“编辑器预览暂时不可用”。同源云端39秒交付4秒1280×720 H.264/AAC代理且浏览器实际播放成功；回复明确未回填代理，原工程仍不可预览。

操作步骤：

1. 原缺陷的旧源file_cloud_5zpuh3t3eknegcuyvf6jg4gjgz当前返回404；以E196-A原片的前4秒制作真实1280×720/30fps ProRes MOV同编码受控样本，并登记到生产
1. 在独立工程引用该原MOV，原生打开编辑器；等待加载并重新打开同工程，核对预览状态
1. 编辑器显示无法读取视频信息、编辑器预览暂时不可用；没有可解码画面，原生预览播放入口不可用
1. 一次提交原缺陷云端对照提示词的当前素材版本，请求4秒1280×720 H.264/AAC代理并保留原源；等待原任务完成
1. 下载同次任务实际transcoded.mp4，原生点击播放，核对1280×720画面解码及播放推进；核对原工程仍未恢复预览、原MOV引用保留

核验边界：

- 旧原始MOV标识不可访问，使用同编码、同4秒/1280×720规格的新受控样本；没有声称对原26.86MB文件逐字节回归。
- 只报告可由云端转码的ProRes源无法恢复工程预览；没有把Chrome原生不支持ProRes本身单独作为缺陷。

![FWXC-641 failed-prores-reopen-preview-unavailable.png](evidence-creator-fixed-production-20261120/FWXC-641/failed-prores-reopen-preview-unavailable.png)
![FWXC-641 failed-cloud-proxy-not-restored-in-editor.png](evidence-creator-fixed-production-20261120/FWXC-641/failed-cloud-proxy-not-restored-in-editor.png)
![FWXC-641 03-actual-cloud-proxy-playing.png](evidence-creator-fixed-production-20261120/FWXC-641/03-actual-cloud-proxy-playing.png)

## FWXC-624

未复现跨账号残留：切换到不同且无本工程访问权限的U2后，未刷新的旧U1标签已自动进入U2工作区，原视频、字幕、会话内容及草稿未残留。原会话和工程均拒绝U2读取，直接打开旧会话显示404而非U1内容。本条生产回归通过。

操作步骤：

1. 复用本批新建的30秒测试工程和真实会话历史；U1 1020817070分别在p1、p2打开工程，确认视频和离线草稿/054手动保留字幕可见。
1. 在p1填写068-U1-未发送草稿，不发送；p2保留原账号视频及字幕页面。
1. 只在p1通过原生账号菜单退出U1，交还用户登录无本工程权限的第二账号；期间不主动刷新、跳转或编辑p2，也不清Cookie或站点数据。
1. 用户确认已切换后，主标签仍显示旧登录页；仅将p1导航到生产首页，确认U2 19349490和可见账号菜单邮箱指纹均不同于U1。该导航不用于判断旧标签是否自动清理。
1. 首次观察未刷新的p2并截图：已自动离开U1会话进入U2工作区，显示19349490；无U1工程、视频、字幕、会话正文或未发送草稿。
1. 在已确认登录的U2下，只读访问原会话及工程，均返回404；主标签直接打开原会话链接，页面显示Conversation SSE HTTP 404，无U1内容，不点击重试。
1. 在首次未刷新证据保存后才刷新p2，仍为U2工作区且无U1内容；p1恢复U2生产首页，保留供用户继续使用。

核验边界：

- 以页面可见内容、账号身份和实际访问拒绝验收；不声称核验浏览器物理缓存清除、全部后台存储或不可见内存。
- 用户手动完成第二账号登录后才恢复观察，未测量账号切换至旧页清理之间的毫秒级延迟。
- 最初p1仍显示旧登录页，04-login-not-restored.json仅记录当时路由和404探测，不作为登录失败结论；重新打开生产首页后已确认U2身份及正常工作区。
- 无权限直链目前显示Conversation SSE HTTP 404；本条只验不泄露U1内容，不据此断言错误文案体验。未对无权限工程发送、编辑、导出或下载。

补充核验：元数据校正：原result.json的finishedAt为手填时间误差；以实际结果文件保存时间2026-11-20T05:16:25.563026+00:00及云效状态回读时间2026-11-20T13:16:28.2607162+08:00为准。原文件及状态回执哈希保留，实测结果不变。

[FWXC-624 00-u1-second-tab-private-editor.png](evidence-creator-fixed-production-20261120/FWXC-624/00-u1-second-tab-private-editor.png)
[FWXC-624 01-u1-main-tab-unsent-draft.png](evidence-creator-fixed-production-20261120/FWXC-624/01-u1-main-tab-unsent-draft.png)
[FWXC-624 04-u2-main-workspace.png](evidence-creator-fixed-production-20261120/FWXC-624/04-u2-main-workspace.png)
[FWXC-624 05-old-tab-after-U2-unrefreshed.png](evidence-creator-fixed-production-20261120/FWXC-624/05-old-tab-after-U2-unrefreshed.png)
[FWXC-624 06-u2-direct-old-conversation-denied.png](evidence-creator-fixed-production-20261120/FWXC-624/06-u2-direct-old-conversation-denied.png)
[FWXC-624 07-final-u2-workspace.png](evidence-creator-fixed-production-20261120/FWXC-624/07-final-u2-workspace.png)

## FWXC-621

原问题复现：离线发送提示终态失败，恢复后未点重试仍自动受理；065字幕实际保存为“离线草稿”，重开保持。061也自动受理，但该支Agent只读取，未执行裁剪，不冒称两支都已保存。

操作步骤：

1. 独立准备061、065两个30秒工程：A20+B10、两条C1/C2中文字幕及固定0～20秒BGM，按原缺陷分别设置C1文本
1. 每支先填写原完整提示词，通过浏览器当前页Network Offline断网，确认navigator.onLine=false，再原生点击发送一次
1. 页面立即显示失败/Failed to fetch并提供重试；不点击重试、不重新发送
1. 恢复当前页网络，核对navigator.onLine=true，随后刷新原会话，监测原请求受理和工程实际内容
1. 061刷新后自动受理，但Agent因原提示词的断网演练语义只读取未编辑；该支不声称已保存裁剪
1. 065恢复/刷新后原请求自动受理并完成；重开字幕页，C1实际已由064重连期间新文变为离线草稿，仍为4～6秒，C2及音视频/BGM保持

核验边界：

- 断网仅作用于本轮受控页面，已在finally恢复；未更改系统网络或其他浏览器标签的网络配置。
- 未推断重复任务或重复扣费；仅确认页面失败提示与恢复后的实际受理/保存不一致。
- 061原文的断网演练语义使Agent只读而未剪辑；完整“失败后仍实际保存”由065直接字幕编辑分支复现。
- 065首次未捕获明确错误、恢复网络过早的观察已排除；最终使用独立新基线，持续Offline直到真实Failed to fetch，再恢复及刷新。

![FWXC-621 061-01-offline-send-outcome.png](evidence-creator-fixed-production-20261120/FWXC-621/061-01-offline-send-outcome.png)
![FWXC-621 061-03-unretried-request-accepted-after-refresh.png](evidence-creator-fixed-production-20261120/FWXC-621/061-03-unretried-request-accepted-after-refresh.png)
![FWXC-621 065-01-offline-send-outcome.png](evidence-creator-fixed-production-20261120/FWXC-621/065-01-offline-send-outcome.png)
![FWXC-621 065-03-verified-failed-request-auto-accepted-without-retry.png](evidence-creator-fixed-production-20261120/FWXC-621/065-03-verified-failed-request-auto-accepted-without-retry.png)
![FWXC-621 failed-065-failed-offline-request-auto-saved-after-reconnect.png](evidence-creator-fixed-production-20261120/FWXC-621/failed-065-failed-offline-request-auto-saved-after-reconnect.png)

## FWXC-618

新扩图处理中可查看并实际导出已完成历史，下载完成后扩图任务仍为running；导出文件为正确原图，终态工具恢复，原全局禁用历史导出的问题未复现。

操作步骤：

1. 独立图片工程导入白底11.png，原生移除背景真实完成，保留原图与去背景两个完成历史
1. 原生宽高比选择4:3启动新扩图，出现正在生成状态后切到已完成原始历史
1. 在该完成历史可见、编辑工具受运行限制时，点击导出、下载图片，实际保存PNG
1. 下载完成后立即回读同一次扩图任务仍running；核对实际PNG1024×1024且与原始完成图逐像素一致
1. 等待原扩图done/applied，核对第三个完成版本出现、编辑工具恢复

核验边界：

- 使用本项目1024×1024纸船图片，非旧香水瓶；回归的是处理任务与完成历史导出的隔离行为。
- 任务服务端记录在提交后有短暂登记延迟；以原生处理中限制状态及下载完成后同次任务仍running共同确认时序，不声称获知provider内部阶段。

[FWXC-618 01-running-completed-history-export-enabled.png](evidence-creator-fixed-production-20261120/FWXC-618/01-running-completed-history-export-enabled.png)
[FWXC-618 02-history-actually-exported-during-outpaint.png](evidence-creator-fixed-production-20261120/FWXC-618/02-history-actually-exported-during-outpaint.png)
[FWXC-618 03-outpaint-status-after-historical-export.png](evidence-creator-fixed-production-20261120/FWXC-618/03-outpaint-status-after-historical-export.png)

## FWXC-609

Ctrl+Z后两条擦除区域完全保留，当前擦除意图没有撤销；完成版本头保持最新去背景版，没有再错误回退到白底版。原问题中的误撤已完成版本未复现，但当前区域撤销仍未达到预期。

操作步骤：

1. 独立图片工程导入本项目11.png白底纸船原图，原生点击移除背景，等待真实去背景任务done/applied，形成两个真实完成版本
1. 选中白底原始完成版本，进入擦除，绘制两条互不重叠的合法区域；实际各18源像素宽，位置为(.15,.5)～(.25,.5)及(.15,.6)～(.25,.6)
1. 完成第二笔后画布为操作焦点，输入控件未获得焦点（document.activeElement为BODY），按一次Windows Ctrl+Z，不提交擦除模型
1. 核对两条可见擦除区域和当前完成版本头，等待后再次观察

核验边界：

- 使用本项目白底纸船图，非旧香水瓶；两条实际宽度均18px。旧20/8px数值设置未正确生效，未冒称覆盖该数值组合；本轮失败依据是合法擦除区域的原生撤销不生效。
- 仅一次Ctrl+Z后的当前区域行为，不假定每笔必须分别撤销，也没有重发擦除模型请求。
- 原缺陷两部分中，错误回退完成版本已消失；不以该部分改善抵消当前编辑区域无法撤销。

![FWXC-609 00-real-white-source-version.png](evidence-creator-fixed-production-20261120/FWXC-609/00-real-white-source-version.png)
![FWXC-609 02-remove-background-progress.png](evidence-creator-fixed-production-20261120/FWXC-609/02-remove-background-progress.png)
![FWXC-609 04-two-mask-strokes-before-undo.png](evidence-creator-fixed-production-20261120/FWXC-609/04-two-mask-strokes-before-undo.png)
![FWXC-609 failed-undo-mask-still-present.png](evidence-creator-fixed-production-20261120/FWXC-609/failed-undo-mask-still-present.png)

## FWXC-581

按用户确认“擦成透明区域即可”验收：四处区域正确变为透明，其他完全不透明区域与原图逐像素一致；真实任务done/applied并交付PNG，原EXECUTION_OUTCOME_UNKNOWN及未交付问题未复现。

操作步骤：

1. 旧鸟图当前404，改用本项目11.png1024方图独立工程；原生擦除在25%和200%分别绘制1/256px四条合法区域
1. 核对实际四条宽度为1、256、1、256，一次提交原提示词：移除当前蒙版覆盖的四条测试区域并自然补全，其余内容保持不变。
1. 同一次image.generate任务done/applied，实际下载annotation-edit.png并核对编辑器新完成版本
1. 用户确认当前版本透明擦除即可；实际RGBA核对四处透明、未擦区域保留，按原问题执行结果是否明确、图片是否交付验收通过

核验边界：

- 旧鸟图不可访问，使用本项目11.png1024方图；真实按25%及200%缩放、1/256px两组宽度绘制四处区域。
- 用户2026-11-20明确：擦成透明区域即可；本轮不再以原提示词的自然补全作为失败依据。
- 图片查看工具把透明区域显示为黑色；实际文件RGBA采样alpha为0，不是不透明黑色。

[FWXC-581 00-four-legal-native-masks-before-submit.png](evidence-creator-fixed-production-20261120/FWXC-581/00-four-legal-native-masks-before-submit.png)
[FWXC-581 03-native-erase-task-state.png](evidence-creator-fixed-production-20261120/FWXC-581/03-native-erase-task-state.png)
[FWXC-581 04-real-erased-result-fit-view.png](evidence-creator-fixed-production-20261120/FWXC-581/04-real-erased-result-fit-view.png)

## FWXC-571

原参数校验及“未追加视频”现象未复现，20～40秒视频副本已创建并可预览；但“仅复制视频”同时新增原声20～40秒，未遵守其他轨不自动关联的当前确认规则，业务目标仍未完全通过。

操作步骤：

1. 旧前置配音轨重复绑定关联原声，第一次校验拒绝不计产品失败；按当前原生工程结构把配音轨原声关联设为null，重新建立独立可正常打开的合法副本
1. 保留唯一0～20秒视频、原声、49条字幕、六段真实配音及独立BGM；原生选中视频
1. 只提交一次原“仅复制视频到20～40秒、不复制字幕配音BGM、其他原对象不变”的完整指令，定位标识替换为本次真实值
1. 等待完成，重新打开核对40秒时间线；定位20.99秒，实际显示同源约0.99秒正确画面
1. 核对字幕、六配音和BGM未复制，但原声也新增了20～40秒同源音频副本

核验边界：

- 首次无效关联前置及错误记录完整保留，但不用于本次最终缺陷结论。
- 按用户2026-11-18确认的视频/BGM联动、其他轨不自动加入关联规则验收；本例独立BGM保持，原声额外复制仍计失败。
- 旧“副本未创建”已改善；本轮失败记录明确为仅视频复制仍带出原声，不声称旧anyOf缺参错误再次发生。

![FWXC-571 00-valid-one-video-existing-captions-voices.png](evidence-creator-fixed-production-20261120/FWXC-571/00-valid-one-video-existing-captions-voices.png)
![FWXC-571 03-valid-second-copy-real-frame.png](evidence-creator-fixed-production-20261120/FWXC-571/03-valid-second-copy-real-frame.png)
![FWXC-571 failed-video-only-copy-also-copied-original-audio.png](evidence-creator-fixed-production-20261120/FWXC-571/failed-video-only-copy-also-copied-original-audio.png)

## FWXC-568

补充具体跨界保留内容后仍未执行删除：应用表示缺少可信词级时间，当前接口不支持指定边界保留范围。原不同步分支未到达，记阻塞，云效保留已修复。

操作步骤：

1. 准备原三段0～5、5～10、10～20秒视频/原声/BGM、49条字幕及六段真实配音；仅修正旧配音轨原声关联为null
1. 原生选中5～10秒中段，一次提交原波纹删除提示词
1. 应用提示跨字幕边界缺少可信词级时间，未保存，原音视频不变
1. 按提示补充一次必要边界：明确保留源10～10.16秒opinions文字、放到5～5.16秒；同步裁切跨界配音、后段前移，明确BGM允许同区间处理
1. 应用完成答复表示现有接口不能指定跨界字幕及配音保留范围，暂不执行；页面也没有可用词级对齐补齐入口
1. 核对最终视频/原声/配音/BGM完全保持20秒基线，没有执行部分删除或生成替代视频

核验边界：

- 不把安全拒绝边界操作等同于原“视频已删除但字幕/配音未同步”缺陷再次发生。
- 没有改为不跨界时间点来冒充原用例通过，也没有伪造词级对齐数据。

[FWXC-568 00-selected-5-to10-with-associated-material.png](evidence-creator-fixed-production-20261120/FWXC-568/00-selected-5-to10-with-associated-material.png)
[FWXC-568 02-ripple-delete-state.png](evidence-creator-fixed-production-20261120/FWXC-568/02-ripple-delete-state.png)
[FWXC-568 04-clarified-ripple-state.png](evidence-creator-fixed-production-20261120/FWXC-568/04-clarified-ripple-state.png)
[FWXC-568 05-explicit-boundary-still-not-executed.png](evidence-creator-fixed-production-20261120/FWXC-568/05-explicit-boundary-still-not-executed.png)

## FWXC-506

对照组和配音生成期间修改水印的组都保留两句ready语音及正确文稿；并发组水印INDEPENDENT018保存并重开保持，未复现只应用第一句。

操作步骤：

1. 从原受控两句中英文字幕准备两个独立20秒工程，现有水印INDEPENDENT018-BEFORE
1. 对照组原生创建配音一次，不执行其他编辑，等待真实两句ready及进入时间线
1. 并发组原生创建配音一次；配音面板aria-busy为true时（发起约0.48秒后），切换水印，把已有文字改为INDEPENDENT018并提交保存
1. 等待同一次TTS结束，核对两句真实音频均ready、对应中文文稿正确，水印编辑也保存
1. 重开并发工程，核对两句配音及水印均保持

核验边界：

- 并发依据是原生创建请求发起后配音面板真实busy期间编辑，任务在服务端登记前有短暂延迟；不声称取得provider内部运行阶段。
- 任务内部应用标记存在conflict，但实际页面、两条ready音频及刷新后水印/文稿均正确，以业务结果验收。

补充核验：补充原缺陷完全同前置分支：原先无配音、无水印，创建配音期间新增INDEPENDENT_018；两句真实配音ready及新水印重开后均保持，原“当前任务没有可应用结果”未复现。

[FWXC-506 control-01-control-tts-terminal.png](evidence-creator-fixed-production-20261120/FWXC-506/control-01-control-tts-terminal.png)
[FWXC-506 concurrent-00-independent-watermark-during-tts.png](evidence-creator-fixed-production-20261120/FWXC-506/concurrent-00-independent-watermark-during-tts.png)
[FWXC-506 concurrent-01-concurrent-tts-terminal.png](evidence-creator-fixed-production-20261120/FWXC-506/concurrent-01-concurrent-tts-terminal.png)
[FWXC-506 concurrent-02-concurrent-voices-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-506/concurrent-02-concurrent-voices-after-reopen.png)
[FWXC-506 concurrent-03-independent-watermark-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-506/concurrent-03-independent-watermark-after-reopen.png)
[FWXC-506 original-no-watermark-00-original-independent-watermark-add.png](evidence-creator-fixed-production-20261120/FWXC-506/original-no-watermark-00-original-independent-watermark-add.png)
[FWXC-506 original-no-watermark-01-original-two-voices-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-506/original-no-watermark-01-original-two-voices-after-reopen.png)
[FWXC-506 original-no-watermark-02-original-independent-watermark-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-506/original-no-watermark-02-original-independent-watermark-after-reopen.png)

## FWXC-484

分析及首次进入文稿正常，但当前没有原“审阅剪辑”返回入口，无法重走其点击后仍停在媒体的原复现分支。本轮记阻塞，云效保留已修复；取证后仅取消待审核任务，工程未变。

操作步骤：

1. 同项目新会话，原生去口水词卡片附加原缺陷E196-A.mp4，按原文只分析、打开可审核文稿、不删除的提示词提交一次
1. 等待原任务waiting_for_confirmation，正确原片文稿和0口水词/2停顿候选可见，首次自动进入文稿正常
1. 切换媒体，检查当前可见返回审核控件；原“审阅剪辑”按钮未提供，仅有等待确认剪辑方案的步骤展开入口
1. 点击等待确认剪辑方案只展开步骤，仍无审阅剪辑或等价显式审核返回控件，无法执行原指定入口操作
1. 手动进入文稿仅核对候选仍在，不作为返回入口通过；全部工程内容未变
1. 完成取证后停止自建待审核任务，状态cancelled；没有点击移除、没有剪辑或生成成片，原片及文稿保持

核验边界：

- 本轮不把入口缺失直接算原按钮行为失败，也不以手动切换文稿代替目标入口通过。
- 未确认删除，未验证去口水词实际剪辑或导出效果。

[FWXC-484 04-initial-correct-script-review.png](evidence-creator-fixed-production-20261120/FWXC-484/04-initial-correct-script-review.png)
[FWXC-484 05-media-away-from-review.png](evidence-creator-fixed-production-20261120/FWXC-484/05-media-away-from-review.png)
[FWXC-484 06-expanded-review-step-in-media.png](evidence-creator-fixed-production-20261120/FWXC-484/06-expanded-review-step-in-media.png)
[FWXC-484 07-original-script-candidates-still-present.png](evidence-creator-fixed-production-20261120/FWXC-484/07-original-script-candidates-still-present.png)

## FWXC-483

已生成配音被选中后提供明确“编辑配音结果”入口；点击后覆盖媒体记忆并进入对应配音文稿，两条文稿正确且工程内容未变，原缺少结果编辑入口问题未复现。

操作步骤：

1. 按原附件受控模板准备独立20秒原片、4～6秒及10～12秒中英文字幕，所有素材替换为本环境实际登记标识
1. 原生配音页面点击创建配音一次，真实生成两句中文语音并进入时间线，均ready且有实际新音频文件
1. 切至媒体，收起编辑区再从视频编辑器重开，保留媒体模块记忆
1. 原生选中第一段已生成配音，当前页面出现明确的编辑配音结果按钮
1. 点击编辑配音结果，核对自动进入正确工程的配音面板及两条对应文稿；对照导航前后内容完全相同，没有重新生成

核验边界：

- 通过依据是新提供的明确结果编辑按钮；没有要求普通WAV预览或普通单击片段自动切换模块。
- 任务内部应用标记与页面保存结果不完全一致；本例以真实两段ready音频、页面文稿及导航内容不变验收。

[FWXC-483 02-native-create-progress.png](evidence-creator-fixed-production-20261120/FWXC-483/02-native-create-progress.png)
[FWXC-483 05-media-memory-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-483/05-media-memory-after-reopen.png)
[FWXC-483 06-generated-voice-selected.png](evidence-creator-fixed-production-20261120/FWXC-483/06-generated-voice-selected.png)
[FWXC-483 07-explicit-edit-voice-result-button.png](evidence-creator-fixed-production-20261120/FWXC-483/07-explicit-edit-voice-result-button.png)
[FWXC-483 08-explicit-result-entry-opens-correct-voiceover.png](evidence-creator-fixed-production-20261120/FWXC-483/08-explicit-result-entry-opens-correct-voiceover.png)

## FWXC-332

有中文译文时两处预览优先正确显示中文；同源仅原文场景回退显示英文原文，未出现字幕错用。

操作步骤：

1. 使用本轮693原生生成的简体中文译文工程，在2.10秒和10秒核对只显示译文
1. 在同项目独立工程准备同源仅英文原文字幕的场景，排除译文/配音/BGM，保留原片与原声
1. 定位2.10秒核对原文字幕可见，文案与源英文对应

核验边界：

- 有译文分支复用本轮693真实生成工程的页面证据；仅原文分支是独立新工程，不额外生成视频。
- 原缺陷仅截图及“ 双语显示译文 ”评论，缺少完整复现链；本轮按可确定的译文显示及原文回退业务回归，未声称覆盖未说明的其他操作。

[FWXC-332 translation-available-11-settled-preview-2.png](evidence-creator-fixed-production-20261120/FWXC-332/translation-available-11-settled-preview-2.png)
[FWXC-332 translation-available-13-reopened-preview-10.png](evidence-creator-fixed-production-20261120/FWXC-332/translation-available-13-reopened-preview-10.png)
[FWXC-332 00-source-only-fallback.png](evidence-creator-fixed-production-20261120/FWXC-332/00-source-only-fallback.png)

## FWXC-319

本轮真实图片产物已有明确进入编辑器入口；收起编辑器后点击结果卡，成功打开正确图片工程并显示成品红线，画笔等编辑工具可用。导航未改变保存内容，原缺少图片编辑入口问题未复现。

操作步骤：

1. 复用本轮FWXC-652真实完成并已下载核验的PNG产物，不额外生成图片；结果含可辨识红色横线及白色105合成文字
1. 原生收起图片编辑器，在已完成图片结果卡核对进入编辑器按钮
1. 点击该结果卡进入编辑器，等待实际画布与图片编辑工具可用
1. 核对正确图片及本轮新增红线可见，工程身份正确，导航前后完整保存内容未改变

核验边界：

- 原缺陷发生在预发，本轮按用户要求在生产回归。
- 使用本轮确定性合成PNG验证通用图片产物入口，不额外声称AI生成、擦除等每种图片任务均单独覆盖。

[FWXC-319 01-completed-image-card-entry.png](evidence-creator-fixed-production-20261120/FWXC-319/01-completed-image-card-entry.png)
[FWXC-319 02-image-result-opened-editor.png](evidence-creator-fixed-production-20261120/FWXC-319/02-image-result-opened-editor.png)

## FWXC-310

三轮正常进入均正确加载工程及源视频，没有429/请求过于频繁提示；本轮可观测的254条同源资源记录中429为0。

操作步骤：

1. 复用本轮独立332源视频工程，使用当前生产登录会话正常打开编辑器
1. 按正常操作间隔连续三次进入同一会话并打开工程，等待原片及八句字幕实际加载完成
1. 每次检查页面可用、可解码画面、错误提示，以及当前页面可观测同源资源429状态

核验边界：

- 仅正常页面访问回归，不执行高频请求或刷新令牌压力测试。
- Performance资源记录只代表当前页面可观测请求；不声称获得服务端完整流量或覆盖原预发环境的所有限流边界。

[FWXC-310 01-normal-editor-navigation.png](evidence-creator-fixed-production-20261120/FWXC-310/01-normal-editor-navigation.png)
[FWXC-310 02-normal-editor-navigation.png](evidence-creator-fixed-production-20261120/FWXC-310/02-normal-editor-navigation.png)
[FWXC-310 03-normal-editor-navigation.png](evidence-creator-fixed-production-20261120/FWXC-310/03-normal-editor-navigation.png)

## FWXC-304

新建同源日语流程形成十条完整配音文稿，长句自然换行、无横向溢出；顶部及末尾显示正常，重开保持，未复现原大量单字分行的错乱格式。

操作步骤：

1. 复用用户项目，新原生添加字幕会话上传同源54秒日语原片，选择不翻译、原文模式，提交“为这条视频添加原文字幕。”一次
1. 等待本次真实ASR及成片任务完成，进入唯一日语640×1138工程，确认形成十条完整日语句子
1. 原生配音面板创建配音一次，实际形成十段ready语音及对应文稿；不使用旧错乱工程或伪造生成结果
1. 核对配音十行均为完整句子、13px正常字号、长句自然换行、不横向溢出，没有大量单字独立成行；查看顶部与末尾
1. 重新打开工程及配音面板，核对十行文稿和布局保持一致

核验边界：

- 按用户要求采用新建前置回归；原截图为经过旧编辑的48.64秒/207行状态，本轮使用同源完整54秒素材，不声称重建或修复旧207行破坏状态。
- 当前同语言配音呈单列日语文稿，按当前页面布局验收，不强制恢复旧截图的重复双列。
- 内部任务应用标记不作为结论；实际十段ready音频及重开的十条正常文稿已核对。

[FWXC-304 02-native-japanese-logical-caption-rows.png](evidence-creator-fixed-production-20261120/FWXC-304/02-native-japanese-logical-caption-rows.png)
[FWXC-304 04-native-japanese-voiceover-top.png](evidence-creator-fixed-production-20261120/FWXC-304/04-native-japanese-voiceover-top.png)
[FWXC-304 05-native-japanese-last-rows-readable.png](evidence-creator-fixed-production-20261120/FWXC-304/05-native-japanese-last-rows-readable.png)
[FWXC-304 06-native-japanese-voice-layout-after-reopen.png](evidence-creator-fixed-production-20261120/FWXC-304/06-native-japanese-voice-layout-after-reopen.png)

## FWXC-300

单行60字字幕在页面自动换为三行；同一已修改工程的实际导出帧与页面文字及三行断点一致，未出现额外黑块，重开字幕保持。

操作步骤：

1. 独立工程引用本轮日语原片及真实新ASR十句字幕，640×1138、25fps，保留原声，不使用旧成片充当本轮导出
1. 原生编辑第一句0.82～3.08秒字幕，输入完整60字日语单行文本，不加入任何换行符，保存
1. 定位实际1.81秒，页面自动换为三行且文字在画面内，记录真实字符位置与三行断点
1. 点击原生导出一次，等待同次export.video完成；从本轮结果下载真实editor-export.mp4
1. 核对实际文件640×1138、25fps、53.96秒，抽取1.8秒实际帧，目视确认文字、三行断点、位置与编辑器一致，没有额外黑块
1. 重新打开同工程，字幕修改仍存在，导出前后整个工程内容完全不变

核验边界：

- 本轮按新建前置验证同源日语原片的新ASR及单句长文本编辑，没有重建旧207条碎字幕的历史破坏状态。
- 对照的是同一已修改快照的新导出，不将早于编辑的会话产物与新预览混作不一致。
- 人工目视与页面几何核对覆盖该句对应帧，不声称全片所有字幕、字体和导出规格均已覆盖。

[FWXC-300 00-edited-single-line-text-auto-wrap-preview.png](evidence-creator-fixed-production-20261120/FWXC-300/00-edited-single-line-text-auto-wrap-preview.png)
[FWXC-300 03-current-edited-export-actually-downloaded.png](evidence-creator-fixed-production-20261120/FWXC-300/03-current-edited-export-actually-downloaded.png)
[FWXC-300 actual-edited-export-frame-1_8.png](evidence-creator-fixed-production-20261120/FWXC-300/actual-edited-export-frame-1_8.png)
[FWXC-300 04-edited-caption-persisted-after-export.png](evidence-creator-fixed-production-20261120/FWXC-300/04-edited-caption-persisted-after-export.png)
