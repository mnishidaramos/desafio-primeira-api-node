CREATE TABLE "courses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"duration" text DEFAULT 'Not defined' NOT NULL,
	CONSTRAINT "courses_id_unique" UNIQUE("id"),
	CONSTRAINT "courses_title_unique" UNIQUE("title")
);
