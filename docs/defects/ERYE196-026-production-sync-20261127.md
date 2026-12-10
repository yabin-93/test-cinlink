# ERYE196-026 配音后移撤销缺陷

2026-11-27 已在云效 cinlink-WEB 新建 [FWXC-823](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5e5a027b6af22103c484451b87)，回读状态为「🤔AI提缺陷」。标题含现行用例编号，已核对正文及 2 张嵌入截图。

目标配音后移 500 毫秒已成功保存，刷新后位置为 4.50～6.50 秒。对话撤销未完成，再次刷新后仍处于该位置，对应字幕保持 4～6 秒。

FWXC-690 的失败点是首次移动未生效。本次缺陷发生在移动已生效之后的撤销步骤，单独登记。

[原执行报告](../cases/requirements/ERYE-196/results-tp-024-027-chrome-prod-20261127.md#erye196-026) · [测试会话](https://app.cinlink.ai/c/e3b2baf3-176f-421e-967c-9b10b3981546)
