# ERYE199-146 上层视频隐藏及导出生产复测

2026-12-04 · **阻塞** · [新建生产测试项目](https://app.cinlink.ai/project/0f412884-9e6b-41bf-af6a-b427f1b3dff2/analysis)

## 前置与操作

1. 在独立译文、双语配音工程中保留底层 0～20 秒 F20 及关联 BGM，加入独立音频 D。以工程混音作为声音对照。
2. 添加无声橙色视频 Q 到上层视频轨 8～12 秒，核对该区间确实显示 Q。
3. 只隐藏 Q，从编辑器原生导出一次 MP4，解码检查 7、9、11、13 秒画面及声音。
4. 重开同一工程核对隐藏状态，再恢复显示 Q，核对底层和其余轨道。

| 配音模式 | 结果 | 实测 | 证据 |
|---|---|---|---|
| 译文配音 | 阻塞 | 独立橙色视频轨已在 8～12 秒，预览仍显示覆盖在它上方的 F20。手动上移提示「片段超出原素材时长」。选择仍需调整后，Agent 明确提示暂不支持调整现有视频轨的上下顺序，工程保持原状。上层覆盖前置未建立，隐藏和原生 MP4 导出未进入验收。 | [复测截图](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/order-final-9.png) · [Q 在 8～12 秒的预览](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/upper-9.png) · [调整轨道报错](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/reorder-observed.png) · [补槽确认](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/layer-slot-selected.png) · [层级调整结果](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/order-final.json) · [执行记录](../../../../reports/erye199-146-rerun-production-20261204-111048/X1/outcome.json) · [会话](https://app.cinlink.ai/c/214ec7b2-e215-4e1f-b306-1d853664af06) |
| 双语配音 | 阻塞 | 独立橙色视频轨已在 8～12 秒，预览仍显示覆盖在它上方的 F20。手动上移提示「片段超出原素材时长」。选择仍需调整后，Agent 明确提示暂不支持调整现有视频轨的上下顺序，工程保持原状。上层覆盖前置未建立，隐藏和原生 MP4 导出未进入验收。 | [复测截图](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/order-final-9.png) · [Q 在 8～12 秒的预览](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/upper-9.png) · [调整轨道报错](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/reorder-observed.png) · [补槽确认](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/layer-slot-selected.png) · [层级调整结果](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/order-final.json) · [执行记录](../../../../reports/erye199-146-rerun-production-20261204-111048/X2/outcome.json) · [会话](https://app.cinlink.ai/c/18ccef35-c24f-47fc-99b3-53ce1db3ea57) |

本轮先从媒体库拖放素材，再使用 Agent 准备同一配音工程。进入隐藏和视频导出步骤前，必须确认 8～12 秒的实际预览由上层 Q 覆盖。

当前 141 条用例为 75 通过、30 失败、13 阻塞、21 不适用、2 待执行。

<a id="erye199-146-yunxiao-defect"></a>

## 云效缺陷

译文和双语配音中，将橙色视频拖到原片上方出现相同的时长校验报错，合并提交为一条缺陷。两张原始截图已上传并嵌入，云效附件及正文均已回读确认。 [FWXC-939](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=96f6cd4526b1287449dbd5c69b)
