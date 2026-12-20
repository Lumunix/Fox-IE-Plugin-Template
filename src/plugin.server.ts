import { definePluginServer } from '@fox-ie/sdk';
import {
	highlightFallbackText,
	parseHighlightFormValue,
	type HighlightCardPayload
} from './lib/highlight';

/**
 * Server extension. Imported only by the FOX-IE server build; heavy modules
 * are loaded lazily inside hooks so the manifest stays cheap to load.
 */
export const examplePluginServer = definePluginServer({
	/** Validates the composer form and returns what FOX-IE should publish. */
	onComposerSubmit: async ({ userId, data }) => {
		const headline = parseHighlightFormValue(data);
		if (!headline) {
			return { ok: false, error: 'Add a headline of 1–80 characters' };
		}
		const payload: HighlightCardPayload = { headline };
		return {
			ok: true,
			fallbackText: highlightFallbackText(headline),
			embed: {
				badge: 'Highlight',
				title: headline,
				ctaLabel: 'More highlights',
				ctaUrl: '/example',
				payload
			},
			commit: async (postId) => {
				const { insertHighlight } = await import('./lib/server/highlights');
				await insertHighlight({ postId, authorUserId: userId, headline });
			}
		};
	},

	/** Keeps plugin rows in step with core moderation. Deletes cascade through the foreign key. */
	onPostEvent: async (event) => {
		if (event.type === 'deleted') return;
		const { setHighlightHidden } = await import('./lib/server/highlights');
		await setHighlightHidden(event.postId, event.type === 'moderator_removed');
	}
});
