# 匹配字幕样式 · 5 条暂缓用例复测

2026-12-18，CinLink 生产环境。复测 5 条，5 条仍阻塞。CSM-059 缺少余额不足的专用账号，按要求未执行，继续暂缓。全量 66 条中 17 条通过、43 条未通过、6 条暂缓。

[本地用例](cases.md) · [最新状态](execution-status-csm-production-20261218-1420.json) · [上次报告](results-csm-production-20261217-1655.md) · [云效测试计划](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=fc17cad86ce46ca77f0122c9dc)

从首页「匹配字幕样式」分别提交，语言保持自动识别，使用默认提示词「匹配参考字幕的字体、位置与出场节奏，让字幕风格统一。」未遇到需补充信息的追问。

首次提交均提示「任务启动失败，请重试。」从全部会话找到 5 条记录。058 在原会话点击「核对并重试原消息」，其余 4 条加载后只有标题，消息区为空，分别重新开卡提交。下表记录恢复后的会话及页面显示的处理用时，不计首次提交等待时间。

6 次处理均显示「压缩后上下文仍超预算，已停止重复压缩；原始记录和摘要已保留」，与 [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) 的提示一致。按用例目标判定，任务启动与生成异常阻塞了后续操作，尚无法判定下载、编辑器、换片或历史播放是否异常。

CSM-058（WLAX-1945）执行时缺少停止入口，已单独提交 [FWXC-1135](https://devops.aliyun.com/projex/bug/FWXC-1135)。已核对云效正文和 2 张嵌入截图，分别记录[进入执行阶段](../../../reports/csm-retest-20261218-1420/yunxiao-CSM-058/CSM-058-running2.png)和[提取字幕样式](../../../reports/csm-retest-20261218-1420/yunxiao-CSM-058/CSM-058-extract.png)时的按钮状态。停止后的行为仍未验证，计划保持暂缓。

| 用例 | 云效编号 | 原片与参考片 | 处理用时 | 未完成的验证 | 证据 |
|---|---|---|---|---|---|
| CSM-058 | WLAX-1945 | 7MB + R1、9s + R3 | [5分钟 17秒](https://app.cinlink.ai/c/16fce166-5211-4ef9-b524-7ed1fb74e88d) · [3分钟 50秒](https://app.cinlink.ai/c/4ee954da-c01f-4ba3-9ee0-83e5b0561fa3) | 首组转写和提取参考样式时只见禁用的发送按钮，未能点击停止。两次重开均与各自素材相符，无法核验停止反馈及停止后成片归属。 | [启动提示](../../../reports/csm-retest-20261218-1420/058-startup-failure.png) · [终态1](../../../reports/csm-retest-20261218-1420/058-first-final.png) · [终态2](../../../reports/csm-retest-20261218-1420/058b-final.png) · [执行时按钮](../../../reports/csm-retest-20261218-1420/058-extract.png) |
| CSM-061 | WLAX-1948 | 9s + R2 | [7分钟 7秒](https://app.cinlink.ai/c/1bff02c3-4399-418b-923d-4be74be4ab30) | 未生成可下载成片，无法在 1、4.5、8 秒及片尾对比在线预览与下载文件。 | [启动提示](../../../reports/csm-retest-20261218-1420/061-startup-failure.png) · [终态](../../../reports/csm-retest-20261218-1420/061-final.png) · [原会话](../../../reports/csm-retest-20261218-1420/061-empty.png) |
| CSM-062 | WLAX-1949 | 9s + R3 | [4分钟 35秒](https://app.cinlink.ai/c/a64a1696-33a3-428d-bc82-93854e2ebd1a) | 未交付顶部白字视频，缺少结果卡，无法从该卡进入编辑器并刷新重开。 | [启动提示](../../../reports/csm-retest-20261218-1420/062-startup-failure.png) · [终态](../../../reports/csm-retest-20261218-1420/062-final.png) · [原会话](../../../reports/csm-retest-20261218-1420/062-empty.png) |
| CSM-064 | WLAX-1951 | 9s + R2 | [5分钟 43秒](https://app.cinlink.ai/c/22e184e5-f524-486b-879d-4e7ef6847ead) | 未交付首轮左下黄字成片，未追加 C.mp4，无法核验只换原片后的竖屏中文画面、原声和字幕样式。 | [启动提示](../../../reports/csm-retest-20261218-1420/064-startup-failure.png) · [终态](../../../reports/csm-retest-20261218-1420/064-final.png) · [原会话](../../../reports/csm-retest-20261218-1420/064-empty.png) |
| CSM-066 | WLAX-1953 | 9s + R5 | [7分钟 9秒](https://app.cinlink.ai/c/fa3698ae-84c5-4104-add6-b8a12ce4b39a) | 未交付含橙色强调的成片，无法从最近会话找回该成片并播放最后两秒。 | [启动提示](../../../reports/csm-retest-20261218-1420/066-startup-failure.png) · [终态](../../../reports/csm-retest-20261218-1420/066-final.png) · [原会话](../../../reports/csm-retest-20261218-1420/066-empty.png) |

058 重开核对使用原任务地址。[首组](../../../reports/csm-retest-20261218-1420/058-first-reopen.png) · [换片组](../../../reports/csm-retest-20261218-1420/058b-reopen.png)。两组独立提交，未完成停止动作。

云效「重构-2:112-1」已按编号及计划结果 ID 逐条回读，5 条均已是暂缓，无需重复写入。059 及其余用例未修改。核对时间 2026-12-18 15:07:57。
