CREATE TABLE `family_calendar_notes` (
	`id` text PRIMARY KEY NOT NULL,
	`day` text NOT NULL,
	`member_id` text,
	`author_id` text NOT NULL,
	`author_label` text NOT NULL,
	`body` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `family_calendar_day` ON `family_calendar_notes` (`day`);--> statement-breakpoint
CREATE TABLE `family_entries` (
	`id` text PRIMARY KEY NOT NULL,
	`hearth` text NOT NULL,
	`kind` text NOT NULL,
	`member_id` text,
	`author_id` text NOT NULL,
	`author_label` text NOT NULL,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`payload` text DEFAULT '{}' NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `family_entries_hearth_updated` ON `family_entries` (`hearth`,`updated_at`);--> statement-breakpoint
CREATE TABLE `family_media` (
	`id` text PRIMARY KEY NOT NULL,
	`member_id` text NOT NULL,
	`author_id` text NOT NULL,
	`author_label` text NOT NULL,
	`caption` text NOT NULL,
	`mime` text NOT NULL,
	`bytes` integer NOT NULL,
	`object_key` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `family_media_member_created` ON `family_media` (`member_id`,`created_at`);--> statement-breakpoint
ALTER TABLE `family_board_posts` ADD `member_id` text;--> statement-breakpoint
ALTER TABLE `family_plans` ADD `member_id` text;