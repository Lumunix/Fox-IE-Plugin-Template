import { defineConfig } from 'drizzle-kit';

/** Run by the FOX-IE host (`npm run db:migrate`) after core migrations. */
export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	out: './drizzle',
	dialect: 'postgresql',
	schemaFilter: ['example'],
	migrations: {
		table: '__drizzle_migrations_example',
		schema: 'drizzle'
	},
	dbCredentials: {
		url: process.env.DATABASE_URL ?? 'postgresql://foxie:foxie@localhost:5432/foxie'
	}
});
