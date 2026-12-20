import { index, pgSchema, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

/** Plugin-owned tables live in their own Postgres schema named after the plugin id. */
export const exampleSchema = pgSchema('example');

export const highlights = exampleSchema.table(
	'highlights',
	{
		postId: uuid('post_id').primaryKey(),
		authorUserId: uuid('author_user_id').notNull(),
		headline: varchar('headline', { length: 80 }).notNull(),
		hiddenAt: timestamp('hidden_at'),
		createdAt: timestamp('created_at').defaultNow().notNull()
	},
	(table) => [index('highlights_created_at_idx').on(table.createdAt)]
);

export type HighlightRow = typeof highlights.$inferSelect;
