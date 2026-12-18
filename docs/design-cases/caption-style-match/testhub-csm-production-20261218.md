# 匹配字幕样式 · 云效测试计划同步记录

2026 年 12 月 18 日已同步至[重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=fc17cad86ce46ca77f0122c9dc)的「首页模块卡片 → 匹配字幕样式」。[用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=fc17cad86ce46ca77f0122c9dc) · [本地用例](cases.md) · [生产执行报告](results-csm-production-20261217-1655.md)

共 66 条，通过 17 条，未通过 43 条，暂缓 6 条。逐条核对了编号、标题、优先级、类型、前置条件、操作步骤、预期结果和计划状态。素材代号在对应的云效用例中说明。

本地阻塞在云效记为暂缓。058 未能操作停止，059 缺少余额不足的专用账号，061、062、064、066 缺少符合前置要求的成片。055～057 按各自的请求受理、状态恢复和中断提示判定通过。

2026-12-18 生产复测 CSM-058、061、062、064、066。5 条均因上下文超预算未获成片，058 另未能操作停止。059 未重跑，保留暂缓。云效已回读，合计 17 通过、43 未通过、6 暂缓。[复测记录](results-csm-retest-production-20261218-1420.md) · [最新状态](execution-status-csm-production-20261218-1420.json)

<a id="csm-defects"></a>
## 缺陷关联

2026-12-18 已在计划内逐条回读。42 条未通过、5 条暂缓用例共关联 4 个缺陷，合计 48 个关联。只有 CSM-058 同时关联两项，执行状态和缺陷状态均保持原值。

- [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) 关联 CSM-011～013。按首页多项工具的共同拖放现象关联，文件落入首页输入框，弹窗上传区仍为空。该单原始入口为「长视频转短视频」，云效状态为已修复，匹配字幕样式仍需独立复测。
- [FWXC-1130](https://devops.aliyun.com/projex/bug/FWXC-1130) 关联 CSM-025，涉及描边缺失、左边距和字号不稳定。
- [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) 关联 38 条原始失败用例及 5 条复测时同样出现上下文超预算的暂缓用例。后者为 CSM-058、061、062、064、066，尚未完成后续操作。
- [FWXC-1135](https://devops.aliyun.com/projex/bug/FWXC-1135) 关联 CSM-058，任务执行时缺少停止入口。

CSM-015 的同名视频任务仅有已导出的文字回复，重开仍无结果卡，未找到可确认的对应缺陷。CSM-059 缺少余额不足的测试账号。以上两条和 17 条通过用例未绑定。

| 本地编号 | 云效编号 | 标题 | 优先级 | 计划状态 | 关联缺陷 |
|---|---|---|---|---|---|
| [CSM-001](cases.md#csm-001) | WLAX-1888 | 打开正确的首页工具 | P0 | 通过 | — |
| [CSM-002](cases.md#csm-002) | WLAX-1889 | 首次打开的默认配置 | P0 | 通过 | — |
| [CSM-003](cases.md#csm-003) | WLAX-1890 | 演示与待处理文件隔离 | P2 | 通过 | — |
| [CSM-004](cases.md#csm-004) | WLAX-1891 | 语言单选和折叠保持 | P1 | 通过 | — |
| [CSM-005](cases.md#csm-005) | WLAX-1892 | 关闭或取消后重新打开 | P1 | 通过 | — |
| [CSM-006](cases.md#csm-006) | WLAX-1893 | 窄窗口键盘操作 | P2 | 通过 | — |
| [CSM-007](cases.md#csm-007) | WLAX-1894 | 先选参考再选原片 | P0 | 通过 | — |
| [CSM-008](cases.md#csm-008) | WLAX-1895 | 替换并移除参考 | P1 | 通过 | — |
| [CSM-009](cases.md#csm-009) | WLAX-1896 | 替换并移除原片 | P1 | 通过 | — |
| [CSM-010](cases.md#csm-010) | WLAX-1897 | 取消文件选择 | P1 | 通过 | — |
| [CSM-011](cases.md#csm-011) | WLAX-1898 | 向原片区拖放视频 | P1 | 未通过 | [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) |
| [CSM-012](cases.md#csm-012) | WLAX-1899 | 向参考区拖放视频 | P1 | 未通过 | [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) |
| [CSM-013](cases.md#csm-013) | WLAX-1900 | 向单文件区同时拖入两条视频 | P1 | 未通过 | [FWXC-1091](https://devops.aliyun.com/projex/bug/FWXC-1091) |
| [CSM-014](cases.md#csm-014) | WLAX-1901 | 中文、空格与符号文件名 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-015](cases.md#csm-015) | WLAX-1902 | 不同目录的同名文件 | P0 | 未通过 | — |
| [CSM-016](cases.md#csm-016) | WLAX-1903 | 同一文件同时用作两种角色 | P1 | 通过 | — |
| [CSM-017](cases.md#csm-017) | WLAX-1904 | 两区均空时的引导 | P1 | 通过 | — |
| [CSM-018](cases.md#csm-018) | WLAX-1905 | 只有参考视频 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-019](cases.md#csm-019) | WLAX-1906 | 移除参考后只剩原片 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-020](cases.md#csm-020) | WLAX-1907 | 原片区拒绝非视频 | P1 | 通过 | — |
| [CSM-021](cases.md#csm-021) | WLAX-1908 | 参考区拒绝静态图和字幕文件 | P1 | 通过 | — |
| [CSM-022](cases.md#csm-022) | WLAX-1909 | 仅含音轨的 MP4 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-023](cases.md#csm-023) | WLAX-1910 | 空文件和损坏的参考 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-024](cases.md#csm-024) | WLAX-1911 | MOV 和 WebM 作为原片 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-025](cases.md#csm-025) | WLAX-1912 | 默认设置完成一次匹配 | P0 | 未通过 | [FWXC-1130](https://devops.aliyun.com/projex/bug/FWXC-1130) |
| [CSM-026](cases.md#csm-026) | WLAX-1913 | 只改变字幕颜色 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-027](cases.md#csm-027) | WLAX-1914 | 只改变字幕位置 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-028](cases.md#csm-028) | WLAX-1915 | 只改变字体与字重 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-029](cases.md#csm-029) | WLAX-1916 | 普通短语与橙底强调交替 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-030](cases.md#csm-030) | WLAX-1917 | 整句与逐词出场的节奏 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-031](cases.md#csm-031) | WLAX-1918 | 参考时间码与原声不同 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-032](cases.md#csm-032) | WLAX-1919 | 两条有字幕视频交换角色 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-033](cases.md#csm-033) | WLAX-1920 | 提交时只采用最后一次选择 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-034](cases.md#csm-034) | WLAX-1921 | 参考前段无字幕 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-035](cases.md#csm-035) | WLAX-1922 | 同一参考含两种位置 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-036](cases.md#csm-036) | WLAX-1923 | 参考没有任何字幕 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-037](cases.md#csm-037) | WLAX-1924 | 参考只有固定水印 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-038](cases.md#csm-038) | WLAX-1925 | 自动检测以原片语音为准 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-039](cases.md#csm-039) | WLAX-1926 | 手动指定中文与中文字体显示 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-040](cases.md#csm-040) | WLAX-1927 | 所选语言与原声不同 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-041](cases.md#csm-041) | WLAX-1928 | 先选语言再换原片 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-042](cases.md#csm-042) | WLAX-1929 | 清空可选提示词 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-043](cases.md#csm-043) | WLAX-1930 | 只有空格和换行 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-044](cases.md#csm-044) | WLAX-1931 | 明确要求保留原声与台词 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-045](cases.md#csm-045) | WLAX-1932 | 中英文多行提示词 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-046](cases.md#csm-046) | WLAX-1933 | 文字要求与参考颜色冲突 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-047](cases.md#csm-047) | WLAX-1934 | 原片已有烧录字幕 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-048](cases.md#csm-048) | WLAX-1935 | 没有音轨的原片 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-049](cases.md#csm-049) | WLAX-1936 | 只有背景音乐的原片 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-050](cases.md#csm-050) | WLAX-1937 | 竖屏原片使用横屏参考 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-051](cases.md#csm-051) | WLAX-1938 | 竖屏中文参考用于横屏英文原片 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-052](cases.md#csm-052) | WLAX-1939 | 长句、标点及多行可读性 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-053](cases.md#csm-053) | WLAX-1940 | 长口播首尾同步与原声连续 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-054](cases.md#csm-054) | WLAX-1941 | 多镜头切换中的字幕连续性 | P1 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-055](cases.md#csm-055) | WLAX-1942 | 单次提交只受理一次 | P0 | 通过 | — |
| [CSM-056](cases.md#csm-056) | WLAX-1943 | 处理中刷新保留任务 | P1 | 通过 | — |
| [CSM-057](cases.md#csm-057) | WLAX-1944 | 上传中断后的原消息恢复 | P1 | 通过 | — |
| [CSM-058](cases.md#csm-058) | WLAX-1945 | 停止后重新处理另一组视频 | P1 | 暂缓 | [FWXC-1135](https://devops.aliyun.com/projex/bug/FWXC-1135)、[FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-059](cases.md#csm-059) | WLAX-1946 | 额度不足的提示与返回 | P1 | 暂缓 | — |
| [CSM-060](cases.md#csm-060) | WLAX-1947 | 仅给方案时继续确认导出 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-061](cases.md#csm-061) | WLAX-1948 | 下载与在线预览一致 | P1 | 暂缓 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-062](cases.md#csm-062) | WLAX-1949 | 从交付卡进入编辑器并重开 | P1 | 暂缓 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-063](cases.md#csm-063) | WLAX-1950 | 原会话换参考且保留最初原片 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-064](cases.md#csm-064) | WLAX-1951 | 原会话只换原片 | P0 | 暂缓 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-065](cases.md#csm-065) | WLAX-1952 | 两个独立会话不串素材和语言 | P0 | 未通过 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
| [CSM-066](cases.md#csm-066) | WLAX-1953 | 从最近会话找回已交付结果 | P1 | 暂缓 | [FWXC-1131](https://devops.aliyun.com/projex/bug/FWXC-1131) |
