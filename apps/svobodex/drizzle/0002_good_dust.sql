CREATE TABLE `family_hearth_cards` (
	`hearth_number` text NOT NULL,
	`card_index` integer NOT NULL,
	`eyebrow` text,
	`title` text,
	`detail` text,
	`hidden` integer DEFAULT false NOT NULL,
	`updated_by` text NOT NULL,
	`updated_by_label` text NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	PRIMARY KEY(`hearth_number`, `card_index`),
	CONSTRAINT "family_hearth_cards_number" CHECK("family_hearth_cards"."hearth_number" glob '[0-1][0-9]'),
	CONSTRAINT "family_hearth_cards_index" CHECK("family_hearth_cards"."card_index" between 0 and 2)
);
--> statement-breakpoint
CREATE INDEX `family_hearth_cards_updated_idx` ON `family_hearth_cards` (`hearth_number`,`updated_at`);