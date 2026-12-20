import type { ServerLoad } from '@sveltejs/kit';
import { listRecentHighlights } from '@your-scope/foxie-plugin-example/lib/server/highlights';

export const load: ServerLoad = async () => {
	const highlights = await listRecentHighlights(20);
	return {
		highlights: highlights.map((item) => ({
			postId: item.postId,
			headline: item.headline,
			createdAt: item.createdAt.toISOString()
		}))
	};
};
