CREATE TABLE `job_invitations` (
	`job` text NOT NULL,
	`vendor` text NOT NULL,
	`at` text NOT NULL,
	PRIMARY KEY(`job`, `vendor`)
);
--> statement-breakpoint
CREATE TABLE `vendor_ratings` (
	`job` text PRIMARY KEY NOT NULL,
	`buyer` text NOT NULL,
	`vendor` text NOT NULL,
	`score` integer NOT NULL,
	`notes` text NOT NULL,
	`at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `rfis` (
	`id` text PRIMARY KEY NOT NULL,
	`job` text NOT NULL,
	`vendor` text NOT NULL,
	`author` text NOT NULL,
	`question` text NOT NULL,
	`at` text NOT NULL,
	`answer` text,
	`answered_at` text
);
