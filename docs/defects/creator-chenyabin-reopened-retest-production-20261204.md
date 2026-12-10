# 陈亚宾创建的「再次打开」缺陷生产复测

2026-12-04，CinLink 生产环境，有头 ego-browser，测试账号 `yabinc18`。以北京时间 10:14 云效官方 OpenAPI 快照为准，完整读取 cinlink-WEB 项目 745 条缺陷，命中 5 条。历史会话或分析记录无法访问时，按用户确认使用已有测试素材重建。固定自动化脚本状态为 PLAN。

| 缺陷 | 原回归 | 扩散场景 | 云效回读 |
| --- | --- | --- | --- |
| FWXC-802 同名耳机目标澄清 | 通过。询问左右，指定右侧后实物仅右侧出现 TEST | 明确 Logo、未指定目标时仍自动改左侧，未通过。手动点右外耳罩通过 | ✅AI通过，评论 24777685，6 张证据已回读 |
| FWXC-756 按完整文件名检索 | 通过。原片实播，下载件与上传源哈希一致 | LF-61 正文 | ✅AI通过，评论 24777503，2 张证据已回读 |
| FWXC-750 按画面文字检索 | 通过。正向命中并实播，反向明确无命中 | LF-50 正反向正文 | ✅AI通过，评论 24777797，3 张证据已回读 |
| FWXC-675 两轨波纹删除 | 阻塞。独立关联原声轨前置未恢复 | 两个片内原声场景均保存为连续 15 秒 | 再次打开，评论 24775850，3 张证据已回读 |
| FWXC-370 视频缩略图 | 阻塞。原项目和原四条视频副本无法完整恢复 | 替代素材 4/4 的项目 @ 列表和本地附件预览均有首帧 | 再次打开，评论 24777200，3 张证据已回读 |

## FWXC-802 同名耳机目标澄清

旧会话打不开。用同一份 `headphones-portrait.png` 建立可编辑原版，左右各一副无标识耳机。

- 原场景发送「给耳机加logo」。系统明确询问「加在左边、右边，还是两副耳机上？」。补充白色大写 TEST 并指定右侧，下载的 1024×1024 PNG 只有右侧加了 TEST。会话 `c6277927-ce0d-4625-8e14-124293f82aa6`。
- 扩散一在独立空会话附同一原图，发送「给画面里的耳机加一个白色大写 TEST 标识，保持耳机的形状和其余画面不变。」系统直接生成。下载成图确认只改了左侧，但未澄清应选哪一副。同一目标澄清问题记录在本缺陷评论。会话 `0108b36e-7e0e-46a3-9a22-c13d115c8091`。
- 扩散二在原版点选约 92.5%／82.5% 的右侧外耳罩，加入一条批注，再发送「请在我刚点选的这一个耳罩上加白色大写 TEST 并交付 PNG，其他画面保持原样。」下载 PNG 确认只改点选的外耳罩。会话 `c6277927-ce0d-4625-8e14-124293f82aa6`。
- 另在原会话切回原版后发过一次只含 Logo 内容的指令。该会话前一轮已明确右侧，系统沿用了该上下文，因此独立歧义判定以上述空会话为准。

[原场景澄清截图](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-802/O-clarification.png) · [下载成图](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-802/O-delivered.png) · [扩散一成图](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-802/E1-independent-delivered.png) · [扩散二成图](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-802/E2-delivered.png) · [云效回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-802/sync/result.json)

## FWXC-756 按完整文件名检索

用上轮全长原片重建项目 `ee485da4-c711-4794-bb85-6d9c527467ab`。五阶段完成、34/34 片段，刷新同一批次仍可见原片。复现前置使用原开场和片尾定位指令，取得开头和末尾附近的预览。旧项目八项历史产物及分析进行中刷新属于未覆盖范围。

新会话发送「查找当前项目的39分钟中文刘强东演讲.mp4，只返回原始素材供预览。」得到完整原片卡片，实播超过两秒。下载 246,228,833 字节，SHA-256 与本轮上传原片一致。页面提示已找到原始素材，可直接预览。会话 `e6316f16-74b2-47a7-b04e-2e5ad23a110c`。

[完成后刷新](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-756/analysis-complete-reload.png) · [实播](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-756/O-filename-playback.png) · [云效回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-756/sync/result.json)

## FWXC-750 按画面文字检索

使用原 8 秒无音轨 `M-OCR.mp4` 重建项目 `1ff7d845-4fb3-473b-9d19-9f1baff2e150`，项目分析完成。在两个独立会话按 LF-50 执行原指令。

- 「找出画面上写着‘测试入口甲’的位置，只按画面文字查找。」返回该片 00:00.000～00:08.000，定位画面中央。实播超过两秒，浏览器预览文件哈希与源片一致。会话 `70fa4236-bac6-4512-b63c-e920edf7431a`。
- 「找出画面上写着‘不存在入口乙’的位置，没有就明确说明。」明确回复无命中。附上一段标为「接近结果（未确认完全匹配）」的参考预览，说明实际画面显示「测试入口甲」。会话 `f50af977-e5f6-40a3-96b0-37df30a4e5a4`。

[正向实播](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-750/O-positive-playback.png) · [反向结果](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-750/O-negative-terminal.png) · [云效回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-750/sync/result.json)

## FWXC-675 视频及原声波纹删除

原会话显示「会话不存在」。用原 `E196-双人英文-20s-配音源.mp4` 重建 0～5、5～10、10～20 秒三段视频，每段保留片内原声、音量 100%。当前编辑器显示一条带原声的视频轨，尝试补齐前置时页面回复「当前暂不支持创建与视频联动的独立原声轨」。原双轨场景因此阻塞。

- 片内原声扩散一用原话「删除5～10秒视频及关联原声，后段前移填补空隙，保存。」执行，保存并刷新后为 0～5、5～15 秒两段。会话 `afa16d55-0cf7-4ccc-9d5c-cfd9a543b03f`。
- 片内原声扩散二另起工程，明确请求波纹删除中间五秒并让后段带原声接在前五秒后。保存并刷新后为 0～5、5～15 秒两段。会话 `c807f05e-f9cf-44ec-b170-830ff9b16654`。

[双轨前置反馈](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-675/O-linked-blocked.png) · [扩散一刷新后](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-675/E1-reload.png) · [扩散二刷新后](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-675/E2-reload.png) · [云效回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-675/sync/result.json)

## FWXC-370 上传后的视频缩略图

原截图项目在当前账号显示「无项目」。找到名称对应的 9s、7MB、日文素材，原项目四个副本的完整来源仍无法确认。另查原英文 30 秒样本的旧会话，也显示「会话不存在」。

- 替代素材同入口回归沿用 F1–F4，项目 `44138229-c2f2-4762-bc3f-29f9b0827b23` 已分析 4/4。输入 @ 后四条均加载了 1280×720 的视频首帧。对照本地解码，三条米色缩略图是原视频首帧，第四条为橙色飞机。
- 本地素材扩散用同一个 F4，草稿附件显示飞机缩略图，检查后从草稿移除。

[原项目检查](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-370/O-picker.png) · [项目内四条缩略图](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-370/E1-picker-ready.png) · [本地附件](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-370/E2-local-settled.png) · [云效回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/FWXC-370/sync/result.json)

## 云效核对

五条结果均已写入对应原单评论。最后逐条回读为 3 条「✅AI通过」和 2 条「再次打开」，共 17 张附件。FWXC-802 扩散一仍属同名耳机缺少目标澄清，同步到原单。其他相关单涉及已明确批注、视频多目标或配音，实际触发入口和验收点不同。

[官方状态回读](../../reports/creator-chenyabin-reopened-retest-prod-20261204/cloud-final-readback.json)
