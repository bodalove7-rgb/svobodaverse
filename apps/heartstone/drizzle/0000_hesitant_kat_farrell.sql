CREATE TABLE `devices` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`name` text NOT NULL,
	`token_hash` text NOT NULL,
	`created_at` text NOT NULL,
	`revoked` integer DEFAULT 0 NOT NULL,
	`last_seen` text,
	`ack` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'Waiting for laptop' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `guide_usage` (
	`id` text PRIMARY KEY NOT NULL,
	`count` integer DEFAULT 0 NOT NULL,
	`last_at` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `image_jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`prompt` text NOT NULL,
	`source` text NOT NULL,
	`state` text DEFAULT 'queued' NOT NULL,
	`device` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`result_key` text,
	`result_hash` text,
	`error` text
);
--> statement-breakpoint
CREATE TABLE `records` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`owner` text NOT NULL,
	`kind` text NOT NULL,
	`record_id` text NOT NULL,
	`revision` integer NOT NULL,
	`payload` text NOT NULL,
	`hash` text NOT NULL,
	`origin` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `record_revision` ON `records` (`owner`,`kind`,`record_id`,`revision`);--> statement-breakpoint
CREATE INDEX `record_owner_seq` ON `records` (`owner`,`seq`);