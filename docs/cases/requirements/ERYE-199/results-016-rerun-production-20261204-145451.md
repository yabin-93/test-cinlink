# ERYE199-016 真实子序列创建及进入/返回生产复测

2026-12-04 · CinLink 生产环境 · **不适用**

生产环境仍未提供创建可编辑子序列及父序列引用的入口，应用明确提示当前版本不支持。确认保留原工程后，视频、内嵌原声、两条字幕和未选中的图片均保持，父实例回放、进入子序列和返回步骤未执行。

## 前置与操作

1. 新建项目与会话，通过选择媒体创建视频工程。视频及内嵌原声 0～10 秒，导入字幕 A（1～3 秒）、B（6～8 秒）及普通图片（0～5 秒）。
2. 选中视频及其内嵌原声和两条字幕，保留图片未选中。检查工程列表、时间轴工具和片段右键。
3. 请求将选区创建为可进入编辑的子序列，并以引用方式放回当前父序列。核对应用反馈和父工程的轨道与片段。

[多轨基线](../../../../reports/erye199-016-rerun-production-20261204-145451/016/baseline.png) · [选区与未选图片](../../../../reports/erye199-016-rerun-production-20261204-145451/016/selected.png) · [片段右键](../../../../reports/erye199-016-rerun-production-20261204-145451/016/clip-context.png) · [工程选择入口](../../../../reports/erye199-016-rerun-production-20261204-145451/016/project-options.png) · [创建子序列请求](../../../../reports/erye199-016-rerun-production-20261204-145451/016/request.png) · [应用响应](../../../../reports/erye199-016-rerun-production-20261204-145451/016/agent-observed.png) · [处理结果与父工程](../../../../reports/erye199-016-rerun-production-20261204-145451/016/agent-confirmed.png) · [可见操作与选区](../../../../reports/erye199-016-rerun-production-20261204-145451/016/visible-entries.json) · [复测记录](../../../../reports/erye199-016-rerun-production-20261204-145451/016/outcome.json)

[生产会话](https://app.cinlink.ai/c/edbfd156-8db1-43be-842f-f04c810a47e6) · [现行用例](cases.md#erye199-016) · [历史缺陷 FWXC-509](https://devops.aliyun.com/projex/bug/FWXC-509)

当前 141 条用例为 78 通过、29 失败、12 阻塞、20 不适用、2 待执行。
