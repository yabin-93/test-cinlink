# RCUT-095 编辑器定位到静音段末尾后预览仍停在段首

2026-12-18 已提交 [FWXC-1111](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e4d63596bd2e63fc6b163fd4f9)。云效回读状态为「🤔AI提缺陷」，负责人陈圣融，迭代「12/16-11：40」。[原用例](../design-cases/smart-rough-cut/cases.md#rcut-095) · [生产会话](https://app.cinlink.ai/c/8c357f19-2fd1-4ded-8b2e-f5188b210c79) · [测试报告](../design-cases/smart-rough-cut/results-055-100-production-20261217.md)

2026-12-17 在同一生产工程检查两轮。第二段从源片 10 秒开始，在时间轴上占第 5～10 秒。播放头从 5.25 秒移到 9.75 秒时，预览源时间仍为 10.25 秒，预期 14.75 秒。复查出现「操作无法完成。」「重新加载媒体」。首版及重开导出的 MP4 音画正确，成片评分 10/10。环境负载对复现的影响尚未排除。

## 证据核验

- [原始报错截图](../../reports/rcut-095-defect-20261218/RCUT-095-PROD-20261218-editor.png) 已嵌入云效正文，截图显示报错及三段轨道。
- [两轮定位记录](../../reports/rcut-095-defect-20261218/RCUT-095-PROD-20261218-seek.json) 含 12 次采样，记录时间轴位置、期望及实际源时间和媒体就绪状态。
- [提交回执](../../reports/rcut-095-defect-20261218/sync.json) 已核对工作项、正文图片和两个附件。

同批 RCUT-062、063、064 据用户确认已有缺陷，未重复提交。RCUT-089 据用户确认不属于缺陷，保留原测量值，不列入缺陷跟进。
