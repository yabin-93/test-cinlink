// Manual cases have no matching automated flow in this runner.
export const pendingManualRevisionIds = Object.freeze(['022', '023', '024', '025', '026', '027', '031', '032', '033', '035', '037', '038', '039', '041', '044', '045', '046', '056', '057', '059']);
export function currentReleaseScope(id) {
  if (id === '014') return { status: 'Not Run', reason: '014 按手工用例核验跨轨多选删除与撤销，业务结果见当前测试进度', source: 'docs/cases/requirements/ERYE-199/cases.md#erye199-014' };
  if (id === '016') return { status: 'Not Run', reason: '016 按手工用例核验跨轨剪切并粘贴视频和字幕，业务结果见当前测试进度', source: 'docs/cases/requirements/ERYE-199/cases.md#erye199-016' };
  if (id === '018') return { status: 'Not Run', reason: '018 按手工用例核验视频裁尾恢复与源时长上限，业务结果见当前测试进度', source: 'docs/cases/requirements/ERYE-199/cases.md#erye199-018' };
  if (id === '021') return { status: 'Not Run', reason: '021 按手工用例核验预览画面位置、撤销与重做，业务结果见当前测试进度', source: 'docs/cases/requirements/ERYE-199/cases.md#erye199-021' };
  if (pendingManualRevisionIds.includes(id)) return { status: 'Not Run', reason: id + ' 按主文档手工执行，业务结果见当前测试进度', source: `docs/cases/requirements/ERYE-199/cases.md#erye199-${id}` };
  if (id === '051') return { status: 'Not Run', reason: '051 v4 按手工用例核验「选择媒体」入口，业务结果见当前测试进度', source: 'docs/cases/requirements/ERYE-199/cases.md#erye199-051-current-v4' };
  return null;
}
