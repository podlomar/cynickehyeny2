CREATE TABLE `articles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`lead` text,
	`author` text,
	`category` text,
	`tags` text DEFAULT '[]',
	`draft` integer DEFAULT true NOT NULL,
	`published_at` text,
	`folder_path` text NOT NULL,
	`cover_image` text,
	`lead_image` text,
	`newsletter` text DEFAULT 'none' NOT NULL,
	`reading_time` integer,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `articles_slug_unique` ON `articles` (`slug`);