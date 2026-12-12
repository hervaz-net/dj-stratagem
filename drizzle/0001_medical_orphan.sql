CREATE TABLE `customers` (
	`owner` text PRIMARY KEY NOT NULL,
	`customer` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `events` (
	`id` text PRIMARY KEY NOT NULL,
	`job` text NOT NULL,
	`vendor` text NOT NULL,
	`author` text NOT NULL,
	`body` text NOT NULL,
	`kind` text NOT NULL,
	`at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `firms` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`buyer` text NOT NULL,
	`target` text NOT NULL,
	`title` text NOT NULL,
	`city` text NOT NULL,
	`trade` text NOT NULL,
	`due` text NOT NULL,
	`scope` text NOT NULL,
	`winner` text
);
--> statement-breakpoint
CREATE TABLE `offers` (
	`id` text PRIMARY KEY NOT NULL,
	`job` text NOT NULL,
	`vendor` text NOT NULL,
	`price` text NOT NULL,
	`terms` text NOT NULL,
	`stage` text NOT NULL,
	`delivery` text,
	`invoice` text,
	`receipt` text
);
