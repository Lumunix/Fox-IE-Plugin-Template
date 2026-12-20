import { beforeEach, describe, expect, it, vi } from 'vitest';

const { insertHighlightMock, setHighlightHiddenMock } = vi.hoisted(() => ({
	insertHighlightMock: vi.fn(),
	setHighlightHiddenMock: vi.fn()
}));

// `@fox-ie/sdk/server` is provided by the FOX-IE host at runtime; unit tests mock plugin server modules.
vi.mock('../lib/server/highlights', () => ({
	insertHighlight: insertHighlightMock,
	setHighlightHidden: setHighlightHiddenMock
}));

import { examplePluginServer } from '../plugin.server';
import { examplePlugin } from '../plugin';

beforeEach(() => {
	insertHighlightMock.mockReset();
	setHighlightHiddenMock.mockReset();
});

describe('example plugin server', () => {
	it('[TST-EXAMPLE-SERVER-001] publishes a valid highlight and stores it on commit', async () => {
		const result = await examplePluginServer.onComposerSubmit!({
			userId: 'user-1',
			actionId: 'highlight',
			data: { headline: '  Launch   day ' },
			content: 'We shipped it'
		});
		expect(result).toMatchObject({
			ok: true,
			fallbackText: 'Highlight: Launch day',
			embed: { title: 'Launch day', ctaUrl: '/example', payload: { headline: 'Launch day' } }
		});
		if (!result.ok) throw new Error('expected ok');
		await result.commit?.('post-1');
		expect(insertHighlightMock).toHaveBeenCalledWith({
			postId: 'post-1',
			authorUserId: 'user-1',
			headline: 'Launch day'
		});
	});

	it('[TST-EXAMPLE-SERVER-002] rejects an empty headline', async () => {
		const result = await examplePluginServer.onComposerSubmit!({
			userId: 'user-1',
			actionId: 'highlight',
			data: { headline: '   ' },
			content: 'x'
		});
		expect(result).toEqual({ ok: false, error: 'Add a headline of 1–80 characters' });
	});

	it('[TST-EXAMPLE-SERVER-003] hides and restores highlights with moderation events', async () => {
		const base = { postId: 'post-1', postType: examplePlugin.id };
		await examplePluginServer.onPostEvent!({ ...base, type: 'moderator_removed' });
		await examplePluginServer.onPostEvent!({ ...base, type: 'restored' });
		await examplePluginServer.onPostEvent!({ ...base, type: 'deleted' });
		expect(setHighlightHiddenMock.mock.calls).toEqual([
			['post-1', true],
			['post-1', false]
		]);
	});
});
