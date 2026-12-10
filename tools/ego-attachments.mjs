import { randomUUID } from 'node:crypto';
import { copyFile, mkdir, mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

export async function stageEgoAttachments(sourcePaths) {
  const root = process.platform === 'darwin' ? '/private/tmp' : tmpdir();
  const directory = await mkdtemp(join(root, 'cinlink-attachments-'));
  const dispose = () => rm(directory, { recursive: true, force: true });
  try {
    const files = [];
    for (const [index, source] of sourcePaths.entries()) {
      // Separate directories preserve attachment names even when basenames repeat.
      const slot = join(directory, String(index));
      await mkdir(slot);
      const name = basename(source);
      const path = join(slot, name);
      await copyFile(source, path);
      files.push({ name, path, bytes: (await stat(path)).size });
    }
    return { files, dispose };
  } catch (cause) {
    await dispose();
    throw new Error('测试环境阻塞：无法准备浏览器附件。', { cause });
  }
}

export async function selectReadableEgoAttachments(page, selector, staged, {
  select = (paths) => page.setInputFiles(selector, paths),
  timeout = 60_000,
} = {}) {
  const id = `__cinlinkAttachmentCheck_${randomUUID()}`;
  await page.evaluate(({ selector, id }) => {
    const input = document.querySelector(selector);
    if (!(input instanceof HTMLInputElement) || input.type !== 'file') {
      throw new Error('找不到实际使用的文件输入框。');
    }
    const controller = new AbortController();
    const check = { status: 'waiting', controller, files: [] };
    globalThis[id] = check;
    input.addEventListener('change', async () => {
      const selected = Array.from(input.files);
      try {
        for (const file of selected) {
          let bytes = 0;
          try {
            do {
              const end = Math.min(bytes + 4 * 1024 * 1024, file.size);
              const chunk = await file.slice(bytes, end).arrayBuffer();
              if (chunk.byteLength !== end - bytes) throw new Error('附件字节提前结束。');
              bytes = end;
            } while (bytes < file.size);
          } catch (error) {
            throw new Error(`${file.name}：${error.name} ${error.message}`);
          }
          check.files.push({ name: file.name, bytes });
        }
      } catch (error) {
        check.error = error.message;
      } finally {
        check.status = 'done';
      }
    }, { capture: true, once: true, signal: controller.signal });
  }, { selector, id });

  try {
    await select(staged.files.map((file) => file.path));
    await page.waitForFunction((id) => globalThis[id]?.status === 'done', id, { timeout });
    const result = await page.evaluate((id) => {
      const { files, error } = globalThis[id];
      return { files, error };
    }, id);
    if (result.error) throw new Error(result.error);
    const expected = staged.files.map(({ name, bytes }) => ({ name, bytes }));
    if (JSON.stringify(result.files) !== JSON.stringify(expected)) {
      throw new Error('浏览器读取到的文件名、数量或字节数与准备的附件不符。');
    }
    return result.files;
  } catch (cause) {
    throw new Error(`测试环境阻塞：附件可读性检查未通过。${cause.message}`, { cause });
  } finally {
    await page.evaluate((id) => {
      globalThis[id]?.controller.abort();
      delete globalThis[id];
    }, id).catch(() => {});
  }
}
