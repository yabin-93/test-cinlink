# ERYE196-042 英文原文字幕加粗未生效

2026-12-16，Chrome 生产环境。[复测记录](../cases/requirements/ERYE-196/results-036-042-044-chrome-prod-retest-20261216.md#erye196-042) · [会话](https://app.cinlink.ai/c/5514900a-c6fe-4e76-8909-eccbcf0a0ffa) · [FWXC-1075](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=36cc9a2802bae0112d6ddd8aea)

**【ERYE196-042】英文字幕改为全大写并加粗后，对话称已保存但字重仍为常规 400**

状态为 🤔AI提缺陷，负责人余航，优先级中，严重程度 3-一般。英文显示大写生效，修订 14 刷新后第 5 秒和第 11 秒英文实际字重仍为 400。中文、正文和时码保持。一次撤销后修订 15 恢复原显示。原稿已省略部分标点，未作为本缺陷依据。

## 云效去重

核对 cinlink-WEB 现有 885 条缺陷标题，并复核 30 条候选详情。旧编号 [FWXC-575](https://devops.aliyun.com/projex/bug/FWXC-575) 涉及裁头、改字幕和 BGM 降音组合操作。[FWXC-861](https://devops.aliyun.com/projex/bug/FWXC-861) 记录字号未放大，[FWXC-573](https://devops.aliyun.com/projex/bug/FWXC-573) 记录单句字号和颜色修改范围，[FWXC-1065](https://devops.aliyun.com/projex/bug/FWXC-1065) 记录描边颜色和宽度。未发现相同的英文原文大写生效但加粗未生效问题。

## 提交证据

已回读标题、描述、4 张内嵌原始截图及 1 份仅含 042 的逐词对照附件。[提交回执](../../reports/yunxiao/ERYE196-042-PROD-20261216/result.json) · [完整复现步骤和指令](../../reports/yunxiao/ERYE196-042-PROD-20261216/verified-description.md)

- [图 1　5 秒，回复称已完成大写和加粗，字幕列表仍为混合大小写。](../../reports/erye196-036-042-044-retest-20261216/042-saved-05.jpg)
- [图 2　11 秒，第二句已大写，数字和中文译文保持。](../../reports/erye196-036-042-044-retest-20261216/042-saved-11.jpg)
- [图 3　修订 14 的样式面板，阿里巴巴普惠体 2.0、38 px、常规。逐词字重见附件。](../../reports/erye196-036-042-044-retest-20261216/042-style.jpg)
- [图 4　修订 15 撤销后，第一句恢复原始大小写。](../../reports/erye196-036-042-044-retest-20261216/042-undo-final.jpg)
- [修订 13、14、15 的逐词文字和字重](../../reports/erye196-042-defect-sync-20261216/ERYE196-042-weights.json)
