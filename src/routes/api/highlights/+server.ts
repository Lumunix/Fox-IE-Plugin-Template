import { json, type RequestHandler } from '@sveltejs/kit';
import { listRecentHighlights } from '@your-scope/foxie-plugin-example/lib/server/highlights';

/** `GET /example/api/highlights?limit=` — newest visible highlights (public). */
export const GET: RequestHandler = async ({ url }) => {
	const limit = Number.parseInt(url.searchParams.get('limit') ?? '20', 10);
	const highlights = await listRecentHighlights(Number.isFinite(limit) ? limit : 20);
	return json({ highlights });
};
