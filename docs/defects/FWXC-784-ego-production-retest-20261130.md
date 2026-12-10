# FWXC-784 · BGM 拖入已占用音轨生产复测

## FWXC-784 原缺陷复测

2026-11-30，Ego Lite 0.6.2.10，在 CinLink 生产环境通过原「翻译配音」卡片和「配音和字幕／简体中文」模式，分别提交译文及双语各一次。使用既有 F20 标准原片，20 秒、1280×720、30 fps，带英文原声和背景音乐。原单只附截图，F20 和 D 使用同组关联缺陷 FWXC-718 的原有素材。N 使用独立 4 秒音频，Q 使用独立 4 秒测试画面。两个变体各有本轮独立会话及工程。命名项目入口仅填写名称时无法创建，测试采用会话内的可编辑工程。

**双语 BGM 方向通过，译文变体阻塞。** 双语场景中未复现从 BGM 拖入占用轨后只能在原行平移的现象。译文变体未完成关联 BGM 的准备，原单保留当前状态。

| 场景 | 执行与读回 |
| --- | --- |
| 译文原场景 | 提示词「将这条视频翻译成简体中文配音，并显示简体中文字幕。」原片和译文字幕生成后，任务在生成简体中文配音阶段停留约 12 分钟。刷新回读同样未出现配音或独立 BGM，测试人员停止本次任务，页面回读「已取消／任务已停止」，未执行拖轨。 |
| 双语原场景 | 提示词「将这条视频翻译成简体中文配音，并显示中英双语字幕。」任务 417 秒完成，编辑器显示视频、关联背景音乐、原声、配音、字幕。原生方式放 D 于 6～18 秒、N 与 Q 各自置于独立轨的 8～12 秒。先完成视频方向对照并撤销，再抓 BGM 主体，拖到 N 所在行的 8 秒并释放。 |
| 双语 BGM 预期与实际 | 预期 BGM 到新音轨，视频同步移到 8～28 秒，N 原轨、原区间保持。实测 BGM 出现在 N 旁的新音轨，关联视频和 BGM 均为 8～28 秒。旧 BGM 行不再显示，轨道总数仍为 8。N 仍为 8～12 秒，D、Q、原声、配音及字幕保持原时间位置。一次撤销恢复全部基线，一次重做恢复换轨，刷新读回一致。 |
| 双语视频方向对照 | 从 V 主体拖入 Q 所在视频行的 8 秒处。实际 V 占用 Q 原轨，Q 被放到新增视频轨，同时保留完整 8～12 秒。V 和 BGM 同移到 8～28 秒。一次撤销恢复 0～20 秒及原轨。ERYE199-141 要求新增轨承接被拖动的视频，故本方向未通过。 |
| 扩展一，部分重叠 | 在双语刷新后 V/B 已在 8～28 秒的基线上，把 BGM 拖到 N 所在行的 10 秒处，重叠范围为 10～12 秒。实际另起 BGM 轨，V/B 移至 10～30 秒，N 仍在原行的 8～12 秒。执行通过，操作后撤销复位。 |
| 扩展二，首尾相接 | 同一双语基线复位后，将 BGM 的左边沿放到 N 的末端 12 秒。预期同一音轨首尾相接。实际 V/B 同步至 12～32 秒，BGM 另起音轨，N 保持 8～12 秒，刷新读回一致。扩展未通过。 |

双语前置成片已下载，为 20.03 秒、1280×720、30 fps、H.264／AAC 双声道，完整音视频解码通过。前置成片用于确认产物，拖轨保存结果以真实可编辑时间线的片段范围和轨道标识为准。

[译文会话](https://app.cinlink.ai/c/a5d05ab4-7426-4266-ad39-c719e742b521) · [双语会话](https://app.cinlink.ai/c/d503c40b-ee30-4c7b-b72e-f5a040054b82)

视频方向的轨道归属已登记为 [FWXC-833](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d028ad54f78bf0030e155a6fd)，首尾相接的额外换轨已登记为 [FWXC-834](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2b8f7657ec1c7839a51442522)。两单均已回读验证。

## 用例状态

ERYE199-141 整例未通过。双语视频方向的轨道归属不符合 R6，双语 BGM 方向通过，译文变体阻塞。扩展一通过，扩展二未通过。固定自动化状态为 `PLAN`，本轮用 Ego 浏览器验证。

## 证据

- [译文任务停留在配音阶段](../../reports/fwxc-784-ego-prod-20261130/translated-terminal.png) · [手动停止结果](../../reports/fwxc-784-ego-prod-20261130/translated-stop-state.json)
- [双语基线](../../reports/fwxc-784-ego-prod-20261130/bilingual-baseline.png) · [视频方向占用轨结果](../../reports/fwxc-784-ego-prod-20261130/bilingual-video-result.png) · [视频方向撤销复位](../../reports/fwxc-784-ego-prod-20261130/bilingual-video-reset-settled.png)
- [BGM 拖动时命中 N 所在行](../../reports/fwxc-784-ego-prod-20261130/bilingual-bgm-drag.png) · [松手后新音轨](../../reports/fwxc-784-ego-prod-20261130/bilingual-bgm-result.png) · [一次撤销](../../reports/fwxc-784-ego-prod-20261130/bilingual-bgm-undo.png) · [一次重做](../../reports/fwxc-784-ego-prod-20261130/bilingual-bgm-redo.png) · [刷新读回](../../reports/fwxc-784-ego-prod-20261130/bilingual-bgm-reload.png)
- [扩展一部分重叠](../../reports/fwxc-784-ego-prod-20261130/ext1-result.png) · [扩展二首尾相接](../../reports/fwxc-784-ego-prod-20261130/ext2-drag.png) · [扩展二刷新读回](../../reports/fwxc-784-ego-prod-20261130/ext2-reload.png)
- [夹具校验值](../../reports/fwxc-784-ego-prod-20261130/fixture-sha256.txt) · [双语前置成片解码](../../reports/fwxc-784-ego-prod-20261130/bilingual-preparation-decode.log)

## 云效

云效原单评论 24653235 与 7 张截图已回读，当前状态「🤔AI提缺陷」。 [FWXC-784](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f7a4ffc4a544e803ec184dfabb)
