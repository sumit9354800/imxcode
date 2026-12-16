CREATE TABLE `site_images` (
	`path` text PRIMARY KEY NOT NULL,
	`url` text NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
