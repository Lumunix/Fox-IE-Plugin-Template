import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import { JSDOM } from 'jsdom';
import axe from 'axe-core';
import HighlightCard from '../HighlightCard.svelte';
import HighlightComposerForm from '../HighlightComposerForm.svelte';

/**
 * Structural WCAG 2.1 AA scan of the card and composer form markup. Color
 * contrast needs a real browser; FOX-IE CI checks it on its plugin card fixture.
 */
async function scan(html: string) {
	const dom = new JSDOM(
		`<!doctype html><html lang="en"><head><title>fixture</title></head><body><main>${html}</main></body></html>`,
		{ runScripts: 'outside-only' }
	);
	dom.window.eval(axe.source);
	const runner = (dom.window as unknown as { axe: typeof axe }).axe;
	return runner.run(dom.window.document.body, {
		runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
		rules: { 'color-contrast': { enabled: false } }
	});
}

describe('example plugin accessibility', () => {
	it('[TST-EXAMPLE-A11Y-001] card markup has no WCAG A/AA violations', async () => {
		const { body } = render(HighlightCard, {
			props: {
				context: {
					postId: 'post-1',
					postType: 'example',
					surface: 'feed',
					payload: { headline: 'Launch day' },
					data: null,
					readonly: false,
					viewer: null
				}
			}
		});
		expect(body).toContain('Launch day');
		expect((await scan(body)).violations).toEqual([]);
	});

	it('[TST-EXAMPLE-A11Y-002] composer form has a labeled input', async () => {
		const { body } = render(HighlightComposerForm, {
			props: { actionId: 'highlight', value: null, onChange: () => {}, disabled: false }
		});
		expect(body).toContain('Headline');
		expect((await scan(body)).violations).toEqual([]);
	});
});
