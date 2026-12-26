// כל קובץ שהאפליקציה טוענת נמצא במעטפת שנשמרת לעבודה בלי רשת, והוא קיים
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { WALKS } from '../www/js/data.js'; import { VERSION } from '../www/js/version.js';
const W = new URL('../www/', import.meta.url), sw = fs.readFileSync(new URL('sw.js', W), 'utf8');
const CORE = new Function(sw.slice(sw.indexOf('const CORE'), sw.indexOf("self.addEventListener('install'")) + 'return CORE')();
test('כל קובצי המעטפת קיימים', () => CORE.forEach((f) => assert.ok(fs.existsSync(new URL(f, W)), f)));
test('כל מודול וכל תמונת הליכה במעטפת', () => { for (const f of fs.readdirSync(new URL('js/', W))) assert.ok(CORE.includes('js/' + f), f); for (const w of WALKS) assert.ok(CORE.includes(`media/img/${w.img}.webp`), w.img); });
test('הגרסה אחידה', () => { assert.ok(sw.includes(`walk-${VERSION}`)); assert.equal(JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url))).version, VERSION); });
