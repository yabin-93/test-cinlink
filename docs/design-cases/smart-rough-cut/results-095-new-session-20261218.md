# AI 粗剪 RCUT-095 新会话复测

2026-12-18 11:45（北京时间） · 生产环境 · [本次会话](https://app.cinlink.ai/c/aaa65d8a-c2e1-4fde-aaed-1ddf7cd49374) · [原用例](cases.md#rcut-095) · [测量记录](execution-status-095-new-session-20261218.json)

**本次通过，成片 10/10。** 首次打开、刷新重开、再次导出后三轮均正常，18 次定位全部通过。5.25 秒和 9.75 秒处显示不同画面，未出现上次的预览加载错误或停帧。[FWXC-1111](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e4d63596bd2e63fc6b163fd4f9) 在此会话中未复现。上一轮曾出现首次打开报错、重开恢复的情况，本次结果仅代表本会话。11:46 已在[云效计划「重构-2:112-1」](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe)将 RCUT-095 从未通过改为通过，FWXC-1111 从待确认改为已关闭。回读确认关联保留，其他 99 条未变，AI 粗剪共 100 条全部通过。[同步回执](../../../reports/testhub-rcut-095-retest-20261218/verified.json)

## 预览复核

每轮依次选择 0.25、4.75、5.25、9.75、10.25、14.75 秒。先核对时间轴播放头，再读取可见预览的源时间、媒体就绪状态及异常信息。将两个重点位置的预览截图与 F3 相应源帧比对，避免仅凭时间码判断。

| 轮次 | 5.25 秒对应源时间 | 9.75 秒对应源时间 | 定位通过数 | 预览 |
|---|---|---|---|---|
| 首次打开 | [10.25 秒](../../../reports/rcut-095-retest-20261218-1136/095-point2-timeline.png) | [14.75 秒](../../../reports/rcut-095-retest-20261218-1136/095-point3-timeline.png) | [6/6](../../../reports/rcut-095-retest-20261218-1136/095-points.json) | [正常](../../../reports/rcut-095-retest-20261218-1136/095-comparison.json) |
| 刷新重开 | [10.25 秒](../../../reports/rcut-095-retest-20261218-1136/095-reload-point2-timeline.png) | [14.75 秒](../../../reports/rcut-095-retest-20261218-1136/095-reload-point3-timeline.png) | [6/6](../../../reports/rcut-095-retest-20261218-1136/095-reload-points.json) | [正常](../../../reports/rcut-095-retest-20261218-1136/095-reload-comparison.json) |
| 再次导出后 | [10.25 秒](../../../reports/rcut-095-retest-20261218-1136/095-post-point2-timeline.png) | [14.75 秒](../../../reports/rcut-095-retest-20261218-1136/095-post-point3-timeline.png) | [6/6](../../../reports/rcut-095-retest-20261218-1136/095-post-points.json) | [正常](../../../reports/rcut-095-retest-20261218-1136/095-post-comparison.json) |

两个重点位置三轮均显示静音片段，可见视频的 readyState 均为 4，未出现加载失败或要求重新加载的提示。9.75 秒处画面已推进至源片 14.75 秒。[上一轮复现记录](results-retest-six-production-20261218.md)

## 成片与编辑器

[创建参数](../../../reports/rcut-095-retest-20261218-1136/095-form.png) · [成片](../../../reports/rcut-095-retest-20261218-1136/095.mp4) · [抽帧](../../../reports/rcut-095-retest-20261218-1136/095-frames.jpg) · [时间轴](../../../reports/rcut-095-retest-20261218-1136/095-timeline.png) · [重开时间轴](../../../reports/rcut-095-retest-20261218-1136/095-reload-timeline.png) · [重导 MP4](../../../reports/rcut-095-retest-20261218-1136/095-re.mp4)

- **脚本与参数 4/4**　按 F1、F2、F3 顺序上传，原提示词提交一次。三段均使用源片 10～15 秒，依次为 F2 人声、F3 无音轨、F1 配乐。等比保留完整画面。
- **画面与剪辑 3/3**　首版及重导均为 1080×1920、30 fps，视频恰好 15 秒、450 帧。5 秒和 10 秒硬切，无黑帧。轨道连续，每段 5 秒。三轮 12 张缩略图均加载完成，首尾有波形，中间无波形，工程已同步。
- **声音与同步 3/3**　完整听审并逐秒与原声比对，人声和配乐相关系数均不低于 0.9997，测得时移 0 毫秒。5～10 秒有效静音，均方根电平约 −92.9 dBFS，未听到串音或额外配乐。音频尾部延至约 15.04 秒，最后一帧结束及时间轴均为 15 秒。

[首版解码](../../../reports/rcut-095-retest-20261218-1136/095-analysis.json) · [音频核验](../../../reports/rcut-095-retest-20261218-1136/095-sound.json) · [重导解码](../../../reports/rcut-095-retest-20261218-1136/095-re-analysis.json)
