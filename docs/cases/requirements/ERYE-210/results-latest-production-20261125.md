# ERYE-210 最新用例生产Chrome重跑（2026-11-25）

2026-11-25生产有头Chrome重跑最新56条，已记录56/56条状态：47 Passed / 3 Failed / 6 Blocked / 0 Not Applicable / 0 Not Run。本轮仍执行中，Blocked按各例实际停留步骤记录，不能视为业务验收完成；历史50P/6F保留于快照。014原只读身份及权限拒绝仍待覆盖；旧缺陷关联保留，云效状态不作为本轮通过证据。

## 范围与验收

按当前正式001～056、014 v2及恢复用例执行；保留原只读权限待覆盖，不运行退役旧实现。单worker、零自动重试；新建测试项目/会话/工程，已有素材仅作为真实输入基线，不修改用户旧工程。遇补槽沿原任务继续，受理后不自动重发。按页面业务和实际文件结果验收，截图只取本轮原生页面。

## 结果

| 用例 | 结果 | 证据来源 |
|---|---|---|
| [ERYE210-001](#erye210-001) | Passed | prod-latest-20261125-07 |
| [ERYE210-002](#erye210-002) | Passed | prod-latest-20261125-02 |
| [ERYE210-003](#erye210-003) | Passed | prod-latest-20261125-09 |
| [ERYE210-004](#erye210-004) | Passed | prod-latest-20261125-05 |
| [ERYE210-005](#erye210-005) | Passed | prod-latest-20261125-02 |
| [ERYE210-006](#erye210-006) | Passed | prod-latest-20261125-07 |
| [ERYE210-007](#erye210-007) | Passed | prod-latest-20261125-02 |
| [ERYE210-008](#erye210-008) | Blocked | prod-latest-20261125-09 |
| [ERYE210-009](#erye210-009) | Passed | prod-latest-20261125-07 |
| [ERYE210-010](#erye210-010) | Passed | prod-latest-20261125-02 |
| [ERYE210-011](#erye210-011) | Passed | prod-latest-20261125-10 |
| [ERYE210-012](#erye210-012) | Passed | prod-latest-20261125-07 |
| [ERYE210-013](#erye210-013) | Passed | prod-latest-20261125-07 |
| [ERYE210-014](#erye210-014) | Passed | prod-latest-20261125-07 |
| [ERYE210-015](#erye210-015) | Failed | prod-latest-20261125-02 |
| [ERYE210-016](#erye210-016) | Passed | prod-latest-20261125-07 |
| [ERYE210-017](#erye210-017) | Passed | prod-latest-20261125-09 |
| [ERYE210-018](#erye210-018) | Blocked | prod-latest-20261125-09 |
| [ERYE210-019](#erye210-019) | Failed | prod-latest-20261125-08 |
| [ERYE210-020](#erye210-020) | Blocked | prod-latest-20261125-09 |
| [ERYE210-021](#erye210-021) | Passed | prod-latest-20261125-07 |
| [ERYE210-022](#erye210-022) | Passed | prod-latest-20261125-02 |
| [ERYE210-023](#erye210-023) | Passed | prod-latest-20261125-02 |
| [ERYE210-024](#erye210-024) | Passed | prod-latest-20261125-02 |
| [ERYE210-025](#erye210-025) | Passed | prod-latest-20261125-02 |
| [ERYE210-026](#erye210-026) | Passed | prod-latest-20261125-02 |
| [ERYE210-027](#erye210-027) | Passed | prod-latest-20261125-02 |
| [ERYE210-028](#erye210-028) | Passed | prod-latest-20261125-01 |
| [ERYE210-029](#erye210-029) | Passed | prod-latest-20261125-01 |
| [ERYE210-030](#erye210-030) | Passed | prod-latest-20261125-01 |
| [ERYE210-031](#erye210-031) | Passed | prod-latest-20261125-01 |
| [ERYE210-032](#erye210-032) | Passed | prod-latest-20261125-01 |
| [ERYE210-033](#erye210-033) | Passed | prod-latest-20261125-06 |
| [ERYE210-034](#erye210-034) | Passed | prod-latest-20261125-06 |
| [ERYE210-035](#erye210-035) | Passed | prod-latest-20261125-02 |
| [ERYE210-036](#erye210-036) | Passed | prod-latest-20261125-09 |
| [ERYE210-037](#erye210-037) | Blocked | prod-latest-20261125-09 |
| [ERYE210-038](#erye210-038) | Passed | prod-latest-20261125-09 |
| [ERYE210-039](#erye210-039) | Passed | prod-latest-20261125-08 |
| [ERYE210-040](#erye210-040) | Passed | prod-latest-20261125-02 |
| [ERYE210-041](#erye210-041) | Passed | prod-latest-20261125-02 |
| [ERYE210-042](#erye210-042) | Passed | prod-latest-20261125-02 |
| [ERYE210-043](#erye210-043) | Passed | prod-latest-20261125-07 |
| [ERYE210-044](#erye210-044) | Passed | prod-latest-20261125-07 |
| [ERYE210-045](#erye210-045) | Passed | prod-latest-20261125-02 |
| [ERYE210-046](#erye210-046) | Passed | prod-latest-20261125-02 |
| [ERYE210-047](#erye210-047) | Passed | prod-latest-20261125-09 |
| [ERYE210-048](#erye210-048) | Blocked | prod-latest-20261125-09 |
| [ERYE210-049](#erye210-049) | Passed | prod-latest-20261125-10 |
| [ERYE210-050](#erye210-050) | Passed | prod-latest-20261125-06 |
| [ERYE210-051](#erye210-051) | Passed | prod-latest-20261125-08 |
| [ERYE210-052](#erye210-052) | Failed | prod-latest-20261125-09 |
| [ERYE210-053](#erye210-053) | Passed | prod-latest-20261125-02 |
| [ERYE210-054](#erye210-054) | Passed | prod-latest-20261125-09 |
| [ERYE210-055](#erye210-055) | Passed | prod-latest-20261125-02 |
| [ERYE210-056](#erye210-056) | Blocked | prod-latest-20261125-07 |

## ERYE210-001

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`185e40a4-a3e7-48be-9162-154fc3c3d32e`（ERYE210-001-185e40a4）；会话https://app.cinlink.ai/c/270818ce-8798-4d36-865b-9f4b00341e57。

本轮记录6个检查点；完整步骤按[当前用例](cases.md#erye210-001)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/001/result.json)

![ERYE210-001本轮现场：ERYE210-001-passed](evidence-latest-production-20261125/001/ERYE210-001-passed.png)


## ERYE210-002

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`936f32a9-17a6-41f8-b23e-475d483f836f`（E196-A.mp4）；会话https://app.cinlink.ai/c/ced4368a-442b-45b3-96ec-9ed72753b091。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-002)及唯一脚本定义执行。
- first-import-before-navigation
- no-automatic-generation

[脱敏逐项记录](evidence-latest-production-20261125/002/result.json)

![ERYE210-002本轮现场：ERYE210-002-passed](evidence-latest-production-20261125/002/ERYE210-002-passed.png)


## ERYE210-003

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`043acc43-3432-4987-8ffc-7b5ad671ee72`（E196-A.mp4）；会话https://app.cinlink.ai/c/89252c33-0b4c-4524-b18e-74e4a6287c81。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-003)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/003/result.json)

![ERYE210-003本轮现场：ERYE210-003-passed](evidence-latest-production-20261125/003/ERYE210-003-passed.png)


## ERYE210-004

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`a0c4c286-e453-4fd5-8a80-35df78206b9c`（E196-A.mp4）；会话https://app.cinlink.ai/c/4a6050c6-e873-4bd3-a35c-1c3678e1f959。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-004)及唯一脚本定义执行。
- native-translation-prerequisite-ready
- voice-sentence-seek
- voice-sentence-seek

[脱敏逐项记录](evidence-latest-production-20261125/004/result.json)

![ERYE210-004本轮现场：ERYE210-004-passed](evidence-latest-production-20261125/004/ERYE210-004-passed.png)


## ERYE210-005

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`4b4281e1-4422-4bcb-952a-166d27cabe28`（ERYE210-005-4b4281e1）；会话https://app.cinlink.ai/c/d33d0e73-8443-441e-b5ad-b235c714964a。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-005)及唯一脚本定义执行。
- unapplied-cleanup-review-before-tabs
- unapplied-review-returned

[脱敏逐项记录](evidence-latest-production-20261125/005/result.json)

![ERYE210-005本轮现场：ERYE210-005-passed](evidence-latest-production-20261125/005/ERYE210-005-passed.png)


## ERYE210-006

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`e7839f02-6fc1-4396-aefd-c7ffde6d66a2`（ERYE210-006-e7839f02）；会话https://app.cinlink.ai/c/2d5325de-7507-4c2b-a5d3-1c0b829605fc。

本轮记录4个检查点；完整步骤按[当前用例](cases.md#erye210-006)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/006/result.json)

![ERYE210-006本轮现场：ERYE210-006-passed](evidence-latest-production-20261125/006/ERYE210-006-passed.png)


## ERYE210-007

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`b47e5e42-9ba6-42a5-a618-4627968bc4f2`（ERYE210-007-b47e5e42）；会话https://app.cinlink.ai/c/89dbdf3e-9f11-46b3-896e-d73939b78f72。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-007)及唯一脚本定义执行。
- after-close-reopen
- after-refresh

[脱敏逐项记录](evidence-latest-production-20261125/007/result.json)

![ERYE210-007本轮现场：ERYE210-007-passed](evidence-latest-production-20261125/007/ERYE210-007-passed.png)


## ERYE210-008

**Blocked**。新工程已创建，进入会话后编辑器持续显示空白工程，收起/展开目标步骤尚未开始；沿原新工程继续，不把准备加载超时当作面板功能失败。

工程`c6d3b0b3-aef8-4362-afd1-9bc9fc06175d`（ERYE210-008-c6d3b0b3）；会话https://app.cinlink.ai/c/ac29e4e6-a687-44aa-908e-a16faeab29b5。

本轮记录0个检查点；完整步骤按[当前用例](cases.md#erye210-008)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/008/result.json)

![ERYE210-008本轮现场：ERYE210-008-failed](evidence-latest-production-20261125/008/ERYE210-008-failed.png)


## ERYE210-009

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`4a82c7a3-c353-44be-97e1-2b51c5062e5b`（ERYE210-009-4a82c7a3）；会话https://app.cinlink.ai/c/48204117-0dc6-4428-9f21-e06edcd88789。

本轮记录14个检查点；完整步骤按[当前用例](cases.md#erye210-009)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/009/result.json)

![ERYE210-009本轮现场：ERYE210-009-passed](evidence-latest-production-20261125/009/ERYE210-009-passed.png)


## ERYE210-010

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`beff50be-fda7-4934-b8c4-f40210787a0a`（ERYE210-010-beff50be）；会话https://app.cinlink.ai/c/b74e3a3c-6264-4d57-a997-a59533ed12a7。
工程`a0d80d78-03cf-422f-9aa9-faf14e47fc53`（ERYE210-010-PB-a0d80d78）；会话https://app.cinlink.ai/c/b74e3a3c-6264-4d57-a997-a59533ed12a7。

本轮记录4个检查点；完整步骤按[当前用例](cases.md#erye210-010)及唯一脚本定义执行。
- in-page-project-memory
- in-page-project-memory
- refreshed-project-memory
- refreshed-project-memory

[脱敏逐项记录](evidence-latest-production-20261125/010/result.json)

![ERYE210-010本轮现场：ERYE210-010-passed](evidence-latest-production-20261125/010/ERYE210-010-passed.png)


## ERYE210-011

**Passed**。本轮原PA翻译配音任务已完成，PB后台观察无抢占/串改；原工程选择入口、配音页及刷新后原生截图和页面快照已复核，右侧8句中文目标稿、中文字幕及真实配音音轨可见。修正旧断言误纳入英文原文列；本次仅核验已完成步骤的原始证据，不重发任务，不据此推断编辑性或音色质量。

工程`9fa157b9-b679-44f5-9d36-547f3a6905e3`（ERYE210-011-PA-EN-ZH-9fa157b9）；会话https://app.cinlink.ai/c/e1cce932-778c-43af-bcd5-8b23ed53891c。
工程`0b0eaa42-ddfa-4a34-ba0d-1950366b37f8`（ERYE210-011-PB-CONTROL-0b0eaa42）；会话https://app.cinlink.ai/c/e1cce932-778c-43af-bcd5-8b23ed53891c。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-011)及唯一脚本定义执行。
- agent-completed-background
- target-language-content
- v3-explicit-editor-navigation

[脱敏逐项记录](evidence-latest-production-20261125/011/result.json)

![ERYE210-011本轮现场：011-original-post-reload-reviewed](evidence-latest-production-20261125/011/011-original-post-reload-reviewed.png)


## ERYE210-012

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`2fb7b3e0-f8bf-45e1-9819-104e717a5113`（ERYE210-012-2fb7b3e0）；会话https://app.cinlink.ai/c/3c4c4fc4-196c-4fb6-af6a-35994e030d5d。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-012)及唯一脚本定义执行。
- final

[脱敏逐项记录](evidence-latest-production-20261125/012/result.json)

![ERYE210-012本轮现场：ERYE210-012-passed](evidence-latest-production-20261125/012/ERYE210-012-passed.png)


## ERYE210-013

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`b88df632-3064-44b4-aac5-0dc6f028be95`（A1-independent.wav）；会话https://app.cinlink.ai/c/11613fd0-3b48-4b23-aff4-75932c49eb5c。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-013)及唯一脚本定义执行。
- audio-only-text
- audio-only-image

[脱敏逐项记录](evidence-latest-production-20261125/013/result.json)

![ERYE210-013本轮现场：ERYE210-013-passed](evidence-latest-production-20261125/013/ERYE210-013-passed.png)


## ERYE210-014

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`a4572e46-1970-4f99-b959-d0d2f2ac74c2`（ERYE210-014-a4572e46）；会话https://app.cinlink.ai/c/b6b05f5e-e32c-4375-b046-68e32c5fef73。

本轮记录4个检查点；完整步骤按[当前用例](cases.md#erye210-014)及唯一脚本定义执行。
- disabled-controls-and-hidden-overlays
- off-after-five-tabs
- enabled-again
- 014-original-final-refresh-continuation

[脱敏逐项记录](evidence-latest-production-20261125/014/result.json)

![ERYE210-014本轮现场：014-original-final-refresh-verified](evidence-latest-production-20261125/014/014-original-final-refresh-verified.png)

![ERYE210-014本轮现场：ERYE210-014-passed](evidence-latest-production-20261125/014/ERYE210-014-passed.png)


## ERYE210-015

**Failed**。未选中片段时分割按钮禁用，缺少明确的不可用原因提示（当前标题仅分割所选片段）。本例未选中提示分支失败；后续有效分割/撤销分支不据此计通过。

工程`d48efa96-eb93-4027-8c8e-ffec7ef6d109`（ERYE210-015-d48efa96）；会话https://app.cinlink.ai/c/9df4e5cf-1cf4-4fcf-b9bf-404f8679ffa7。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-015)及唯一脚本定义执行。
- no-selection

[脱敏逐项记录](evidence-latest-production-20261125/015/result.json)

![ERYE210-015本轮现场：ERYE210-015-failed](evidence-latest-production-20261125/015/ERYE210-015-failed.png)


## ERYE210-016

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`157303dd-f07c-46bf-b589-b06ca666f53e`（ERYE210-016-157303dd）；会话https://app.cinlink.ai/c/6a2d362c-a2ea-4e42-b84b-fab816f12840。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-016)及唯一脚本定义执行。
- no-image
- image-editable
- reopened

[脱敏逐项记录](evidence-latest-production-20261125/016/result.json)

![ERYE210-016本轮现场：ERYE210-016-passed](evidence-latest-production-20261125/016/ERYE210-016-passed.png)


## ERYE210-017

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`e341586b-cbe4-43b5-80e4-216cf45b4583`（E196-A.mp4）；会话https://app.cinlink.ai/c/43bdf217-3007-44ad-a55d-507552c22da5。

本轮记录5个检查点；完整步骤按[当前用例](cases.md#erye210-017)及唯一脚本定义执行。
- native-translation-prerequisite-ready
- client-submit-error
- draft-save-and-tabs-no-automatic-generation
- single-explicit-regeneration
- explicit-recovery

[脱敏逐项记录](evidence-latest-production-20261125/017/result.json)

![ERYE210-017本轮现场：017-real-submission-error](evidence-latest-production-20261125/017/017-real-submission-error.png)

![ERYE210-017本轮现场：ERYE210-017-passed](evidence-latest-production-20261125/017/ERYE210-017-passed.png)


## ERYE210-018

**Blocked**。只读请求仍中断：/cloud-tool-api/v1/editor/projects/b329b153-6e34-4c10-9c48-46fc95299c37；保留原工程/任务，无业务重发

工程`b329b153-6e34-4c10-9c48-46fc95299c37`（E196-A.mp4）；会话https://app.cinlink.ai/c/dcfd0e92-a5da-47d3-b794-991222856e64。

本轮记录0个检查点；完整步骤按[当前用例](cases.md#erye210-018)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/018/result.json)

![ERYE210-018本轮现场：ERYE210-018-blocked](evidence-latest-production-20261125/018/ERYE210-018-blocked.png)


## ERYE210-019

**Failed**。合法多选C1字幕和独立A1背景音，Delete后两者删除；同次页面只撤销一次，字幕恢复，但22秒处独立音频仍缺失。一次撤销未完整恢复本次混合删除，原视频/原声保持；操作前、删除后和一次撤销截图已保存。

工程`d522ef3d-bb3d-4ea5-9192-d348659b926d`（ERYE210-019-v3-d522ef3d）；会话https://app.cinlink.ai/c/35415d7d-23d6-4856-8db5-e487a18f91ae。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-019)及唯一脚本定义执行。
- legal-mixed-delete-undo

[脱敏逐项记录](evidence-latest-production-20261125/019/result.json)

![ERYE210-019本轮现场：ERYE210-019-failed](evidence-latest-production-20261125/019/ERYE210-019-failed.png)


## ERYE210-020

**Blocked**。请求中断：/runtime-api/v1/projects/8667f1d9-dce9-4a0d-9093-e8a12d2d4e3e；先核对原工程/任务，不自动重发


本轮记录0个检查点；完整步骤按[当前用例](cases.md#erye210-020)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/020/result.json)


## ERYE210-021

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`1361f502-ee9e-494a-a504-f6ec62d77d79`（ERYE210-021-1361f502）；会话https://app.cinlink.ai/c/991a9d7d-9e4f-45a2-b108-69b6ef665cad。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-021)及唯一脚本定义执行。
- 021-original-saved-fields-continuation

[脱敏逐项记录](evidence-latest-production-20261125/021/result.json)

![ERYE210-021本轮现场：ERYE210-021-passed](evidence-latest-production-20261125/021/ERYE210-021-passed.png)


## ERYE210-022

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`820b29fa-7f13-44a7-9852-0b69939971c6`（ERYE210-022-820b29fa）；会话https://app.cinlink.ai/c/a6435c09-549a-4fa5-bf9e-fd104e93c436。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-022)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/022/result.json)

![ERYE210-022本轮现场：ERYE210-022-passed](evidence-latest-production-20261125/022/ERYE210-022-passed.png)


## ERYE210-023

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`15b028e1-52cc-4c47-80c3-48b6231581fe`（ERYE210-023-15b028e1）；会话https://app.cinlink.ai/c/655c64a2-651a-4da8-805f-b8aafbb4aa86。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-023)及唯一脚本定义执行。
- dragged

[脱敏逐项记录](evidence-latest-production-20261125/023/result.json)

![ERYE210-023本轮现场：ERYE210-023-passed](evidence-latest-production-20261125/023/ERYE210-023-passed.png)


## ERYE210-024

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`68da04da-7b18-40eb-bb22-5d88cd76e6da`（ERYE210-024-68da04da）；会话https://app.cinlink.ai/c/6c092647-6e95-49f2-97ac-7f52f09d506f。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-024)及唯一脚本定义执行。
- off
- undo

[脱敏逐项记录](evidence-latest-production-20261125/024/result.json)

![ERYE210-024本轮现场：ERYE210-024-passed](evidence-latest-production-20261125/024/ERYE210-024-passed.png)


## ERYE210-025

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`61362d1e-5053-404a-beb8-9758b54f83bd`（ERYE210-025-61362d1e）；会话https://app.cinlink.ai/c/3f455b41-6ae9-4d8e-92d7-dc42409e4b95。
工程`d5817bee-6884-4039-b0ff-cb17de61451e`（ERYE210-025-PB-d5817bee）；会话https://app.cinlink.ai/c/3f455b41-6ae9-4d8e-92d7-dc42409e4b95。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-025)及唯一脚本定义执行。
- v2-unsent-cleared

[脱敏逐项记录](evidence-latest-production-20261125/025/result.json)

![ERYE210-025本轮现场：ERYE210-025-passed](evidence-latest-production-20261125/025/ERYE210-025-passed.png)


## ERYE210-026

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`a60a606b-faa5-4641-b235-92b3c300f2d5`（ERYE210-026-a60a606b）；会话https://app.cinlink.ai/c/3690aac7-398b-457c-a72d-a81a86a78d64。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-026)及唯一脚本定义执行。
- v2-saved-refresh

[脱敏逐项记录](evidence-latest-production-20261125/026/result.json)

![ERYE210-026本轮现场：ERYE210-026-passed](evidence-latest-production-20261125/026/ERYE210-026-passed.png)


## ERYE210-027

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`5a40e827-4b6d-4407-bc6c-d355d6509984`（ERYE210-027-PA-5a40e827）；会话https://app.cinlink.ai/c/6855d301-edb8-4ed7-b1df-6cac08c32d32。
工程`43b071fc-74dc-4b0f-9aa9-9470c570dd1e`（ERYE210-027-PB-43b071fc）；会话https://app.cinlink.ai/c/6855d301-edb8-4ed7-b1df-6cac08c32d32。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-027)及唯一脚本定义执行。
- v2-project-isolation

[脱敏逐项记录](evidence-latest-production-20261125/027/result.json)

![ERYE210-027本轮现场：ERYE210-027-passed](evidence-latest-production-20261125/027/ERYE210-027-passed.png)


## ERYE210-028

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`bafc0c9b-64d4-461b-ae81-33dac1d41668`（ERYE210-028-bafc0c9b）；会话https://app.cinlink.ai/c/3624f7a6-0eff-4c68-9f2e-9d82d9d1ab89。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-028)及唯一脚本定义执行。
- analysis-ready
- analysis-only

[脱敏逐项记录](evidence-latest-production-20261125/028/result.json)

![ERYE210-028本轮现场：ERYE210-028-passed](evidence-latest-production-20261125/028/ERYE210-028-passed.png)


## ERYE210-029

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`5009c662-6ed0-413f-8d00-77e9a31cc050`（ERYE210-029-5009c662）；会话https://app.cinlink.ai/c/17bdbf92-1d3f-4747-b541-6fa35f2603f6。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-029)及唯一脚本定义执行。
- analysis-ready
- v2-selection-only

[脱敏逐项记录](evidence-latest-production-20261125/029/result.json)

![ERYE210-029本轮现场：ERYE210-029-passed](evidence-latest-production-20261125/029/ERYE210-029-passed.png)


## ERYE210-030

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`9911451c-0532-475b-b3c4-71c53a1c0d16`（ERYE210-030-9911451c）；会话https://app.cinlink.ai/c/6f36aa2f-bc39-4c95-a19a-291710457e4f。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-030)及唯一脚本定义执行。
- analysis-ready
- v2-before-apply
- v2-group-undo

[脱敏逐项记录](evidence-latest-production-20261125/030/result.json)

![ERYE210-030本轮现场：ERYE210-030-passed](evidence-latest-production-20261125/030/ERYE210-030-passed.png)


## ERYE210-031

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`23373f6b-d424-4a9d-8122-5f337ef684f5`（ERYE210-031-23373f6b）；会话https://app.cinlink.ai/c/459d2b71-47d2-4aa3-9cb6-b9ec07979d0d。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-031)及唯一脚本定义执行。
- analysis-ready
- v2-before-apply
- v2-reopened-twice

[脱敏逐项记录](evidence-latest-production-20261125/031/result.json)

![ERYE210-031本轮现场：ERYE210-031-passed](evidence-latest-production-20261125/031/ERYE210-031-passed.png)


## ERYE210-032

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`d9823fa1-fc2d-4010-81b4-e2284428f775`（ERYE210-032-d9823fa1）；会话https://app.cinlink.ai/c/7ab14df9-9990-40e6-b544-11a6426a2b18。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-032)及唯一脚本定义执行。
- analysis-ready
- v2-before-apply
- v2-retained-cues

[脱敏逐项记录](evidence-latest-production-20261125/032/result.json)

![ERYE210-032本轮现场：ERYE210-032-passed](evidence-latest-production-20261125/032/ERYE210-032-passed.png)


## ERYE210-033

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`cd79b35c-07f5-4316-a0c3-32a82be950cb`（ERYE210-033-cd79b35c）；会话https://app.cinlink.ai/c/ed907b62-479a-41df-97c7-f62fd96c7b59。

本轮记录5个检查点；完整步骤按[当前用例](cases.md#erye210-033)及唯一脚本定义执行。
- analysis-ready
- v2-invalid-threshold
- v2-invalid-threshold
- v2-invalid-threshold
- v2-invalid-threshold

[脱敏逐项记录](evidence-latest-production-20261125/033/result.json)

![ERYE210-033本轮现场：ERYE210-033-passed](evidence-latest-production-20261125/033/ERYE210-033-passed.png)


## ERYE210-034

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`75a97a77-21f1-42ff-b168-ae2380a59095`（ERYE210-034-75a97a77）；会话https://app.cinlink.ai/c/11396737-2329-4056-9a4e-395e6158fadd。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-034)及唯一脚本定义执行。
- analysis-ready
- v2-before-apply
- original-034-refresh-only-continuation

[脱敏逐项记录](evidence-latest-production-20261125/034/result.json)

![ERYE210-034本轮现场：034-original-project-final-refresh-verified](evidence-latest-production-20261125/034/034-original-project-final-refresh-verified.png)

![ERYE210-034本轮现场：ERYE210-034-passed](evidence-latest-production-20261125/034/ERYE210-034-passed.png)


## ERYE210-035

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`5cb1657d-0395-4603-927c-0b1541955997`（ERYE210-035-PA-5cb1657d）；会话https://app.cinlink.ai/c/6959ab5f-c2d2-47a5-a1ec-97232db644aa。
工程`828cdb84-79bd-4265-93e6-7a098dee9088`（ERYE210-035-PB-828cdb84）；会话https://app.cinlink.ai/c/6959ab5f-c2d2-47a5-a1ec-97232db644aa。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-035)及唯一脚本定义执行。
- analysis-ready
- v2-before-apply
- v2-same-source-isolation

[脱敏逐项记录](evidence-latest-production-20261125/035/result.json)

![ERYE210-035本轮现场：ERYE210-035-passed](evidence-latest-production-20261125/035/ERYE210-035-passed.png)


## ERYE210-036

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`d6d48a15-3b39-4df6-8afb-c2473674d5ce`（E196-A.mp4）；会话https://app.cinlink.ai/c/c7732648-1d4c-4782-a0fd-0c32da7ea644。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-036)及唯一脚本定义执行。
- 036-original-saved-content-page-verification

[脱敏逐项记录](evidence-latest-production-20261125/036/result.json)

![ERYE210-036本轮现场：ERYE210-036-passed](evidence-latest-production-20261125/036/ERYE210-036-passed.png)


## ERYE210-037

**Blocked**。原生译制、改稿不自动生成及一次明确生成均已完成，C1新声音替换且其他7句保持；刷新后工程加载超时，尚待沿原工程只读核验保存，不重新生成。

工程`fd76240e-4a91-4df0-a13b-0a0a1126cae3`（E196-A.mp4）；会话https://app.cinlink.ai/c/7f546990-a7d1-4c7f-b97f-2cb3284bcc6a。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-037)及唯一脚本定义执行。
- native-translation-prerequisite-ready
- draft-save-and-tabs-no-automatic-generation
- single-explicit-regeneration

[脱敏逐项记录](evidence-latest-production-20261125/037/result.json)

![ERYE210-037本轮现场：ERYE210-037-failed](evidence-latest-production-20261125/037/ERYE210-037-failed.png)


## ERYE210-038

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`89d0fe71-8caa-4477-95b0-c621c40658a1`（E196-A.mp4）；会话https://app.cinlink.ai/c/57c8aeda-3ecf-4d14-9c93-fd8f421b4d31。

本轮记录3个检查点；完整步骤按[当前用例](cases.md#erye210-038)及唯一脚本定义执行。
- native-translation-prerequisite-ready
- typed-caption
- 038-original-independent-scripts-reload-verified

[脱敏逐项记录](evidence-latest-production-20261125/038/result.json)

![ERYE210-038本轮现场：ERYE210-038-passed](evidence-latest-production-20261125/038/ERYE210-038-passed.png)


## ERYE210-039

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`86fb19fe-8308-47ec-9bd4-936c29be21ba`（ERYE210-039-86fb19fe）；会话https://app.cinlink.ai/c/171fab7d-f2df-4498-ba9f-9769adbcc811。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-039)及唯一脚本定义执行。
- mix-offset

[脱敏逐项记录](evidence-latest-production-20261125/039/result.json)

![ERYE210-039本轮现场：ERYE210-039-passed](evidence-latest-production-20261125/039/ERYE210-039-passed.png)


## ERYE210-040

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`a370c183-ca3a-453d-8f8f-3924d884c077`（ERYE210-040-a370c183）；会话https://app.cinlink.ai/c/6343b70d-419b-41e1-bb5f-37fe97f8ff5f。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-040)及唯一脚本定义执行。
- overlapping-audio-only-deleted
- undo-restored

[脱敏逐项记录](evidence-latest-production-20261125/040/result.json)

![ERYE210-040本轮现场：ERYE210-040-passed](evidence-latest-production-20261125/040/ERYE210-040-passed.png)


## ERYE210-041

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`da1fcf5d-d66c-4473-9492-0a1729aea1cf`（ERYE210-041-da1fcf5d）；会话https://app.cinlink.ai/c/0cd319c1-d746-488e-9c07-3ec5acf17733。
工程`9f6e0807-9351-4bc6-9807-bb86fddd86ed`（ERYE210-041-C2-9f6e0807）；会话https://app.cinlink.ai/c/943d6ed4-7ae3-488f-9a81-cadef85a9d70。

本轮记录4个检查点；完整步骤按[当前用例](cases.md#erye210-041)及唯一脚本定义执行。
- real-library-scope-baselines
- media-search-and-clear
- media-search-and-clear
- library-search-no-timeline-change

[脱敏逐项记录](evidence-latest-production-20261125/041/result.json)

![ERYE210-041本轮现场：041-final-library-baseline](evidence-latest-production-20261125/041/041-final-library-baseline.png)

![ERYE210-041本轮现场：ERYE210-041-passed](evidence-latest-production-20261125/041/ERYE210-041-passed.png)


## ERYE210-042

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`293f1ee8-5e40-4652-b978-8ae9f0602f0b`（ERYE210-042-293f1ee8）；会话https://app.cinlink.ai/c/5cb6f368-499a-4891-9337-475281dc44f5。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-042)及唯一脚本定义执行。
- analysis-ready
- filter-only

[脱敏逐项记录](evidence-latest-production-20261125/042/result.json)

![ERYE210-042本轮现场：ERYE210-042-passed](evidence-latest-production-20261125/042/ERYE210-042-passed.png)


## ERYE210-043

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`ade5bf96-9dc8-47fe-9d0a-268b6f5def00`（ERYE210-043-ade5bf96）；会话https://app.cinlink.ai/c/d37678b6-a8e2-4778-acc7-dd77ac734c23。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-043)及唯一脚本定义执行。
- restored

[脱敏逐项记录](evidence-latest-production-20261125/043/result.json)

![ERYE210-043本轮现场：ERYE210-043-passed](evidence-latest-production-20261125/043/ERYE210-043-passed.png)


## ERYE210-044

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`bc304033-3464-4d10-86d7-084bbaf22f09`（ERYE210-044-bc304033）；会话https://app.cinlink.ai/c/a07f26e3-940d-4603-9d38-344b7ebe1259。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-044)及唯一脚本定义执行。
- 044-original-preparation-continuation
- replace-remove

[脱敏逐项记录](evidence-latest-production-20261125/044/result.json)

![ERYE210-044本轮现场：ERYE210-044-passed](evidence-latest-production-20261125/044/ERYE210-044-passed.png)


## ERYE210-045

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`a4cd57e2-3d10-4154-ae2d-661b66886e99`（ERYE210-045-a4cd57e2）；会话https://app.cinlink.ai/c/9bde8bc6-1f08-4add-be3f-bd06f852187d。
工程`c23c0e72-1fe7-4d04-a0dc-e9eb3e96c8d2`（ERYE210-045-PB-c23c0e72）；会话https://app.cinlink.ai/c/9bde8bc6-1f08-4add-be3f-bd06f852187d。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-045)及唯一脚本定义执行。
- shared-reference-delete-reuse

[脱敏逐项记录](evidence-latest-production-20261125/045/result.json)

![ERYE210-045本轮现场：ERYE210-045-passed](evidence-latest-production-20261125/045/ERYE210-045-passed.png)


## ERYE210-046

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`e0f59025-24a0-4c76-8064-2ea2e7a5dd6d`（ERYE210-046-e0f59025）；会话https://app.cinlink.ai/c/8aca4152-a86a-4cad-8b5f-52ae45c75402。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-046)及唯一脚本定义执行。
- restore-baseline
- single-restore-persisted

[脱敏逐项记录](evidence-latest-production-20261125/046/result.json)

![ERYE210-046本轮现场：ERYE210-046-passed](evidence-latest-production-20261125/046/ERYE210-046-passed.png)


## ERYE210-047

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`4e2f9bd4-8818-4e3c-99a9-69f2fa98de0a`（E196-A.mp4）；会话https://app.cinlink.ai/c/2c503771-bcea-4cd3-9aa3-f75f651b4080。

本轮记录5个检查点；完整步骤按[当前用例](cases.md#erye210-047)及唯一脚本定义执行。
- native-translation-prerequisite-ready
- target-steps-began
- draft-save-and-tabs-no-automatic-generation
- single-explicit-regeneration
- mix-survives-regeneration

[脱敏逐项记录](evidence-latest-production-20261125/047/result.json)

![ERYE210-047本轮现场：ERYE210-047-passed](evidence-latest-production-20261125/047/ERYE210-047-passed.png)


## ERYE210-048

**Blocked**。原会话导航未完成；保留原工程/任务，未重新提交业务动作

工程`d7452d73-0dd3-4ac1-a605-5b09557dff8a`（ERYE210-048-d7452d73）；会话https://app.cinlink.ai/c/3e2a1596-26d3-4dfc-bb9c-29e1a3f00b4b。

本轮记录0个检查点；完整步骤按[当前用例](cases.md#erye210-048)及唯一脚本定义执行。

[脱敏逐项记录](evidence-latest-production-20261125/048/result.json)


## ERYE210-049

**Passed**。本轮原OFF/ON均已保存重开并完成真实MP4导出；原任务、文件及原始抽帧哈希一致，20秒/480P/含音频。原OFF帧无两类水印，原ON帧同时显示WM049及图片水印，已人工核对；本次归档原完成证据，无新导出。

工程`02e6af81-fc40-4c9d-985d-e622e00d273a`（ERYE210-049-02e6af81）；会话https://app.cinlink.ai/c/977e0a3d-47ed-4157-a3e6-e069fed31172。

本轮记录5个检查点；完整步骤按[当前用例](cases.md#erye210-049)及唯一脚本定义执行。
- 049-original-dialog-not-submitted
- 049-nonoverlapping-input-marks
- native-export-OFF
- native-export-ON
- native-off-on-video-visual-review

[脱敏逐项记录](evidence-latest-production-20261125/049/result.json)

![ERYE210-049本轮现场：049-OFF-1s](evidence-latest-production-20261125/049/049-OFF-1s.png)

![ERYE210-049本轮现场：049-ON-1s](evidence-latest-production-20261125/049/049-ON-1s.png)


## ERYE210-050

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`b6d67492-02ed-4654-9abd-2217323cfba1`（ERYE210-050-b6d67492）；会话https://app.cinlink.ai/c/4a503e88-ef2d-44dd-9919-66274cef5220。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-050)及唯一脚本定义执行。
- 050-original-two-redos-refresh-verification

[脱敏逐项记录](evidence-latest-production-20261125/050/result.json)

![ERYE210-050本轮现场：ERYE210-050-passed](evidence-latest-production-20261125/050/ERYE210-050-passed.png)


## ERYE210-051

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`1aea0fc2-6678-49bd-904e-30e637a00032`（ERYE210-051-1aea0fc2）；会话https://app.cinlink.ai/c/55b5067d-cb02-4800-ba5d-12bbb33fad08。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-051)及唯一脚本定义执行。
- agent-background-volume
- explicit-volume-location

[脱敏逐项记录](evidence-latest-production-20261125/051/result.json)

![ERYE210-051本轮现场：ERYE210-051-passed](evidence-latest-production-20261125/051/ERYE210-051-passed.png)


## ERYE210-052

**Failed**。本例原生翻译配音工程和独立背景音已准备完成；首次明确分析后，页面显示两处真实停顿（0.9秒/0.8秒），同时提示“时间轴已更改。请重新分析。”，口水词与停顿/移除按钮持续禁用，无法继续清理。分析期间未另行编辑时间线；后续单句配音、混音及导出后编辑分支未执行，不推断双语不受支持。

工程`14f3ed90-7e0c-4689-8af7-c5f204e7ea27`（E196-A.mp4）；会话https://app.cinlink.ai/c/27fce5e5-07ef-495c-a3ed-f3b114e263be。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-052)及唯一脚本定义执行。
- native-translation-prerequisite-ready

[脱敏逐项记录](evidence-latest-production-20261125/052/result.json)

![ERYE210-052本轮现场：ERYE210-052-failed](evidence-latest-production-20261125/052/ERYE210-052-failed.png)


## ERYE210-053

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`d16e999a-4e00-4890-b0e7-c00b19a70e6d`（ERYE210-053-d16e999a）；会话https://app.cinlink.ai/c/c79f7678-ebb8-47f3-9360-d7b9e32ed8cc。

本轮记录2个检查点；完整步骤按[当前用例](cases.md#erye210-053)及唯一脚本定义执行。
- windows-narrow-keyboard
- windows-narrow-keyboard

[脱敏逐项记录](evidence-latest-production-20261125/053/result.json)

![ERYE210-053本轮现场：ERYE210-053-passed](evidence-latest-production-20261125/053/ERYE210-053-passed.png)


## ERYE210-054

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`45d579c9-bf7b-4c18-adeb-7d9cefb7a1d4`（ERYE210-054-45d579c9）；会话https://app.cinlink.ai/c/a478c90a-a675-4b2e-a17a-6999d27654ba。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-054)及唯一脚本定义执行。
- explicit-bilingual-kept

[脱敏逐项记录](evidence-latest-production-20261125/054/result.json)

![ERYE210-054本轮现场：ERYE210-054-passed](evidence-latest-production-20261125/054/ERYE210-054-passed.png)


## ERYE210-055

**Passed**。当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。

工程`148276c5-bae6-45be-a248-fbbbb17ca3ab`（ERYE210-055-148276c5）；会话https://app.cinlink.ai/c/0f7379e5-b265-476a-822b-ff24c9478bdd。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-055)及唯一脚本定义执行。
- rapid-tabs-settled

[脱敏逐项记录](evidence-latest-production-20261125/055/result.json)

![ERYE210-055本轮现场：055-final-image-panel-stable](evidence-latest-production-20261125/055/055-final-image-panel-stable.png)

![ERYE210-055本轮现场：ERYE210-055-passed](evidence-latest-production-20261125/055/ERYE210-055-passed.png)


## ERYE210-056

**Blocked**。本次真实导出未出现模块错误，报错后导航前置未形成；保留原导出，不重复提交或伪造错误

工程`175d88f5-c3a6-403c-b4e4-95b45e145fa0`（ERYE210-056-175d88f5）；会话https://app.cinlink.ai/c/d1f3493c-9244-4af4-9bee-eae484dc830a。

本轮记录1个检查点；完整步骤按[当前用例](cases.md#erye210-056)及唯一脚本定义执行。
- 056-original-unconfirmed-dialog-continuation

[脱敏逐项记录](evidence-latest-production-20261125/056/result.json)

![ERYE210-056本轮现场：ERYE210-056-blocked](evidence-latest-production-20261125/056/ERYE210-056-blocked.png)


## 历史、云效与覆盖边界

本轮执行结果与既有云效缺陷状态分开记录。007/FWXC-585、015/FWXC-586、018/FWXC-588、020/FWXC-589、047/FWXC-579、049/FWXC-580历史关联保留；未凭脚本存在或历史日志记为通过。原只读身份浏览及写入拒绝仍待真实授权样本。统一入口仅保留定义/命令/报告导航，不回填执行流水。

[原图哈希清单](evidence-latest-production-20261125/manifest.json) · [当前进度](execution-status-current.md)。
