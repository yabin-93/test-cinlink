# ERYE210-015 禁用提示验收口径调整

2026-12-01，用户明确确认：“015 这个不算失败，提示可以不需要。”

015 保留原编号和 P0 优先级，调整为 `v4-split-disable-without-hint-20261201`。未选中片段时只验收分割按钮禁用、不默认分割全片；选中后约 12 秒分割、原片来源、20 秒总长保持和一次撤销恢复继续验收。取消提示文字、悬停解释及其他禁用原因说明的要求。默认自动化同步移除提示断言。

## 既有证据复核

复核使用 2026-11-30 生产 Chrome 批次 `prod-latest-20261130-04` 的原始执行，本次没有启动浏览器、重新执行用例或创建新工程。

| 验收点 | 原实测依据 | 复核结论 |
|---|---|---|
| 未选中时禁用 | `no-selection.disabled=true`；未选中片段，按钮禁用 | 符合 |
| 选中后分割 | `valid-selection-split`，实际约 12.03 秒，分为原片连续两段 | 符合 |
| 总长保持 | 两段源范围为 0～12.033333 秒、12.033333～20 秒，总长 20 秒 | 符合 |
| 一次撤销恢复 | `undo-restored.restored=true`，音视频回到分割前基线 | 符合 |
| 禁用原因提示 | 原执行唯一失败断言为“缺选区应明确提示先选择片段” | 用户已取消此要求，不再判失败 |

按新口径将 015 复核为 **Passed**，属于验收范围调整后的证据重评，不表示本日新增执行或产品修复。原始 Failed、运行日志、截图和复核前状态均保留。

当前 56 条为 **52 Passed / 0 Failed / 4 Blocked / 0 Not Applicable / 0 Not Run**，其他 55 条状态不变；011、017、052、056 的阻塞保持。

- [复核前状态快照](execution-history-before-015-review-20261201.json)
- [015 原始禁用现场](evidence-latest-production-20261130/015/015-no-selection-guidance.png)
- [015 原始分割现场](evidence-latest-production-20261130/015/015-selected-split-completed.png)
- [015 原始撤销现场](evidence-latest-production-20261130/015/015-undo-restored.png)
- [当前结果](results-latest-production-20261130.md#erye210-015)

既有云效缺陷关联及历史状态保留，本次只更新本地定义、自动化和结果记录。
