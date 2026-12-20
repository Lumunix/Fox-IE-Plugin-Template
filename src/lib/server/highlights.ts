import { desc, eq, isNull } from 'drizzle-orm';
import { db } from '@fox-ie/sdk/server';
import { highlights } from './db/schema';

export type HighlightListItem = { postId: string; headline: string; createdAt: Date };

/** Stores the Highlight row once FOX-IE has created the post (composer `commit`). */
export async function insertHighlight(input: {
	postId: string;
	authorUserId: string;
	headline: string;
}): Promise<void> {
	await db.insert(highlights).values(input);
}

/** Hides or re-shows a Highlight when moderators remove or restore its post. */
export async function setHighlightHidden(postId: string, hidden: boolean): Promise<void> {
	await db
		.update(highlights)
		.set({ hiddenAt: hidden ? new Date() : null })
		.where(eq(highlights.postId, postId));
}

/** Newest visible Highlights for the plugin page and API. */
export async function listRecentHighlights(limit = 20): Promise<HighlightListItem[]> {
	return db
		.select({
			postId: highlights.postId,
			headline: highlights.headline,
			createdAt: highlights.createdAt
		})
		.from(highlights)
		.where(isNull(highlights.hiddenAt))
		.orderBy(desc(highlights.createdAt))
		.limit(Math.min(Math.max(limit, 1), 50));
}
