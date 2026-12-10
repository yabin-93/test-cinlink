import { expect } from '@playwright/test';
import { Navigation210 } from './erye210.js';

/** Follow the current visible export dialog; this confirms a first submission, never a task retry. */
export async function clickNativeExport210(n: Navigation210, shotPrefix: string) {
  // Record safe transport facts for this first visible confirmation. The records
  // allow original-task recovery if a deployed endpoint differs from the observer.
  const observed: Array<Record<string, unknown>> = [];
  const observe = async (response: import('@playwright/test').Response) => {
    const request = response.request(), url = new URL(response.url());
    if (request.method() !== 'POST' || url.origin !== n.origin || !/editor|agent|conversations|cloud-tool-api\/mcp/.test(url.pathname)) return;
    let payload: Record<string, unknown> = {}; try { payload = request.postDataJSON() || {}; } catch {}
    observed.push({ pathname: url.pathname, status: response.status(), method: payload.method, keys: Object.keys(payload) });
    await n.record(shotPrefix + '-export-transport-safe', { observed });
  };
  n.page.on('response', observe);
  await n.page.getByRole('button', { name: /^(导出|Export)$/ }).click();
  const dialog = n.page.getByRole('dialog').filter({ has: n.page.getByRole('heading', { name: '导出选项', exact: true }) });
  const visible = await dialog.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false);
  if (!visible) { n.page.off('response', observe); return { confirmationDialog: false, resolution: null }; }
  const selected = await dialog.locator('button[aria-pressed=true]').allTextContents();
  const resolution = selected.find(s => /^(480P|720P|1080P|4k)$/i.test(s.trim()))?.trim() || null;
  const options = { confirmationDialog: true, selected: selected.map(s => s.trim()), resolution, unsupportedOptionsNotForced: true };
  await n.record(shotPrefix + '-export-options', options); await n.shot(shotPrefix + '-before-export-confirmation');
  const submit = dialog.getByRole('button', { name: /^(导出|Export)$/ }); await expect(submit).toBeEnabled(); await submit.click();
  // Keep bounded observation without delaying the export snapshot or later edits.
  const timer = setTimeout(() => n.page.off('response', observe), 45000); timer.unref();
  return options;
}
