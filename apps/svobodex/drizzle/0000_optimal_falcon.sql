CREATE TABLE `accepted_memories` (
	`owner_hash` text NOT NULL,
	`id` text NOT NULL,
	`proposal_id` text NOT NULL,
	`safe_content` text NOT NULL,
	`category` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`revoked_at` integer,
	PRIMARY KEY(`owner_hash`, `id`),
	FOREIGN KEY (`owner_hash`,`proposal_id`) REFERENCES `memory_proposals`(`owner_hash`,`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "accepted_memories_owner_hash_format" CHECK(length("accepted_memories"."owner_hash") = 67 and "accepted_memories"."owner_hash" glob 'v1_*'),
	CONSTRAINT "accepted_memories_category" CHECK("accepted_memories"."category" in ('preference', 'interest', 'routine', 'project'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `accepted_memories_owner_proposal_uidx` ON `accepted_memories` (`owner_hash`,`proposal_id`);--> statement-breakpoint
CREATE INDEX `accepted_memories_owner_active_idx` ON `accepted_memories` (`owner_hash`,`revoked_at`,`updated_at`);--> statement-breakpoint
CREATE TABLE `conversations` (
	`owner_hash` text NOT NULL,
	`id` text NOT NULL,
	`title` text NOT NULL,
	`mode` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`archived_at` integer,
	PRIMARY KEY(`owner_hash`, `id`),
	CONSTRAINT "conversations_owner_hash_format" CHECK(length("conversations"."owner_hash") = 67 and "conversations"."owner_hash" glob 'v1_*'),
	CONSTRAINT "conversations_mode" CHECK("conversations"."mode" in ('simple', 'deep'))
);
--> statement-breakpoint
CREATE INDEX `conversations_owner_updated_idx` ON `conversations` (`owner_hash`,`archived_at`,`updated_at`);--> statement-breakpoint
CREATE TABLE `daily_usage` (
	`owner_hash` text NOT NULL,
	`usage_date` text NOT NULL,
	`request_count` integer DEFAULT 0 NOT NULL,
	`simple_request_count` integer DEFAULT 0 NOT NULL,
	`deep_request_count` integer DEFAULT 0 NOT NULL,
	`input_tokens` integer DEFAULT 0 NOT NULL,
	`cached_input_tokens` integer DEFAULT 0 NOT NULL,
	`output_tokens` integer DEFAULT 0 NOT NULL,
	`tool_call_count` integer DEFAULT 0 NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	PRIMARY KEY(`owner_hash`, `usage_date`),
	CONSTRAINT "daily_usage_owner_hash_format" CHECK(length("daily_usage"."owner_hash") = 67 and "daily_usage"."owner_hash" glob 'v1_*'),
	CONSTRAINT "daily_usage_date_format" CHECK(length("daily_usage"."usage_date") = 10 and "daily_usage"."usage_date" glob '????-??-??'),
	CONSTRAINT "daily_usage_nonnegative" CHECK("daily_usage"."request_count" >= 0 and "daily_usage"."simple_request_count" >= 0 and "daily_usage"."deep_request_count" >= 0 and "daily_usage"."input_tokens" >= 0 and "daily_usage"."cached_input_tokens" >= 0 and "daily_usage"."output_tokens" >= 0 and "daily_usage"."tool_call_count" >= 0)
);
--> statement-breakpoint
CREATE INDEX `daily_usage_date_idx` ON `daily_usage` (`usage_date`);--> statement-breakpoint
CREATE TABLE `memory_proposals` (
	`owner_hash` text NOT NULL,
	`id` text NOT NULL,
	`conversation_id` text,
	`safe_content` text NOT NULL,
	`category` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`proposed_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`reviewed_at` integer,
	PRIMARY KEY(`owner_hash`, `id`),
	FOREIGN KEY (`owner_hash`,`conversation_id`) REFERENCES `conversations`(`owner_hash`,`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "memory_proposals_owner_hash_format" CHECK(length("memory_proposals"."owner_hash") = 67 and "memory_proposals"."owner_hash" glob 'v1_*'),
	CONSTRAINT "memory_proposals_category" CHECK("memory_proposals"."category" in ('preference', 'interest', 'routine', 'project')),
	CONSTRAINT "memory_proposals_status" CHECK("memory_proposals"."status" in ('pending', 'accepted', 'dismissed'))
);
--> statement-breakpoint
CREATE INDEX `memory_proposals_owner_status_idx` ON `memory_proposals` (`owner_hash`,`status`,`proposed_at`);--> statement-breakpoint
CREATE TABLE `messages` (
	`owner_hash` text NOT NULL,
	`id` text NOT NULL,
	`conversation_id` text NOT NULL,
	`ordinal` integer NOT NULL,
	`role` text NOT NULL,
	`safe_content` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	PRIMARY KEY(`owner_hash`, `id`),
	FOREIGN KEY (`owner_hash`,`conversation_id`) REFERENCES `conversations`(`owner_hash`,`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "messages_owner_hash_format" CHECK(length("messages"."owner_hash") = 67 and "messages"."owner_hash" glob 'v1_*'),
	CONSTRAINT "messages_ordinal_nonnegative" CHECK("messages"."ordinal" >= 0),
	CONSTRAINT "messages_role" CHECK("messages"."role" in ('user', 'assistant', 'tool'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `messages_owner_conversation_ordinal_uidx` ON `messages` (`owner_hash`,`conversation_id`,`ordinal`);--> statement-breakpoint
CREATE INDEX `messages_owner_conversation_created_idx` ON `messages` (`owner_hash`,`conversation_id`,`created_at`);