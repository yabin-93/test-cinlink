# 智能粗剪 RCUT-035～052 云效登记与执行状态

2026-12-15 在[重构-2:112-1 · 智能粗剪](https://devops.aliyun.com/testhub/plan/6ff4a9994fb67dedd3477f4f2c/case#selectedTreeIdentifier=a6b2166ead7b2293c6fbf0a5fe)新增 18 条用例，其中 P0 为 11 条，P1 为 7 条。[登记核对记录](../../../reports/testhub-rcut-035-052-latest-20261215/verified.json)

随后依据生产实测报告，将 RCUT-036～052 共 17 条从「未执行」更新为「已通过」。RCUT-035 未找到独立实测记录，保留「未执行」。本次未重新执行测试。

已逐条核对 18 条用例的编号、标题、计划结果 ID 和执行状态。原有 34 条执行状态未变。智能粗剪目录共 52 条，49 条已通过、2 条未通过、1 条未执行。[状态核对记录](../../../reports/testhub-rcut-035-052-latest-20261215/execution/verified.json)

| 本地编号 | 云效用例 | 用例名称 | 生产实测 | 云效回读 |
|---|---|---|---|---|
| [RCUT-035](cases.md#rcut-035) | [WLAX-1323](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/533f999d8bffade7caabbdd6eb) | 手动修剪粗剪后重开并导出 | 无实测记录 | 未执行 |
| [RCUT-036](cases.md#rcut-036) | [WLAX-1324](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/55a0d41e9ff3480c16d9002c15) | 用户两次反馈镜头内容不合适后局部换镜并导出 | [通过](results-036-040-production-20261215.md) | 已通过 |
| [RCUT-037](cases.md#rcut-037) | [WLAX-1325](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/31ab6218563105a6eb8fdf12be) | 手动静音后由 AI 改结尾并导出 | [通过](results-036-040-production-20261215.md) | 已通过 |
| [RCUT-038](cases.md#rcut-038) | [WLAX-1326](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/1b3340d1b5136192d0099e0725) | 同会话多个产物仅编辑并导出指定版本 | [通过](results-036-040-production-20261215.md) | 已通过 |
| [RCUT-039](cases.md#rcut-039) | [WLAX-1327](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/e5d7375570e5eb3c8aed8bf149) | 只说对内容不满意时先确认，再替换指定画面 | [通过](results-036-040-production-20261215.md) | 已通过 |
| [RCUT-040](cases.md#rcut-040) | [WLAX-1328](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/17168dd00443254726ca598d31) | 编辑后导出，再撤销并重新导出 | [通过](results-036-040-production-20261215.md) | 已通过 |
| [RCUT-041](cases.md#rcut-041) | [WLAX-1329](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/02229d640d649622650e0dc68f) | 不满意原结尾，补传新素材后换镜并导出 | [通过](results-041-044-production-20261215.md) | 已通过 |
| [RCUT-042](cases.md#rcut-042) | [WLAX-1330](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/b5b78162292fa42e6222fcb9e8) | 找不到替代镜头时提示补传并保留原产物 | [通过](results-041-044-production-20261215.md) | 已通过 |
| [RCUT-043](cases.md#rcut-043) | [WLAX-1331](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/5946481b93e4ec9cfee68a4d93) | 相同镜头出现多次时仅替换指定的一次 | [通过](results-041-044-production-20261215.md) | 已通过 |
| [RCUT-044](cases.md#rcut-044) | [WLAX-1332](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/9b2d3b91e1d3998ecb2b8e35b7) | 画面相同但台词不对时替换结尾素材 | [通过](results-041-044-production-20261215.md) | 已通过 |
| [RCUT-045](cases.md#rcut-045) | [WLAX-1333](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/973d85ddb38aefae7fe4cb12ba) | 删除不满意的中间片段并自动衔接首尾 | [通过](results-045-049-production-20261215.md) | 已通过 |
| [RCUT-046](cases.md#rcut-046) | [WLAX-1334](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/ee6334d49273a54c8d06823553) | 在已有粗剪中间插入新素材并顺延结尾 | [通过](results-045-049-production-20261215.md) | 已通过 |
| [RCUT-047](cases.md#rcut-047) | [WLAX-1335](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/7d74d02a1435cf3dc2c5268b91) | 手动裁短开场后让 AI 只修改结尾 | [通过](results-045-049-production-20261215.md) | 已通过 |
| [RCUT-048](cases.md#rcut-048) | [WLAX-1336](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/bb8fd8e98593a0f945206a45d1) | 补传损坏视频替换结尾时保护原工程 | [通过](results-045-049-production-20261215.md) | 已通过 |
| [RCUT-049](cases.md#rcut-049) | [WLAX-1337](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/01218b32a42776f9d77071384c) | AI 修改完成后刷新并重开最新工程导出 | [通过](results-045-049-production-20261215.md) | 已通过 |
| [RCUT-050](cases.md#rcut-050) | [WLAX-1338](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/d7c4bbcb37ce4b061e22b09376) | 替换素材不足指定时长时先澄清再修改 | [通过](results-050-052-production-20261215.md) | 已通过 |
| [RCUT-051](cases.md#rcut-051) | [WLAX-1339](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/0cb80f786e71db8406f5daf69e) | 连续修改后通过自然语言恢复上一版 | [通过](results-050-052-production-20261215.md) | 已通过 |
| [RCUT-052](cases.md#rcut-052) | [WLAX-1340](https://devops.aliyun.com/testhub/repo/0a8658b2290bed01d2f651da0d/case/62257081726d61e32fb095c02f) | 缺少替换镜头时补传素材并继续修改原工程 | [通过](results-050-052-production-20261215.md) | 已通过 |
