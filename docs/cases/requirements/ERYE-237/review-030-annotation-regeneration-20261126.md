# ERYE237-030 批注重新生成后的文字保留复核

2026-11-26，用户确认图片批注会生成一张新图，过程中按 18 的倍数进行尺寸适配，原有元素的位置和显示大小可能变化。030 按成品中的指定内容是否完整、可读验收。既有 PNG 尺寸继续记为实测的 1254×1254。

| 场景 | 复核结论 | 成品证据 |
|---|---|---|
| 原场景 | 未通过。蓝色「保留内容」四字完全缺失。 | [实际 PNG](../../../../reports/fwxc-799-retest-20261126/original-result-0.png) |
| 扩散一 | 通过文字保留验收。蓝色四字完整可读，位置和显示大小发生变化。 | [实际 PNG](../../../../reports/fwxc-799-retest-20261126/spread1-result-0.png) |
| 扩散二 | 通过文字保留验收。蓝色四字完整可读，仍在原位置。 | [实际 PNG](../../../../reports/fwxc-799-retest-20261126/spread2-result-0.png) |

FWXC-814 状态已更正为「不是问题」，评论 24586289 已回读。[云效缺陷](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e10b1cc8f50557273c78c94430)

FWXC-799 的蓝字缺失仍复现，更正说明已追加到评论 24584852。圈外原图红线丢失仍由 FWXC-381 跟踪。ERYE237-030 整例仍为 Failed。此次复核沿用已有成品。[云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=17db02de8f4be1208dfc10b1aa) · [原回归记录](results-fwxc-799-production-retest-20261126.md)
