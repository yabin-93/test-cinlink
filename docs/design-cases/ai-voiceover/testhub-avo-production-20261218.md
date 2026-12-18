# 首页 AI 配音 · 云效测试计划同步记录

2026-12-18 已将 AVO-001～064 加入[重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=20309d20e0785d2b8c6b928d6c)的「首页模块卡片 → AI 配音」。[云效用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=20309d20e0785d2b8c6b928d6c) · [本地用例](cases.md) · [复测报告](results-avo-seven-production-20261218-1356.md) · [最新执行状态](execution-status-avo-seven-production-20261218-1356.json)

本次新增 64 条，已按编号回读核对标题、优先级、类型、前置条件、步骤、预期和计划状态。通过 46 条，未通过 17 条，暂缓 1 条。AVO-052 需要能单独中断上传的隔离环境，保留本地阻塞结论。

## 缺陷关联

已在计划内回读确认 13 条用例与 4 个已有缺陷的关联。未新建缺陷，也未修改原单状态。

| 用例 | 缺陷 | 关联依据 |
|---|---|---|
| 028、029、031、033～037、051、058 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) | 回复称已交付音频，追问或刷新后仍无播放或下载入口。 |
| 016 | [FWXC-1125](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bb549437b6cbd7236c0d30d731) | 朗读长稿时漏读段号。 |
| 057 | [FWXC-1126](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2b499e64007b89ad457946ef64) | 更换旁白后“末班车”发音异常。 |
| 055 | [FWXC-1116](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b861a8a8195286f8769559be0) | 同类现象关联。预览正常，下载的 MP4 实为 11,135 字节的 HTML。原单为降噪场景，尚未确认根因相同。 |

028、029、031 的部分组合还提示“压缩后上下文仍超预算”。FWXC-1131 记录的是匹配字幕样式，未将其绑定到 AI 配音。

061～064 分别涉及示例覆盖文稿、视频不能单独移除、中英文混用和「即时(可选)」标签。此前已反馈，核对 cinlink-WEB 全部状态的 946 条缺陷后仍未确认原单编号，保留未通过，待补关联。[原始缺陷记录及证据](defects-avo-production-20261218.md)

## 用例与计划状态

| 用例 | 云效编号 | 标题 | 状态 | 关联缺陷 |
|---|---|---|---|---|
| [AVO-001](cases.md#avo-001) | WLAX-1954 | 打开首页 AI 配音卡片 | 通过 | — |
| [AVO-002](cases.md#avo-002) | WLAX-1957 | 空文稿到可生成再清空 | 通过 | — |
| [AVO-003](cases.md#avo-003) | WLAX-1958 | 核对默认设置和选项互斥 | 通过 | — |
| [AVO-004](cases.md#avo-004) | WLAX-1959 | 折叠设置保留当前输入 | 通过 | — |
| [AVO-005](cases.md#avo-005) | WLAX-1960 | 关闭重开恢复默认 | 通过 | — |
| [AVO-006](cases.md#avo-006) | WLAX-1961 | 演示视频与当前输入相互独立 | 通过 | — |
| [AVO-007](cases.md#avo-007) | WLAX-1962 | 小窗口和键盘操作 | 通过 | — |
| [AVO-008](cases.md#avo-008) | WLAX-1963 | 空稿使用示例 | 通过 | — |
| [AVO-009](cases.md#avo-009) | WLAX-1964 | 仅空白或仅填提示词 | 通过 | — |
| [AVO-010](cases.md#avo-010) | WLAX-1965 | 音色必填与恢复 | 通过 | — |
| [AVO-011](cases.md#avo-011) | WLAX-1966 | 粘贴换行和特殊字符计数 | 通过 | — |
| [AVO-012](cases.md#avo-012) | WLAX-1967 | 仅附视频不能代替文稿 | 通过 | — |
| [AVO-013](cases.md#avo-013) | WLAX-1968 | 带首尾空白的多段文稿 | 通过 | — |
| [AVO-014](cases.md#avo-014) | WLAX-1969 | 数字、单位和时间 | 通过 | — |
| [AVO-015](cases.md#avo-015) | WLAX-1970 | 重复句与相近词顺序 | 通过 | — |
| [AVO-016](cases.md#avo-016) | WLAX-1955 | 长文稿的完整性与反馈 | 未通过 | [FWXC-1125](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bb549437b6cbd7236c0d30d731) |
| [AVO-017](cases.md#avo-017) | WLAX-1971 | 选择视频后保留文稿与音色 | 通过 | — |
| [AVO-018](cases.md#avo-018) | WLAX-1972 | 重复选择与单文件替换 | 通过 | — |
| [AVO-019](cases.md#avo-019) | WLAX-1973 | 取消文件选择 | 通过 | — |
| [AVO-020](cases.md#avo-020) | WLAX-1974 | 非视频首次选入与恢复 | 通过 | — |
| [AVO-021](cases.md#avo-021) | WLAX-1975 | 错误替换不能误用旧视频 | 通过 | — |
| [AVO-022](cases.md#avo-022) | WLAX-1976 | 中文和空格文件名 | 通过 | — |
| [AVO-023](cases.md#avo-023) | WLAX-1977 | MOV 与 WebM 解码兼容 | 通过 | — |
| [AVO-024](cases.md#avo-024) | WLAX-1978 | 没有视频流的 MP4 | 通过 | — |
| [AVO-025](cases.md#avo-025) | WLAX-1979 | 零字节视频 | 通过 | — |
| [AVO-026](cases.md#avo-026) | WLAX-1980 | 最后一次选择决定交付 | 通过 | — |
| [AVO-027](cases.md#avo-027) | WLAX-1981 | 默认设置生成纯旁白 | 通过 | — |
| [AVO-028](cases.md#avo-028) | WLAX-1982 | 文稿与提示词分离 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-029](cases.md#avo-029) | WLAX-1983 | 四种音色对照 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-030](cases.md#avo-030) | WLAX-1984 | 四档语速对照 | 通过 | — |
| [AVO-031](cases.md#avo-031) | WLAX-1985 | 五种语气对照 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-032](cases.md#avo-032) | WLAX-1986 | 中英文自动识别 | 通过 | — |
| [AVO-033](cases.md#avo-033) | WLAX-1987 | 手选普通话和英语 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-034](cases.md#avo-034) | WLAX-1988 | 手选法德日西四种语言 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-035](cases.md#avo-035) | WLAX-1989 | 中英混排与缩写 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-036](cases.md#avo-036) | WLAX-1990 | 手选语言与文稿不一致 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-037](cases.md#avo-037) | WLAX-1991 | 语气与提示词冲突 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-038](cases.md#avo-038) | WLAX-1992 | 无音轨视频添加旁白 | 通过 | — |
| [AVO-039](cases.md#avo-039) | WLAX-1993 | 原有英文人声与中文旁白 | 通过 | — |
| [AVO-040](cases.md#avo-040) | WLAX-1994 | 仅背景音乐的视频 | 通过 | — |
| [AVO-041](cases.md#avo-041) | WLAX-1995 | 原人声和音乐同时存在 | 通过 | — |
| [AVO-042](cases.md#avo-042) | WLAX-1996 | 竖屏画面及原有黑边 | 通过 | — |
| [AVO-043](cases.md#avo-043) | WLAX-1997 | 旁白明显短于视频 | 通过 | — |
| [AVO-044](cases.md#avo-044) | WLAX-1998 | 旁白和原片接近等长 | 通过 | — |
| [AVO-045](cases.md#avo-045) | WLAX-1999 | 旁白明显长于视频 | 通过 | — |
| [AVO-046](cases.md#avo-046) | WLAX-2000 | 视频中指定旁白起点 | 通过 | — |
| [AVO-047](cases.md#avo-047) | WLAX-2001 | 长视频中旁白连续性 | 通过 | — |
| [AVO-048](cases.md#avo-048) | WLAX-2002 | 单次提交与重复处理 | 通过 | — |
| [AVO-049](cases.md#avo-049) | WLAX-2003 | 仅返回方案时确认执行 | 通过 | — |
| [AVO-050](cases.md#avo-050) | WLAX-2004 | 处理中刷新恢复 | 通过 | — |
| [AVO-051](cases.md#avo-051) | WLAX-2005 | 停止后发起不同任务 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-052](cases.md#avo-052) | WLAX-1956 | 上传中断与恢复 | 暂缓 | — |
| [AVO-053](cases.md#avo-053) | WLAX-2006 | 额度不足提示 | 通过 | — |
| [AVO-054](cases.md#avo-054) | WLAX-2007 | 结果页播放与定位 | 通过 | — |
| [AVO-055](cases.md#avo-055) | WLAX-2008 | 下载与预览的一致性 | 未通过 | [FWXC-1116](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4b861a8a8195286f8769559be0) |
| [AVO-056](cases.md#avo-056) | WLAX-2009 | 进入编辑器再重开 | 通过 | — |
| [AVO-057](cases.md#avo-057) | WLAX-2010 | 同一会话只换文稿 | 未通过 | [FWXC-1126](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2b499e64007b89ad457946ef64) |
| [AVO-058](cases.md#avo-058) | WLAX-2011 | 同一会话只换音色 | 未通过 | [FWXC-1124](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=00354e549620e54bef7defa385) |
| [AVO-059](cases.md#avo-059) | WLAX-2012 | 同一会话只换语速 | 通过 | — |
| [AVO-060](cases.md#avo-060) | WLAX-2013 | 两个独立会话互不串用 | 通过 | — |
| [AVO-061](cases.md#avo-061) | WLAX-2014 | 示例覆盖自定义文稿 | 未通过 | 待确认编号 |
| [AVO-062](cases.md#avo-062) | WLAX-2015 | 移除视频后恢复纯配音 | 未通过 | 待确认编号 |
| [AVO-063](cases.md#avo-063) | WLAX-2016 | 中文界面中英文混用 | 未通过 | 待确认编号 |
| [AVO-064](cases.md#avo-064) | WLAX-2017 | 提示词标签语义 | 未通过 | 待确认编号 |
