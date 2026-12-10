/**
 * Object/range references are outside this version's scope (user, 2026-11-27).
 * Keep the legacy draft entry callable without opening or inspecting a browser.
 * Fixed automation remains PLAN; restoring this case needs a new scope decision.
 */
export function createCase004(_config = {}) {
  return { h: null,
    async checkReferenceEntry() {
      return {
        caseId: 'ERYE196-004',
        status: 'Not Applicable',
        scopeRevision: 'reference-deferred-20261127',
        reason: '用户确认本版本不做对象或范围引用、可见标签及逐项移除。',
        boundary: 'Skipped without browser interaction; historical failures remain archived.',
        automation: 'PLAN',
      };
    },
  };
}
