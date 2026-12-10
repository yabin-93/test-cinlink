# ERYE237-032 合成图与历史切换复核

2026-11-26，生产环境，有头 ego-browser，测试账号 yabinc18。[云效原单](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=9b91ee586b68c572abcf6b1e5d)

用户确认合成后保存的是一张新图片，成品无需支持通过草稿撤销删除。上一张图片从编辑器左侧版本列表打开。

复用原场景和扩散二已交付的 1254×1254 PNG。两个工程均实际点开合成图、紧邻的上一张保存图、登记原图，再切回合成图。每次画布 RGBA 均与对应版本一致，保存版本集合、版本头和工程修订与切换前一致。该操作只切换查看对象。

032 新版主路径通过。合成前草稿中的整组撤销仍为 Technical 项，待独立验证。扩散一未交付 PNG，编辑器定位失败继续关联原单。[FWXC-379](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=208c359a4550c1e3d299e5dc5a)

FWXC-801 更正为「不是问题」。云效更正评论 24585282 和 2 张实测截图已回读。历史回归记录留存。[原回归记录](results-fwxc-801-production-retest-20261126.md)

## 实测证据

- 原场景。[上一张保存图](../../../../reports/fwxc-801-correction-20261126/original-previous-selected.png) · [登记原图](../../../../reports/fwxc-801-correction-20261126/original-original-selected.png) · [返回合成图](../../../../reports/fwxc-801-correction-20261126/original-returned-to-composed.png) · [版本审计](../../../../reports/fwxc-801-correction-20261126/original-history-result.json)
- 扩散二。[上一张保存图](../../../../reports/fwxc-801-correction-20261126/spread2-previous-selected.png) · [登记原图](../../../../reports/fwxc-801-correction-20261126/spread2-original-selected.png) · [返回合成图](../../../../reports/fwxc-801-correction-20261126/spread2-returned-to-composed.png) · [版本审计](../../../../reports/fwxc-801-correction-20261126/spread2-history-result.json)
