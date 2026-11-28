import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const directory = new URL('../data/friends/', import.meta.url);
const files = await readdir(directory);
let errors = 0;
const urls = new Set();
for (const file of files) {
  try {
    if (!/^[a-zA-Z0-9_-]+\.json$/.test(file)) throw new Error('文件名须为英文、数字、下划线或连字符，后缀为 .json');
    const item = JSON.parse(await readFile(join(directory.pathname, file), 'utf8'));
    if (!item || Array.isArray(item) || typeof item !== 'object') throw new Error('内容须为 JSON 对象');
    for (const key of ['name', 'avatar', 'description', 'url']) {
      if (typeof item[key] !== 'string' || !item[key].trim()) throw new Error(`${key} 须为非空字符串`);
    }
    for (const key of ['avatar', 'url']) {
      const url = new URL(item[key]);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${key} 须为 HTTP 或 HTTPS URL`);
    }
    const normalized = new URL(item.url).href.replace(/\/$/, '');
    if (urls.has(normalized)) throw new Error('站点地址重复');
    urls.add(normalized);
    console.log(`通过: ${file}`);
  } catch (error) {
    errors++;
    console.error(`${file}: ${error.message}`);
  }
}
if (errors) process.exitCode = 1;
