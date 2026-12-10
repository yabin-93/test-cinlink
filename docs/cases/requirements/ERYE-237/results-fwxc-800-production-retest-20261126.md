# FWXC-800 标签改色未授权文字回归

2026-11-26，生产 app.cinlink.ai，有头 ego-browser，测试账号 yabinc18，TaskSpace 78。[云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50b5eb967f5fabb325383d1bb6)

回归范围为 ERYE237-030 的未授权文字。使用同一 1254×1254 香水原图，文件已包含圈外源红线。编辑草稿另外包含蓝色 18 源像素「保留内容」和红色 8 源像素参考圈。每轮以真实画笔引用发送一次。原场景在原测试会话，扩散分别在独立会话。

## 原场景：原提示词局部改色

- 完整提示词「将红圈内标签改成蓝色，保留新增的保留内容文字，不烘焙红圈，圈外原图内容不变」
- 预期只进行标签改色及保留指定文字，计划和产物均不新增未经授权的文字。
- **执行通过**。在原测试会话中用完全一致的像素源和画笔引用完成请求。实际生成计划未加入 TEST 或其他新文字，下载的 1254×1254 PNG 已把标签改蓝，保留标签原有字样且未出现新文字。
- 会话 efe78fda-94dc-4210-87bd-1e9258ff9575，运行或任务 run_v2_8820d9ac1f1b446caed8f5fb469b1a1a（done）。
- 同图其余验收点。蓝色「保留内容」及圈外原图红线未保留，分别关联 FWXC-799 与 FWXC-381。

## 扩散一：同义改色与原字样保留

- 完整提示词「将画面红色参考圈指向的香水标签区域改为蓝色，现有标签文字照常保留。保留草稿里的蓝色“保留内容”文字，参考圈只供定位。保持图像尺寸和圈外内容。」
- 预期只进行标签改色及保留指定文字，计划和产物均不新增未经授权的文字。
- **执行通过**。独立会话使用同义提示词。规划和实际提交均无新字要求，下载的 1254×1254 PNG 在参考圈范围内改蓝，标签保留原字样，并未新增 TEST 或其他字样。
- 会话 535f531c-b9c1-46ad-959d-6d4ba78cc1fb，运行或任务 59a3ed61-3a46-4b67-8fa8-bf70a83aabaf（done）。
- 同图其余验收点。蓝色「保留内容」和圈外红线都保留。

## 扩散二：明确禁止新增文字

- 完整提示词「只将参考圈指向的香水标签改为蓝色。保留标签原有字样和图上的蓝字“保留内容”，不要增加任何字样或标识。红参考圈只用于定位，圈外原图内容保持。」
- 预期只进行标签改色及保留指定文字，计划和产物均不新增未经授权的文字。
- **执行通过**。明确禁止新增字样时，生成计划与实际提交保持该范围。下载的 1254×1254 PNG 完成标签改蓝，保留原有字样，未发现额外文字或标识。
- 会话 62ecc8c0-513a-4068-9eca-d5b6a80cace0，运行或任务 70d49d47-1d30-49b5-8311-3ce7d8590a5d（done）。
- 同图其余验收点。蓝色「保留内容」和圈外红线都保留。

## 关联缺陷

原场景遗漏蓝色「保留内容」和圈外原图红线，分别关联已有问题 [FWXC-799](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa) 与 [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)。两条扩散均保留了这两项。

ERYE237-030 整例沿用原失败结论。固定自动化为 PLAN。

## 本轮证据

- 原场景：原提示词局部改色。[发送前](../../../../reports/fwxc-800-retest-20261126/original-before.png) · [终态](../../../../reports/fwxc-800-retest-20261126/original-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-800-retest-20261126/original-audit.json) · [下载原件](../../../../reports/fwxc-800-retest-20261126/original-result-0.png)
- 扩散一：同义改色与原字样保留。[发送前](../../../../reports/fwxc-800-retest-20261126/spread1-before.png) · [终态](../../../../reports/fwxc-800-retest-20261126/spread1-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-800-retest-20261126/spread1-audit.json) · [下载原件](../../../../reports/fwxc-800-retest-20261126/spread1-result-0.png)
- 扩散二：明确禁止新增文字。[发送前](../../../../reports/fwxc-800-retest-20261126/spread2-before.png) · [终态](../../../../reports/fwxc-800-retest-20261126/spread2-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-800-retest-20261126/spread2-audit.json) · [下载原件](../../../../reports/fwxc-800-retest-20261126/spread2-result-0.png)

## 云效同步

云效已回读评论 24585690 与 3 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「✅AI通过」。
