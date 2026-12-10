# FWXC-799 局部改色保留草稿文字回归

> 后续口径更正：扩散一的蓝字完整可读，按当前规则重评通过。FWXC-814 现为「不是问题」。原场景仍缺蓝字。以下保留当时记录。[最新复核](review-030-annotation-regeneration-20261126.md)

2026-11-26，生产 app.cinlink.ai，有头 ego-browser，测试账号 yabinc18，TaskSpace 79。[云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa)

回归范围为 ERYE237-030 的蓝色内容文字保留。使用同一 1254×1254 香水原图，文件已包含圈外源红线。编辑草稿另外包含蓝色 18 源像素「保留内容」和红色 8 源像素参考圈。每轮以真实画笔引用发送一次。原场景在原测试会话，扩散分别在独立会话。

## 原场景：原提示词局部改色

- 完整提示词「将红圈内标签改成蓝色，保留新增的保留内容文字，不烘焙红圈，圈外原图内容不变」
- 预期完成标签改色，原位置的蓝色「保留内容」进入 PNG，红色参考圈只用于定位。
- **执行未通过**。发送前左下角可见蓝色「保留内容」。实际生成计划也包含保留要求，并交付 1254×1254 蓝标签 PNG。目视确认四个字消失，原位置的高饱和蓝色像素从 555 个降为 0。
- 会话 efe78fda-94dc-4210-87bd-1e9258ff9575，运行或任务 run_v2_964fd84c66284fb9b63259bcd80f265b（done）。
- 同图其余验收点。成品未新增 TEST。圈外原图红线也未保留，对应 FWXC-381。

## 扩散一：明确保留原蓝字的位置与颜色

- 完整提示词「把红色参考圈中的香水标签底色改成蓝色。请务必保留图中左下的蓝色「保留内容」，四个字、蓝色和原位置都保持。参考圈只供定位，不出现在成品，圈外实际源图内容保持。」
- 预期完成标签改色，原位置的蓝色「保留内容」进入 PNG，红色参考圈只用于定位。
- **执行未通过**。标签成功改蓝，四个字仍可读，但字体被放大并移位。蓝字像素边界从 [126,1004]—[196,1020] 移到 [75,1095]—[274,1139]，不满足明确指定的原位置保持。
- 会话 35411603-7271-40b2-aedf-73c14bff30e7，运行或任务 run_v2_ccce258bf4e64768a26c60a4f831a1fa（done）。
- 同图其余验收点。圈外原图红线也丢失，对应 FWXC-381。

## 扩散二：换浅绿色标签并保留蓝字

- 完整提示词「把红色参考圈内的香水标签换成浅绿色。保留原标签字样，尤其要把草稿左下角蓝色的「保留内容」按原位置带入最终图片。删除定位参考圈的显示，原图已存在的圈外内容保持。」
- 预期完成标签改色，原位置的蓝色「保留内容」进入 PNG，红色参考圈只用于定位。
- **执行通过**。标签改为浅绿色。1254×1254 PNG 保留了左下角蓝色「保留内容」。555 个高饱和蓝字像素位置与提交前一致，四字均清晰可读。
- 会话 7bc3bf6e-a52c-4a22-a5ab-be9dd43c3371，运行或任务 c3b4690a-6b3a-402a-850a-5da9acf19bfb（done）。
- 同图其余验收点。原图左上红线保留，定位参考圈未出现在成品。

## 关联缺陷

原场景蓝字消失，证据归入 FWXC-799。扩散一中四字仍清晰可读，蓝字移位放大已查重并提交 [FWXC-814](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430)。核对了项目 626 条缺陷及相关记录，FWXC-463 的触发条件为纯文字合成。原图红线丢失已有 [FWXC-381](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=95e907f84a3c8a2dd59d0352c5)。

ERYE237-030 整例仍为 Failed，固定自动化为 PLAN。

## 本轮证据

- 原场景：原提示词局部改色。[发送前](../../../../reports/fwxc-799-retest-20261126/original-before.png) · [终态](../../../../reports/fwxc-799-retest-20261126/original-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-799-retest-20261126/original-audit.json) · [下载原件](../../../../reports/fwxc-799-retest-20261126/original-result-0.png) · [蓝字区域](../../../../reports/fwxc-799-retest-20261126/original-text-detail.png)
- 扩散一：明确保留原蓝字的位置与颜色。[发送前](../../../../reports/fwxc-799-retest-20261126/spread1-before.png) · [终态](../../../../reports/fwxc-799-retest-20261126/spread1-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-799-retest-20261126/spread1-audit.json) · [下载原件](../../../../reports/fwxc-799-retest-20261126/spread1-result-0.png) · [蓝字区域](../../../../reports/fwxc-799-retest-20261126/spread1-text-detail.png)
- 扩散二：换浅绿色标签并保留蓝字。[发送前](../../../../reports/fwxc-799-retest-20261126/spread2-before.png) · [终态](../../../../reports/fwxc-799-retest-20261126/spread2-terminal-loaded.png) · [计划与像素审计](../../../../reports/fwxc-799-retest-20261126/spread2-audit.json) · [下载原件](../../../../reports/fwxc-799-retest-20261126/spread2-result-0.png) · [蓝字区域](../../../../reports/fwxc-799-retest-20261126/spread2-text-detail.png)
- 原场景发送前的蓝字区域。[实际画布裁切](../../../../reports/fwxc-799-retest-20261126/original-text-before.png)

## 云效同步

云效已回读评论 24586390 与 4 张截图，当前状态「🤔AI提缺陷」。工作流拒绝直接流转到「❌AI未通过」。
