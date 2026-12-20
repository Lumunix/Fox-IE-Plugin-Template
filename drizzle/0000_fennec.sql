-- Dedicated PostgreSQL schema for the example plugin (rename with the plugin id).
CREATE SCHEMA IF NOT EXISTS "example";
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "example"."highlights" (
	"post_id" uuid PRIMARY KEY NOT NULL,
	"author_user_id" uuid NOT NULL,
	"headline" varchar(80) NOT NULL,
	"hidden_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "highlights_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action,
	CONSTRAINT "highlights_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "highlights_created_at_idx" ON "example"."highlights" USING btree ("created_at");
