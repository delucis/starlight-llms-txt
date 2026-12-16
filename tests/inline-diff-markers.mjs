import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import test from 'node:test';

test('inline markers render one pair of diff lines per source line', () => {
	const page = new URL('../docs/src/content/docs/getting-started.mdx', import.meta.url);
	const original = readFileSync(page);
	try {
		appendFileSync(page, [
			'', '```js del="old" ins="new"', 'context();', '  call(oldnew, oldnew);',
			'  add(new);', '  drop(old);', '```', '',
		].join('\n'));
		execFileSync('pnpm', ['build:docs'], { cwd: new URL('../', import.meta.url), stdio: 'inherit' });
		const markdown = readFileSync(new URL('../docs/dist/llms-full.txt', import.meta.url), 'utf8');
		assert.ok(markdown.includes([
			'```diff', 'context();', '-  call(old, old);', '+  call(new, new);',
			'-  add();', '+  add(new);', '-  drop(old);', '+  drop();', '```',
		].join('\n')));
	} finally {
		writeFileSync(page, original);
	}
});
