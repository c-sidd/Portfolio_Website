import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { collection, parseContent, markdown } from '../scripts/content.mjs';

const post = (meta='',body='Hello.') => `---\ntitle: A post\ndate: "2026-12-13"\n${meta}\n---\n\n${body}`;
test('drafts and future posts are excluded, with dates validated',()=>{
  assert.equal(parseContent(post('draft: true'),'test.md','posts','2026-12-13').visible,false);
  assert.equal(parseContent(post(),'test.md','posts','2026-12-12').visible,false);
  assert.equal(parseContent(post(),'test.md','posts','2026-12-13').visible,true);
  assert.throws(()=>parseContent(post('draft: "false"'),'test.md','posts'),/draft/);
  assert.throws(()=>parseContent(post().replace('2026-12-13','2026-02-30'),'test.md','posts'),/valid/);
});
test('Markdown supports links and code while removing executable content',()=>{
  const html=markdown('## Heading\n\n[Read](https://aws.amazon.com)\n\n```js\nconst a = 1;\n```\n\n<script>alert(1)</script><img src="x" onerror="alert(1)">[bad](javascript:alert(1))');
  assert.match(html,/<h2>Heading<\/h2>/);assert.match(html,/rel="noopener noreferrer"/);assert.match(html,/<pre><code/);
  assert.doesNotMatch(html,/<script|onerror|href="javascript:/);
});
test('unsafe metadata URLs and malformed technology lists fail the build',()=>{
  assert.throws(()=>parseContent('---\ntitle: Unsafe\ngithub: javascript:alert(1)\n---','bad.md','projects'),/Unsupported URL/);
  assert.throws(()=>parseContent('---\ntitle: Bad\ngithub: https://github.com/c-sidd/Syncra\ntechnologies: text\n---','bad.md','projects'),/list/);
});
test('new files are discovered automatically, sorted, and removed without a registry',async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'portfolio-content-'));
  try {
    await fs.mkdir(path.join(root,'posts'));
    await fs.writeFile(path.join(root,'posts/first.md'),post());
    await fs.writeFile(path.join(root,'posts/new.md'),post().replace('2026-12-13','2026-12-14'));
    await fs.writeFile(path.join(root,'posts/draft.md'),post('draft: true'));
    assert.deepEqual((await collection(root,'posts','2026-12-14')).map(p=>p.slug),['new','first']);
    await fs.unlink(path.join(root,'posts/new.md'));
    assert.deepEqual((await collection(root,'posts','2026-12-14')).map(p=>p.slug),['first']);
    assert.deepEqual(await collection(root,'books'),[]);
  } finally { await fs.rm(root,{recursive:true,force:true}); }
});
