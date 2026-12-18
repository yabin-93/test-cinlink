# ERYE-196 未通过用例与云效缺陷对照

2026-12-16，ERYE-196 的 14 条未通过用例已关联 13 个已有缺陷，其中 13 条的本次执行记录也已关联。028 仅关联历史缺陷 FWXC-819。46 条用例的执行状态和执行人均保持不变。

[查看云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a5d59a2f5bc60dde1bfe65150c) · [查看逐条核对记录](../../../../reports/testhub-erye196-failed-links-20261216/verified.json)

表中缺陷状态为 2026-12-16 回读时的云效状态。执行结果仍以测试计划为准。

| 用例 | 云效用例 | 已有缺陷 | 缺陷状态 | 关联范围 | 问题摘要 |
|---|---|---|---|---|---|
| [ERYE196-001](cases.md#erye196-001) | [WLAX-853](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d05661c7b07f96184046ccdaae) | [FWXC-853](https://devops.aliyun.com/projex/bug/FWXC-853) | 测试完成 | 用例及本次执行 | 保存单条原文字幕后与下一条合并，显示时码延长 |
| [ERYE196-015](cases.md#erye196-015) | [WLAX-867](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/abdb4ca80816be4b5c144dd851) | [FWXC-855](https://devops.aliyun.com/projex/bug/FWXC-855) | 测试完成 | 用例及本次执行 | 整组修改 BGM 和水印后，一次撤销只恢复水印 |
| [ERYE196-020](cases.md#erye196-020) | [WLAX-872](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/56202187bef64871a3e28ab95e) | [FWXC-848](https://devops.aliyun.com/projex/bug/FWXC-848) | 测试完成 | 用例及本次执行 | MP4 导出 1080P、4K 后双语字幕缩小且换行与预览不一致 |
| [ERYE196-021](cases.md#erye196-021) | [WLAX-873](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f85b4e86b9090d7e7dd1bd07a4) | [FWXC-864](https://devops.aliyun.com/projex/bug/FWXC-864) | 测试完成 | 用例及本次执行 | 导出译文 SRT 丢失标点并合并两条已保存字幕 |
| [ERYE196-024](cases.md#erye196-024) | [WLAX-876](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d81beddb309ec870f529c9d576) | [FWXC-865](https://devops.aliyun.com/projex/bug/FWXC-865) | 测试完成 | 用例及本次执行 | 自然语言整组修改分步保存，未按请求一次保存 |
| [ERYE196-028](cases.md#erye196-028) | [WLAX-880](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ec9fe392f1d999ae5dfad91765) | [FWXC-819](https://devops.aliyun.com/projex/bug/FWXC-819) | 测试完成 | 仅用例历史 | 翻译配音任务报参数校验错误，工程缺少中文配音和译文 |
| [ERYE196-031](cases.md#erye196-031) | [WLAX-883](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/992e7a66d73b205e32dc9c493e) | [FWXC-767](https://devops.aliyun.com/projex/bug/FWXC-767) | 待设计 | 用例及本次执行 | 跨工程编辑完成后，结果卡缺少定位到目标工程及字幕的入口 |
| [ERYE196-033](cases.md#erye196-033) | [WLAX-964](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/c81d67102481207a25421e7d83) | [FWXC-794](https://devops.aliyun.com/projex/bug/FWXC-794) | 测试完成 | 用例及本次执行 | 独立BGM自然语言静音未生效 |
| [ERYE196-035](cases.md#erye196-035) | [WLAX-1445](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f4dc103390cdebfaa45d6798b5) | [FWXC-1064](https://devops.aliyun.com/projex/bug/FWXC-1064) | 待确认 | 用例及本次执行 | 视频原声静音后新增独立原声轨，回复却称未新增轨道 |
| [ERYE196-037](cases.md#erye196-037) | [WLAX-1447](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9e3533eebae269328f06bead20) | [FWXC-1065](https://devops.aliyun.com/projex/bug/FWXC-1065) | 待确认 | 用例及本次执行 | 字幕改为白字黑描边后，描边颜色偏紫且宽度从 3 变成 2 |
| [ERYE196-040](cases.md#erye196-040) | [WLAX-1450](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/2511f096819772016ce7f6ebf4) | [FWXC-1066](https://devops.aliyun.com/projex/bug/FWXC-1066) | 待确认 | 用例及本次执行 | 字幕背景要求 50% 不透明度，用户确认前已写入 60% |
| [ERYE196-041](cases.md#erye196-041) | [WLAX-1451](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/f202961629617c6154013e4327) | [FWXC-1067](https://devops.aliyun.com/projex/bug/FWXC-1067) | 待确认 | 用例及本次执行 | 对话切换卡拉 OK 后逐词高亮生效，重开字幕动画仍选中常规 |
| [ERYE196-042](cases.md#erye196-042) | [WLAX-1452](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d2d8e56c4dbbf9235f9e8a52d8) | [FWXC-1075](https://devops.aliyun.com/projex/bug/FWXC-1075) | 🤔AI提缺陷 | 用例及本次执行 | 英文字幕改为全大写并加粗后，对话称已保存但字重仍为常规 400 |
| [ERYE196-046](cases.md#erye196-046) | [WLAX-1456](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/3e1f4c3113225871ee591da63b) | [FWXC-848](https://devops.aliyun.com/projex/bug/FWXC-848) | 测试完成 | 用例及本次执行 | MP4 导出 1080P、4K 后双语字幕缩小且换行与预览不一致 |

## 关联说明

- 020 和 046 都涉及导出后双语字幕缩小、换行与预览不一致，共用 FWXC-848。
- 028 的 FWXC-819 记录了翻译配音参数校验报错。本轮已生成配音，但只能选中整段，无法单独选中一句。未找到与本轮现象相符的已有缺陷，计划中的本次执行未关联该历史单。[失败现象对照](../../../defects/ERYE196-confirmed-failures-production-20261201.md#erye196-028)
- 033 复现了原编号 161 的独立 BGM 静音失败。FWXC-794 仅对应静音步骤，未据此判定解除静音的结果。[033 实测](results-033-034-chrome-prod-20261203.md) · [历史单复测](../../../defects/FWXC-794-ego-production-retest-20261130.md)
