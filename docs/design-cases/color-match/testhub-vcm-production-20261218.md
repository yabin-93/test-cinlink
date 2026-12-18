# 首页匹配视频色彩 · 云效计划同步记录

2026-12-18 已加入[重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a8d757c7584b9600cbec0cdca0)的「首页模块卡片 → 匹配视频色彩」。[云效用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=a8d757c7584b9600cbec0cdca0) · [本地用例](cases.md) · [执行报告](results-vcm-production-20261217-1608.md)

计划共 62 条，通过 52 条，未通过 10 条，暂缓 0 条。已逐条核对编号、标题、优先级、类型、前置条件、操作步骤、预期结果和执行状态。下表按本地编号排列，云效编号取自回读结果。

## 未通过用例

| 用例 | 计划状态 | 现象或关联缺陷 |
|---|---|---|
| 013 | 未通过 | [FWXC-1127](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d519df99b60340dbac00d3a82f) 单选参考区同时接收两图，未说明哪张生效。FWXC-1091 为原拖拽落点问题的历史关联。 |
| 014、028、030、031、032、034 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) 导出参考视频的画面和声音，原片内容丢失。 |
| 023 | 未通过 | [FWXC-1120](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2fba5f36798768f6e8acb0e1e) 补传有效参考图后导出成片全灰。 |
| 036 | 未通过 | [FWXC-1121](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3ccd87fdde8064f37890a04d15) HEIC 参考图入口与提交校验不一致。 |
| 051 | 未通过 | [FWXC-1120](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2fba5f36798768f6e8acb0e1e) 清空后重新选入有效参考图。空表单、移除原片和全部清空后按钮禁用，重新选齐后可提交。单击后弹窗关闭，重开原会话仍仅一条请求、一份 9.451 秒成片。原声匹配，但成片 283 帧均为同一灰褐色，未保留原片人物和动作。 |

12 月 18 日[拖拽复测](results-vcm-drag-production-20261218-1334.md)后 011、012 通过，013 保持未通过。62 条计划状态已核对，三条与 FWXC-1091 的关联均保留。

12 月 18 日[修订与复测](results-vcm-051-052-production-20261218-1349.md)后，051 未通过、052 通过。原双击及断网专项未执行。

## 编号对照

| 本地编号 | 云效编号 | 用例 | 优先级 | 计划状态 | 关联缺陷 |
|---|---|---|---|---|---|
| [VCM-001](cases.md#vcm-001) | WLAX-1826 | 打开同名工具 | P0 | 通过 | — |
| [VCM-002](cases.md#vcm-002) | WLAX-1829 | 确认初始配置 | P0 | 通过 | — |
| [VCM-003](cases.md#vcm-003) | WLAX-1830 | 演示播放与素材隔离 | P2 | 通过 | — |
| [VCM-004](cases.md#vcm-004) | WLAX-1831 | 切换强度和折叠设置 | P1 | 通过 | — |
| [VCM-005](cases.md#vcm-005) | WLAX-1832 | 关闭后重开清除上次配置 | P1 | 通过 | — |
| [VCM-006](cases.md#vcm-006) | WLAX-1833 | 键盘操作与中文标签辨识 | P2 | 通过 | — |
| [VCM-007](cases.md#vcm-007) | WLAX-1834 | 先选参考图再选原片 | P0 | 通过 | — |
| [VCM-008](cases.md#vcm-008) | WLAX-1835 | 更换参考类型并移除 | P0 | 通过 | — |
| [VCM-009](cases.md#vcm-009) | WLAX-1836 | 单独更换待调视频 | P1 | 通过 | — |
| [VCM-010](cases.md#vcm-010) | WLAX-1837 | 取消重新选择 | P1 | 通过 | — |
| [VCM-011](cases.md#vcm-011) | WLAX-1827 | 拖入待调视频 | P0 | 通过 | [FWXC-1091](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=876d675b9880dc4a4a5d514c30) |
| [VCM-012](cases.md#vcm-012) | WLAX-1838 | 拖入参考图片或视频 | P0 | 通过 | [FWXC-1091](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=876d675b9880dc4a4a5d514c30) |
| [VCM-013](cases.md#vcm-013) | WLAX-1839 | 同一位置拖入多个文件 | P1 | 未通过 | [FWXC-1127](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d519df99b60340dbac00d3a82f) · 历史 [FWXC-1091](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=876d675b9880dc4a4a5d514c30) |
| [VCM-014](cases.md#vcm-014) | WLAX-1840 | 不同目录的同名文件 | P1 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-015](cases.md#vcm-015) | WLAX-1841 | 中文、空格与特殊符号 | P1 | 通过 | — |
| [VCM-016](cases.md#vcm-016) | WLAX-1842 | 更换两份文件后提交生效 | P1 | 通过 | — |
| [VCM-017](cases.md#vcm-017) | WLAX-1843 | 两个位置均为空 | P1 | 通过 | — |
| [VCM-018](cases.md#vcm-018) | WLAX-1844 | 只有参考没有原片 | P0 | 通过 | — |
| [VCM-019](cases.md#vcm-019) | WLAX-1845 | 缺失或移除了参考 | P0 | 通过 | — |
| [VCM-020](cases.md#vcm-020) | WLAX-1846 | 错误类型进入待调区 | P1 | 通过 | — |
| [VCM-021](cases.md#vcm-021) | WLAX-1847 | 参考区拒绝纯音频 | P1 | 通过 | — |
| [VCM-022](cases.md#vcm-022) | WLAX-1848 | 仅有音轨的 MP4 | P1 | 通过 | — |
| [VCM-023](cases.md#vcm-023) | WLAX-1849 | 损坏参考图的处理 | P1 | 未通过 | [FWXC-1120](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2fba5f36798768f6e8acb0e1e) |
| [VCM-024](cases.md#vcm-024) | WLAX-1850 | 零字节原片 | P2 | 通过 | — |
| [VCM-025](cases.md#vcm-025) | WLAX-1851 | 图片参考的最短完整流程 | P0 | 通过 | — |
| [VCM-026](cases.md#vcm-026) | WLAX-1852 | 同一原片对照冷暖参考 | P0 | 通过 | — |
| [VCM-027](cases.md#vcm-027) | WLAX-1853 | 视频作为参考，核对画面和原声 | P0 | 通过 | — |
| [VCM-028](cases.md#vcm-028) | WLAX-1854 | 同一对视频交换处理方向 | P0 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-029](cases.md#vcm-029) | WLAX-1855 | 竖屏原片与横屏图片 | P1 | 通过 | — |
| [VCM-030](cases.md#vcm-030) | WLAX-1856 | 横屏原片与竖屏视频参考 | P1 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-031](cases.md#vcm-031) | WLAX-1857 | 无音轨原片与有声参考 | P1 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-032](cases.md#vcm-032) | WLAX-1858 | 仅背景音乐的原片 | P1 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-033](cases.md#vcm-033) | WLAX-1859 | 同一文件同时用作两种素材 | P1 | 通过 | — |
| [VCM-034](cases.md#vcm-034) | WLAX-1860 | 参考视频包含多种色调 | P1 | 未通过 | [FWXC-1119](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=bd734c253b8cfb3641ba8f7689) |
| [VCM-035](cases.md#vcm-035) | WLAX-1861 | 透明背景参考的处理 | P1 | 通过 | — |
| [VCM-036](cases.md#vcm-036) | WLAX-1862 | 移动端图片与不同视频封装 | P1 | 未通过 | [FWXC-1121](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3ccd87fdde8064f37890a04d15) |
| [VCM-037](cases.md#vcm-037) | WLAX-1863 | Light、中、Strong 三档对照 | P0 | 通过 | — |
| [VCM-038](cases.md#vcm-038) | WLAX-1864 | 反复切换后按最终档执行 | P0 | 通过 | — |
| [VCM-039](cases.md#vcm-039) | WLAX-1865 | 清空可选提示词 | P1 | 通过 | — |
| [VCM-040](cases.md#vcm-040) | WLAX-1866 | 仅空格与换行 | P1 | 通过 | — |
| [VCM-041](cases.md#vcm-041) | WLAX-1867 | 自定义要求保留自然肤色 | P0 | 通过 | — |
| [VCM-042](cases.md#vcm-042) | WLAX-1868 | 中英文、多行及标点 | P1 | 通过 | — |
| [VCM-043](cases.md#vcm-043) | WLAX-1869 | 文字与强度选项冲突 | P1 | 通过 | — |
| [VCM-044](cases.md#vcm-044) | WLAX-1870 | 明确指定参考视频的取色区间 | P1 | 通过 | — |
| [VCM-045](cases.md#vcm-045) | WLAX-1871 | 高光和暗部细节同时保留 | P0 | 通过 | — |
| [VCM-046](cases.md#vcm-046) | WLAX-1872 | 连续运动中的色彩稳定性 | P0 | 通过 | — |
| [VCM-047](cases.md#vcm-047) | WLAX-1873 | 多镜头切换与全片覆盖 | P0 | 通过 | — |
| [VCM-048](cases.md#vcm-048) | WLAX-1874 | 长口播的原声和口型同步 | P0 | 通过 | — |
| [VCM-049](cases.md#vcm-049) | WLAX-1875 | 暗色渐变和压缩伪影 | P1 | 通过 | — |
| [VCM-050](cases.md#vcm-050) | WLAX-1876 | 单次点击与重复受理 | P0 | 通过 | — |
| [VCM-051](cases.md#vcm-051) | WLAX-1828 | 清空素材后恢复提交与防止重复受理 | P1 | 未通过 | [FWXC-1120](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f2fba5f36798768f6e8acb0e1e) |
| [VCM-052](cases.md#vcm-052) | WLAX-1877 | 提交前退出后重选素材并恢复处理 | P1 | 通过 | — |
| [VCM-053](cases.md#vcm-053) | WLAX-1878 | 处理中刷新原会话 | P1 | 通过 | — |
| [VCM-054](cases.md#vcm-054) | WLAX-1879 | 停止任务后切换素材 | P1 | 通过 | — |
| [VCM-055](cases.md#vcm-055) | WLAX-1880 | 余额不足时不误报成功 | P2 | 通过 | — |
| [VCM-056](cases.md#vcm-056) | WLAX-1881 | 先给调色方案再确认出片 | P0 | 通过 | — |
| [VCM-057](cases.md#vcm-057) | WLAX-1882 | 下载文件与页面预览一致 | P1 | 通过 | — |
| [VCM-058](cases.md#vcm-058) | WLAX-1883 | 从结果进入编辑器并重开 | P1 | 通过 | — |
| [VCM-059](cases.md#vcm-059) | WLAX-1884 | 同一会话更换参考，继续用最初原片 | P0 | 通过 | — |
| [VCM-060](cases.md#vcm-060) | WLAX-1885 | 同一会话仅改变强度 | P1 | 通过 | — |
| [VCM-061](cases.md#vcm-061) | WLAX-1886 | 两个独立会话的素材与结果隔离 | P0 | 通过 | — |
| [VCM-062](cases.md#vcm-062) | WLAX-1887 | 任务完成后从最近会话找回 | P1 | 通过 | — |
