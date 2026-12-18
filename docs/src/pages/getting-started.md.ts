import type { APIContext } from 'astro';
import { getEntry } from 'astro:content';
import { entryToSimpleMarkdown } from 'starlight-llms-txt/entryToSimpleMarkdown';

export async function GET(context: APIContext) {
	const entry = await getEntry('docs', 'getting-started');
	if (!entry) return new Response(null, { status: 404 });

	const markdown = await entryToSimpleMarkdown(entry, context);
	return new Response(markdown, {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
}
