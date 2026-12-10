# FWXC-772 · 无效时码 SRT 拖入生产复测

### 2026-11-30 生产复测 · ERYE199-053

**FWXC-772 原缺陷执行通过。** 这次在已有字幕轨接收到真实 drop 事件，损坏时码 SRT 被明确拒绝，原字幕未被覆盖，后续合法修改可保存。整个 ERYE199-053 仍有零字节 SRT 分支失败，关联既有 FWXC-591。

在 Ego Lite 有头浏览器的新测试会话中，以历史回归使用的同源带时间码 10 秒视频 `V10.mp4` 重建工程，实际核对原声及两条字幕 A 1～3 秒、B 6～8 秒。测试文件与原单一致，`broken.srt` 三行为 `1`、`not-a-timestamp`、`BAD053`。三个导入场景均为原生编辑器操作，无业务提示词。

| 场景 | 预期 | 实际及结论 |
| --- | --- | --- |
| 原场景：通过「媒体 → 导入素材」登记 `broken.srt`，拖到已有字幕轨；再把 A 改为 `RECOVER053` 并刷新 | 明确提示解析失败，保护已有字幕，仍可保存合法编辑 | 浏览器记录到可信的卡片拖动及字幕轨 drop 事件；顶部错误条和浮层均显示 `Subtitle block has no timing`，原轨、A/B 文字与时码未被覆盖。改字并刷新后，`RECOVER053` 仍为 1～3 秒，B 仍为 6～8 秒，原视频和内嵌原声轨标记保留。**执行通过** |
| 扩展一：对同一 `broken.srt` 点击素材卡「添加到时间轴」 | 明确提示错误，保持现有工程 | 出现同样的 `Subtitle block has no timing`，轨道及已有字幕一致。**执行通过** |
| 扩展二：登记 0 字节 `empty.srt`，点击素材卡「添加到时间轴」并刷新 | 提示无有效字幕，不新增字幕轨 | 仅看到文件保存到素材库的提示，未提示字幕无效，新增一条无片段字幕轨且刷新后仍在。原字幕仍在。**未通过**。同一现象已在 [FWXC-591](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=cf695e0a8ad4e178279e339726) 跟踪，本轮不重复建单。 |

前次生产回归的拖放未确认触发，本次通过浏览器事件和现场提示同时验证。原单历史截图同样可见错误条，保留历史描述。 [本轮测试会话](https://app.cinlink.ai/c/ef62d1a3-ee91-4d2b-bb48-b88760167c9b)

## 执行记录

准备指令为「请用本次附加的视频新建独立视频工程，仅保留前10秒和原声。添加两条可编辑的原文字幕：A，从1秒到3秒；B，从6秒到8秒。不要烧录，不要配音，不要导出。」仅发送一次，任务 `run_5636a65c-bb9a-4a5e-b0fd-ef492d219076`，随后验证只使用编辑器原生操作。证据截图裁去左侧会话区域。既有 ERYE199-053 自动化状态为 AUTO。

## 证据

- [10 秒工程及原有 A、B 字幕](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/baseline.png)
- [原场景拖入非法 SRT 后的明确拒绝](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/original-drag.png)
- [合法修改刷新后成功保存且 A、B 时码不变](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/recovery-refreshed.png)
- [扩展一点击添加后明确拒绝非法 SRT](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/extension-add-broken.png)
- [扩展二零字节 SRT 新增空字幕轨](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/extension-add-empty.png)
- [扩展二刷新后空字幕轨仍存在](../../reports/fwxc-772-ego-prod-20261130/cloud-evidence/extension-empty-refreshed.png)
- [拖放事件、错误和轨道对照](../../reports/fwxc-772-ego-prod-20261130/original-drag-result.json)
- [编辑刷新后的字幕与轨道](../../reports/fwxc-772-ego-prod-20261130/recovery-refreshed.json)
- [空轨刷新对照](../../reports/fwxc-772-ego-prod-20261130/extension-empty-refreshed.json)
- [云效回读](../../reports/fwxc-772-ego-prod-20261130/cloud-reread.json)

## 云效

云效评论 24664277 与 6 张截图已回读。原单当前状态「测试完成」。云效工作流拒绝直接流转至「✅AI通过」。 [FWXC-772](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4d4335357c65dbb6dc46ff5cc7)
