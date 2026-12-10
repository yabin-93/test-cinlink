<!-- ERYE196-ASSOCIATED-FAILED-STATUS-20261126 -->
2026-11-26按用户新授权同步本轮已有缺陷流程状态：已完成21/22条状态处理，实际修改17条；当前核验结果20条❌AI未通过、1条不是问题。本次已结束，1条因云效工作流限制而状态同步阻塞。本轮用例63P/58F/31B/3NA、全165条70P/61F/31B/3NA及固定脚本PLAN保持；仅修改已有缺陷status，不重跑产品，不重复提单。 [状态明细](defect-status-associated-production-20261126.md)。原“保留旧状态”的描述仅指首次关联时，现以后续回读为准。
<!-- /ERYE196-ASSOCIATED-FAILED-STATUS-20261126 -->

# ERYE196本轮失败缺陷整理与云效去重（2026-11-26）

范围为2026-11-25～26 Chrome生产执行的011～165。本轮155条中58条Failed；其他63 Passed、31 Blocked、3 Not Applicable保持。本次仅整理既有实测与官方OpenAPI同步，不重发编辑、生成或导出，不把阻塞分支当缺陷。001～010已有云效关联不重复提交。

同步进度：已核验32/32项，覆盖58/58条失败；新建10条，补充关联22条。全部完成。

## 缺陷映射

| 用例编号 | 云效 | 处理 | 问题点 |
|---|---|---|---|
| ERYE196-013、ERYE196-023、ERYE196-125 | [FWXC-495](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=44eeb3c21687f5a66aa13a6cd1) | 去重关联（补充评论） | 裁头后视频、原声及关联内容未按请求形成完整结果 |
| ERYE196-014 | [FWXC-496](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=92437cc1e75cd84c9e1b10e35a) | 去重关联（补充评论） | 跨字幕边界裁头在明确保留词后仍无法完成 |
| ERYE196-017 | [FWXC-568](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=24d6c75a4ae0f4515e048c03f6) | 去重关联（补充评论） | 波纹删除中段及关联同步未完成 |
| ERYE196-018 | [FWXC-569](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3277b0dd0d3c2757e9b8ca2433) | 去重关联（补充评论） | 非波纹删除视频后关联字幕配音仍残留 |
| ERYE196-019 | [FWXC-570](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=be00a6e5339d212047f51effa0) | 去重关联（补充评论） | 复制视频及关联字幕配音失败 |
| ERYE196-030、ERYE196-138、ERYE196-140、ERYE196-141 | [FWXC-573](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=8d1b8540c0cf21b590f2227d55) | 去重关联（补充评论） | 指定原文字幕的字号或颜色修改未应用 |
| ERYE196-037 | [FWXC-690](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3c4f6d2da897f044d49e69703e) | 去重关联（补充评论） | 真实配音后移0.5秒失败 |
| ERYE196-039 | [FWXC-574](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=195cd4ac7bc54c6f328dd09357) | 去重关联（补充评论） | 文字水印显示时段未按5～10秒生效 |
| ERYE196-042、ERYE196-057、ERYE196-061 | [FWXC-575](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a9bc07c8eb8dc0d94121ace240) | 去重关联（补充评论） | 裁头、改字幕和降低BGM的组合编辑未完成 |
| ERYE196-044 | [FWXC-768](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=3b9e443447949f49a9b452a9a3) | 去重关联（补充评论） | 已选视频的首轮自然语言分割定位失败 |
| ERYE196-049 | [FWXC-617](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=d775007ea2d8f4552af9093a6b) | 去重关联（补充评论） | 旧编辑结果卡缺少撤销或历史入口 |
| ERYE196-075、ERYE196-090、ERYE196-092、ERYE196-093、ERYE196-165 | [FWXC-657](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=f569c3849d62bbe138e442fc8e) | 去重关联（补充评论） | 查询已有导出未给出状态或有效下载入口 |
| ERYE196-077、ERYE196-121 | [FWXC-638](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=75f6d73cc651ce744c5f645f63) | 去重关联（补充评论） | 组合编辑成功后结果卡缺少具体变更摘要及定位 |
| ERYE196-084 | [FWXC-643](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=affe091725b22b71473d9d8cf9) | 去重关联（补充评论） | 保存新版后旧导出卡缺少较早版本标识 |
| ERYE196-085、ERYE196-086 | [FWXC-644](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a23cbf73e71ea5b7efb1954859) | 去重关联（补充评论） | 缺少统一任务中心及按工程查看导出任务的入口 |
| ERYE196-087 | [FWXC-645](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=a59bce2867980857a09db9f76e) | 去重关联（补充评论） | 实际渲染中的导出缺少取消入口 |
| ERYE196-088 | [FWXC-656](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=4a62ea586c65a5285fc5fde21f) | 去重关联（补充评论） | 自然语言请求发起并取消导出被拒绝 |
| ERYE196-088、ERYE196-090、ERYE196-091、ERYE196-093 | [FWXC-763](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=aa156d48df48d1011b55c379da) | 去重关联（补充评论） | 当前工程实际导出正确却提示工程ID不一致 |
| ERYE196-063、ERYE196-097、ERYE196-108、ERYE196-116、ERYE196-119、ERYE196-135、ERYE196-137、ERYE196-142、ERYE196-143、ERYE196-152 | [FWXC-317](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e8fa399eb441823ee3171cd4b8) | 去重关联（补充评论） | 字幕明确目标编辑失败或失效目标缺少可操作说明 |
| ERYE196-109、ERYE196-110、ERYE196-120、ERYE196-132、ERYE196-154 | [FWXC-349](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=146528783d86252d98bb53bb98) | 去重关联（补充评论） | 只读查询没有返回实际工程内容 |
| ERYE196-134 | [FWXC-678](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2bdd284d6d2d36e3d13729578d) | 去重关联（补充评论） | 旧分支重做失效时缺少清楚说明 |
| ERYE196-126 | [FWXC-675](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=63bd80e3961a7a0e6f4ae4d71b) | 去重关联（补充评论） | 明确删除视频及原声时仅视频波纹删除 |
| ERYE196-023 | [FWXC-785](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=e17f6fe424adecd9d421b2293d) | 新建 | VFR视频按已给出的合法源帧边界分割仍产生非源帧切点 |
| ERYE196-028 | [FWXC-786](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=abec7a43b6154303fabcb1b333) | 新建 | 导入长句字幕按字符数重新分组后显示时间与讲话不对应 |
| ERYE196-045 | [FWXC-787](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=7601b8dff40d06e0bbda55e485) | 新建 | 同一字幕先删除再修改的矛盾请求未澄清并保存部分删除 |
| ERYE196-051、ERYE196-145 | [FWXC-788](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=5a04a9baac2b3bf95076c1b09f) | 新建 | 重复设置当前值缺少无需修改说明或误报未完成 |
| ERYE196-078 | [FWXC-789](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=6c7e2675d675dd16ba609fd2b0) | 新建 | 单一已打开工程的保存稿自然语言预览失败 |
| ERYE196-091 | [FWXC-790](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=35e44a62db19aeb31d7a99c8d0) | 新建 | 导出前只读询问没有返回具体方案 |
| ERYE196-116 | [FWXC-791](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=29ed4e668df550c18adccc696d) | 新建 | 字幕已保存后状态汇总仍称无法确认已应用 |
| ERYE196-124 | [FWXC-792](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=1955d745fd68b5de3ae908f18b) | 新建 | 明确分割视频及原声时仅视频被分割 |
| ERYE196-132、ERYE196-134、ERYE196-154、ERYE196-157、ERYE196-158、ERYE196-163 | [FWXC-793](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2dff338dc81674ff03fc60613a) | 新建 | 已有实际编辑后自然语言撤销未恢复前值 |
| ERYE196-161 | [FWXC-794](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=2afd57c2938da62d980582bb06) | 新建 | 独立BGM自然语言静音未生效 |

## 去重与证据边界

- 已全量读取582条缺陷索引，并逐项读取相关工作项正文；每次写入前再次核对目标身份及标题。新建另做实时同标题查重，使用唯一同步标识与落盘检查点防止重复创建。
- 同一业务验收点复用原单；关联采用追加本轮九段报告评论、附件及缺少的用例标题编号，保留原正文、状态、负责人和迭代。本批是普通用例失败同步，并非逐一复刻原缺陷的修复回归，因此不据本次相似现象批量改动旧单流程状态。
- ERYE196-039关联FWXC-574，保留云效“不是问题”的既有产品口径，不重新提同类缺陷、不自动重新打开。用例本轮Failed仅保留历史实测。
- ERYE196-044补充唯一轨道/第1段定位后主链路、Undo/Redo均已成功；本次仅将首次定位失败关联FWXC-768，不再重复报告FWXC-576主链路失败。
- ERYE196-023拆分：裁头原声/关联内容未完成关联FWXC-495；VFR合法源PTS分割另新建。CFR下载成片核验通过，VFR MP4本地文件未取得，不报告黑帧或丢帧。
- ERYE196-028只报告长句SRT导入后的字符数重排时间对应问题，未验证原生ASR直接加载路径。
- 077/121实际组合修改、整组撤销/重做已通过，关联FWXC-638仅限其原预期中的结果摘要/定位点；085后台任务最终回填且成片正确，仅关联任务中心缺失。
- 158有效同页分支与中断尝试分开；163译文前置未建立；165仅提交已有成片查询问题，撤销受重开影响不纳入有效撤销失败。各项完整边界随云效审计附件保存。
- 每个问题上传实际对应PNG/JPEG原图并嵌入正文或本轮评论；不修改画面。部分原文件扩展名为.png、实际为JPEG，上传副本仅按真实格式改扩展名，字节与原证据SHA256一致。091/093为2026-11-26补截原历史回复，不是业务重跑。

## 核验结果

- 32项均完成官方API回读：10条新建、22条关联；58条失败全部有至少一项云效映射。
- 所有关联用例编号均存在于最终缺陷标题；九段正文/评论内容、嵌图引用和附件ID/文件名/字节数回读一致。
- 共47次真实截图上传、83个附件回读；图片均保留原始字节，逐例审计附件仅保留必要事实并去除签名链接和本机目录。
- 用例状态、验收范围及固定自动化PLAN / —保持；本次没有Git提交或推送。
