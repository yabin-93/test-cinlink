# ERYE196-001 Chrome 生产二次复测

2026-12-01，有头 Chrome 直连 CinLink 生产环境 `app.cinlink.ai`。**未通过（Failed）**。仅修改首条原文字幕后，相邻字幕被合并，显示时间延长，重新打开同一工程后问题仍在。固定自动化为 PLAN，无独立脚本。[生产复测会话](https://app.cinlink.ai/c/8bcb8442-8d23-4332-b84a-c5d5046ec187) · [用例定义](cases.md#erye196-001)

| 步骤 | 实测结果 |
|---|---|
| 上传与提交 | 在测试项目新建会话，选择「添加字幕」，使用原文模式。上传同一 20 秒英语素材 `ERYE196-A20-30fps-marked.mp4`，上传后尚无对应编辑工程。提交一次。 |
| 产物和工程 | 任务 127 秒完成，交付可下载的英文 SRT，并打开「ERYE196-英文原文字幕」工程。SRT 有 5 段。 |
| 预览 | 工程时长 20.00 秒，原声未静音。预览跳转检查 0.50、10.00、19.50 秒，播放从 1.00 秒向前推进。本轮未做独立听审。 |
| 修改并保存 | 每条字幕字符数为 60。仅将首条改为 `Subtitle save check`，按 Tab 离开编辑框保存。时间轴由 7 条变为 6 条。 |
| 重新打开 | 在已登录 Chrome 重新打开同一会话和工程，字符数仍为 60，首两条仍显示为合并后的一条，其余 5 条文字与时码一致。 |

| 编辑器状态 | 显示内容 | 时间 |
|---|---|---|
| 修改前首条 | `Efforts to sabotage our healthcare by filing a formal request to strike` | 0.14～5.00 秒 |
| 修改前下一条 | `down the entirety of our nation's healthcare law.` | 5.00～7.68 秒 |
| 保存后及重新打开 | `Subtitle save checkdown the entirety of our nation's healthcare law.` | 0.14～7.68 秒 |

预期是首条只更新文本，保留 0.14～5.00 秒，下一条继续独立显示并保留 5.00～7.68 秒。编辑前下载的 SRT 首段原本覆盖 0.14～7.68 秒。7 条变为 6 条是编辑器在 60 字符设置下的回读结果。

**实际提示词**

> 给这段视频添加可编辑的英文原文字幕，保留完整视频和原声，返回字幕产物并打开对应的编辑工程。

[编辑前 SRT](../../../../reports/erye196-001-chrome-prod-retest-20261201-r2/original.srt) · [同日首次阻塞记录](results-001-chrome-prod-retest-20261201.md)

本例已提交云效 [FWXC-853](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e68a40f5f33c56fb4d0dbb7c6)。重开同一工程补拍的 [失败截图](../../../../reports/yunxiao/erye196-001-subtitle-merge-20261201/subtitle-after-reopen.jpg) 和改文前 SRT 均已随缺陷提交。
