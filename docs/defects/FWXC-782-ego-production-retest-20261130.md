# FWXC-782 · 关联组删除生产复测

## 2026-11-30 生产复测

**FWXC-782 复测未通过。从 BGM 发起和批量删除仍有失败。**

在 CinLink 生产环境通过原「翻译配音」入口，选择配音和字幕、简体中文及对应字幕模式。使用相邻缺陷 FWXC-718 留档的 F20 及 D 原夹具。F20 为 20 秒、1280×720、30 fps、含英文原声与背景音乐。D 放在独立音轨的 6～18 秒。各模式分别使用本轮独立会话和可编辑工程。

- 译文原指令「将这条视频翻译成简体中文配音，并显示简体中文字幕。」

- 双语原指令「将这条视频翻译成简体中文配音，并显示中英双语字幕。」

133 各从一个片段主体发起，记录实际高亮，再按一次 Delete。136 从相同基线只点最后的视频。135 在 macOS 用 Command 多选，验证选区恰好包含四项目标，确认未选原声后按一次 Delete。用第二个标签只读重开同一会话来核对保存；编辑标签保留撤销历史，以原基线进入下一项。

| 用例、操作 | 双语实测 | 译文实测 |
| --- | --- | --- |
| 133，从视频主体发起 | 应删除的片段全部消失，非目标轨和区间保持，原声 5→5 段。重开一致。一次撤销、重做均通过。 | 应删除的片段全部消失，非目标轨和区间保持，原声 5→5 段。重开后视频与原生 BGM 重新出现，独立 D 从时间线消失。一次撤销、重做均通过。 |
| 133，从 BGM 主体发起 | 按 Delete 后没有发生删除，原声 5→5 段。重开一致。 | 按 Delete 后没有发生删除，原声 5→5 段。重开后视频与原生 BGM 仍在，独立 D 不再显示。 |
| 136，删除最后一段视频 | 应删除的片段全部消失，非目标轨和区间保持，原声 5→5 段。重开一致。一次撤销、重做均通过。剩余时间线 19.82 秒。播放进度实际推进。媒体库仍显示 F20。 | 应删除的片段全部消失，非目标轨和区间保持，原声 5→5 段。重开后视频与原生 BGM 重新出现，独立 D 从时间线消失。同一编辑页直接刷新再次出现该结果。一次撤销、重做均通过。剩余时间线 19.82 秒。播放进度实际推进。媒体库仍显示 F20。 |
| 135，多选视频、BGM、D 与第 1 条字幕 | 按 Delete 后没有发生删除，原声 5→5 段。重开一致。 | 按 Delete 后没有发生删除，原声 5→5 段。重开后视频与原生 BGM 仍在，独立 D 不再显示。 |

两条扩展从双语六轨基线独立执行。第一条明确选中视频与 BGM，第二条选中 BGM 与独立 D（保持关联视频应被联动删除）。均使用单次 Delete。

- 只选视频与 BGM。按 Delete 后没有发生删除，原声 5→5 段。重开一致。
- 选 BGM 与独立 D。按 Delete 后没有发生删除，原声 5→5 段。重开一致。

双语准备任务回读。为视频制作简体中文配音和中英双语字幕并导出成片。 原片时间线准备 中英双语字幕制作 简体中文配音制作 配音字幕成片导出 已完成总耗时 154s 正在加载视频… 1280 × 720 已完成简体中文配音和中英双语字幕成片。

[双语生产会话](https://app.cinlink.ai/c/857e0fa5-72ee-4918-9616-5b06dec934fb)

译文准备任务回读。为视频制作简体中文配音和字幕并导出成片。 原片导入时间线 简体中文字幕制作 简体中文配音制作 配音字幕成片导出 已完成总耗时 174s 正在加载视频… 1280 × 720 已完成简体中文配音和字幕，成片如下。

[译文生产会话](https://app.cinlink.ai/c/6f74c15f-dbc4-462e-b990-0471d196c36e)

译文与双语的前置成片均已下载并完整解码，两份均为 20.03 秒、1280×720、30 fps，含 AAC 双声道。删除验收依据可编辑时间线的轨道、片段、播放进度及重开状态。本轮未独立听审剩余原声或译声。

扩展失败与原单的关联删除或批量删除未完成属于同一现象，复测证据登记在原单。固定自动化登记为 PLAN。

## 现场证据

- [双语，从视频发起后重开](../../reports/fwxc-782-ego-prod-20261130/bilingual-133-video-reload.png)
- [双语，从 BGM 发起时的选区](../../reports/fwxc-782-ego-prod-20261130/bilingual-133-bgm-before.png)
- [双语，从 BGM 发起后重开](../../reports/fwxc-782-ego-prod-20261130/bilingual-133-bgm-reload.png)
- [双语，135 实际四项选区](../../reports/fwxc-782-ego-prod-20261130/bilingual-135-batch-before.png)
- [双语，135 删除后重开](../../reports/fwxc-782-ego-prod-20261130/bilingual-135-batch-reload.png)
- [双语，136 删除最后视频后重开](../../reports/fwxc-782-ego-prod-20261130/bilingual-136-last-reload.png)
- [译文，从视频发起后重开](../../reports/fwxc-782-ego-prod-20261130/translated-133-video-reload.png)
- [译文，从 BGM 发起后重开](../../reports/fwxc-782-ego-prod-20261130/translated-133-bgm-reload.png)
- [译文，135 删除后重开](../../reports/fwxc-782-ego-prod-20261130/translated-135-batch-reload.png)
- [译文，136 删除最后视频后重开](../../reports/fwxc-782-ego-prod-20261130/translated-136-last-reload.png)
- [译文，同一编辑页刷新直接取证](../../reports/fwxc-782-ego-prod-20261130/translated-136-last-direct-reload.png)
- [扩展一](../../reports/fwxc-782-ego-prod-20261130/bilingual-ext1-reload.png)
- [扩展二](../../reports/fwxc-782-ego-prod-20261130/bilingual-ext2-reload.png)
- [原测试素材校验值](../../reports/fwxc-782-ego-prod-20261130/fixtures-sha256.txt)
- [双语前置成片完整解码](../../reports/fwxc-782-ego-prod-20261130/bilingual-preparation-decode.log)
- [译文前置成片完整解码](../../reports/fwxc-782-ego-prod-20261130/translated-preparation-decode.log)

## 云效

云效评论 24655107 及 12 张截图已回读。原单状态为「🤔AI提缺陷」。云效工作流拒绝直接流转至「❌AI未通过」。 [FWXC-782](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d76ca2f606634dfa17a9ef4ca)
