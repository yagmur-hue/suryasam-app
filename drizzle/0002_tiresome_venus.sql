CREATE TABLE `clanMembers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clanId` int NOT NULL,
	`userId` int NOT NULL,
	`role` enum('leader','officer','member') NOT NULL DEFAULT 'member',
	`joinedAt` timestamp NOT NULL DEFAULT (now()),
	`contributedPoints` int NOT NULL DEFAULT 0,
	CONSTRAINT `clanMembers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `clans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`leaderId` int NOT NULL,
	`logoUrl` varchar(512),
	`totalMembers` int NOT NULL DEFAULT 1,
	`totalPoints` int NOT NULL DEFAULT 0,
	`level` int NOT NULL DEFAULT 1,
	`visibility` enum('public','private') NOT NULL DEFAULT 'public',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `clans_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `groupTaskCompletions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`groupTaskId` int NOT NULL,
	`userId` int NOT NULL,
	`imageUrl` varchar(512),
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `groupTaskCompletions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `groupTasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clanId` int NOT NULL,
	`createdBy` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`category` enum('recycling','energy','water','transport','community') NOT NULL,
	`difficulty` enum('easy','medium','hard') NOT NULL DEFAULT 'easy',
	`pointsPerMember` int NOT NULL,
	`coinReward` int NOT NULL DEFAULT 0,
	`targetMembers` int,
	`completedMembers` int NOT NULL DEFAULT 0,
	`status` enum('active','completed','cancelled') NOT NULL DEFAULT 'active',
	`deadline` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `groupTasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `locationPermissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`permissionStatus` enum('granted','denied','pending') NOT NULL DEFAULT 'pending',
	`lastRequestedAt` timestamp,
	`grantedAt` timestamp,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `locationPermissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `locationTasks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`taskId` int NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`locationName` varchar(255) NOT NULL,
	`radiusMeters` int NOT NULL DEFAULT 100,
	`requiresPhotoProof` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `locationTasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userLocations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`latitude` decimal(10,8) NOT NULL,
	`longitude` decimal(11,8) NOT NULL,
	`accuracy` decimal(8,2),
	`recordedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userLocations_id` PRIMARY KEY(`id`)
);
