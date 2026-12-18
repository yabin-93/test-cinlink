# 首页长视频转短视频 · 云效测试计划同步记录

2026-12-17 已将 LTS-001～085 加入[重构-2:112-1](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7)，共 85 条。目录为「首页模块卡片 → 长视频转短视频」。[用例库](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7) · [本地用例](long-to-short-cases.md)

## 最新执行状态

2026-12-17 15:45，[复测 003 和 059](results-lts-003-059-production-20261217-1540.md) 后，两条由暂缓更新为通过。其余 83 条状态保持不变，85 条逐条回读一致。

- 通过 80 条。
- 未通过 4 条，分别为 LTS-007、013、045、046。
- 暂缓 1 条，为 LTS-080，缺少已知积分不足的测试账号。

## 15:38 画幅用例复核

2026-12-17 15:38，按[新版 LTS-038](long-to-short-cases.md#lts-038) 复核 1080×1080 成片，符合手选 1:1。将 WLAX-1536 从未通过改为通过，其他 84 条状态不变。回读 85 条均与本地一致。

## 15:35 批量同步记录

2026-12-17 15:35，按 [21 条复测记录](results-lts-21-production-20261217-1432.md) 同步，85 条逐一回读一致。38 条由未通过变为通过，47 条原状态一致。仅更新计划执行状态。

## 首次同步记录

- 逐条核对标题、前置条件、步骤、预期、优先级、类型及计划执行状态。39 条通过，43 条未通过，3 条暂缓，无待测试。各条按原用例编号匹配，云效编号的先后顺序不同。
- [12 月 16 日生产记录](results-lts-production-20261216.md)合并 12 月 17 日的 [007、013 复测](results-lts-007-013-production-20261217-r3.md)和 [045、046 复测](results-lts-045-046-production-20261217.md)。3 条本地阻塞按计划「暂缓」登记，分别为 003 浏览器全屏报错、059 缺少热气球升空镜头、080 缺少低积分测试账号。
- 本次新建 [FWXC-1099](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b0cf7886bb97d51019781047ca)，关联 LTS-045、046 的两条计划执行记录。已核实缺陷的 4 张嵌图和 2 个成片，已回读两条关联。本页仅列本次新增关联。

## 用例映射

| 本地编号 | 计划用例 | 标题 | 最新状态 | 首次同步关联 |
|---|---|---|---|---|
| LTS-001 | [WLAX-1499](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=503fb437e37033c6ee40c47dec) | 从首页打开长视频转短视频 | 通过 | — |
| LTS-002 | [WLAX-1500](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=335471d33955636787333e459d) | 首次打开的参数与预填文案 | 通过 | — |
| LTS-003 | [WLAX-1501](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=d53ecc1ef2d8d67fa8b62e7766) | 演示播放与表单隔离 | 通过 | — |
| LTS-004 | [WLAX-1502](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=29a59e6513117c737b14ab4a0e) | 收起设置保留修改 | 通过 | — |
| LTS-005 | [WLAX-1503](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=f630a1408e3c3a23a1562b99a5) | 关闭后重开恢复初始表单 | 通过 | — |
| LTS-006 | [WLAX-1504](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=cfbeff0af6f6b2e1aa0c23d4e2) | 选择单个本地视频 | 通过 | — |
| LTS-007 | [WLAX-1505](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=34b4387a6589eba50aede69766) | 从文件夹拖入视频 | 未通过 | — |
| LTS-008 | [WLAX-1506](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=c599281146f828301eeec51fb5) | 一次选择两个不同视频 | 通过 | — |
| LTS-009 | [WLAX-1507](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=901e0c793654e26360548b87d1) | 取消文件选择保留原素材 | 通过 | — |
| LTS-010 | [WLAX-1508](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=a53f84592d3ec44c4412765d72) | 更换视频后只处理新素材 | 通过 | — |
| LTS-011 | [WLAX-1509](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=1f619b7409d2ae4366c0077754) | 未选视频点击创建 | 通过 | — |
| LTS-012 | [WLAX-1510](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=1ff6c6dd6a6060e237a6b2d6d5) | 核对文件选择器声明的格式 | 通过 | — |
| LTS-013 | [WLAX-1511](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=76272ee95c57d4caf5cd7252e5) | 拖入图片或纯音频 | 未通过 | — |
| LTS-014 | [WLAX-1512](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=81d8133ab0b9719ed0e76d9335) | 空文件与损坏视频 | 通过 | — |
| LTS-015 | [WLAX-1513](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=35b5fd22e868775c2c81b9c541) | 同名视频按内容区分 | 通过 | — |
| LTS-016 | [WLAX-1514](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=982abff7576b6a13c642838830) | 默认设置生成精彩片段 | 通过 | — |
| LTS-017 | [WLAX-1515](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=a33bf7cccec94dd8aa33ad4099) | 指定 3 条并核对主题 | 通过 | — |
| LTS-018 | [WLAX-1516](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=a2003c3322b65ac967066626df) | 指定 5 条且只由控件传递数量 | 通过 | — |
| LTS-019 | [WLAX-1517](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=abd0d4fecb2390a5795a363ca3) | 10 条批量交付完整性 | 通过 | — |
| LTS-020 | [WLAX-1518](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=a3a39d3d18f3db2ffc5bf82079) | Custom 数量传递非预设值 | 通过 | — |
| LTS-021 | [WLAX-1519](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=097b609cc5b5734634d9d67b54) | 切换数量以最后一次选择为准 | 通过 | — |
| LTS-022 | [WLAX-1520](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=24323cb663fc8cc892a9615bdf) | 短素材无法满足多条不重复要求 | 通过 | — |
| LTS-023 | [WLAX-1521](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=ea42480935c6fb1050a356f33c) | 时长自动且无文字约束 | 通过 | — |
| LTS-024 | [WLAX-1522](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=ea0d361754541718ce0f6193fa) | 15–30 秒短档 | 通过 | — |
| LTS-025 | [WLAX-1523](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=fb9c581bc95ca43d0e42092a6c) | 30–60 秒中档 | 通过 | — |
| LTS-026 | [WLAX-1524](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=b5a821a1a24cceda949a9fd459) | 60–90 秒长档 | 通过 | — |
| LTS-027 | [WLAX-1525](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=b4af8f44999ceaed795b78325e) | Custom 时长指定 22 秒 | 通过 | — |
| LTS-028 | [WLAX-1526](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=d2f7fd5a653202784c1cca86f5) | 短档下界与连续切点 | 通过 | — |
| LTS-029 | [WLAX-1527](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=00a3b82fe97a17ab9dc8fb080b) | 相邻时长档的共用边界 | 通过 | — |
| LTS-030 | [WLAX-1528](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=c9936e48093c5b0a4f0c51c772) | 长档上界 90 秒 | 通过 | — |
| LTS-031 | [WLAX-1529](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=9c181076e0caf1a84a36ec3abe) | 横屏保持原比例 | 通过 | — |
| LTS-032 | [WLAX-1530](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=0e67a2b742e7b132f780cdeb90) | 竖屏保持原比例 | 通过 | — |
| LTS-033 | [WLAX-1531](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=236904c789306917b80d8eddc2) | 竖屏转横屏 | 通过 | — |
| LTS-034 | [WLAX-1532](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=4d74c0196fd948abdd7eed4be2) | 横屏转竖屏保留讲话主体 | 通过 | — |
| LTS-035 | [WLAX-1533](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=841756d36b1109f8f078131635) | 方形输出保留目标物体 | 通过 | — |
| LTS-036 | [WLAX-1534](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=ab5c2c03a57502e25788e89aeb) | 4:5 输出兼顾主体与字幕 | 通过 | — |
| LTS-037 | [WLAX-1535](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=72123ad3c15147556960c5547f) | 平台改变但比例保留 Original | 通过 | — |
| LTS-038 | [WLAX-1536](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=7a91453a5d33106fef5bce0d78) | 平台与手动画幅组合 | 通过 | — |
| LTS-039 | [WLAX-1537](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=3f6d99f1920f7f1aac1136e282) | Custom Ratio 配合比例选项 | 通过 | — |
| LTS-040 | [WLAX-1538](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=be557b18cc237b10ac231e0724) | 双人交替发言竖屏构图 | 通过 | — |
| LTS-041 | [WLAX-1539](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=2e204fb3a16bfd6846938d58ba) | 默认开启生成原文字幕 | 通过 | — |
| LTS-042 | [WLAX-1540](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=bb38e3f2b2ce96f0d698976c74) | 关闭字幕不生成新字幕 | 通过 | — |
| LTS-043 | [WLAX-1541](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=b99e9899cf5b8e30cc80cd16eb) | 关闭再开启恢复所选样式 | 通过 | — |
| LTS-044 | [WLAX-1542](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=c60a775723ef283b83d6b65c66) | 逐个浏览并切换字幕预设 | 通过 | — |
| LTS-045 | [WLAX-1497](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=f92e7c809d7a2cfcca308865d9) | 所选字幕样式实际应用 | 未通过 | [FWXC-1099](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b0cf7886bb97d51019781047ca) |
| LTS-046 | [WLAX-1498](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=5e8702b936c499ff21dec6dd49) | 换样式后只应用最终选择 | 未通过 | [FWXC-1099](https://devops.aliyun.com/projex/project/1e401ac99539c3999e00e40006/bug#openWorkitemIdentifier=b0cf7886bb97d51019781047ca) |
| LTS-047 | [WLAX-1543](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=8092fa69c91dc9efa8eb017184) | 字幕随剪辑重新对时 | 通过 | — |
| LTS-048 | [WLAX-1544](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=58ca9bbc258fdc632416c071e9) | 无声视频开启字幕 | 通过 | — |
| LTS-049 | [WLAX-1545](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=e25536b5007ba6f549675c6c7c) | 选填提示词留空 | 通过 | — |
| LTS-050 | [WLAX-1546](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=72fd8400450b6324e33e33e40c) | 只有空格和换行 | 通过 | — |
| LTS-051 | [WLAX-1547](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=140f04e531ad2f5b5f48509fd6) | 仅时长与预填指令冲突 | 通过 | — |
| LTS-052 | [WLAX-1548](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=83e5b1f67b49074ecfc204ffb6) | 仅画幅与预填指令冲突 | 通过 | — |
| LTS-053 | [WLAX-1549](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=7c06f623ec07bc5a888f07fa5f) | 数量指令与控件冲突 | 通过 | — |
| LTS-054 | [WLAX-1550](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=f178cd48d38f6d15929f0c2ed6) | 同时修改时长和比例但保留原文 | 通过 | — |
| LTS-055 | [WLAX-1551](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=568d6afcd8cbeb6fc7f3414246) | 标点、换行与末句排除条件 | 通过 | — |
| LTS-056 | [WLAX-1552](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=fcf74c43d60f8192d8d5bc02a4) | 清空旧指令后改写主题 | 通过 | — |
| LTS-057 | [WLAX-1553](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=38a41aa7dc71a3d10c211ad212) | 观点独立且保留前因后果 | 通过 | — |
| LTS-058 | [WLAX-1554](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=587f6639ddcd99e4b818327b0d) | 保留否定词和限制条件 | 通过 | — |
| LTS-059 | [WLAX-1555](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=697253b7f91c1e5f6295d8ead4) | 指定主题并排除相似画面 | 通过 | — |
| LTS-060 | [WLAX-1556](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=9df6e193c922c54e8b812aea14) | 全片首尾精彩片段 | 通过 | — |
| LTS-061 | [WLAX-1557](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=5c2e8a287564c62e6208faa7c1) | 只取长视频后半主题 | 通过 | — |
| LTS-062 | [WLAX-1558](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=49d13a0b8747dfa167b1feadd4) | 跨段拼接保留指定顺序 | 通过 | — |
| LTS-063 | [WLAX-1559](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=3240956462bd542a930cffc3df) | 多条自动选段去重 | 通过 | — |
| LTS-064 | [WLAX-1560](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=91bc84294af89e8c639f7de819) | 同期原声与口型同步 | 通过 | — |
| LTS-065 | [WLAX-1561](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=07afeda73df1511f05043d259f) | 无语音时按画面选段 | 通过 | — |
| LTS-066 | [WLAX-1562](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=daf238334d8240731baf32d568) | 原片没有指定内容 | 通过 | — |
| LTS-067 | [WLAX-1563](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=b3ef017abb37365d9bd7700a07) | 多选后只剪指定来源 | 通过 | — |
| LTS-068 | [WLAX-1564](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=f1be425bb72b2066d2cc55dbd5) | 逐源各出一条 | 通过 | — |
| LTS-069 | [WLAX-1565](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=496a726fef4960f0ad478a160d) | 多素材指定总数量 | 通过 | — |
| LTS-070 | [WLAX-1566](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=536b82f084632b8f55c0eedccb) | 多素材未写分配规则 | 通过 | — |
| LTS-071 | [WLAX-1567](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=e0643108f5f1f78483a2943fa1) | 同一会话回到原片重选 | 通过 | — |
| LTS-072 | [WLAX-1568](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=d3a88eb68113497102a73b61ab) | 同会话只调整上轮画幅 | 通过 | — |
| LTS-073 | [WLAX-1569](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=3f6ce7e7b996f5ed1c80125c3e) | 新会话不沿用旧素材和设置 | 通过 | — |
| LTS-074 | [WLAX-1570](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=7b7772f3c3fbef76ce5dc5d35a) | 连续点击避免重复创建 | 通过 | — |
| LTS-075 | [WLAX-1571](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=9de229d2a9c27c90dec2369d51) | 补充信息后继续原任务 | 通过 | — |
| LTS-076 | [WLAX-1572](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=505afc6e1dec733de2c2f5d5b2) | 确认剪辑方案后再处理 | 通过 | — |
| LTS-077 | [WLAX-1573](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=19e155f6fd8c5ed5fd51fa7250) | 处理期间停止任务 | 通过 | — |
| LTS-078 | [WLAX-1574](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=9c78556be7387bfd81cdc22f56) | 处理过程中刷新页面 | 通过 | — |
| LTS-079 | [WLAX-1575](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=fb9425d0b23b657cbe46061956) | 断网后恢复并核对受理状态 | 通过 | — |
| LTS-080 | [WLAX-1576](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=d045d792c7b9cf43e1cf2b0bc0) | 积分不足时的任务反馈 | 暂缓 | — |
| LTS-081 | [WLAX-1577](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=dbb5fee3c14cd2bbf689cabc6e) | 多条成片逐个预览 | 通过 | — |
| LTS-082 | [WLAX-1578](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=b47a41f040a6d7b10bafcb78eb) | 下载与预览一一对应 | 通过 | — |
| LTS-083 | [WLAX-1579](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=96c0f0802cc203569be544165a) | 完成后重开会话找回结果 | 通过 | — |
| LTS-084 | [WLAX-1580](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=68b2278e49905606be84d6fd2f) | 单条成片进入编辑器 | 通过 | — |
| LTS-085 | [WLAX-1581](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=1e2299f6c36fef1846121359f7&openWorkitemIdentifier=c08c273ee9c9d48a09a86601d4) | 多条成片与编辑目标对应 | 通过 | — |
