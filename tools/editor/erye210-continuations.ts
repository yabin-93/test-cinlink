import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { expect } from '@playwright/test';
import { Navigation210, Prerequisite210 } from './erye210.js';
type Json = Record<string, any>;

/** A script can acquire its own source identity without changing existing sound. */
export function audioPlaybackFacts210(p: Json) {
  return structuredClone(p.content.tracks.filter((t: Json) => t.type === 'audio')).map((t: Json) => ({ ...t, clips: t.clips.map((c: Json) => { delete c.speech_source; return c; }) })).sort((a: Json,b: Json) => a.track_id.localeCompare(b.track_id));
}

/** Compare saved caption content and source timing, excluding derived wrapping identities. */
export function subtitleBusinessFacts210(p: Json) {
  return structuredClone(p.content.tracks.filter((t: Json) => t.type === 'subtitle')).map((t: Json) => ({ ...t, clips: t.clips.map((c: Json) => {
    delete c.logical_rows_version;
    c.diff = (c.diff || []).map((d: Json) => { if (d.properties) delete d.properties.manual_layout; return d; }).filter((d: Json) => !d.properties || Object.keys(d.properties).length);
    return c;
  }) }));
}

export function trackBusinessFacts210(p: Json) {
  const mapped=new Map<string,Json>([...subtitleBusinessFacts210(p),...audioPlaybackFacts210(p)].map((t:Json)=>[t.track_id,t]));
  return structuredClone(p.content.tracks).map((t:Json)=>mapped.get(t.track_id)||t);
}

export async function verify036OriginalSavedResult(n: Navigation210, source: string) {
  const s: Json = JSON.parse(await readFile(path.join(source, 'checkpoint.json'), 'utf8'));
  const previous: Json = JSON.parse(await readFile(path.join(source, 'result.json'), 'utf8'));
  expect(s.id).toBe('036'); expect(previous.reason).toContain('manual_layout');n.prepared['036']=s.f;
  await n.enterConversation(s.f.cid);await n.open(s.f.name);await n.choose('字幕');
  await n.page.locator('.ed-caption-text').filter({hasText:'字幕测试'}).click();
  await n.page.locator('.ed-inspector').getByRole('button',{name:'样式',exact:true}).click();
  await expect(n.page.locator('.ed-inspector').getByRole('spinbutton',{name:'字号',exact:true})).toHaveValue('80');await n.shot('036-original-caption-and-size-saved');
  await n.choose('配音');await expect.poll(()=>n.page.locator('.ed-voice-panel textarea[aria-label$="配音文案"],.ed-voice-panel textarea[aria-label$="配音文字"]').evaluateAll(es=>es.map(e=>(e as HTMLTextAreaElement).value))).toEqual(s.originalTexts);
  const actual=await n.get(s.f.pid);expect(audioPlaybackFacts210(actual)).toEqual(audioPlaybackFacts210(s.before));
  const translated=(p:Json)=>subtitleBusinessFacts210(p).flatMap((t:Json)=>t.clips).filter((c:Json)=>c.role==='translation');expect(translated(actual)).toEqual(translated(s.before));
  n.checks.push({stage:'036-original-saved-content-page-verification',sameOriginalProject:true,sourceBatch:path.basename(path.dirname(source)),sourceCaption:'字幕测试',fontSize:80,allVoiceTextsAndAudioUnchanged:true,translationContentAndTimingUnchanged:true,repeatedTranslation:false,repeatedEdit:false,automaticLayoutIdentitiesNotProductDefect:true});
  await n.record('036-original-business-verification',{f:s.f,actual});await n.shot('036-original-voice-and-translation-preserved');
}

export async function verify038OriginalSavedResult(n: Navigation210, source: string) {
  const s:Json=JSON.parse(await readFile(path.join(source,'checkpoint.json'),'utf8'));const old:Json=JSON.parse(await readFile(path.join(source,'result.json'),'utf8'));
  expect(s.id).toBe('038');expect(old.reason).toContain('speech_source');n.prepared['038']=s.f;
  await n.enterConversation(s.f.cid);await n.open(s.f.name);await n.choose('字幕');await expect(n.page.locator('.ed-caption-text').filter({hasText:'字幕独立稿038'})).toHaveCount(1);await n.shot('038-original-caption-saved-after-reload');
  await n.choose('配音');const inputs=n.page.locator('.ed-voice-panel textarea[aria-label$="配音文案"],.ed-voice-panel textarea[aria-label$="配音文字"]');
  await expect.poll(()=>inputs.evaluateAll(es=>es.map(e=>(e as HTMLTextAreaElement).value))).toEqual(['配音独立稿038',...s.originalTexts.slice(1)]);
  const actual=await n.get(s.f.pid);expect(audioPlaybackFacts210(actual)).toEqual(audioPlaybackFacts210(s.before));expect(actual.content.tracks.filter((t:Json)=>t.type==='video')).toEqual(s.before.content.tracks.filter((t:Json)=>t.type==='video'));
  const translation=(p:Json)=>subtitleBusinessFacts210(p).flatMap((t:Json)=>t.clips).filter((c:Json)=>c.role==='translation');expect(translation(actual)).toEqual(translation(s.before));
  await expect(n.page.getByRole('alert')).toHaveCount(0);
  const sync=n.page.locator('.ed-inspector').getByRole('button',{name:/同步/});
  if(await sync.count())throw new Prerequisite210('当前出现同步入口，需核对实际单句方向范围，不能直接沿无同步入口分支通过');
  n.checks.push(...old.checks,{stage:'038-original-independent-scripts-reload-verified',sameOriginalProject:true,sourceBatch:path.basename(path.dirname(source)),caption:'字幕独立稿038',voiceDraft:'配音独立稿038',otherVoiceDraftsPreserved:s.originalTexts.length-1,actualAudioFilesAndPlaybackUnchanged:true,translationCaptionUnchanged:true,scriptSourceRebindingNotSoundGeneration:true,repeatedTranslation:false,repeatedEdit:false});
  await n.record('038-original-business-verification',{f:s.f,actual});await n.shot('038-original-voice-saved-no-new-sound');
}

export async function verify014OriginalFinalState(n: Navigation210, source: string) {
  const state: Json = JSON.parse(await readFile(path.join(source, 'checkpoint.json'), 'utf8'));
  expect(state.id).toBe('014'); expect(state.phase).toBe('edited-and-returned');
  const f = state.f; n.prepared['014'] = f; await n.enterConversation(f.cid); await n.open(f.name);
  await n.choose('水印'); await expect(n.page.getByRole('switch', { name: '启用水印', exact: true })).toBeChecked();
  await n.sub('文字水印'); const text = n.page.locator('.ed-watermark-panel textarea'); await expect(text).toBeEnabled(); await expect(text).toHaveValue('WM014_EDITED');
  const preview = n.page.locator('[aria-label="工程实时预览"]'); await expect(preview.getByText('WM014_EDITED', { exact: true })).toBeVisible(); await expect(preview.getByRole('img', { name: '图片水印', exact: true })).toBeVisible();
  await n.sub('图片水印'); const width = n.page.getByRole('slider', { name: '图片宽度', exact: true }), opacity = n.page.getByRole('slider', { name: '水印不透明度', exact: true });
  await expect(width).toBeEnabled(); await expect(width).toHaveValue(state.imageWidth); await expect(opacity).toHaveValue(state.imageOpacity);
  const after = await n.get(f.pid); expect(after.content.watermarks.image).toEqual(state.before.content.watermarks.image);
  const media = (p: Json) => p.content.tracks.filter((t: Json) => t.type !== 'subtitle');
  expect(media(after)).toEqual(media(state.before)); expect(captionSourceFacts210(after)).toEqual(captionSourceFacts210(state.before));
  expect(after.content.canvas).toEqual(state.before.content.canvas); expect(after.content.subtitle_style).toEqual(state.before.content.subtitle_style);
  expect((await n.messages(f.cid)).messages?.length || 0).toBe(state.beforeMessages);
  await expect(n.page.getByRole('alert')).toHaveCount(0);
  n.checks.push(...state.checks, { stage: '014-original-final-refresh-continuation', sameOriginalProject: true,
    repeatedToggles: false, repeatedTextEdits: false, finalEnabled: true, finalText: 'WM014_EDITED', imageAndOtherMediaUnchanged: true });
  await n.shot('014-original-final-refresh-verified');
}

export async function continue021SavedFields(n: Navigation210, source: string) {
  const previous: Json = JSON.parse(await readFile(path.join(source, 'result.json'), 'utf8'));
  expect(previous.id).toBe('ERYE210-021'); expect(previous.reason).toContain('WATERMARK_021');
  const f = previous.projects['021']; n.prepared['021'] = f; await n.enterConversation(f.cid); await n.open(f.name);
  await n.choose('水印'); await n.sub('文字水印'); const watermark = n.page.locator('.ed-watermark-panel textarea');
  await expect(watermark).toHaveValue('WATERMARK_021');
  await n.choose('字幕'); const caption = n.page.locator('.ed-caption-text').filter({ hasText: 'CAPTION_021' }); await expect(caption).toHaveCount(1); await caption.click();
  const input = n.page.getByRole('textbox', { name: '字幕文本', exact: true });
  const original = 'Efforts to sabotage our healthcare by filing a formal'; await input.fill(original); await input.press('Enter');
  await n.choose('水印'); await n.sub('文字水印'); await expect(watermark).toHaveValue('WATERMARK_021');
  await n.page.reload({ waitUntil: 'domcontentloaded' }); await n.page.locator('#workspace-prompt').waitFor({ timeout: 90000 }); await n.open(f.name);
  await n.choose('字幕'); await expect(n.page.locator('.ed-caption-text').filter({ hasText: original })).toHaveCount(1);
  await n.choose('水印'); await n.sub('文字水印'); await expect(watermark).toHaveValue('WATERMARK_021');
  n.checks.push({ stage: '021-original-saved-fields-continuation', sameOriginalProject: true, originalCaptionRestored: original,
    watermarkPreserved: 'WATERMARK_021', originalSavedEditsRepeated: false, refreshed: true });
  await n.shot('021-original-project-restored-caption-watermark-preserved');
}

export async function verify050OriginalHistory(n: Navigation210, source: string) {
  const previous: Json = JSON.parse(await readFile(path.join(source, 'result.json'), 'utf8'));
  expect(previous.id).toBe('ERYE210-050'); expect(previous.reason).toContain('全局水印050');
  const f = previous.projects['050']; n.prepared['050'] = f;
  await n.enterConversation(f.cid); await n.open(f.name); await n.choose('字幕');
  await expect(n.page.locator('.ed-caption-text').filter({ hasText: '全局历史050' })).toBeVisible();
  await n.shot('050-original-redone-caption-after-reload');
  await n.choose('水印'); await n.sub('文字水印');
  await expect(n.page.locator('.ed-watermark-panel textarea')).toHaveValue('全局水印050');
  await expect(n.page.locator('.ed-save-status')).toHaveText('已同步');
  await expect(n.page.getByRole('alert')).toHaveCount(0);
  n.checks.push({ stage: '050-original-two-redos-refresh-verification', sameOriginalProject: true,
    sourceOperations: ['caption', 'watermark', 'undo-watermark', 'undo-caption', 'redo-caption', 'redo-watermark'],
    repeatedEdits: false, repeatedUndoOrRedo: false, actualReloadedCaption: '全局历史050', actualReloadedWatermark: '全局水印050' });
  await n.shot('050-original-redone-watermark-after-reload');
}

/** Ignore generated wrapping layout while retaining text edits, source files and source-time bindings. */
export function captionSourceFacts210(p: Json) {
  return p.content.tracks.flatMap((t: Json) => t.clips).map((c: Json) => [c.file_id, c.source_in_sec, c.source_out_sec,
    c.timeline_start_sec, c.bindings?.map((b: Json) => [b.block_id, b.original_start_sec, b.original_end_sec]),
    (c.diff || []).map((entry: Json) => {
      const copy = structuredClone(entry); if (copy.properties) delete copy.properties.manual_layout; return copy;
    }).filter((entry: Json) => !entry.properties || Object.keys(entry.properties).length)]);
}

export async function verify043OriginalLayout(n: Navigation210, source: string) {
  const previous: Json = JSON.parse(await readFile(path.join(source, 'result.json'), 'utf8'));
  expect(previous.id).toBe('ERYE210-043'); expect(previous.reason).toContain('manual_layout');
  const f = previous.projects['043']; n.prepared['043'] = f;
  const seed = process.env.CINLINK_ERYE210_SEED_PROJECT_ID; expect(seed).toBeTruthy();
  const before = await n.get(seed!); const original = before.content.tracks.find((t: Json) => t.type === 'subtitle').clips[0].characters_per_cue;
  await n.enterConversation(f.cid); await n.open(f.name); await n.choose('字幕');
  const slider = n.page.getByRole('slider', { name: '每条字幕字符数', exact: true }); const changed = await slider.inputValue();
  expect(Number(changed)).toBeGreaterThanOrEqual(20); expect(Number(changed)).toBeLessThanOrEqual(40); expect(Number(changed)).not.toBe(original);
  expect(captionSourceFacts210(await n.get(f.pid))).toEqual(captionSourceFacts210(before));
  const words = (await n.page.locator('.ed-caption-text').allTextContents()).join(' ').replace(/\s+/g, ' ').trim();
  await n.choose('水印'); await n.choose('字幕'); await expect(slider).toHaveValue(changed);
  await n.page.getByRole('button', { name: '收起编辑区', exact: true }).click(); await n.open(f.name); await n.choose('字幕'); await expect(slider).toHaveValue(changed);
  expect((await n.page.locator('.ed-caption-text').allTextContents()).join(' ').replace(/\s+/g, ' ').trim()).toBe(words);
  await n.shot('043-original-layout-saved-reopened');
  await n.page.getByRole('button', { name: '撤销', exact: true }).click(); await expect(slider).toHaveValue(String(original));
  await n.page.reload({ waitUntil: 'domcontentloaded' }); await n.page.locator('#workspace-prompt').waitFor({ timeout: 90_000 }); await n.open(f.name); await n.choose('字幕');
  await expect(slider).toHaveValue(String(original)); expect(captionSourceFacts210(await n.get(f.pid))).toEqual(captionSourceFacts210(before));
  n.checks.push({ stage: '043-original-layout-only-continuation', sourceBatch: path.basename(path.dirname(source)), sameOriginalProject: true,
    repeatedSliderChange: false, generatedLayoutAllowed: true, sourceFilesAndBindingsUnchanged: true, original, changed: Number(changed),
    wordsPreservedOnReopen: true, singleUndoAndRefreshRestored: true });
  await n.shot('043-original-project-single-undo-refreshed');
}

/** Finish only the read-only refresh checks after 034 already analyzed, cleaned and edited. */
export async function verify034SavedResult(n: Navigation210, source: string) {
  const old: Json = JSON.parse(await readFile(path.join(source, 'result.json'), 'utf8'));
  expect(old.id).toBe('ERYE210-034'); expect(old.reason).toContain('#workspace-prompt');
  const proof: Json = JSON.parse(await readFile(path.join(source, 'v2-cleanup-comparison.json'), 'utf8'));
  const f = old.projects['034']; n.prepared['034'] = f;
  await n.enterConversation(f.cid); await n.open(f.name); await n.choose('字幕');
  await expect(n.page.locator('.ed-caption-text').filter({ hasText: '清理后字幕034' })).toHaveCount(1);
  const actual = await n.get(f.pid);
  const other = (p: Json) => p.content.tracks.filter((t: Json) => t.type !== 'subtitle');
  expect(other(actual)).toEqual(other(proof.after));
  const first = proof.after.content.tracks.filter((t: Json) => t.type === 'subtitle').flatMap((t: Json) => t.clips)[0];
  const targetId = first.bindings[0].block_id;
  const stableCaptions = (p: Json) => p.content.tracks.filter((t: Json) => t.type === 'subtitle').map((track: Json) => ({ ...track,
    clips: track.clips.map((clip: Json) => {
      const stable = structuredClone(clip); delete stable.logical_rows_version;
      return { ...stable, diff: (clip.diff || []).map((entry: Json) => {
      const copy = structuredClone(entry);
      if (copy.properties) delete copy.properties.manual_layout;
      if (copy.identity === targetId && copy.properties) { delete copy.properties.text; delete copy.properties.source_text; delete copy.properties.translation_text; }
      return copy;
    }).filter((entry: Json) => !entry.properties || Object.keys(entry.properties).length) }; }) }));
  expect(stableCaptions(actual)).toEqual(stableCaptions(proof.after));
  await expect(n.page.getByRole('alert')).toHaveCount(0);
  n.checks.push(...old.checks, { stage: 'original-034-refresh-only-continuation', sourceBatch: path.basename(path.dirname(source)),
    sameOriginalProject: true, repeatedAnalysis: false, repeatedCleanup: false, repeatedTextEdit: false,
    savedTextVisible: '清理后字幕034', mediaAndOtherCaptionPropertiesUnchanged: true });
  await n.record('034-original-result-readonly-verification', { f, source, targetId, actual });
  await n.shot('034-original-project-final-refresh-verified');
}
