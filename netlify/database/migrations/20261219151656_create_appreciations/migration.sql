CREATE TABLE "appreciations" (
	"id" text PRIMARY KEY,
	"recipient_name" text NOT NULL,
	"department" text NOT NULL,
	"category" text NOT NULL,
	"message" text NOT NULL,
	"student" text NOT NULL,
	"prn" text NOT NULL,
	"email" text NOT NULL,
	"anonymous" integer DEFAULT 0,
	"approved" integer DEFAULT 0,
	"likes" integer DEFAULT 0,
	"date" text NOT NULL
);
