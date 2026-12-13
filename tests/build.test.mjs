import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

test('content changes rebuild lists and pages, hide drafts, and preserve output on errors',async()=>{
  const root=process.cwd(), cache=path.join(root,'.cache');
  await fs.mkdir(cache,{recursive:true});
  const temp=await fs.mkdtemp(path.join(cache,'build-test-'));
  const source=path.join(temp,'content'), output=path.join(temp,'dist');
  const run=()=>spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,env:{...process.env,CONTENT_DIR:source,OUTPUT_DIR:output},encoding:'utf8'});
  try {
    await fs.cp(path.join(root,'content'),source,{recursive:true});
    await fs.writeFile(path.join(source,'projects/new-project.md'),'---\ntitle: New content project\nsubtitle: Automatically discovered\ngithub: https://github.com/c-sidd/Syncra\norder: 0\ndraft: false\n---\n\n## Overview\n\nProject body.');
    await fs.writeFile(path.join(source,'posts/new-blog.md'),'---\ntitle: New content blog\ndate: "2026-01-01"\ndraft: false\n---\n\n## Blog section\n\nArticle body.');
    await fs.writeFile(path.join(source,'posts/private-draft.md'),'---\ntitle: Hidden draft\ndate: "2026-01-01"\ndraft: true\n---\n\nDRAFT_BODY_MUST_NOT_DEPLOY');
    let result=run();assert.equal(result.status,0,result.stderr);
    let home=await fs.readFile(path.join(output,'index.html'),'utf8');
    assert.match(home,/projects.html#new-project/);assert.match(home,/writing.html#new-blog/);
    assert.match(await fs.readFile(path.join(output,'projects.html'),'utf8'),/data-project="new-project"/);
    let writing=await fs.readFile(path.join(output,'writing.html'),'utf8');
    assert.match(writing,/data-article="new-blog"/);assert.match(writing,/<h2>Blog section<\/h2>/);
    assert.doesNotMatch(writing,/Hidden draft|DRAFT_BODY_MUST_NOT_DEPLOY/);
    assert.equal((await fs.readdir(output)).includes('content'),false);
    // Removing all published posts produces an empty state, not a broken sidebar.
    for(const file of await fs.readdir(path.join(source,'posts')))await fs.unlink(path.join(source,'posts',file));
    result=run();assert.equal(result.status,0,result.stderr);
    writing=await fs.readFile(path.join(output,'writing.html'),'utf8');
    assert.match(writing,/Nothing published yet/);assert.doesNotMatch(writing,/new-blog|aws-practitioner-guide/);
    await fs.writeFile(path.join(source,'projects/broken.md'),'---\ntitle: Broken project\n---\n');
    result=run();assert.notEqual(result.status,0);assert.match(result.stderr,/github/);
    assert.equal(await fs.readFile(path.join(output,'writing.html'),'utf8'),writing);
  } finally {
    const resolved=path.resolve(temp);
    assert.ok(resolved.startsWith(path.resolve(cache)+path.sep));
    await fs.rm(resolved,{recursive:true,force:true});
  }
});
