# FWXC-779 · 时间轴空白取消多选生产复测

## 2026-11-30 生产复测

**FWXC-779 原缺陷复测未通过。**

在 macOS 上用 Ego Lite 0.6.2.10 登录生产环境。使用原单同规格英文原片 F20（20 秒、1280×720、30 fps），分别生成独立的译文、双语配音工程。各有视频、关联原生 BGM、原声、译声、字幕及 6～18 秒的独立音频 D。编辑器处于暂停状态。

- 译文「将这条视频翻译成简体中文配音，并显示简体中文字幕。」
- 双语「将这条视频翻译成简体中文配音，并显示中英双语字幕。」

原步骤先单选 D，增选译声句、字幕、原声，再取消 D，确认剩 3 项。先点轨道下方空白，再点 D 轨 2 秒空白，切媒体并返回字幕，最后用 Escape 作对照。预期两处空白分别清空高亮及选区，切面板无需恢复选区，工程内容保持。

| 模式 | 轨道下方空白后 | D 轨 2 秒空白后 | 媒体面板 | 返回字幕面板 | 直接按 Esc 后 | 原步骤判定 |
| --- | --- | --- | --- | --- | --- | --- |
| 译文 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 未通过 |
| 双语 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 原声、字幕、译声 | 未通过 |

译文工程切回字幕面板后直接按 Esc，仍选中原声、字幕、译声。扩展对照中将焦点移到时间轴后再按 Esc，可清空选区。

译文的实际轨道、片段时码、字幕及轨道控制项前后一致。

[译文生产会话](https://app.cinlink.ai/c/6df4e012-183d-49a2-8a21-0cad7f9e99ad)

双语工程切回字幕面板后直接按 Esc，仍选中原声、字幕、译声。将焦点移到时间轴再按 Esc，结果为0 项。

双语的实际轨道、片段时码、字幕及轨道控制项前后一致。

[双语生产会话](https://app.cinlink.ai/c/595fe95f-0811-499a-8f87-b09b046b7c7d)

两条扩展分别验证单选和另一组多选。点击前均先确认选区，点击后预期清空选区，内容保持。

| 模式 | 扩展步骤 | 点击前 | 点击后 | 判定 |
| --- | --- | --- | --- | --- |
| 译文 | 单选 D 后点 D 轨 2 秒空白 | 独立音频 D | 独立音频 D | 未通过 |
| 译文 | 多选 D 和译声后点字幕轨起始空白 | 独立音频 D、译声 | 独立音频 D、译声 | 未通过 |
| 双语 | 单选 D 后点 D 轨 2 秒空白 | 独立音频 D | 独立音频 D | 未通过 |
| 双语 | 多选 D 和译声后点字幕轨起始空白 | 独立音频 D、译声 | 独立音频 D、译声 | 未通过 |

译文工程另按用例检查 Shift：起始已选独立 D、译声，Shift 点击字幕后为独立音频 D、字幕、译声，再按 Shift 点同一字幕后为独立音频 D、译声。

双语工程另按用例检查 Shift：起始已选独立 D、译声，Shift 点击字幕后为独立音频 D、字幕、译声，再按 Shift 点同一字幕后为独立音频 D、译声。

点击位置通过编辑器 DOM 命中和可信指针事件确认，选区按实际片段高亮记录。固定自动化状态为 PLAN。

## 现场证据

- [译文：六轨及独立 D 基线](../../reports/fwxc-779-ego-prod-20261130/translated-baseline.png)
- [译文：点击前已选原声、译声和字幕](../../reports/fwxc-779-ego-prod-20261130/translated-trio.png)
- [译文：点击轨道下方空白](../../reports/fwxc-779-ego-prod-20261130/translated-below.png)
- [译文：点击独立音频轨 2 秒空白](../../reports/fwxc-779-ego-prod-20261130/translated-lane.png)
- [译文：切回字幕面板](../../reports/fwxc-779-ego-prod-20261130/translated-panel.png)
- [译文：Escape 对照](../../reports/fwxc-779-ego-prod-20261130/translated-escape.png)
- [双语：六轨及独立 D 基线](../../reports/fwxc-779-ego-prod-20261130/bilingual-baseline.png)
- [双语：点击前已选原声、译声和字幕](../../reports/fwxc-779-ego-prod-20261130/bilingual-trio.png)
- [双语：点击轨道下方空白](../../reports/fwxc-779-ego-prod-20261130/bilingual-below.png)
- [双语：点击独立音频轨 2 秒空白](../../reports/fwxc-779-ego-prod-20261130/bilingual-lane.png)
- [双语：切回字幕面板](../../reports/fwxc-779-ego-prod-20261130/bilingual-panel.png)
- [双语：Escape 对照](../../reports/fwxc-779-ego-prod-20261130/bilingual-escape.png)
- [双语：扩展一单选 D](../../reports/fwxc-779-ego-prod-20261130/bilingual-single-before.png)
- [双语：扩展一点击空白后](../../reports/fwxc-779-ego-prod-20261130/bilingual-single-after.png)
- [双语：扩展二多选 D 与译声](../../reports/fwxc-779-ego-prod-20261130/bilingual-mixed-before.png)
- [双语：扩展二点击空白后](../../reports/fwxc-779-ego-prod-20261130/bilingual-mixed-after.png)
- [translated-original-result](../../reports/fwxc-779-ego-prod-20261130/translated-original-result.json)
- [translated-extension-result](../../reports/fwxc-779-ego-prod-20261130/translated-extension-result.json)
- [translated-shift-result](../../reports/fwxc-779-ego-prod-20261130/translated-shift-result.json)
- [bilingual-original-result](../../reports/fwxc-779-ego-prod-20261130/bilingual-original-result.json)
- [bilingual-extension-result](../../reports/fwxc-779-ego-prod-20261130/bilingual-extension-result.json)
- [bilingual-shift-result](../../reports/fwxc-779-ego-prod-20261130/bilingual-shift-result.json)
- [用例汇总](../../reports/fwxc-779-ego-prod-20261130/rollup.json)
- [F20 与独立音频 D 的 SHA-256](../../reports/fwxc-779-ego-prod-20261130/fixtures-sha256.txt)

## 云效

云效评论 24656036 与 16 张截图已回读。当前状态「🤔AI提缺陷」。云效工作流拒绝直接流转至「❌AI未通过」。 [FWXC-779](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e552a64750bd358c8811603e01)
