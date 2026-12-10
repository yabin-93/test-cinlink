# FWXC-780 · 关联组复制粘贴生产复测

## 2026-11-30 生产复测

**FWXC-780 复测未通过。**

使用 macOS 上的 Ego Lite 0.6.2.10 登录 CinLink 生产环境，按原「翻译配音」卡片、配音和字幕、简体中文及相应字幕模式建立独立工程。F20 使用同组 FWXC-718 留档的 20 秒、1280×720、30 fps 英文原片和原有 D 素材。原生视频与 BGM 均为 0～20 秒，D 为 6～18 秒。静音尾标只留在约 89～90 秒，令 30 秒和 60 秒都为空白，同时符合历史截图的 90 秒工程时长。尾标未选中且未参与复制。

- 译文提示词「将这条视频翻译成简体中文配音，并显示简体中文字幕。」
- 双语提示词「将这条视频翻译成简体中文配音，并显示中英双语字幕。」

按原设定使用 Ctrl+C/Ctrl+V，macOS 通过 Command 多选。每轮核对实际高亮、播放头和按键事件。122 全程只发送一次复制，不重新复制即依次送出两次粘贴。

119 预期从视频或 BGM 任一方发起都只新增一组视频与 BGM，且不带出其他轨。120 预期六类对象各新增一次，并保持源范围和相对时间。122 预期 30、60 秒各新增一组，两组分别可编辑，原组保持。

| 用例、操作 | 双语实测 | 译文实测 |
| --- | --- | --- |
| 119，只点视频，30 秒粘贴 | 无新增片段。页面提示「片段超出原素材时长」。 | 无新增片段。页面提示「片段超出原素材时长」。 |
| 119，只点原生 BGM，30 秒粘贴 | 无新增片段。页面提示「原声片段只能随关联视频一起粘贴」。 | 无新增片段。页面提示「原声片段只能随关联视频一起粘贴」。 |
| 120，选视频、BGM、D、原声、译声及首条字幕，30 秒粘贴 | 无新增片段。页面提示「Copied voice parent is absent from target project」。 | 无新增片段。页面提示「Copied voice parent is absent from target project」。 |
| 122，复制一次关联组，分别在 30、60 秒各粘贴一次 | 无新增片段。页面提示「片段超出原素材时长」。 | 无新增片段。页面提示「片段超出原素材时长」。 |

双语扩展一（显式选中视频与 BGM，在 45 秒粘贴）预期只出现一组，避免重复复制。无新增片段。页面提示「片段超出原素材时长」。

双语扩展二（从 BGM 发起，使用 Chromium 的 Copy/Paste 编辑命令，在 24 秒粘贴）预期视频与 BGM 成组。无新增片段。页面提示「原声片段只能随关联视频一起粘贴」。

本轮在实测入口未新增片段，历史的「只复制一方」未出现。副本移动、修改副本字幕、独立音量及副本撤销重做缺少可操作对象。

另用 macOS 的 Command+C／Command+V 检查了双语单选视频场景，同样无新增片段。已观察到可信按键到达时间线，未读取系统剪贴板内容，未确认快捷键失效的根因。

双语实际尾标 88.97～89.97 秒，30、60 秒都可定位。

[双语生产会话](https://app.cinlink.ai/c/9e90af92-bbd9-43ad-9b5c-9a57144fdada)

译文实际尾标 88.97～89.97 秒，30、60 秒都可定位。

[译文生产会话](https://app.cinlink.ai/c/aed7ce18-4f58-4f6a-ab07-aac602d28bd3)

双语、译文前置 MP4 已实际下载并完整解码。粘贴判定依据编辑器时间线，前置成片只用于核对工程准备。

固定自动化状态为 PLAN。两条扩展的现象与原单所验的关联复制未完成一致，证据汇入同一原单。

## 现场证据

- [双语完整基线和空白粘贴区](../../reports/fwxc-780-ego-prod-20261130/bilingual-short-setup.png)
- [双语 119，只点视频，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-119-v-clean-at-30.png)
- [双语 119，只点原生 BGM，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-119-b-clean-at-30.png)
- [双语 120，选视频、BGM、D、原声、译声及首条字幕，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-120-clean-at-30.png)
- [双语 122，复制一次关联组，分别在 30、60 秒各粘贴一次，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-122-clean-at-30.png)
- [双语 122，复制一次关联组，分别在 30、60 秒各粘贴一次，60 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-122-clean-at-60.png)
- [译文完整基线和空白粘贴区](../../reports/fwxc-780-ego-prod-20261130/translated-short-setup.png)
- [译文 119，只点视频，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/translated-119-v-at-30.png)
- [译文 119，只点原生 BGM，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/translated-119-b-at-30.png)
- [译文 120，选视频、BGM、D、原声、译声及首条字幕，30 秒粘贴，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/translated-120-at-30.png)
- [译文 122，复制一次关联组，分别在 30、60 秒各粘贴一次，30 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/translated-122-at-30.png)
- [译文 122，复制一次关联组，分别在 30、60 秒各粘贴一次，60 秒处的实际结果](../../reports/fwxc-780-ego-prod-20261130/translated-122-at-60.png)
- [扩展一，45 秒实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-ext1-clean-at-45.png)
- [扩展二，24 秒实际结果](../../reports/fwxc-780-ego-prod-20261130/bilingual-ext2-clean-at-24.png)
- [源片及测试素材校验值](../../reports/fwxc-780-ego-prod-20261130/fixtures-sha256.txt)
- [双语前置 MP4 完整解码](../../reports/fwxc-780-ego-prod-20261130/bilingual-preparation-decode.log)
- [译文前置 MP4 完整解码](../../reports/fwxc-780-ego-prod-20261130/translated-preparation-decode.log)

## 云效

云效评论 24655016 和 14 张截图已回读。原单状态「🤔AI提缺陷」。云效工作流拒绝直接流转至「❌AI未通过」。 [FWXC-780](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44a06a9f2fb29b2a07330fd6b5)
