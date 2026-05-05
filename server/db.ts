import { eq, desc, and, gte, lte, sql, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  tasks, 
  userPoints,
  ecoSyncCoins,
  posts,
  likes,
  comments,
  follows,
  messages,
  badges,
  qrCodeUsage,
  eternalSeedCup,
  taskVerification,
  challenges,
  notifications
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function addUserPoints(userId: number, points: number, reason: string, taskId?: number) {
  const db = await getDb();
  if (!db) return;

  try {
    // Add points record
    await db.insert(userPoints).values({
      userId,
      points,
      reason,
      taskId,
    });

    // Update user total points
    const user = await getUserById(userId);
    if (user) {
      await db.update(users)
        .set({ totalPoints: user.totalPoints + points })
        .where(eq(users.id, userId));
    }
  } catch (error) {
    console.error("[Database] Failed to add user points:", error);
    throw error;
  }
}

export async function addEcoSyncCoins(userId: number, coins: number, transactionType: "earned" | "spent" | "bonus", reason: string) {
  const db = await getDb();
  if (!db) return;

  try {
    await db.insert(ecoSyncCoins).values({
      userId,
      coins: transactionType === "spent" ? -coins : coins,
      transactionType,
      reason,
    });

    const user = await getUserById(userId);
    if (user) {
      const newBalance = transactionType === "spent" 
        ? user.ecoSyncCoins - coins 
        : user.ecoSyncCoins + coins;
      
      await db.update(users)
        .set({ ecoSyncCoins: Math.max(0, newBalance) })
        .where(eq(users.id, userId));
    }
  } catch (error) {
    console.error("[Database] Failed to add eco sync coins:", error);
    throw error;
  }
}

export async function getLeaderboard(limit: number = 10, timeframe: "weekly" | "monthly" | "all" = "weekly") {
  const db = await getDb();
  if (!db) return [];

  try {
    const now = new Date();
    let startDate = new Date();
    
    if (timeframe === "weekly") {
      startDate.setDate(now.getDate() - 7);
    } else if (timeframe === "monthly") {
      startDate.setMonth(now.getMonth() - 1);
    }

    const query = timeframe === "all"
      ? db.select({
          id: users.id,
          name: users.name,
          totalPoints: users.totalPoints,
          avatarUrl: users.avatarUrl,
        })
          .from(users)
          .orderBy(desc(users.totalPoints))
          .limit(limit)
      : db.select({
          id: users.id,
          name: users.name,
          totalPoints: sql<number>`COALESCE(SUM(${userPoints.points}), 0)`,
          avatarUrl: users.avatarUrl,
        })
          .from(users)
          .leftJoin(userPoints, eq(users.id, userPoints.userId))
          .where(gte(userPoints.createdAt, startDate))
          .groupBy(users.id)
          .orderBy(desc(sql<number>`COALESCE(SUM(${userPoints.points}), 0)`))
          .limit(limit);

    return await query;
  } catch (error) {
    console.error("[Database] Failed to get leaderboard:", error);
    return [];
  }
}

export async function getUserFeed(userId: number, limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  try {
    // Get followed user IDs
    const followedUsers = await db.select({ followingId: follows.followingId })
      .from(follows)
      .where(eq(follows.followerId, userId));

    const followedIds = followedUsers.map(f => f.followingId);
    followedIds.push(userId); // Include own posts

    if (followedIds.length === 0) {
      return [];
    }

    const result = await db.select({
      id: posts.id,
      userId: posts.userId,
      title: posts.title,
      description: posts.description,
      imageUrl: posts.imageUrl,
      postType: posts.postType,
      createdAt: posts.createdAt,
      userName: users.name,
      userAvatar: users.avatarUrl,
      likeCount: sql<number>`(SELECT COUNT(*) FROM ${likes} WHERE ${likes.postId} = ${posts.id})`,
      commentCount: sql<number>`(SELECT COUNT(*) FROM ${comments} WHERE ${comments.postId} = ${posts.id})`,
      isLiked: sql<boolean>`EXISTS(SELECT 1 FROM ${likes} WHERE ${likes.postId} = ${posts.id} AND ${likes.userId} = ${userId})`,
    })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .where(inArray(posts.userId, followedIds))
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);

    return result;
  } catch (error) {
    console.error("[Database] Failed to get user feed:", error);
    return [];
  }
}

export async function getUserProfile(userId: number) {
  const db = await getDb();
  if (!db) return null;

  try {
    const user = await getUserById(userId);
    if (!user) return null;

    const userBadges = await db.select().from(badges).where(eq(badges.userId, userId));
    const userSeeds = await db.select().from(eternalSeedCup).where(eq(eternalSeedCup.userId, userId));
    const followerCount = await db.select({ count: sql<number>`COUNT(*)` })
      .from(follows)
      .where(eq(follows.followingId, userId));
    const followingCount = await db.select({ count: sql<number>`COUNT(*)` })
      .from(follows)
      .where(eq(follows.followerId, userId));

    return {
      ...user,
      badges: userBadges,
      seeds: userSeeds,
      followerCount: followerCount[0]?.count || 0,
      followingCount: followingCount[0]?.count || 0,
    };
  } catch (error) {
    console.error("[Database] Failed to get user profile:", error);
    return null;
  }
}

export async function isUserFollowing(followerId: number, followingId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const result = await db.select()
      .from(follows)
      .where(and(
        eq(follows.followerId, followerId),
        eq(follows.followingId, followingId)
      ))
      .limit(1);

    return result.length > 0;
  } catch (error) {
    console.error("[Database] Failed to check follow status:", error);
    return false;
  }
}

export async function getQRCodeDiscountLevel(coins: number): Promise<"bronze" | "silver" | "gold" | "platinum" | null> {
  if (coins >= 1000) return "platinum";
  if (coins >= 500) return "gold";
  if (coins >= 250) return "silver";
  if (coins >= 100) return "bronze";
  return null;
}

export async function getDiscountPercentage(level: string | null): Promise<number> {
  switch (level) {
    case "bronze": return 10;
    case "silver": return 25;
    case "gold": return 50;
    case "platinum": return 100;
    default: return 0;
  }
}

export async function getUserBadges(userId: number) {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(badges).where(eq(badges.userId, userId));
  } catch (error) {
    console.error("[Database] Failed to get user badges:", error);
    return [];
  }
}

export async function createNotification(
  userId: number,
  type: string,
  title: string,
  content?: string,
  relatedUserId?: number,
  relatedPostId?: number
) {
  const db = await getDb();
  if (!db) return;

  try {
    await db.insert(notifications).values({
      userId,
      type: type as any,
      title,
      content,
      relatedUserId,
      relatedPostId,
    });
  } catch (error) {
    console.error("[Database] Failed to create notification:", error);
  }
}
