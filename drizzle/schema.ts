import { 
  int, 
  mysqlEnum, 
  mysqlTable, 
  text, 
  timestamp, 
  varchar,
  decimal,
  boolean,
  json,
  datetime
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extended with sustainability app fields.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "verifier"]).default("user").notNull(),
  
  // Sustainability app fields
  totalPoints: int("totalPoints").default(0).notNull(),
  ecoSyncCoins: int("ecoSyncCoins").default(0).notNull(),
  currentLevel: int("currentLevel").default(1).notNull(),
  streakDays: int("streakDays").default(0).notNull(),
  lastActivityDate: timestamp("lastActivityDate"),
  
  // Social fields
  bio: text("bio"),
  avatarUrl: varchar("avatarUrl", { length: 512 }),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tasks table - Daily sustainability tasks
 */
export const tasks = mysqlTable("tasks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["recycling", "energy", "water", "transport"]).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("easy").notNull(),
  points: int("points").notNull(),
  coinReward: int("coinReward").default(0).notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }),
  status: mysqlEnum("status", ["pending", "completed", "verified", "rejected"]).default("pending").notNull(),
  completedAt: timestamp("completedAt"),
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = typeof tasks.$inferInsert;

/**
 * User Points - Track point transactions
 */
export const userPoints = mysqlTable("userPoints", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  points: int("points").notNull(),
  reason: varchar("reason", { length: 255 }).notNull(),
  taskId: int("taskId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserPoints = typeof userPoints.$inferSelect;
export type InsertUserPoints = typeof userPoints.$inferInsert;

/**
 * Eco-Sync Coins - Track coin transactions
 */
export const ecoSyncCoins = mysqlTable("ecoSyncCoins", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  coins: int("coins").notNull(),
  transactionType: mysqlEnum("transactionType", ["earned", "spent", "bonus"]).notNull(),
  reason: varchar("reason", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EcoSyncCoins = typeof ecoSyncCoins.$inferSelect;
export type InsertEcoSyncCoins = typeof ecoSyncCoins.$inferInsert;

/**
 * Posts - Social feed posts
 */
export const posts = mysqlTable("posts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }),
  description: text("description").notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }),
  postType: mysqlEnum("postType", ["task_completion", "badge_unlock", "seed_update", "general"]).notNull(),
  relatedTaskId: int("relatedTaskId"),
  relatedBadgeId: int("relatedBadgeId"),
  relatedSeedId: int("relatedSeedId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Post = typeof posts.$inferSelect;
export type InsertPost = typeof posts.$inferInsert;

/**
 * Likes - Post likes
 */
export const likes = mysqlTable("likes", {
  id: int("id").autoincrement().primaryKey(),
  postId: int("postId").notNull(),
  userId: int("userId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Like = typeof likes.$inferSelect;
export type InsertLike = typeof likes.$inferInsert;

/**
 * Comments - Post comments
 */
export const comments = mysqlTable("comments", {
  id: int("id").autoincrement().primaryKey(),
  postId: int("postId").notNull(),
  userId: int("userId").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Comment = typeof comments.$inferSelect;
export type InsertComment = typeof comments.$inferInsert;

/**
 * Follows - User follow relationships
 */
export const follows = mysqlTable("follows", {
  id: int("id").autoincrement().primaryKey(),
  followerId: int("followerId").notNull(),
  followingId: int("followingId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Follow = typeof follows.$inferSelect;
export type InsertFollow = typeof follows.$inferInsert;

/**
 * Messages - Direct messages between users
 */
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  senderId: int("senderId").notNull(),
  receiverId: int("receiverId").notNull(),
  content: text("content").notNull(),
  isRead: boolean("isRead").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

/**
 * Badges - Achievement badges
 */
export const badges = mysqlTable("badges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  badgeType: mysqlEnum("badgeType", [
    "scooter_enthusiast",
    "green_traveler",
    "recycling_master",
    "energy_champion",
    "water_guardian",
    "transport_advocate",
    "leader",
    "seed_collector"
  ]).notNull(),
  unlockedAt: timestamp("unlockedAt").defaultNow().notNull(),
});

export type Badge = typeof badges.$inferSelect;
export type InsertBadge = typeof badges.$inferInsert;

/**
 * QR Code Usage - Track scooter discount QR code usage
 */
export const qrCodeUsage = mysqlTable("qrCodeUsage", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  scooterService: varchar("scooterService", { length: 64 }).notNull(), // "martı", "voi", "lime"
  discountLevel: mysqlEnum("discountLevel", ["bronze", "silver", "gold", "platinum"]).notNull(),
  discountPercentage: int("discountPercentage").notNull(),
  coinSpent: int("coinSpent").notNull(),
  savingsAmount: decimal("savingsAmount", { precision: 10, scale: 2 }),
  co2Saved: decimal("co2Saved", { precision: 10, scale: 2 }),
  usedAt: timestamp("usedAt").defaultNow().notNull(),
});

export type QRCodeUsage = typeof qrCodeUsage.$inferSelect;
export type InsertQRCodeUsage = typeof qrCodeUsage.$inferInsert;

/**
 * Eternal Seed Cup - Plant growth tracking
 */
export const eternalSeedCup = mysqlTable("eternalSeedCup", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  plantType: mysqlEnum("plantType", ["flower", "tree", "plant"]).notNull(),
  currentStage: mysqlEnum("currentStage", ["sprouted", "growing", "blooming", "mature"]).default("sprouted").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EternalSeedCup = typeof eternalSeedCup.$inferSelect;
export type InsertEternalSeedCup = typeof eternalSeedCup.$inferInsert;

/**
 * Task Verification - AI verification of task completion
 */
export const taskVerification = mysqlTable("taskVerification", {
  id: int("id").autoincrement().primaryKey(),
  taskId: int("taskId").notNull(),
  userId: int("userId").notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }).notNull(),
  aiVerificationResult: mysqlEnum("aiVerificationResult", ["approved", "rejected", "pending"]).default("pending").notNull(),
  aiConfidence: decimal("aiConfidence", { precision: 5, scale: 2 }),
  verificationDetails: json("verificationDetails"),
  verifiedBy: int("verifiedBy"), // Admin or verifier user
  verifiedAt: timestamp("verifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TaskVerification = typeof taskVerification.$inferSelect;
export type InsertTaskVerification = typeof taskVerification.$inferInsert;

/**
 * Challenges - Task challenges between users
 */
export const challenges = mysqlTable("challenges", {
  id: int("id").autoincrement().primaryKey(),
  challengerId: int("challengerId").notNull(),
  challengedId: int("challengedId").notNull(),
  taskId: int("taskId").notNull(),
  status: mysqlEnum("status", ["pending", "accepted", "completed", "rejected"]).default("pending").notNull(),
  bonusPoints: int("bonusPoints").default(50).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type Challenge = typeof challenges.$inferSelect;
export type InsertChallenge = typeof challenges.$inferInsert;

/**
 * Notifications - User notifications
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", [
    "new_level",
    "daily_reminder",
    "seed_update",
    "new_follower",
    "post_like",
    "post_comment",
    "new_message",
    "challenge_invite",
    "badge_unlock"
  ]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content"),
  relatedUserId: int("relatedUserId"),
  relatedPostId: int("relatedPostId"),
  isRead: boolean("isRead").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;


/**
 * Clans - User groups for collaborative tasks
 */
export const clans = mysqlTable("clans", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  leaderId: int("leaderId").notNull(),
  logoUrl: varchar("logoUrl", { length: 512 }),
  totalMembers: int("totalMembers").default(1).notNull(),
  totalPoints: int("totalPoints").default(0).notNull(),
  level: int("level").default(1).notNull(),
  visibility: mysqlEnum("visibility", ["public", "private"]).default("public").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Clan = typeof clans.$inferSelect;
export type InsertClan = typeof clans.$inferInsert;

/**
 * Clan Members - Track clan membership
 */
export const clanMembers = mysqlTable("clanMembers", {
  id: int("id").autoincrement().primaryKey(),
  clanId: int("clanId").notNull(),
  userId: int("userId").notNull(),
  role: mysqlEnum("role", ["leader", "officer", "member"]).default("member").notNull(),
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  contributedPoints: int("contributedPoints").default(0).notNull(),
});

export type ClanMember = typeof clanMembers.$inferSelect;
export type InsertClanMember = typeof clanMembers.$inferInsert;

/**
 * Group Tasks - Collaborative tasks for clans
 */
export const groupTasks = mysqlTable("groupTasks", {
  id: int("id").autoincrement().primaryKey(),
  clanId: int("clanId").notNull(),
  createdBy: int("createdBy").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["recycling", "energy", "water", "transport", "community"]).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("easy").notNull(),
  pointsPerMember: int("pointsPerMember").notNull(),
  coinReward: int("coinReward").default(0).notNull(),
  targetMembers: int("targetMembers"), // Kaç üye tamamlamalı
  completedMembers: int("completedMembers").default(0).notNull(),
  status: mysqlEnum("status", ["active", "completed", "cancelled"]).default("active").notNull(),
  deadline: timestamp("deadline"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GroupTask = typeof groupTasks.$inferSelect;
export type InsertGroupTask = typeof groupTasks.$inferInsert;

/**
 * Group Task Completions - Track who completed group tasks
 */
export const groupTaskCompletions = mysqlTable("groupTaskCompletions", {
  id: int("id").autoincrement().primaryKey(),
  groupTaskId: int("groupTaskId").notNull(),
  userId: int("userId").notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
});

export type GroupTaskCompletion = typeof groupTaskCompletions.$inferSelect;
export type InsertGroupTaskCompletion = typeof groupTaskCompletions.$inferInsert;

/**
 * Location-Based Tasks - Tasks tied to specific locations
 */
export const locationTasks = mysqlTable("locationTasks", {
  id: int("id").autoincrement().primaryKey(),
  taskId: int("taskId").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  locationName: varchar("locationName", { length: 255 }).notNull(),
  radiusMeters: int("radiusMeters").default(100).notNull(), // Görev tamamlanabilir mesafe
  requiresPhotoProof: boolean("requiresPhotoProof").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LocationTask = typeof locationTasks.$inferSelect;
export type InsertLocationTask = typeof locationTasks.$inferInsert;

/**
 * Location Permissions - Track user location permissions
 */
export const locationPermissions = mysqlTable("locationPermissions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  permissionStatus: mysqlEnum("permissionStatus", ["granted", "denied", "pending"]).default("pending").notNull(),
  lastRequestedAt: timestamp("lastRequestedAt"),
  grantedAt: timestamp("grantedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LocationPermission = typeof locationPermissions.$inferSelect;
export type InsertLocationPermission = typeof locationPermissions.$inferInsert;

/**
 * User Locations - Store recent user locations for location-based tasks
 */
export const userLocations = mysqlTable("userLocations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  accuracy: decimal("accuracy", { precision: 8, scale: 2 }),
  recordedAt: timestamp("recordedAt").defaultNow().notNull(),
});

export type UserLocation = typeof userLocations.$inferSelect;
export type InsertUserLocation = typeof userLocations.$inferInsert;
