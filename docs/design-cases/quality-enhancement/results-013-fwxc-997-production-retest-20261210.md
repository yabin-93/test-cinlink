# FWXC-997 · QENH-013 生产复测

**未通过，原问题复现。** 2026-12-10 11:05:43（北京时间），使用 Ego Browser 新建非项目会话。 [云效缺陷 FWXC-997](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=50cfd6f3424910d505f183260e) · [用例 WLAX-1223](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/af7534e1ee04e4975e10ade313) · [生产会话](https://app.cinlink.ai/c/6ead9771-7a8f-4d08-abfe-31fd85a2f955) · [结构化结果](execution-status-013-fwxc-997-production-retest-20261210.json)

在非项目空白会话从画质增强卡片选入原始 备注.txt，文件完整读取 16 字节，表单仍保留并允许提交。会话识别为备注并要求另传视频或提供素材库视频名称，未指出 TXT 格式不支持，没有成品。

实际提示为「目前收到的附件是备注文件，内容要求保留原声。请上传需要增强画质的视频，或告知素材库中的视频名称。」预期行为是拦截非媒体文件，或明确说明格式限制并提示更换。

本轮通过自动化文件选择器将原扩展名 TXT 传给页面，覆盖表单收到文件后的校验与会话反馈。

[013-new-chat.png](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-new-chat.png) · [013-form.png](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-form.png) · [013-preflight.json](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-preflight.json) · [013-submitted.png](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-submitted.png) · [013-terminal.png](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-terminal.png) · [013-terminal.txt](../../../reports/fwxc-997-qenh-013-production-retest-20261210/013-terminal.txt)
