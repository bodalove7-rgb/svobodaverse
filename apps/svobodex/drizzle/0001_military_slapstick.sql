CREATE TABLE `family_board_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`author_id` text NOT NULL,
	`author_label` text NOT NULL,
	`body` text NOT NULL,
	`pinned` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "family_board_posts_body_length" CHECK(length("family_board_posts"."body") between 1 and 600)
);
--> statement-breakpoint
CREATE INDEX `family_board_posts_pinned_updated_idx` ON `family_board_posts` (`pinned`,`updated_at`);--> statement-breakpoint
CREATE TABLE `family_plans` (
	`id` text PRIMARY KEY NOT NULL,
	`created_by` text NOT NULL,
	`created_by_label` text NOT NULL,
	`title` text NOT NULL,
	`when_text` text NOT NULL,
	`confirmed` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "family_plans_title_length" CHECK(length("family_plans"."title") between 1 and 100),
	CONSTRAINT "family_plans_when_length" CHECK(length("family_plans"."when_text") between 1 and 100)
);
--> statement-breakpoint
CREATE INDEX `family_plans_confirmed_updated_idx` ON `family_plans` (`confirmed`,`updated_at`);--> statement-breakpoint
CREATE TABLE `family_profiles` (
	`member_id` text PRIMARY KEY NOT NULL,
	`bio` text NOT NULL,
	`updated_by` text NOT NULL,
	`updated_by_label` text NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "family_profiles_member" CHECK("family_profiles"."member_id" in ('boda', 'mom', 'brother', 'uncle')),
	CONSTRAINT "family_profiles_bio_length" CHECK(length("family_profiles"."bio") between 1 and 500)
);
