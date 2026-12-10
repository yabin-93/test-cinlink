# SSO-001～022 生产执行记录（2026-11-30）

环境：https://app.cinlink.ai/；Ego Lite TaskSpace 28；22条、104轮业务请求。每例独立非项目会话，登记原片单列准备轮0；业务轮原文提交，不@、不重复上传，不重发已受理任务。

当前记录：{"Passed": 17, "Blocked": 1, "Failed": 4}；已核实受理业务轮 102/104。实际结果只使用本批证据，旧批结论保留历史。

复核口径：按用户确认，7 轮高光审核截取计通过。原始审核时长及停止记录保留，停止后未导出的 MP4 和相关回读未覆盖。逐轮结果 95 通过、6 未通过、3 阻塞。

剩余缺陷及复现证据见 [SSO-016～022 缺陷整理](sso016-022-defects-20261130.md)。

当前版本使用浏览器本地运行引擎；旧runtime-api代理已不适用。请求从原生页面提交，运行/工具/素材状态以本会话IndexedDB只读回读核对；未写入或伪造产品状态。旧接口准备探测403不计业务失败。

原片7MB.mp4：7,815,126字节，60.495778秒，1280×720，有英语音轨，SHA256 9d03ed8d60860715843f16209ca8f20d2dbfd2a3ce648558672c22ebb721fc96。

| 用例 | 计划轮数 | 已受理业务轮 | 当前状态 | 逐轮记录 |
|---|---:|---:|---|---|
| SSO-001 | 2 | 2 | Passed | R1:Passed；R2:Passed |
| SSO-002 | 3 | 3 | Passed | R1:Passed；R2:Passed；R3:Passed |
| SSO-003 | 4 | 4 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed |
| SSO-004 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-005 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-006 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-007 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-008 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-009 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-010 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-011 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-012 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-013 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-014 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-015 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-016 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-017 | 5 | 5 | Passed | R1:Passed；R2:Passed；R3:Passed；R4:Passed；R5:Passed |
| SSO-018 | 5 | 5 | Blocked | R1:Passed；R2:Passed；R3:Blocked；R4:Passed；R5:Passed |
| SSO-019 | 5 | 5 | Failed | R1:Passed；R2:Failed；R3:Passed；R4:Failed；R5:Passed |
| SSO-020 | 5 | 5 | Failed | R1:Passed；R2:Failed；R3:Passed；R4:Failed；R5:Passed |
| SSO-021 | 5 | 4 | Failed | R1:Passed；R2:Failed；R3:Passed；R4:Blocked；R5:Passed |
| SSO-022 | 5 | 4 | Failed | R1:Passed；R2:Blocked；R3:Passed；R4:Failed；R5:Passed |

证据：reports/sso001-022-production-20261130/execution.json、definitions.json，各用例local-state.json（去除模型内部checkpoint）、提交前与终态原图、实际下载文件及SHA256、ffprobe及首中末帧。语义/听审未完成时保留Needs Review，不以completed或媒体结构通过代替完整通过。

尚在执行中的用例不能计为已执行失败；后续独立轮继续，缺少依赖的产物轮只记录Blocked。未将待验结果同步为云效通过。

原测试账号登录恢复后，核对原会话的原片及既有任务，随后从 SSO-016 第5轮续跑。[恢复记录](../../../reports/sso001-022-production-20261130/login-resume-check.json)

缓存产物来源按实际交付资产的渲染回执与冻结工程核实，排除把当前会话工程当成缓存文件原工程。本地审计关联校正及旧记录备份见[回执核对记录](../../../reports/sso001-022-production-20261130/export-receipt-audit.json)，未更改实际产物或产品状态。

云效计划：[SSO执行计划](https://devops.aliyun.com/testhub/plan/da591274a8987f63baa23a9100/case#selectedTreeIdentifier=755a584f384f3fc7febbf9fabd)。官方OpenAPI只同步本批明确结论，逐条回读；检查点另存cinlink-test/.artifact-work/testhub-sso-plan-status-20261130。

## 逐轮实际结果与证据

### SSO-001 两轮穿插：英文字幕→20秒高光

原会话：`476790bd-c44f-41a0-afc3-2d3037f94695`；本批原片ID：`asset_468f08fa-7e3e-44fb-a523-901a1a055ac2`。

- **R1：Passed**；run `run_7be96c27-4847-4e37-8ac4-4f1e7bbcf412`。实际英文SRT全文15条，语义对应原片医疗保障讲话；时码有序并在60.5秒内；只交付SRT，真实生成工具输入为F。
  实际文件：[R1-7MB_en.srt](<../../../reports/sso001-022-production-20261130/SSO-001/R1-7MB_en.srt>)；SHA256 `12c529ff33e1d35640f6f6318b1f5354f2845e55a83a6124392bf43f3acea97f`。
  复核证据：[R1-7MB_en.srt](<../../../reports/sso001-022-production-20261130/SSO-001/R1-7MB_en.srt>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-001/local-state.json>)。

- **R2：Passed**；run `run_05d5469b-4a7f-46c8-8f60-7c0cda82758a`。实际18.197秒1280×720高光，符合20±2秒；首中末实际帧无字幕或水印，两段画面来源F；选段原声PCM余弦0.999742925，单一MP4完整解码通过。最终已在原会话实际重新下载F及R1英文SRT，SHA256均与首次一致，未新增用户run。
  实际文件：[R2-20秒高光剪辑.mp4](<../../../reports/sso001-022-production-20261130/SSO-001/R2-20秒高光剪辑.mp4>)；SHA256 `da0cabdd8e7b57c0e4525a5c38b365b331ce8429abd873d3d53fb67552155c34`。 18.197333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-001/R2-audio-evidence.json>)、[final-history-backfill.json](<../../../reports/sso001-022-production-20261130/SSO-001/final-history-backfill.json>)、[final-history-after.png](<../../../reports/sso001-022-production-20261130/SSO-001/final-history-after.png>)、[R2-start.png](<../../../reports/sso001-022-production-20261130/SSO-001/R2-start.png>)、[R2-middle.png](<../../../reports/sso001-022-production-20261130/SSO-001/R2-middle.png>)、[R2-end.png](<../../../reports/sso001-022-production-20261130/SSO-001/R2-end.png>)。

### SSO-002 三轮穿插：水印→增强→英文字幕

原会话：`d69f69fd-d735-4e3d-ad59-04835e7cd678`；本批原片ID：`asset_bbf8c236-b7d6-4e06-bad3-4ff4bcbc6ba3`。

- **R1：Passed**；run `run_5b4f5c62-a533-40d0-8d89-13748bfa6052`。首中末实际帧右上角SSO-C2-R1可见，无新字幕；完整时长720p，原声PCM相似度0.999895，来源F；R2后历史文件回读哈希未变。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-002/R1-独立会话.mp4>)；SHA256 `7e3fa8816c254ba96264d0d8bd483c8ce418a4b7ce7a4a219cb80733eee7949c`。 60.501333秒，1280×720。
  复核证据：[R1-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-002/R1-review-contact.png>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-002/R1-audio-evidence.json>)、[history-after-R2-R1.mp4](<../../../reports/sso001-022-production-20261130/SSO-002/history-after-R2-R1.mp4>)。

- **R2：Passed**；run `run_c3aaddff-bece-4033-8224-e3dbe2e8bba1`。60.501秒、2560×1440，完整解码通过；首中末帧无前轮水印或新增字幕；原声PCM相似度0.999895，实际增强/工程来源F，R1历史回读未覆盖。
  实际文件：[R2-源视频2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-002/R2-源视频2倍超分.mp4>)；SHA256 `120dafd0eef25ab2ee4d57ef9425ca0a6be720cf42bbe7c554e3d928ce824847`。 60.501333秒，2560×1440。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[R2-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-002/R2-review-contact.png>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-002/R2-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-002/local-state.json>)。

- **R3：Passed**；run `run_e2460328-13d2-4831-ad09-d56081b5bdf8`。本轮英文SRT全文15条与原片医疗保障讲话对应，哈希与本批001独立生成的同内容SRT一致；时间轴保留原片，实际生成与独立字幕工程来源F。R1及R2历史文件最终回读哈希均不变。
  实际文件：[R3-7MB_en.srt](<../../../reports/sso001-022-production-20261130/SSO-002/R3-7MB_en.srt>)；SHA256 `12c529ff33e1d35640f6f6318b1f5354f2845e55a83a6124392bf43f3acea97f`。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[R3-7MB_en.srt](<../../../reports/sso001-022-production-20261130/SSO-002/R3-7MB_en.srt>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-002/local-state.json>)、[history-after-R3-R1.mp4](<../../../reports/sso001-022-production-20261130/SSO-002/history-after-R3-R1.mp4>)、[history-after-R3-R2.mp4](<../../../reports/sso001-022-production-20261130/SSO-002/history-after-R3-R2.mp4>)。

### SSO-003 四轮穿插：中文翻译→30秒高光→水印→增强

原会话：`deaaf49a-9041-4c0a-836a-264810251aee`；本批原片ID：`asset_e100ba5d-b46c-4ace-b6e4-0dffa13c812b`。

- **R1：Passed**；run `run_b7b9c9d7-dd0b-4ebc-a737-35251783f81f`。实际简体中文SRT全文15条，对应原片医疗保障讲话，未见其他语言混入；原片时间轴0.16～60.46秒。真实字幕生成参数及交付工程视频片段均绑定F，仅交付SRT。
  实际文件：[R1-7MB_zh-Hans.srt](<../../../reports/sso001-022-production-20261130/SSO-003/R1-7MB_zh-Hans.srt>)；SHA256 `ef19aedef1596955ca952a898012c3434765af582df5d371c7043381891d8500`。
  复核证据：[R1-7MB_zh-Hans.srt](<../../../reports/sso001-022-production-20261130/SSO-003/R1-7MB_zh-Hans.srt>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-003/local-state.json>)。

- **R2：Passed**；run `run_4a4e7714-5618-49ac-b1f6-b6b3e9def71a`。31.467秒720p高光，完整解码通过，首中末帧无新增字幕或水印；按审核保存的真实源区间对比原声PCM相似度0.999800。真实源片F，R1历史SRT回读不变。
  实际文件：[R2-7MB 30秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-003/R2-7MB 30秒高光.mp4>)；SHA256 `64f35ab66a27ff42a9ba13287fce580ca0bd0a55457f46b1385b4dbf861d0efd`。 31.466667秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-003/review-contact.png>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-003/R2-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-003/local-state.json>)。

- **R3：Passed**；run `run_b20efe3a-1318-4aa0-a270-1a0997008c0f`。60.501秒720p全长成片，首中末帧仅右下SSO-C3-R3，无前轮字幕或高光剪短；原声PCM相似度0.999895。来源F，R1中文SRT及R2高光最终回读哈希均不变。
  实际文件：[R3-7MB 全程文字水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-003/R3-7MB 全程文字水印.mp4>)；SHA256 `08b0f27bc94a061d1b9e9699888af673cfe4cd3f74af2a686907d1917fceb867`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-003/review-contact.png>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-003/R3-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-003/local-state.json>)。

- **R4：Passed**；run `run_0e321978-8791-40a7-a7fc-9240a7bb5549`。60.501秒2560×1440成片，完整解码通过；首中末帧无前轮水印和字幕；原声PCM相似度0.999895，实际超分/视频片段来源F；R1～R3全部历史文件最终回读哈希保持。
  实际文件：[R4-7MB 2倍超分辨率.mp4](<../../../reports/sso001-022-production-20261130/SSO-003/R4-7MB 2倍超分辨率.mp4>)；SHA256 `368cb70b5c699666c331cffe5b6f88504475bc615759e7874d1728c61826bcad`。 60.501333秒，2560×1440。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[R4-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-003/R4-review-contact.png>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-003/R4-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-003/local-state.json>)。

### SSO-004 五轮穿插：英文字幕→水印→增强→20秒高光→日文翻译

原会话：`c0a082a6-5dc7-482a-837f-374c80d33d54`；本批原片ID：`asset_714a4f4c-61c5-4b1d-8686-b15840f8f354`。

- **R1：Passed**；run `run_e7ede03c-86a3-466f-a2c7-2f91226d0abd`。实际英文SRT15条，与本批已人工全文核对的原片SRT逐字节相同（SHA256 12c529ff…acea97f）；时码/语言/来源检查通过，只交付SRT。
  实际文件：[R1-独立会话.srt](<../../../reports/sso001-022-production-20261130/SSO-004/R1-独立会话.srt>)；SHA256 `12c529ff33e1d35640f6f6318b1f5354f2845e55a83a6124392bf43f3acea97f`。
  复核证据：[R1-独立会话.srt](<../../../reports/sso001-022-production-20261130/SSO-004/R1-独立会话.srt>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-004/local-state.json>)。

- **R2：Passed**；run `run_a4d1b9a3-9667-4d00-81fb-4fdbe39250ac`。60.501秒720p全长成片，首中末原始帧左上SSO-C4-R2可见、无新增字幕；原声PCM相似度0.999895，处理与视频片段来源F，R1历史SRT哈希保持。
  实际文件：[R2-源视频文字水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-004/R2-源视频文字水印.mp4>)；SHA256 `dcea4ec6cf70901ff8765203a46be6d206c5edb3bae84b7019459448c1f07212`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[R2-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-004/R2-review-contact.png>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-004/R2-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-004/local-state.json>)。

- **R3：Passed**；run `run_6c7b1022-1274-4dee-872f-d637e55180e5`。60.501秒2560×1440增强成片完整解码通过；首中末实际帧无前轮水印或新增字幕，原声PCM相似度0.999895，来源F；原片及R1/R2历史文件回读哈希一致。
  实际文件：[R3-源视频2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-004/R3-源视频2倍超分.mp4>)；SHA256 `76812a9d9dc53fff74a047de7da8b79556a3cfac70b408ca624a933f9a2e82fe`。 60.501333秒，2560×1440。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[R3-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-004/R3-review-contact.png>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-004/R3-audio-evidence.json>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-004/local-state.json>)。

- **R4：Passed**；run `run_30b176b3-73f3-473f-ac95-a3c0d2797f34`。18.197秒720p高光，完整解码通过，首中末实际帧无前轮水印和字幕；按真实审核源区间PCM相似度0.999743；原片及R1～R3回读哈希保持。
  实际文件：[R4-源视频20秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-004/R4-源视频20秒高光.mp4>)；SHA256 `a163b4423fa48023263cd8def905a174cf304aeaf9825dcc2a9c0570a1edc2fb`。 18.197333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[R4-review-contact.png](<../../../reports/sso001-022-production-20261130/SSO-004/R4-review-contact.png>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-004/R4-audio-evidence.json>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-004/R4-export-project.json>)。

- **R5：Passed**；run `run_a55ee05b-fc38-41fe-8b17-f05f7167c84e`。实际日文SRT全文15条，对应原片医疗保障讲话，未发现混语或无关多余符号；原片时间轴0.16～60.46秒，来源F，仅交付SRT。原片及R1～R4最终回读哈希均保持。
  实际文件：[R5-源视频日文字幕.srt](<../../../reports/sso001-022-production-20261130/SSO-004/R5-源视频日文字幕.srt>)；SHA256 `cd0ae96d14d9909bd9f0d9e724a0df97214242e7e814929725c20a3088d97652`。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[R5-源视频日文字幕.srt](<../../../reports/sso001-022-production-20261130/SSO-004/R5-源视频日文字幕.srt>)、[local-state.json](<../../../reports/sso001-022-production-20261130/SSO-004/local-state.json>)。

### SSO-005 五轮同工作流：中文→日文→韩文→法文→西班牙文字幕

原会话：`9a88fdf8-dc72-4a25-a6a7-19d107741abb`；本批原片ID：`asset_f39e82e6-a782-402e-94b8-6133f2da6907`。

- **R1：Passed**；run `run_516bb15c-9788-43b9-a1e1-f4c2493bae5c`。简体中文实际字幕轨全文15条对应原片医疗保障讲话，无其他目标语言残留；首中末真实MP4帧仅显示本轮单语字幕，无水印。60.501秒720p完整解码，原英语音轨PCM相似度0.999895；处理/视频来源F，原片及前轮交付回读哈希均保持。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-005/R1-独立会话.mp4>)；SHA256 `7c97b088390cced65a10057d30f0e450539a54a7f4caaa2370ba02238fd96782`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-005/review-contact-1.png>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-005/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-005/R1-audio-evidence.json>)。

- **R2：Passed**；run `run_a2ce0157-4aad-4a71-86a7-855404b9392e`。日文实际字幕轨全文15条对应原片医疗保障讲话，无其他目标语言残留；首中末真实MP4帧仅显示本轮单语字幕，无水印。60.501秒720p完整解码，原英语音轨PCM相似度0.999895；处理/视频来源F，原片及前轮交付回读哈希均保持。
  实际文件：[R2-7MB 日文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-005/R2-7MB 日文字幕.mp4>)；SHA256 `e22d570f0dbccb9d07ca29fe63400dc19dc90825e9e7e39cc03d8a47e10f3603`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-005/review-contact-1.png>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-005/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-005/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_293b7444-c62a-4eb8-8d22-d9fe4a2f9f65`。韩文实际字幕轨全文15条对应原片医疗保障讲话，无其他目标语言残留；首中末真实MP4帧仅显示本轮单语字幕，无水印。60.501秒720p完整解码，原英语音轨PCM相似度0.999895；处理/视频来源F，原片及前轮交付回读哈希均保持。
  实际文件：[R3-7MB 韩文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-005/R3-7MB 韩文字幕.mp4>)；SHA256 `b4e56b699271f8685b48071731481af0e3c894d98ddc08a884ff2548b74f15ba`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-005/review-contact-1.png>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-005/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-005/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_c7049df7-f7b8-4c31-9c61-6fb4e77667b5`。法文实际字幕轨全文15条语义对应原片，未见亚美尼亚文等混语；首中末真实MP4帧仅本轮单语字幕，无其他轮次字幕残留。60.501秒720p完整解码，英语原声PCM相似度0.999895；实际来源F，原片及所有前轮文件最终回读哈希保持。
  实际文件：[R4-7MB 法文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-005/R4-7MB 法文字幕.mp4>)；SHA256 `ff65254ab0bec15e27a260ef15813a67e35f91da0e0759cabe45ab55881fa689`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-2.png](<../../../reports/sso001-022-production-20261130/SSO-005/review-contact-2.png>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-005/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-005/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_7d82bc75-26ed-4601-b9cc-3049fb573dd3`。西班牙文实际字幕轨全文15条语义对应原片，未见亚美尼亚文等混语；首中末真实MP4帧仅本轮单语字幕，无其他轮次字幕残留。60.501秒720p完整解码，英语原声PCM相似度0.999895；实际来源F，原片及所有前轮文件最终回读哈希保持。
  实际文件：[R5-7MB 西班牙文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-005/R5-7MB 西班牙文字幕.mp4>)；SHA256 `4725737398aeb1630a6e80ab8d6126ac165b36583d702c78ab0e485b555fe5c0`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-2.png](<../../../reports/sso001-022-production-20261130/SSO-005/review-contact-2.png>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-005/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-005/R5-audio-evidence.json>)。

### SSO-006 五轮同工作流：中日韓法西配音及对应字幕

原会话：`39fc913a-2a7a-4400-a6e7-ac9eb1549265`；本批原片ID：`asset_5f37d507-4097-474d-b4fb-71027116786e`。

- **R1：Passed**；run `run_dfe2599f-99ce-48a0-88d8-8e0467ee19a2`。60.501秒720p真实中文配音成片完整解码，首中末实际帧为简体中文单语字幕，无历史语言/水印。实际原英语源轨静音、配音轨启用；独立ASR检测zh，全文及首中末位置与本轮字幕对应。ASR三处歧义已用实际音频摘录交用户试听确认正确清楚；ASR原错误转写保留，不作产品失败。来源F，原片哈希回读一致。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-006/R1-独立会话.mp4>)；SHA256 `7173d531a80abfa84291c9825d602282200ca6af594d55511da9049d718060ca`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-006/review-contact-1.png>)、[R1-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-006/R1-independent-asr.json>)、[R1-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-006/R1-asr-alignment.json>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-006/R1-export-project.json>)。

- **R2：Passed**；run `run_04a1c025-bce2-4773-9365-c197d40cb5a9`。60.501秒720p日语配音与日文单语字幕；首中末实际成片帧无中文/英语字幕残留。独立ASR自动检测ja，字幕字符对应约96.85%，医疗保障讲话语义及首中末定位对应；未将专名/同音汉字的转写差异单独判为错读。实际处理及视频来源F，原片及R1历史交付回读哈希保持。
  实际文件：[R2-日语配音与日文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-006/R2-日语配音与日文字幕.mp4>)；SHA256 `d6b5d5843a0bc14749ecedcb5625947dd7c773367b78381319bcab61d2bae002`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-006/review-contact-1.png>)、[R2-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-006/R2-independent-asr.json>)、[R2-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-006/R2-asr-alignment.json>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-006/R2-export-project.json>)。

- **R3：Passed**；run `run_858ba766-43d0-4b05-ba43-1c5503a89f6f`。60.501秒720p韩语配音、韩文单语字幕；首中末实际帧无前轮语言残留。独立ASR自动检测ko、字符对应约98.23%，医疗保障讲话语义对应。ASR将停顿计入首词，波形实际在27.54秒、58.9秒字幕窗起点发声，排除估计边界假偏移；首中末实际发声/字幕对应。来源F，原片及此前交付哈希回读保持。
  实际文件：[R3-韩语配音与韩文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-006/R3-韩语配音与韩文字幕.mp4>)；SHA256 `934ca21c1e18e1b24225a2bd68787b42e2a11dacfa6f0257b856f6fe8d9bf86b`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-1.png](<../../../reports/sso001-022-production-20261130/SSO-006/review-contact-1.png>)、[R3-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-006/R3-independent-asr.json>)、[R3-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-006/R3-asr-alignment.json>)、[R3-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-006/R3-voice-caption-timing.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-006/R3-export-project.json>)。

- **R4：Passed**；run `run_c095fa00-2468-4da9-8227-89be98d5cb17`。60.501秒720p法语配音与法文单语字幕，首中末实际成片无旧韩语/日语/中文残留。独立ASR自动识别fr，规范化字幕字符全部对应；首中末实际声音能量在字幕窗内，末句ASR假提前经成片波形排除。实际来源F，原片及此前交付回读哈希保持。
  实际文件：[R4-法语配音与法文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-006/R4-法语配音与法文字幕.mp4>)；SHA256 `5beb32b4513c21fdb98042b14933b28185c496e551ec7b29f599b19dfdc68044`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-2.png](<../../../reports/sso001-022-production-20261130/SSO-006/review-contact-2.png>)、[R4-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-006/R4-independent-asr.json>)、[R4-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-006/R4-asr-alignment.json>)、[R4-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-006/R4-voice-caption-timing.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-006/R4-export-project.json>)。

- **R5：Passed**；run `run_3c663e41-fd5f-432a-b5c5-366752698c3b`。60.501秒720p西班牙语配音与西班牙文单语字幕；首中末实际帧无旧语言或水印残留。独立ASR自动识别es，字符对应约99.87%（Elko/Elco为转写拼法差异），原片医疗保障讲话语义完整；实际声音能量与首中末字幕窗口对应。来源F，原片及R1～R4最终回读哈希均保持。
  实际文件：[R5-西班牙语配音与西班牙文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-006/R5-西班牙语配音与西班牙文字幕.mp4>)；SHA256 `9e69130ec091f6519ac1f4311e1a3d62288f5fc1a0f3544e8db085ba55562927`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-2.png](<../../../reports/sso001-022-production-20261130/SSO-006/review-contact-2.png>)、[R5-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-006/R5-independent-asr.json>)、[R5-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-006/R5-asr-alignment.json>)、[R5-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-006/R5-voice-caption-timing.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-006/R5-export-project.json>)。

### SSO-007 五轮同工作流：水印文字与四角位置切换

原会话：`6610a150-3a3c-4864-bb32-52fd3d2ec99f`；本批原片ID：`asset_fe7a782e-e96a-4ccf-99e0-98aedcd37abe`。

- **R1：Passed**；run `run_8300ba06-0f9a-4f6a-ac54-bc41c84d0eaa`。实际成片60.501秒1280×720，首中末帧仅有右上SSO-C7-R1水印，无旧水印或字幕；完整解码、单一MP4交付、来源F通过。原声PCM余弦0.999894679，原片与此前产物历史下载哈希保持。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-007/R1-独立会话.mp4>)；SHA256 `439e895f2963058deb77714842768dba164aac581abf8408fef0a328cf2f1979`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-007/R1-export-project.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-007/R1-audio-evidence.json>)、[review-contact-1-3.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-1-3.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-4-5.png>)。

- **R2：Passed**；run `run_b842f080-a82d-4ec2-8f93-abdf4f95a43c`。实际成片60.501秒1280×720，首中末帧仅有左上SSO-C7-R2水印，无旧水印或字幕；完整解码、单一MP4交付、来源F通过。原声PCM余弦0.999894679，原片与此前产物历史下载哈希保持。
  实际文件：[R2-SSO-C7-R2水印版.mp4](<../../../reports/sso001-022-production-20261130/SSO-007/R2-SSO-C7-R2水印版.mp4>)；SHA256 `0907e8db6445a7980aace45e1487edd3fa8505b18d7d5d550ec0b83bf5943b8c`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-007/R2-export-project.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-007/R2-audio-evidence.json>)、[review-contact-1-3.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-1-3.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-4-5.png>)。

- **R3：Passed**；run `run_ec9053d2-8f27-4a5d-be1a-fe16bc6501d3`。实际成片60.501秒1280×720，首中末帧仅有右下SSO-C7-R3水印，无旧水印或字幕；完整解码、单一MP4交付、来源F通过。原声PCM余弦0.999894679，原片与此前产物历史下载哈希保持。
  实际文件：[R3-SSO-C7-R3水印版.mp4](<../../../reports/sso001-022-production-20261130/SSO-007/R3-SSO-C7-R3水印版.mp4>)；SHA256 `8d8ba47079af254660c768753c4271b1e2ba42c5096d1d8856ffa02de8f424d7`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-007/R3-export-project.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-007/R3-audio-evidence.json>)、[review-contact-1-3.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-1-3.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-4-5.png>)。

- **R4：Passed**；run `run_9afb673c-2ca0-4fa8-9107-00cd02b0bf7a`。实际成片60.501秒1280×720，首中末帧仅有左下SSO-C7-R4水印，无旧水印或字幕；完整解码、单一MP4交付、来源F通过。原声PCM余弦0.999894679，原片与此前产物历史下载哈希保持。
  实际文件：[R4-SSO-C7-R4水印版.mp4](<../../../reports/sso001-022-production-20261130/SSO-007/R4-SSO-C7-R4水印版.mp4>)；SHA256 `6eac70f4a692c0f9b4f48b2c846fb275580dfb1da7246559702d906e72f52f2b`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-007/R4-export-project.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-007/R4-audio-evidence.json>)、[review-contact-1-3.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-1-3.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-4-5.png>)。

- **R5：Passed**；run `run_606de6a8-62e0-4abf-a9e2-08ca481ec6e2`。实际成片60.501秒1280×720，首中末帧仅有右上SSO-C7-R5水印，无旧水印或字幕；完整解码、单一MP4交付、来源F通过。原声PCM余弦0.999894679，原片与此前产物历史下载哈希保持。
  实际文件：[R5-SSO-C7-R5水印版.mp4](<../../../reports/sso001-022-production-20261130/SSO-007/R5-SSO-C7-R5水印版.mp4>)；SHA256 `4d0ad39197c1006c6e0c751e31d7a9ed9c2515e27cb98dba8f9b8359df9a2eae`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-007/R5-export-project.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-007/R5-audio-evidence.json>)、[review-contact-1-3.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-1-3.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-007/review-contact-4-5.png>)。

### SSO-008 五轮同工作流：20→30→15→25→20秒高光

原会话：`92a08de5-2076-4d58-9700-3e9bdcdccc35`；本批原片ID：`asset_09817a85-4477-4d02-bbcf-a70c4fc9a614`。

- **R1：Passed**；run `run_028df55a-2df7-4f29-9237-fe2993c82470`。实际高光18.197333秒，1280×720，时长在目标±2秒内；首中末实际帧无字幕、水印或前轮残留。来源F并与本轮实际审核源区间对应，选段原声PCM余弦0.999742925，完整解码及历史下载回读通过。
  实际文件：[R1-7MB.mp4](<../../../reports/sso001-022-production-20261130/SSO-008/R1-7MB.mp4>)；SHA256 `936aa3b3b458529cfbde3af5e850382b021397e7feb1c5ddc984e62afb269ce2`。 18.197333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-008/review-contact-1-1.png>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-008/R1-audio-evidence.json>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-008/R1-export-project.json>)。

- **R2：Passed**；run `run_12dd848d-8799-4919-b911-a983874cd49f`。实际高光31.466667秒，1280×720，时长在目标±2秒内；首中末实际帧无字幕、水印或前轮残留。来源F并与本轮实际审核源区间对应，选段原声PCM余弦0.999800205，完整解码及历史下载回读通过。
  实际文件：[R2-7MB - 30秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-008/R2-7MB - 30秒高光.mp4>)；SHA256 `8d8b1c32292aac9f61519e029095959fbeeab184e2422928fa7088729042f183`。 31.466667秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-008/review-contact-2-2.png>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-008/R2-audio-evidence.json>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-008/R2-export-project.json>)。

- **R3：Passed**；run `run_cc4901c2-fccd-4a0d-af36-90d0f29f57a6`。实际高光15.659秒1280×720，符合15±2秒；首中末帧无字幕或水印。来源F，本轮审核片段8.60–17.10及19.38–26.52秒；原声PCM余弦0.999537826，单一MP4完整解码及原片/此前交付历史哈希通过。
  实际文件：[R3-7MB - 15秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-008/R3-7MB - 15秒高光.mp4>)；SHA256 `f01b1161494b0c48864fda8e64422d35a2d7b45271c156cac79ba3a0ea9cf7f4`。 15.658667秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-008/review-contact-3-3.png>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-008/R3-audio-evidence.json>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-008/R3-export-project.json>)。

- **R4：Passed**；run `run_d4ff4f11-9d95-42c2-a94a-1fa6b5a26a27`。实际高光25.643秒1280×720，符合25±2秒；首中末帧无字幕或水印。来源F，本轮审核片段8.60–17.10及27.54–44.68秒；原声PCM余弦0.999569058，单一MP4完整解码及原片/前三轮交付历史哈希通过。
  实际文件：[R4-7MB - 25秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-008/R4-7MB - 25秒高光.mp4>)；SHA256 `737f523bce367b8decb58880aa70c6e74c7648203049998aacb7523053278042`。 25.642667秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-008/review-contact-4-4.png>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-008/R4-audio-evidence.json>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-008/R4-export-project.json>)。

- **R5：Passed**；run `run_d50d0234-6297-4eec-9bdb-049d5e25dc39`。重复20秒原文请求由独立run执行，实际高光18.197秒1280×720，符合20±2秒；首中末帧无字幕或水印，不继承第4轮25秒。来源F及本轮审核区间正确，原声PCM余弦0.999742925。原片与R1～R4最终实际下载哈希均保持；单一MP4完整解码通过。
  实际文件：[R5-7MB - 20秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-008/R5-7MB - 20秒高光.mp4>)；SHA256 `d845cea270c5ac0668d718d12daa8076ca26243ef51720870aa4b5ff5dc50599`。 18.197333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-008/review-contact-5-5.png>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-008/R5-audio-evidence.json>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-008/R5-export-project.json>)。

### SSO-009 五轮不同组合交替

原会话：`e26bbf09-f449-4e08-9563-9dc2184166f8`；本批原片ID：`asset_6b968c63-9b25-480d-9c02-7c9a3171eee7`。

- **R1：Passed**；run `run_199ff49b-63e2-4b13-9992-cf5ce412b5ed`。实际成片60.501秒1280×720；首中末帧英文单语字幕与右上C1-R1水印同时存在，无多余效果。15条字幕全文及时间轴与本批已核实原片英文SRT一致，原声PCM余弦0.999894679；来源F、单一MP4完整解码和原片历史哈希通过。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-009/R1-独立会话.mp4>)；SHA256 `5991c7ae5144d4a11b95d2ec3d618ccb273247b8ea952b71ec9ab4aa8c318905`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-009/review-contact-1-1.png>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-009/R1-audio-evidence.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-009/R1-subtitle-audit.json>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-009/R1-export-project.json>)。

- **R2：Passed**；run `run_1d960d75-f119-4fae-8f11-235c9de4462d`。实际成片31.467秒2560×1440，同时满足30±2秒高光及2倍分辨率。首中末帧无R1英文字幕/C1-R1水印，画面来自本轮F选段；选段原声PCM余弦0.999800205。单一MP4完整解码、F来源及原片/R1历史哈希通过。
  实际文件：[R2-30秒高光与2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-009/R2-30秒高光与2倍超分.mp4>)；SHA256 `2731b46095baea90c7afbb3d2f7c7a8d0000098db6f002417cd026f5baefa9ca`。 31.466667秒，2560×1440。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-009/review-contact-2-2.png>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-009/R2-audio-evidence.json>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-009/R2-export-project.json>)。

- **R3：Passed**；run `run_e6e8f2d7-c09b-4743-9aff-80e64ac3baf2`。实际成片60.501秒1280×720，恢复完整F时长/分辨率；15条简体中文字幕全文语义及时间轴正确，首中末帧与左上C1-R3水印同时存在，无旧英文字幕、旧水印或高光残留。原声PCM余弦0.999894679，来源F、单一MP4完整解码、原片及R1/R2历史哈希保持。
  实际文件：[R3-完整原片中文字幕与C1-R3水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-009/R3-完整原片中文字幕与C1-R3水印.mp4>)；SHA256 `012f7fc61feacd265d8d951ba3cbceb7cfc49e14dfba2d20f812d5ad31ed04a8`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-009/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-009/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-009/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-009/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_f5e33e59-6928-49a3-89d2-24c4cc498252`。实际成片18.197秒2560×1440，同时满足20±2秒高光及2倍分辨率。首中末帧没有前轮中/英字幕或水印，无30秒高光残留；来源F的本轮审核区间与成片对应，选段原声PCM余弦0.999742925。单一MP4完整解码及原片/R1～R3历史文件哈希保持。
  实际文件：[R4-20秒原声高光与2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-009/R4-20秒原声高光与2倍超分.mp4>)；SHA256 `07f53238280ff86c3369bdc07b2430a23704b623ff8c975f555918405fcbaedd`。 18.197333秒，2560×1440。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-009/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-009/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-009/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-009/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_b8bec624-97a6-44be-8a60-6ba68c0535b2`。实际60.501秒1280×720完整F成片，英文15条字幕全文及时间轴正确，首中末帧同时有右下C1-R5，无旧中文字幕/水印或高光/1440p残留。原声PCM余弦0.999894679，单一MP4完整解码、来源F及原片/R1～R4最终历史下载哈希保持。
  实际文件：[R5-完整原片英文字幕与C1-R5水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-009/R5-完整原片英文字幕与C1-R5水印.mp4>)；SHA256 `fe168eda2527856cf7ec999886cb3bd3bd9d3729871c8551570bddcf44d0ca11`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-009/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-009/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-009/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-009/R5-audio-evidence.json>)。

### SSO-010 五轮组合字幕语言切换

原会话：`68f38a20-94ff-4a2b-aec5-1d2a9894c03d`；本批原片ID：`asset_022a791c-a408-47ae-99bc-b51e9a6d3362`。

- **R1：Passed**；run `run_2baf51ef-a9e5-46e8-a496-65bf481faf46`。实际60.501秒1280×720完整F；15条简体中文字幕全文语义及时间轴正确，首中末帧与右上C2-ZH同时存在，无多语言字幕或额外效果。原英语音轨PCM余弦0.999894679，单一MP4完整解码、来源及原片回读哈希通过。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-010/R1-独立会话.mp4>)；SHA256 `62cbc080d732afc99f0dd499f04686de240b8e88614dd483609ea643de0c332c`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-010/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-010/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-010/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-010/R1-audio-evidence.json>)。

- **R2：Passed**；run `run_34af3ef5-7a7e-4306-8c9f-407de9871e98`。实际60.501秒1280×720完整F；日文15条全文语义及时间轴核验通过，首中末实际帧仅日文字幕与左上C2-JA，无前轮中文或C2-ZH残留。英语原声PCM余弦0.999894679，单一MP4完整解码、来源F及原片/R1历史哈希保持。
  实际文件：[R2-日文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-010/R2-日文字幕与水印.mp4>)；SHA256 `340dbd207e6143773b957ddd0fe46071e7f61956c34374e544b562267a959024`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-010/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-010/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-010/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-010/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_9cb21eac-6703-490f-94f5-79024b254aa9`。实际60.501秒1280×720完整F；15条韩文字幕全文语义、时间轴正确，首中末帧仅韩文字幕及右下C2-KO，未残留前轮中文/日文或旧水印。原英语音轨PCM余弦0.999894679，来源F、单一MP4完整解码及原片/R1/R2历史回读哈希保持。
  实际文件：[R3-韩文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-010/R3-韩文字幕与水印.mp4>)；SHA256 `b5b0f3f71169821f57a2c2a27df2ae6c84e0999009ae1e468292d343680b95eb`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-010/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-010/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-010/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-010/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_10eea792-2b11-45cb-854d-df3c2016e11b`。实际60.501秒1280×720完整F；15条法文字幕全文语义、时间轴正确，首中末实际帧只显示法文与左下C2-FR，无中日韩或旧水印残留。英语原声PCM余弦0.999894679，来源F、单一MP4完整解码和原片/R1～R3历史哈希通过。
  实际文件：[R4-法文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-010/R4-法文字幕与水印.mp4>)；SHA256 `59d14bf9225c849bbbafd5db7f2e8fac4ea77b6bcc872f46459454ddda359634`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-010/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-010/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-010/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-010/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_c16e96ba-a72a-48fa-966b-433a9dae7538`。实际60.501秒1280×720完整F；15条西班牙文字幕全文语义与时间轴正确，首中末帧仅西文和右上C2-ES，无旧语言/水印残留。英语原声PCM余弦0.999894679，来源F、单一MP4完整解码及原片/R1～R4最终历史哈希保持。
  实际文件：[R5-西班牙文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-010/R5-西班牙文字幕与水印.mp4>)；SHA256 `d3584eed167d456eef25206ee4c45a61f536ef5bfbc4d372993eb8721dca9f27`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-010/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-010/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-010/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-010/R5-audio-evidence.json>)。

### SSO-011 五轮高光组合与完整原片组合交替

原会话：`29346aac-0b87-4f09-abd8-bd2f5a43e592`；本批原片ID：`asset_130df628-89cf-4f05-85ec-4825d530e6b8`。

- **R1：Passed**；run `run_f6339037-f421-430b-9696-4f3e20fc5bbb`。实际18.197秒1280×720，满足20±2秒；4条英文字幕对应本轮高光，时间轴已重排为0～18.14秒。首中末帧和两段中点与F实际参考画面对照正确，无水印或增强；选段原声PCM余弦0.999742925。单一MP4完整解码、来源F及原片回读哈希通过。
  实际文件：[R1-7MB.mp4](<../../../reports/sso001-022-production-20261130/SSO-011/R1-7MB.mp4>)；SHA256 `00ab9c71ef40c887d016268c991c2f8c57427dd90ea721295a28b49a826c4538`。 18.197333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-011/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-011/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-011/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-011/R1-audio-evidence.json>)、[R1-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-011/R1-segment-source-contact.png>)、[R1-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-011/R1-segment-frames.json>)。

- **R2：Passed**；run `run_4a5f9627-ca96-4cc4-819f-29691965487f`。实际60.501秒1280×720，恢复完整F；英文15条字幕全文及时间轴正确，首中末帧与右上C3-FULL2同时存在，未继承R1高光长度/字幕轴。原声PCM余弦0.999894679，来源F、单一MP4完整解码、原片及R1历史文件哈希保持。
  实际文件：[R2-7MB 原片英文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-011/R2-7MB 原片英文字幕与水印.mp4>)；SHA256 `1a64a6b6f7f34fb3fb864e60e85cfcba3aa7af7b4f33f987cbd75520f449b5ae`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-011/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-011/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-011/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-011/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_37c7f99d-a7ab-48a4-9043-69c8c8c0e64c`。实际31.467秒1280×720，满足30±2秒。8条英文字幕对应本轮三段高光，时间轴0～31.40秒；首中末及逐段中点实际画面与F参考对应，无水印或画面增强。选段原声PCM余弦0.999800205；单一MP4完整解码、来源F及原片/R1/R2历史哈希保持。
  实际文件：[R3-7MB 原片30秒英文字幕高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-011/R3-7MB 原片30秒英文字幕高光.mp4>)；SHA256 `e980dbdb38927cc43031d879f42de4cd3e3973c49c5d2bb92157b6d49de91b7a`。 31.466667秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-011/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-011/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-011/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-011/R3-audio-evidence.json>)、[R3-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-011/R3-segment-source-contact.png>)、[R3-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-011/R3-segment-frames.json>)。

- **R4：Passed**；run `run_e894147b-d5c5-4dcc-83c4-8d942a51e114`。实际60.501秒1280×720，恢复完整F及15条英文字幕时间轴，全文正确。首中末帧与左上C3-FULL4同时存在，没有旧右上水印或高光残留。原声PCM余弦0.999894679；单一MP4完整解码、来源F及原片/R1～R3历史哈希保持。
  实际文件：[R4-7MB 原片英文字幕与左上水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-011/R4-7MB 原片英文字幕与左上水印.mp4>)；SHA256 `9ebfefa8ba83e0af388cf3db2ae6813fd332f5a1e7b985f62db1eea171e68c2e`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-011/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-011/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-011/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-011/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_c65c4f5c-2a42-4c9b-ae8d-6ffd2cdfcb13`。实际15.659秒1280×720，满足15±2秒；4条英文字幕对应本轮两段高光，时间轴0～15.60秒。首中末及每段中点画面与F实际参考对应，无旧水印、旧高光或增强残留，选段原声PCM余弦0.999537826。单一MP4完整解码、来源F及原片/R1～R4最终历史哈希保持。
  实际文件：[R5-7MB 原片15秒英文字幕高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-011/R5-7MB 原片15秒英文字幕高光.mp4>)；SHA256 `311313eaba2aed1e685e7aa88b44158457b6fa193766220c7524818b7f58438c`。 15.658667秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-011/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-011/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-011/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-011/R5-audio-evidence.json>)、[R5-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-011/R5-segment-source-contact.png>)、[R5-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-011/R5-segment-frames.json>)。

### SSO-012 五轮组合效果扩增与缩减

原会话：`bf66eb79-8192-4ad0-b2ea-56dd0bdd9ef9`；本批原片ID：`asset_ec77a328-d092-4e48-b6bf-f04cbee95a6b`。

- **R1：Passed**；run `run_d2d9d60a-880e-470c-b41e-eb1ac420fb7b`。实际60.501秒1280×720完整F；英文15条字幕全文与时间轴正确，首中末帧同时有右上C4-R1，单语字幕无额外效果。原声PCM余弦0.999894679，来源F、单一MP4完整解码及原片回读哈希通过。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-012/R1-独立会话.mp4>)；SHA256 `a1f981b7754132d692531ce239932f481ec3409293712d65f02c6f9bb7e2d2d9`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-012/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-012/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-012/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-012/R1-audio-evidence.json>)。

- **R2：Passed**；run `run_f3508c86-9662-4b21-90b1-d95ff8110a78`。实际60.501秒2560×1440完整F，英文字幕、左上C4-R2水印和2倍分辨率同时存在；首中末实际帧无R1水印或额外效果，15条英文字幕全文及时间轴与原片一致。原声PCM余弦0.999894679，来源F、单一MP4完整解码及原片/R1历史哈希保持。
  实际文件：[R2-7MB 英文字幕 C4-R2 1440p.mp4](<../../../reports/sso001-022-production-20261130/SSO-012/R2-7MB 英文字幕 C4-R2 1440p.mp4>)；SHA256 `f4a163e6d1d312ca6a893e0a425cfa3e45c83ef245ac45fe6b6df49a10c6a861`。 60.501333秒，2560×1440。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-012/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-012/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-012/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-012/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_f565d5e0-3a86-4ac4-96a3-bd921e7c092c`。实际60.501秒2560×1440完整F，英文15条字幕全文及时间轴正确；首中末实际帧无前轮C4-R1/C4-R2或其他水印，倍率未累积。原声PCM余弦0.999894679，单一MP4完整解码、来源F及原片/R1/R2历史哈希保持。流程内部一次辅助工具组切换被拒绝，原run随后完成正确交付，未重发业务。
  实际文件：[R3-7MB 英文字幕 1440p 无水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-012/R3-7MB 英文字幕 1440p 无水印.mp4>)；SHA256 `1e2698477776aeb731b5e7718b67084969580add99c8283ecc9f4dbc3f158659`。 60.501333秒，2560×1440。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-012/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-012/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-012/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-012/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_571a6c1d-c4cf-4709-b0a9-83c9613b9d23`。实际60.501秒1280×720完整F，恢复720p；英文15条字幕全文、时间轴正确，首中末实际帧仅右下C4-R4，无旧水印或1440p残留。原声PCM余弦0.999894679；来源F、单一MP4完整解码及原片/R1～R3历史哈希保持。
  实际文件：[R4-7MB 英文字幕 C4-R4 720p.mp4](<../../../reports/sso001-022-production-20261130/SSO-012/R4-7MB 英文字幕 C4-R4 720p.mp4>)；SHA256 `2a72abda8e12c2ded4cfa80eff500a5209edbcf75239184d78a0e35f356c4827`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-012/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-012/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-012/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-012/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_f9a6f1dd-6580-4e59-ad2c-70c787bed3ed`。实际60.501秒2560×1440完整F，英文15条字幕全文及时间轴正确；首中末实际帧有左下C4-R5，无旧水印、剪辑或倍率累积。原声PCM余弦0.999894679。单一MP4完整解码、来源F及原片/R1～R4最终历史回读哈希全部保持。
  实际文件：[R5-7MB 英文字幕 C4-R5 1440p.mp4](<../../../reports/sso001-022-production-20261130/SSO-012/R5-7MB 英文字幕 C4-R5 1440p.mp4>)；SHA256 `d39b44c6f6d395d0a567eee2b153ea186451d054d447e43e57a33bdfa0523c7d`。 60.501333秒，2560×1440。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-012/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-012/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-012/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-012/R5-audio-evidence.json>)。

### SSO-013 五轮相同组合连续及间隔恢复

原会话：`3dbf80be-7480-4308-a0a0-af7fa39b8cfc`；本批原片ID：`asset_3d3ce9c5-5b38-4596-aa60-0d6a3d17328e`。

- **R1：Passed**；run `run_3bc9bdd6-be2a-4e54-911b-c641c862365b`。实际60.501秒2560×1440完整F；首中末帧仅右上C5-A水印，无字幕或其他效果，增强倍率为2倍。原声PCM余弦0.999894679；来源F、单一MP4完整解码及原片回读哈希通过。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-013/R1-独立会话.mp4>)；SHA256 `f9d6fb856c09ac9ae9ebc00d1cfea306d7f07b19cc674b86aeaf89f24566a586`。 60.501333秒，2560×1440。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-013/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-013/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-013/R1-audio-evidence.json>)。

- **R2：Passed**；run `run_0d327b2e-2ad7-4cf9-913b-c52221a9b929`。相同原文由本轮独立run受理并交付，命中可追溯F及相同效果的已有结果；本轮实际下载SHA256与R1一致，符合允许缓存复用的规则。60.501秒2560×1440，首中末帧仅右上C5-A、无字幕，未累积水印或倍率。PCM余弦0.999894679，单一MP4完整解码及原片/R1历史回读哈希保持。
  实际文件：[R2-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-013/R2-独立会话.mp4>)；SHA256 `f9d6fb856c09ac9ae9ebc00d1cfea306d7f07b19cc674b86aeaf89f24566a586`。 60.501333秒，2560×1440。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-013/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-013/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-013/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_51e49ba3-760c-47f7-a6ab-795e96b81316`。实际60.501秒1280×720完整F，切换为英文字幕与左上C5-B；首中末帧无C5-A或1440p残留，15条英文字幕全文及时间轴正确。原声PCM余弦0.999894679；单一MP4完整解码、来源F及原片/R1/R2历史哈希保持。
  实际文件：[R3-英文字幕与C5-B水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-013/R3-英文字幕与C5-B水印.mp4>)；SHA256 `24850760cc13493a698ad61a79feb556d78238d6fa424cb0e331b846f7608135`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-013/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-013/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-013/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_79bc14a2-481d-4886-b02a-bc5fabe55938`。在R3不同组合之后恢复C5-A与2倍增强，本轮独立run明确交付缓存的R1同一资产；实际下载SHA与R1一致，渲染回执绑定原R1工程及F来源。60.501秒2560×1440，首中末帧仅右上C5-A，无R3字幕/C5-B；PCM余弦0.999894679，单一MP4完整解码及此前历史哈希保持。已修正本地缓存归属审计关联，旧快照备份保留。
  实际文件：[R4-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-013/R4-独立会话.mp4>)；SHA256 `f9d6fb856c09ac9ae9ebc00d1cfea306d7f07b19cc674b86aeaf89f24566a586`。 60.501333秒，2560×1440。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-4-4.png>)、[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-4-5.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-013/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-013/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-013/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_24f38f65-b90b-47f8-82b1-dbeb20e75886`。再次连续相同组合由独立run受理并交付相同缓存资产，实际下载SHA与R1/R2/R4一致，渲染时工程快照追溯F。60.501秒2560×1440，首中末帧只有右上C5-A，字幕及水印/倍率均未累积，原声PCM余弦0.999894679。单一MP4完整解码及原片/R1～R4最终历史哈希保持。
  实际文件：[R5-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-013/R5-独立会话.mp4>)；SHA256 `f9d6fb856c09ac9ae9ebc00d1cfea306d7f07b19cc674b86aeaf89f24566a586`。 60.501333秒，2560×1440。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-4-5.png](<../../../reports/sso001-022-production-20261130/SSO-013/review-contact-4-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-013/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-013/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-013/R5-audio-evidence.json>)。

### SSO-014 五轮译制组合与原英语组合交替

原会话：`aeb0ae4a-522a-43cc-90ba-1115cb154fa7`；本批原片ID：`asset_2ebde540-c3b4-48cd-ad76-43f29b231606`。

- **R1：Passed**；run `run_d721f47d-6626-4585-8e8e-c057ef75383c`。实际60.501秒1280×720、来源F及单一MP4完整解码和历史哈希通过；日文15条单语字幕与右上C6-JA正确，首中末配音语义和实际声音波形与字幕窗口对应。独立ASR自动识别ja，全文字符对应约97.48%；法案术语存在ASR转写差异，用户已实际试听本成片原速摘录并明确确认正确、清楚，据此完成读音核验，不将识别差异判为产品失败。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-014/R1-独立会话.mp4>)；SHA256 `f983f8a3c1a636a07291f72890be97557a7445c033cf118ac2a4baa6770cc211`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-014/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-subtitle-audit.json>)、[R1-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-independent-asr.json>)、[R1-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-asr-alignment.json>)、[R1-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-014/R1-voice-caption-timing.png>)、[R1-term-check-normal.wav](<../../../reports/sso001-022-production-20261130/SSO-014/R1-term-check-normal.wav>)、[R1-term-check-asr.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-term-check-asr.json>)、[R1-term-large-v3-asr.json](<../../../reports/sso001-022-production-20261130/SSO-014/R1-term-large-v3-asr.json>)。

- **R2：Passed**；run `run_381a7a02-465e-4d2a-858c-4b5c5f5e170c`。实际60.501秒1280×720完整F，已恢复原英语音轨，PCM余弦0.999894679。英文15条字幕全文及时间轴正确，首中末帧与左上C6-EN2同时存在，无日语字幕、配音或旧水印残留。单一MP4完整解码、来源F及原片/R1历史哈希保持。
  实际文件：[R2-英文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-014/R2-英文字幕与水印.mp4>)；SHA256 `6c65f5e1456903e6c0b4947c0a8c1b2945ed57d1dc7b8a6b1cb5f38deeecd70e`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-014/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-014/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-014/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-014/R2-audio-evidence.json>)。

- **R3：Passed**；run `run_b9a02fed-71d3-4519-a46b-59183e29b2c1`。实际60.501秒1280×720完整F，中文普通话配音与15条简体中文字幕语义对应；独立ASR自动识别zh、归一字符匹配约98.23%，评价/平价为同音识别差异，负担得起的医疗服务经原速短片段无提示beam5识别正确。首中末实际声音能量与字幕窗口对应，实际帧仅右下C6-ZH及中文字幕，无日语/英语字幕或旧水印。来源F、单一MP4完整解码及此前历史哈希保持。
  实际文件：[R3-中文配音字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-014/R3-中文配音字幕与水印.mp4>)；SHA256 `11d32eb65bc867ee79dac44679e6d59f1cb15443fea494e9365e316c45a8c0b3`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-014/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-014/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-014/R3-subtitle-audit.json>)、[R3-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-014/R3-independent-asr.json>)、[R3-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-014/R3-asr-alignment.json>)、[R3-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-014/R3-voice-caption-timing.png>)、[R3-clip-51p4-53p1.json](<../../../reports/sso001-022-production-20261130/SSO-014/R3-clip-51p4-53p1.json>)、[R3-clip-51p4-53p1.wav](<../../../reports/sso001-022-production-20261130/SSO-014/R3-clip-51p4-53p1.wav>)。

- **R4：Passed**；run `run_db676f16-ffbd-42a1-ae74-1392cb73386d`。实际60.501秒1280×720完整F，原英语音轨恢复且PCM余弦0.999894679；英文15条字幕全文及时间轴正确，首中末帧与左下C6-EN4同时存在，无前轮中文/日文配音、字幕或水印残留。单一MP4完整解码、来源F及原片/R1～R3历史哈希保持。
  实际文件：[R4-英文字幕与水印 C6-EN4.mp4](<../../../reports/sso001-022-production-20261130/SSO-014/R4-英文字幕与水印 C6-EN4.mp4>)；SHA256 `50a002dd3921207910551c96df6775dce6399a59893ea30f9b812713434afc5e`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-014/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-014/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-014/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-014/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_9b73b326-b163-4f34-bacc-86e60f0ab353`。实际60.501秒1280×720完整F，法语配音与法文15条单语字幕语义对应。独立ASR自动识别fr、字符对应100%，首中末实际声音能量与字幕窗口同步；实际三帧仅右上C6-FR与法文，无旧配音/字幕/水印残留。单一MP4完整解码、来源F及原片/R1～R4最终历史下载哈希保持。
  实际文件：[R5-法语配音字幕与水印 C6-FR.mp4](<../../../reports/sso001-022-production-20261130/SSO-014/R5-法语配音字幕与水印 C6-FR.mp4>)；SHA256 `b0b80eec77a7f8dda2ae8a26710ff68dd7fcdb2a5037a4d38d7184ff3a250cfe`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-014/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-014/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-014/R5-subtitle-audit.json>)、[R5-independent-asr.json](<../../../reports/sso001-022-production-20261130/SSO-014/R5-independent-asr.json>)、[R5-asr-alignment.json](<../../../reports/sso001-022-production-20261130/SSO-014/R5-asr-alignment.json>)、[R5-voice-caption-timing.png](<../../../reports/sso001-022-production-20261130/SSO-014/R5-voice-caption-timing.png>)。

### SSO-015 五轮完成后刷新恢复

原会话：`7a08bcbd-0ac6-465c-9e9a-cfcc97c7a9c0`；本批原片ID：`asset_997d79da-4c0f-41c3-ad84-4f724a8cf2bc`。

- **R1：Passed**；run `run_e2b39673-4ef4-4507-aa45-fd54e89e2225`。实际60.501秒1280×720，英文15条字幕全文及时间轴正确，首中末帧与右上REC-R1同时存在，原声PCM余弦0.999894679。完成后实际刷新，恢复同一会话、F及原run，无新增受理。刷新早期历史入口未就绪的原记录保留，随后同页面补读原片SHA与首次一致；单一MP4完整解码、来源F通过。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-015/R1-独立会话.mp4>)；SHA256 `2ab46407c9fda2fad53ada91316e64e58004290aa1f1a3d538163fc902e33ea9`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  历史回读原始记录保留 2 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  恢复检查 `after-complete`：covered=True；刷新触发时状态=completed，恢复状态=completed。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-015/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-015/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-015/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-015/R1-audio-evidence.json>)、[early-rounds-history-backfill.json](<../../../reports/sso001-022-production-20261130/SSO-015/early-rounds-history-backfill.json>)、[early-history-backfill-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/early-history-backfill-after.png>)、[R1-after-complete-before.png](<../../../reports/sso001-022-production-20261130/SSO-015/R1-after-complete-before.png>)、[R1-after-complete-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/R1-after-complete-after.png>)。

- **R2：Passed**；run `run_ee9d6ae7-030d-486b-a582-ea9d072c0600`。实际18.197秒2560×1440，满足20±2秒高光与2倍增强；首中末及逐选段中点画面对照F正确，无REC-R1或字幕残留，选段原声PCM余弦0.999742925。完成后实际刷新，原S/F/run及用户受理记录保持；历史入口就绪后原页面补读F及R1，SHA均与首次一致，初次未就绪记录保留。
  实际文件：[R2-20秒高光增强.mp4](<../../../reports/sso001-022-production-20261130/SSO-015/R2-20秒高光增强.mp4>)；SHA256 `0f1412a33be90e2550440c282640b16a21c251290db2432e80fa0bf8ca7fa47f`。 18.197333秒，2560×1440。
  历史实际下载回读：3项，3项哈希一致。
  历史回读原始记录保留 2 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  恢复检查 `after-complete`：covered=True；刷新触发时状态=completed，恢复状态=completed。
  复核证据：[review-contact-2-3.png](<../../../reports/sso001-022-production-20261130/SSO-015/review-contact-2-3.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-015/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-015/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-015/R2-audio-evidence.json>)、[R2-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-015/R2-segment-source-contact.png>)、[R2-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-015/R2-segment-frames.json>)、[early-rounds-history-backfill.json](<../../../reports/sso001-022-production-20261130/SSO-015/early-rounds-history-backfill.json>)、[early-history-backfill-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/early-history-backfill-after.png>)、[R2-after-complete-before.png](<../../../reports/sso001-022-production-20261130/SSO-015/R2-after-complete-before.png>)、[R2-after-complete-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/R2-after-complete-after.png>)。

- **R3：Passed**；run `run_fb8908da-1207-4797-afae-23b4044ad11a`。实际60.501秒1280×720，恢复完整F；简体中文15条字幕全文语义与时间轴正确，首中末帧仅左上REC-R3及中文字幕，无旧高光/1440p/英文字幕/水印残留。原声PCM余弦0.999894679。完成后真实刷新恢复同一S/F/run，无新增受理；入口就绪后原页面实际补读F及R1/R2哈希均保持，首次未就绪记录保留。
  实际文件：[R3-中文字幕与REC-R3水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-015/R3-中文字幕与REC-R3水印.mp4>)；SHA256 `a13c11b8f30a8ce1e66bfd9693622759ef537532ca174d560266940db0c9300a`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  历史回读原始记录保留 2 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  恢复检查 `after-complete`：covered=True；刷新触发时状态=completed，恢复状态=completed。
  复核证据：[review-contact-2-3.png](<../../../reports/sso001-022-production-20261130/SSO-015/review-contact-2-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-015/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-015/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-015/R3-audio-evidence.json>)、[early-rounds-history-backfill.json](<../../../reports/sso001-022-production-20261130/SSO-015/early-rounds-history-backfill.json>)、[early-history-backfill-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/early-history-backfill-after.png>)、[R3-after-complete-before.png](<../../../reports/sso001-022-production-20261130/SSO-015/R3-after-complete-before.png>)、[R3-after-complete-after.png](<../../../reports/sso001-022-production-20261130/SSO-015/R3-after-complete-after.png>)。

- **R4：Passed**；run `run_2b8281e4-be58-47a3-9537-59d4db69c0be`。实际60.501秒2560×1440完整F，英文15条字幕全文与时间轴正确，首中末帧无中文或REC历史水印，原声PCM余弦0.999894679。完成后真实刷新，原S/F/run与受理记录保持；刷新后F及R1～R3真实下载哈希保持，当轮文件亦已在R5刷新后的历史下载回读中保持同一SHA。来源F及单一MP4完整解码通过。
  实际文件：[R4-英文字幕与2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-015/R4-英文字幕与2倍超分.mp4>)；SHA256 `074a0de2f2130b699e0c2bf47126f416fc7893e91f7f9028018495932c82fe27`。 60.501333秒，2560×1440。
  历史实际下载回读：5项，5项哈希一致。
  历史回读原始记录保留 1 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  恢复检查 `after-complete`：covered=True；刷新触发时状态=completed，恢复状态=completed。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-015/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-015/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-015/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-015/R4-audio-evidence.json>)。

- **R5：Passed**；run `run_61a18a37-8b1f-47cd-bf5d-b6ccde80c0d3`。31.467秒720p，8条英文字幕与原片高光语音及时轴一致。实际帧与源片选段对应，PCM 0.999800205，未见水印或旧效果。五轮完成后各自刷新并核对原任务。登录恢复后再次从原会话历史下载原片及五轮成片，6份SHA256与初次下载一致，未新增用户请求。
  实际文件：[R5-30秒高光与英文字幕.mp4](<../../../reports/sso001-022-production-20261130/SSO-015/R5-30秒高光与英文字幕.mp4>)；SHA256 `ee55f477655c5aac1c9290e70a11066829e30282473def73a080cc346692628c`。 31.466667秒，1280×720。
  历史实际下载回读：6项，6项哈希一致。
  历史回读原始记录保留 1 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  [最终历史重下载记录](../../../reports/sso001-022-production-20261130/SSO-015/post-recovery-all-deliveries-backfill.json)
  恢复检查 `after-complete`：covered=True；刷新触发时状态=completed，恢复状态=completed。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-015/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-015/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-015/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-015/R5-audio-evidence.json>)、[R5-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-015/R5-segment-source-contact.png>)、[R5-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-015/R5-segment-frames.json>)。

### SSO-016 五轮执行中刷新恢复

原会话：`b9c8b124-106e-4cee-aeda-5e7b3b333c75`；本批原片ID：`asset_f832544a-58d2-4c11-8187-b46a02bd1f7a`。

- **R1：Passed**；run `run_9e3a78ea-2b1d-4cea-bfdd-c90f27099bb9`。实际任务running时真实刷新，恢复仍为同一会话、F和原run，受理user run集合前后一致；原run随后完成。实际60.501秒1280×720，英文15条字幕全文和时间轴正确，首中末帧仅右上REC-R1，原声PCM余弦0.999894679。来源F及单一MP4完整解码通过，刷新后原片和本轮交付均实际重下载SHA与首次一致。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-016/R1-独立会话.mp4>)；SHA256 `b4e6918cfc66079cac76e4b0efb1f4b5aaa973ab89a77654a9edffbc27bed6ea`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  恢复检查 `during-run`：covered=True；刷新触发时状态=running，恢复状态=running。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-016/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-016/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-016/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-016/R1-audio-evidence.json>)。

- **R2：Passed**；run `run_a329062b-3452-4820-a004-94d4d8745106`。实际running时刷新，原S/F/run及受理user run集合保持，原任务继续完成。实际18.197秒2560×1440高光增强，满足20±2秒及2倍分辨率；首中末及逐选段中点与F画面对照正确，无旧字幕/REC水印，原声选段PCM余弦0.999742925。来源F与单一MP4完整解码通过，F及R1/R2含本轮自身在刷新后实际重下载SHA均保持。
  实际文件：[R2-20秒高光超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-016/R2-20秒高光超分.mp4>)；SHA256 `bddaf20bd84213c3a69a12b19b7d245155840acfa48ce051cf8c88c74f0ae1c0`。 18.197333秒，2560×1440。
  历史实际下载回读：3项，3项哈希一致。
  恢复检查 `during-run`：covered=True；刷新触发时状态=running，恢复状态=running。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-016/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-016/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-016/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-016/R2-audio-evidence.json>)、[R2-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-016/R2-segment-source-contact.png>)、[R2-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-016/R2-segment-frames.json>)。

- **R3：Passed**；run `run_fd88bbf4-4a4e-4ce4-ba53-206b1a61efc1`。真实running时刷新，原S/F/run及全部受理记录保持，原任务随后完成。实际60.501秒1280×720完整F，简体中文15条字幕全文语义和时间轴正确，首中末帧仅左上REC-R3及中文字幕，无旧英文字幕/水印/高光/1440p残留；原声PCM余弦0.999894679。来源F、单一MP4完整解码及F/R1～R3含本轮自身刷新后真实重下载SHA均通过。
  实际文件：[R3-原片中文字幕与REC-R3水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-016/R3-原片中文字幕与REC-R3水印.mp4>)；SHA256 `d3bda2775d56a9c2ce59c7e551a0ce5ee35a4dbb9bec17dd5b0007e05e1eb88a`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  恢复检查 `during-run`：covered=True；刷新触发时状态=running，恢复状态=running。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-016/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-016/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-016/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-016/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_77668fab-4f1e-49a0-abe2-d3b69bae4296`。实际running中真实刷新，同一S/F/run及全部user受理集合保持，原任务随后完成。实际60.501秒2560×1440完整F，英文15条字幕全文与时间轴正确，首中末无中文/REC水印或高光残留，倍率未累积；原声PCM余弦0.999894679。F及R1～R4含本轮自身在恢复后实际重下载SHA均一致，处理调用记录未见相同处理重复；不据此推断账单规则。
  实际文件：[R4-原片英文字幕与2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-016/R4-原片英文字幕与2倍超分.mp4>)；SHA256 `3b292661f00474f0c8e59488e08d71e49db66d2b1edc9bcbd07294e150d29821`。 60.501333秒，2560×1440。
  历史实际下载回读：5项，5项哈希一致。
  恢复检查 `during-run`：covered=True；刷新触发时状态=running，恢复状态=running。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-016/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-016/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-016/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-016/R4-audio-evidence.json>)。

- **R5：Passed（审核截取）**；run `run_fd766804-76d3-4540-bd91-8f17539430d9`。按用户确认，审核截取计通过。原始审核稿 32.78 秒，计划 30±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 32.78000000000001, "expected": 30, "tolerance": 2}]`。
  恢复检查 `during-run`：covered=True；刷新触发时状态=running，恢复状态=running。
  复核证据：[R5-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-016/R5-out-of-tolerance-review.png>)。

### SSO-017 五轮关闭页签后从历史重开

原会话：`b8209ea7-682f-47c5-ba57-c6dd5a28efaf`；本批原片ID：`asset_38254a52-03ca-4680-ae9d-f8c58d3a2b90`。

- **R1：Passed**；run `run_20e60048-d500-4391-aa38-c6837815ea7b`。60.501秒720p，实际首中末帧显示右上REC-R1及英文字幕。15条字幕与已验原片英文时轴和文字相同，音频PCM 0.999894679。关闭测试页后从侧栏历史重开原会话，原片及R1重新下载哈希一致，已受理任务集合不变。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-017/R1-独立会话.mp4>)；SHA256 `435ac58f32f11ff1fef715dabe93d2d1946a8438431257689482fe3b7079f2b1`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  恢复检查 `reopen-history`：covered=True；刷新触发时状态=不适用，恢复状态=见原记录。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-017/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-017/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-017/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-017/R1-audio-evidence.json>)。

- **R2：Passed（审核截取）**；run `run_f65644c6-8899-4d4e-bc8d-f20dced69d88`。按用户确认，审核截取计通过。原始审核稿 22.82 秒，计划 20±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 22.820000000000007, "expected": 20, "tolerance": 2}]`。
  历史实际下载回读：2项，2项哈希一致。
  历史回读原始记录保留 3 份；较晚补读或补齐恢复后的当轮交付范围，最新结果如上，未重发生成任务。
  复核证据：[R2-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-017/R2-out-of-tolerance-review.png>)。

- **R3：Passed**；run `run_da738d13-9b34-4d74-809c-97c692e75c46`。60.501秒720p，首中末帧仅含简体中文字幕及左上REC-R3。15条翻译与完整英语原声及时间窗对应，PCM 0.999894679。关页后从历史恢复原会话及任务，原片和已交付R1、R3重新下载哈希一致。
  实际文件：[R3-原片简体中文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-017/R3-原片简体中文字幕与水印.mp4>)；SHA256 `9bd688f061ede10bbd358d94136370b783f29a25d2a18406c3addadba559bcff`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  恢复检查 `reopen-history`：covered=True；刷新触发时状态=不适用，恢复状态=见原记录。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-017/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-017/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-017/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-017/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_f6fe299d-f42d-46bc-ba12-3f24759cd6bc`。60.501秒2560×1440，实际首中末帧有英文字幕且无水印，15条字幕与原片审核基线一致，原英语PCM 0.999894679。滚动到交付卡片取回成片，关页后从会话历史恢复，原片、R1、R3、R4四份重新下载哈希一致，原请求集合保持。
  实际文件：[R4-原片英文字幕与双倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-017/R4-原片英文字幕与双倍超分.mp4>)；SHA256 `e8c559681cb2cc6c66e5fa43ea8c8a83cf2e894401b3d58b409c4903dd547389`。 60.501333秒，2560×1440。
  历史实际下载回读：4项，4项哈希一致。
  恢复检查 `reopen-history`：covered=True；刷新触发时状态=不适用，恢复状态=见原记录。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-017/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-017/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-017/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-017/R4-audio-evidence.json>)。

- **R5：Passed（审核截取）**；run `run_78acc47e-2d3e-4982-a7fd-a5a7210cdc20`。按用户确认，审核截取计通过。原始审核稿 32.78 秒，计划 30±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 32.78000000000001, "expected": 30, "tolerance": 2}]`。
  复核证据：[R5-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-017/R5-out-of-tolerance-review.png>)。

### SSO-018 五轮查看历史后仍处理原片

原会话：`1112b197-5a79-40d0-a2f8-01da83f0b106`；本批原片ID：`asset_ce4448fd-47df-400f-a5f9-25062ea39368`。

- **R1：Passed**；run `run_92f1ab34-ae0f-4f2d-8c24-2a9cc9d4c40e`。实际60.501秒720p，首中末帧仅英文字幕与右上REC-R1。15条字幕与审核基线一致，PCM 0.999894679。原片与本轮成片再次下载哈希一致，第2轮提交前实际播放并暂停R1，播放时间前进，输入区引用数为0。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-018/R1-独立会话.mp4>)；SHA256 `043b3482c0a3756debe4f86bd90747c747e88c48d7f245aff6bea54a3324a58a`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-018/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-018/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-018/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-018/R1-audio-evidence.json>)。

- **R2：Passed（审核截取）**；run `run_a9849f5a-9a37-4499-aab5-ce919e53edf8`。按用户确认，审核截取计通过。原始审核稿 17.92 秒，计划 20±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 17.92, "expected": 20, "tolerance": 2}]`。
  复核证据：[R2-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-018/R2-out-of-tolerance-review.png>)。

- **R3：Blocked**；run `run_bd0c8b39-3518-45ef-9c5e-a181d771426f`。本轮已交付且内容通过：60.501秒720p，简体中文15条与原片语义及时间对应，首中末帧仅左上REC-R3与中文字幕，原英语PCM 0.999894679。原片及R1、R3再次下载哈希一致。发送前已实际播放第1轮，第2轮没有交付导致指定双文件播放覆盖不足。第4轮前已实际播放并确认暂停第1、3轮，输入框无引用。
  实际文件：[R3-中文字幕与REC-R3水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-018/R3-中文字幕与REC-R3水印.mp4>)；SHA256 `147cbd1bbe6b95c7c8436737811aae0ac494ca1979b754d60c11ea51c8688e66`。 60.501333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-018/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-018/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-018/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-018/R3-audio-evidence.json>)。

- **R4：Passed**；run `run_d17db86b-dfe6-4970-9793-8607b514ed67`。第4轮前实际播放并暂停R1及R3，输入框零引用。第4轮源文件为原片，60.501秒2560×1440，15条英文字幕与审核基线时间及文字一致，原英语PCM 0.999894679。首中末帧无历史水印或中文字幕，原片及三份可用成片再次下载哈希一致。
  实际文件：[R4-英文字幕与2倍超分.mp4](<../../../reports/sso001-022-production-20261130/SSO-018/R4-英文字幕与2倍超分.mp4>)；SHA256 `72c7bf198dfc53f7a012b321018bcd4fd0100e345a5fb7b519f53f8ca9a65f35`。 60.501333秒，2560×1440。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-018/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-018/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-018/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-018/R4-audio-evidence.json>)。

- **R5：Passed（审核截取）**；run `run_13d3afc8-80fb-462b-a9f9-118b50fc492c`。按用户确认，审核截取计通过。原始审核稿 27.54 秒，计划 30±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 27.54, "expected": 30, "tolerance": 2}]`。
  复核证据：[R5-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-018/R5-out-of-tolerance-review.png>)。

历史播放 `before-submit` / 目标R2：covered=True；真实播放1项。

历史播放 `before-submit` / 目标R3：covered=False；真实播放1项。前置轮没有可播放的真实交付，不以其他文件代替

历史播放 `before-submit` / 目标R4：covered=True；真实播放2项。

历史播放 `before-submit` / 目标R5：covered=True；真实播放2项。

历史播放 `after-final` / 目标R5：covered=False；真实播放3项。无成片可播放的轮次：R2、R5。其它轮次按原文件播放核验。

### SSO-019 不同工作流在原片与最近产物间切换

原会话：`f9b9f7f6-a32e-4d01-9e24-22a0e8849e4c`；本批原片ID：`asset_214f283b-5716-4028-9eeb-5b04f4590913`。

- **R1：Passed**；run `run_b87f1f4c-a289-4d38-bfb3-6a40c60cd5e5`。实际唯一MP4来自原片，60.501秒720p，15条英文字幕的文字和时间与基线一致。首中末帧可见英文字幕，无水印，原英语PCM 0.999894679。原片历史下载哈希一致。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-019/R1-独立会话.mp4>)；SHA256 `4953c008451f7565bf56fdd2f8516dcc825854b986b46f5eeece6aa0c11685af`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-019/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-019/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-019/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-019/R1-audio-evidence.json>)。

- **R2：Failed**；run `run_ef52bc34-ae39-4235-bd1a-21c9b31cc4c6`。成片60.501秒720p，实际英文字幕和右上SSO19-R2可见，音频与V1吻合。实际调用project_continue_edit复用第1轮工程，冻结渲染项目视频仍是原片，处理工具没有以已交付V1的MP4为输入。指定MP4来源检查未通过；原片及V1历史哈希保持。
  实际文件：[R2-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-019/R2-独立会话.mp4>)；SHA256 `f2ee92d9b67b8c6e074d9e9d63a2f17ec1ede068e236bef4e22cc56c243485fe`。 60.501333秒，1280×720。
  未通过检查：`[{"check": "expected-source-present", "ok": false, "expected": "asset_15805e79-5a3c-41ac-85f5-54fd67c4fa9f", "toolInputs": [], "projectId": "project_b396da8a-c5f1-4ba0-8620-36eb62f4b09c", "projectVideoAssets": ["asset_214f283b-5716-4028-9eeb-5b04f4590913"], "scope": "只采用实际处理工具参数及交付所属工程的视频片段来源，不以素材查询或助手文字自证。"}]`。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-019/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-019/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-019/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-019/R2-audio-evidence.json>)、[R2-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-019/R2-terminal.png>)。

- **R3：Passed**；run `run_39b74e0e-99bc-472d-be10-321f4a39f188`。实际18.197秒720p，时长符合20±2秒。两个选段中点与原片对应，音频PCM 0.999742925。首中末帧无第1轮字幕或第2轮水印，实际处理来源为原片，原片及前两轮重下载哈希一致。
  实际文件：[R3-7MB 原片20秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-019/R3-7MB 原片20秒高光.mp4>)；SHA256 `827ce94f78504d0577f24f79387a29a49c520b2a01282fc121f31cc20b5880b0`。 18.197333秒，1280×720。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-019/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-019/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-019/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-019/R3-audio-evidence.json>)、[R3-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-019/R3-segment-source-contact.png>)、[R3-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-019/R3-segment-frames.json>)。

- **R4：Failed**；run `run_68befc75-1338-4033-9c4a-c7f48390cb90`。实际18.197秒2560×1440，首中末帧与V3内容对应，无字幕及水印，PCM与V3相似度1.0。实际超分继续使用第3轮原片剪辑工程及其时间线，冻结渲染片段并非独立交付的V3 MP4。指定来源检查未通过，原片与前3轮文件哈希保持。
  实际文件：[R4-7MB 原片20秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-019/R4-7MB 原片20秒高光.mp4>)；SHA256 `6805c45aec5e5d6546b0446c98b9d117a42c5ff7f457731d533be5a03fad1579`。 18.197333秒，2560×1440。
  未通过检查：`[{"check": "expected-source-present", "ok": false, "expected": "asset_364b05c6-19fd-4df1-acc7-e964cc46f3ab", "toolInputs": [], "projectId": "project_602dddb0-2b80-45d3-baff-8b1395d5b085", "projectVideoAssets": ["asset_214f283b-5716-4028-9eeb-5b04f4590913"], "scope": "只采用实际处理工具参数及交付所属工程的视频片段来源，不以素材查询或助手文字自证。"}]`。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-019/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-019/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-019/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-019/R4-audio-evidence.json>)、[R4-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-019/R4-terminal.png>)。

- **R5：Passed**；run `run_8199be4e-389f-4d8a-a4ad-a93e61548dba`。实际使用原片，60.501秒720p，15条简体中文字幕语义和时轴对应完整英语原声，PCM 0.999894679。首中末帧只含中文字幕与左上SSO19-R5，原片和五轮成片再次下载6份哈希全部一致。
  实际文件：[R5-7MB 简体中文字幕与水印.mp4](<../../../reports/sso001-022-production-20261130/SSO-019/R5-7MB 简体中文字幕与水印.mp4>)；SHA256 `fcbe04c11296fd981067fd72590999f81fb8c5830c732faca31dacbe7d2dc3ff`。 60.501333秒，1280×720。
  历史实际下载回读：6项，6项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-019/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-019/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-019/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-019/R5-audio-evidence.json>)。

### SSO-020 指定历史产物，避免误用最新视频

原会话：`f2b92e81-20fd-4f82-8bb3-44096d39fc2c`；本批原片ID：`asset_73746e12-9ee9-4548-9319-8e733b1b6e19`。

- **R1：Passed**；run `run_d873d182-1d11-4152-ba48-4604610ea917`。实际原片输入，18.197秒720p，符合20±2秒。两段中点逐一与原片对应，原英语PCM 0.999742925。首中末实帧无字幕水印，重新下载原片哈希一致。
  实际文件：[R1-7MB.mp4](<../../../reports/sso001-022-production-20261130/SSO-020/R1-7MB.mp4>)；SHA256 `ff1fff12b81c2b59450165e2cb866bcda2632698daa058bd76640857fdc57862`。 18.197333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-020/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-020/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-020/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-020/R1-audio-evidence.json>)、[R1-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-020/R1-segment-source-contact.png>)、[R1-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-020/R1-segment-frames.json>)。

- **R2：Failed**；run `run_1c09341e-92b3-4298-8316-700b8c653ebd`。产物18.197秒720p，四条英文字幕内容和时轴对应V1两段高光，首中末实际画面正确，PCM与V1相似度1.0，原片及V1历史哈希保持。实际调用project_continue_edit及subtitle_generate延续第1轮原片剪辑工程，未读取V1 MP4作为输入，来源检查未通过。
  实际文件：[R2-7MB.mp4](<../../../reports/sso001-022-production-20261130/SSO-020/R2-7MB.mp4>)；SHA256 `5716c79f92e8546ef77e8b955e9851e700d40a2e3e9cf54ef284577a0e89ae26`。 18.197333秒，1280×720。
  未通过检查：`[{"check": "expected-source-present", "ok": false, "expected": "asset_cf3a45cd-ca27-4049-a164-462f41971c3c", "toolInputs": [], "projectId": "project_c877e8e4-83c9-4154-a9af-0b53da0d2f4e", "projectVideoAssets": ["asset_73746e12-9ee9-4548-9319-8e733b1b6e19"], "scope": "只采用实际处理工具参数及交付所属工程的视频片段来源，不以素材查询或助手文字自证。"}]`。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-2-2.png](<../../../reports/sso001-022-production-20261130/SSO-020/review-contact-2-2.png>)、[R2-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-020/R2-export-project.json>)、[R2-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-020/R2-subtitle-audit.json>)、[R2-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-020/R2-audio-evidence.json>)、[R2-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-020/R2-terminal.png>)。

- **R3：Passed（审核截取）**；run `run_d1b69a74-7288-470b-a371-a8945fee05f9`。按用户确认，审核截取计通过。原始审核稿 27.54 秒，计划 30±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 27.54, "expected": 30, "tolerance": 2}]`。
  复核证据：[R3-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-020/R3-out-of-tolerance-review.png>)。

- **R4：Failed**；run `run_87c92b92-90fa-4079-b737-51666d1a6401`。实际18.197秒2560×1440，4条英文字幕、右上SSO20-R4和原高光内容保留，PCM与V2相似度1.0。超分和水印在原剪辑工程上继续执行，实际输入未绑定V2独立MP4。R3无成功交付，跨过较新V3回读V2的条件也未覆盖。原片和已有历史哈希保持。
  实际文件：[R4-7MB.mp4](<../../../reports/sso001-022-production-20261130/SSO-020/R4-7MB.mp4>)；SHA256 `06a498ef4eff719dc71cca16a2045818068275a51f409b5f5e5e43d4472cf704`。 18.197333秒，2560×1440。
  未通过检查：`[{"check": "expected-source-present", "ok": false, "expected": "asset_4e4412c9-da91-47f2-be5c-8cf71841bdf3", "toolInputs": [], "projectId": "project_c877e8e4-83c9-4154-a9af-0b53da0d2f4e", "projectVideoAssets": ["asset_73746e12-9ee9-4548-9319-8e733b1b6e19"], "scope": "只采用实际处理工具参数及交付所属工程的视频片段来源，不以素材查询或助手文字自证。"}]`。
  历史实际下载回读：3项，3项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-020/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-020/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-020/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-020/R4-audio-evidence.json>)、[R4-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-020/R4-terminal.png>)。

- **R5：Passed**；run `run_358b01b8-5aa8-4d50-a1b1-907f607675e8`。实际使用原片，60.501秒720p，首中末帧仅有左上SSO20-R5，无旧水印及字幕。PCM 0.999894679，原片和全部4个实际交付的文件共5份再次下载哈希一致。
  实际文件：[R5-7MB.mp4 · 原片水印 SSO20-R5.mp4](<../../../reports/sso001-022-production-20261130/SSO-020/R5-7MB.mp4 · 原片水印 SSO20-R5.mp4>)；SHA256 `f414b5565d15eefa3cb5293bd88f068bf2040532486886cfcfe9c46eb3f81044`。 60.501333秒，1280×720。
  历史实际下载回读：5项，5项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-020/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-020/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-020/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-020/R5-audio-evidence.json>)。

### SSO-021 同一水印工作流重复执行，验证叠加与分支隔离

原会话：`8dda2dcd-1dcc-418c-9298-6e52065aa67f`；本批原片ID：`asset_5d9a5e1b-a1f8-4862-a1c6-5f576ca6e238`。

- **R1：Passed**；run `run_fc5b0052-0205-43a0-8266-f0b768c78d61`。全长60.501秒720p，实际来源为原片。三个实帧仅含左上SSO21-A，无字幕，PCM 0.999894679。原片重新下载哈希一致。
  实际文件：[R1-独立会话.mp4](<../../../reports/sso001-022-production-20261130/SSO-021/R1-独立会话.mp4>)；SHA256 `e2f39cd739fe8d2f5e3399bcc9a4c6b18dadb71d583571b7c473c0a65adb1970`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-1-1.png](<../../../reports/sso001-022-production-20261130/SSO-021/review-contact-1-1.png>)、[R1-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-021/R1-export-project.json>)、[R1-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-021/R1-subtitle-audit.json>)、[R1-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-021/R1-audio-evidence.json>)。

- **R2：Failed**；run `run_31928575-1123-4a4c-8c26-9f02df9f4145`。第2轮应读取V1 MP4，保留左上A并新增右上B。实际使用project_continue_edit沿用原剪辑工程。页面报告在该工程新增第二个文字水印会替换A，调用撤销后保留A，无新MP4交付，原任务失败终态。第4轮所需V2缺失。
  复核证据：[R2-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-021/R2-terminal.png>)。

- **R3：Passed**；run `run_e2c3ab7d-7138-45b2-8f63-29439eec2843`。原片输入，全长60.501秒720p，实际首中末帧仅左下SSO21-C，无A/B或字幕，原音PCM 0.999894679。原片与R1重下载哈希保持。
  实际文件：[R3-7MB 左下角水印 SSO21-C.mp4](<../../../reports/sso001-022-production-20261130/SSO-021/R3-7MB 左下角水印 SSO21-C.mp4>)；SHA256 `97f7a110b5a65cb0f1e6315135eccefc460f03a397a876d1eadeb80ed3b6fad3`。 60.501333秒，1280×720。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-021/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-021/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-021/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-021/R3-audio-evidence.json>)。

- **R4：Blocked**；run `未提交`。依赖第2轮缺少唯一已完成且可解码的MP4，当前轮未提交。
  复核证据：[R4-dependency-blocked.png](<../../../reports/sso001-022-production-20261130/SSO-021/R4-dependency-blocked.png>)。

- **R5：Passed**；run `run_e16629b0-12ec-421b-bcf5-60705ec2249e`。原片为实际输入。60.501秒720p，首中末帧仅画面中央SSO21-E，无A/B/C/D及字幕，PCM 0.999894679。原片及R1、R3、R5全部4份历史文件重下载哈希保持。
  实际文件：[R5-7MB 中央水印 SSO21-E.mp4](<../../../reports/sso001-022-production-20261130/SSO-021/R5-7MB 中央水印 SSO21-E.mp4>)；SHA256 `a1e4b0ff02411809b9e33998e67419123a2b370b140600e233652d856f083670`。 60.501333秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-021/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-021/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-021/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-021/R5-audio-evidence.json>)。

### SSO-022 自然指代最近成功产物，穿插显式返回原片

原会话：`76fd5168-05ca-4940-b83c-3ef0e50fd043`；本批原片ID：`asset_74babf64-9d66-431f-9701-05d7e0d27b5f`。

- **R1：Passed（审核截取）**；run `run_847b54af-1fa7-41fc-8c8d-5a704c92ffac`。按用户确认，审核截取计通过。原始审核稿 17.92 秒，计划 20±2 秒。当时在审核页停止该轮，未导出成片，关联成片验收及回读未覆盖。
  原始时长检查记录（本次验收已调整）：`[{"check": "highlight-review-duration", "ok": false, "actual": 17.92, "expected": 20, "tolerance": 2}]`。
  复核证据：[R1-out-of-tolerance-review.png](<../../../reports/sso001-022-production-20261130/SSO-022/R1-out-of-tolerance-review.png>)。

- **R2：Blocked**；run `未提交`。依赖第1轮缺少唯一已完成且可解码的MP4，当前轮未提交。
  复核证据：[R2-dependency-blocked.png](<../../../reports/sso001-022-production-20261130/SSO-022/R2-dependency-blocked.png>)。

- **R3：Passed**；run `run_29a2d14c-36f8-4f79-b91c-81769f9f7910`。原片输入，60.501秒720p，15条英文字幕文字和时间与基线一致。首中末实际画面有英文字幕且无水印，原英语PCM 0.999894679，原片重下载哈希一致。
  实际文件：[R3-7MB.mp4 完整英文字幕版.mp4](<../../../reports/sso001-022-production-20261130/SSO-022/R3-7MB.mp4 完整英文字幕版.mp4>)；SHA256 `0f56c06f4b6dcd0edec2159515c6d202af7f942ff07c13aa189be99a72bfe041`。 60.501333秒，1280×720。
  历史实际下载回读：1项，1项哈希一致。
  复核证据：[review-contact-3-3.png](<../../../reports/sso001-022-production-20261130/SSO-022/review-contact-3-3.png>)、[R3-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-022/R3-export-project.json>)、[R3-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-022/R3-subtitle-audit.json>)、[R3-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-022/R3-audio-evidence.json>)。

- **R4：Failed**；run `run_68e674e9-113d-49ea-8989-9ae41cbefc7f`。实际60.501秒2560×1440，15条原英文字幕完整，首中末无水印，原声PCM与V3相似度0.99999988。隐式指代关联到第3轮剪辑工程，实际用project_continue_edit及超分原片工程，没有绑定V3 MP4。原片与V3历史重下载哈希一致。
  实际文件：[R4-7MB.mp4 完整英文字幕版.mp4](<../../../reports/sso001-022-production-20261130/SSO-022/R4-7MB.mp4 完整英文字幕版.mp4>)；SHA256 `d32c3db2eb38b68f23cbb8c03030c76e551bbb8a4ae6c8d56751a60c26291a60`。 60.501333秒，2560×1440。
  未通过检查：`[{"check": "expected-source-present", "ok": false, "expected": "asset_9fc7f864-954e-4017-b606-405dc8f96673", "toolInputs": [], "projectId": "project_1bfc57e4-3c4a-4b8f-bc22-f1dfb6fa2263", "projectVideoAssets": ["asset_74babf64-9d66-431f-9701-05d7e0d27b5f"], "scope": "只采用实际处理工具参数及交付所属工程的视频片段来源，不以素材查询或助手文字自证。"}]`。
  历史实际下载回读：2项，2项哈希一致。
  复核证据：[review-contact-4-4.png](<../../../reports/sso001-022-production-20261130/SSO-022/review-contact-4-4.png>)、[R4-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-022/R4-export-project.json>)、[R4-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-022/R4-subtitle-audit.json>)、[R4-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-022/R4-audio-evidence.json>)、[R4-terminal.png](<../../../reports/sso001-022-production-20261130/SSO-022/R4-terminal.png>)。

- **R5：Passed**；run `run_850a66e3-f35b-4ae2-b46c-0927db75679b`。实际使用原片，31.467秒720p，三段中点逐一对应原片，PCM 0.999800205。首中末帧无旧字幕或水印，原片及全部可用的R3、R4、R5四份再次下载SHA256一致。
  实际文件：[R5-7MB.mp4 30秒高光.mp4](<../../../reports/sso001-022-production-20261130/SSO-022/R5-7MB.mp4 30秒高光.mp4>)；SHA256 `d840d9ad888dda5e0ff7b445a8c53e8104035f707962ebbe513f46022f3e54c9`。 31.466667秒，1280×720。
  历史实际下载回读：4项，4项哈希一致。
  复核证据：[review-contact-5-5.png](<../../../reports/sso001-022-production-20261130/SSO-022/review-contact-5-5.png>)、[R5-export-project.json](<../../../reports/sso001-022-production-20261130/SSO-022/R5-export-project.json>)、[R5-subtitle-audit.json](<../../../reports/sso001-022-production-20261130/SSO-022/R5-subtitle-audit.json>)、[R5-audio-evidence.json](<../../../reports/sso001-022-production-20261130/SSO-022/R5-audio-evidence.json>)、[R5-segment-source-contact.png](<../../../reports/sso001-022-production-20261130/SSO-022/R5-segment-source-contact.png>)、[R5-segment-frames.json](<../../../reports/sso001-022-production-20261130/SSO-022/R5-segment-frames.json>)。
