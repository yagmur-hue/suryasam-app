import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  addUserPoints,
  addEcoSyncCoins,
  getLeaderboard,
  getUserFeed,
  getUserProfile,
  isUserFollowing,
  getQRCodeDiscountLevel,
  getDiscountPercentage,
  getUserBadges,
  createNotification,
  getDb,
  getUserById,
} from "./db";
import { TRPCError } from "@trpc/server";
import { eq, and } from "drizzle-orm";
import { 
  tasks, 
  posts, 
  likes, 
  comments, 
  follows, 
  messages, 
  badges,
  qrCodeUsage,
  eternalSeedCup,
  challenges,
  notifications,
  taskVerification,
  users
} from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Tasks Router
  tasks: router({
    list: protectedProcedure
      .input(z.object({
        category: z.enum(["recycling", "energy", "water", "transport"]).optional(),
        status: z.enum(["pending", "completed", "verified", "rejected"]).optional(),
      }))
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

        let whereConditions: any = eq(tasks.userId, ctx.user!.id);
        
        if (input.category && input.status) {
          whereConditions = and(
            eq(tasks.userId, ctx.user!.id),
            eq(tasks.category, input.category),
            eq(tasks.status, input.status)
          );
        } else if (input.category) {
          whereConditions = and(
            eq(tasks.userId, ctx.user!.id),
            eq(tasks.category, input.category)
          );
        } else if (input.status) {
          whereConditions = and(
            eq(tasks.userId, ctx.user!.id),
            eq(tasks.status, input.status)
          );
        }

        return await db.select().from(tasks).where(whereConditions);
      }),

    complete: protectedProcedure
      .input(z.object({
        taskId: z.number(),
        imageUrl: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const task = await db.select().from(tasks).where(eq(tasks.id, input.taskId)).limit(1);
        if (!task[0]) throw new TRPCError({ code: "NOT_FOUND", message: "Task not found" });
        if (task[0].userId !== ctx.user!.id) throw new TRPCError({ code: "FORBIDDEN" });

        // Update task status
        await db.update(tasks)
          .set({ status: "completed", completedAt: new Date() })
          .where(eq(tasks.id, input.taskId));

        // Add points
        await addUserPoints(ctx.user!.id, task[0].points, `Task completed: ${task[0].title}`, input.taskId);

        // Add coins if applicable
        if (task[0].coinReward > 0) {
          await addEcoSyncCoins(ctx.user!.id, task[0].coinReward, "earned", `Completed task: ${task[0].title}`);
        }

        // Create post if image provided
        if (input.imageUrl) {
          await db.insert(posts).values({
            userId: ctx.user!.id,
            title: `Completed: ${task[0].title}`,
            description: task[0].description || "",
            imageUrl: input.imageUrl,
            postType: "task_completion",
            relatedTaskId: input.taskId,
          });
        }

        // Create notification
        await createNotification(
          ctx.user!.id,
          "task_completion",
          "Task Completed!",
          `You earned ${task[0].points} points for completing "${task[0].title}"`
        );

        return { success: true, pointsEarned: task[0].points };
      }),
  }),

  // Points Router
  points: router({
    getBalance: protectedProcedure.query(async ({ ctx }) => {
      const user = await getUserById(ctx.user!.id);
      return { totalPoints: user?.totalPoints || 0, ecoSyncCoins: user?.ecoSyncCoins || 0 };
    }),

    getLeaderboard: publicProcedure
      .input(z.object({
        timeframe: z.enum(["weekly", "monthly", "all"]).default("weekly"),
        limit: z.number().default(10),
      }))
      .query(async ({ input }) => {
        return await getLeaderboard(input.limit, input.timeframe);
      }),
  }),

  // Social Router
  social: router({
    // Feed
    getFeed: protectedProcedure
      .input(z.object({ limit: z.number().default(20), offset: z.number().default(0) }))
      .query(async ({ input, ctx }) => {
        return await getUserFeed(ctx.user!.id, input.limit, input.offset);
      }),

    // Profile
    getProfile: protectedProcedure
      .input(z.object({ userId: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        const targetUserId = input.userId || ctx.user!.id;
        return await getUserProfile(targetUserId);
      }),

    // Follow
    follow: protectedProcedure
      .input(z.object({ userId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        if (input.userId === ctx.user!.id) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Cannot follow yourself" });
        }

        const isFollowing = await isUserFollowing(ctx.user!.id, input.userId);
        if (isFollowing) {
          await db.delete(follows)
            .where(and(
              eq(follows.followerId, ctx.user!.id),
              eq(follows.followingId, input.userId)
            ));
          return { success: true, following: false };
        } else {
          await db.insert(follows).values({
            followerId: ctx.user!.id,
            followingId: input.userId,
          });

          // Create notification
          await createNotification(
            input.userId,
            "new_follower",
            "New Follower",
            `${ctx.user!.name} started following you`,
            ctx.user!.id
          );

          return { success: true, following: true };
        }
      }),

    // Posts
    createPost: protectedProcedure
      .input(z.object({
        title: z.string().optional(),
        description: z.string(),
        imageUrl: z.string().optional(),
        postType: z.enum(["task_completion", "badge_unlock", "seed_update", "general"]),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const result = await db.insert(posts).values({
          userId: ctx.user!.id,
          title: input.title,
          description: input.description,
          imageUrl: input.imageUrl,
          postType: input.postType,
        });

        // Get the inserted post ID - MySQL returns insertId
        const insertedPost = await db.select().from(posts)
          .where(eq(posts.userId, ctx.user!.id))
          .orderBy(posts.createdAt)
          .limit(1);

        return { success: true, postId: insertedPost[0]?.id || 0 };
      }),

    // Likes
    likePost: protectedProcedure
      .input(z.object({ postId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const existingLike = await db.select().from(likes)
          .where(and(eq(likes.postId, input.postId), eq(likes.userId, ctx.user!.id)))
          .limit(1);

        if (existingLike[0]) {
          await db.delete(likes)
            .where(and(eq(likes.postId, input.postId), eq(likes.userId, ctx.user!.id)));
          return { success: true, liked: false };
        } else {
          await db.insert(likes).values({ postId: input.postId, userId: ctx.user!.id });

          // Get post owner and create notification
          const post = await db.select().from(posts).where(eq(posts.id, input.postId)).limit(1);
          if (post[0] && post[0].userId !== ctx.user!.id) {
            await createNotification(
              post[0].userId,
              "post_like",
              "Post Liked",
              `${ctx.user!.name} liked your post`,
              ctx.user!.id,
              input.postId
            );
          }

          return { success: true, liked: true };
        }
      }),

    // Comments
    addComment: protectedProcedure
      .input(z.object({ postId: z.number(), content: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.insert(comments).values({
          postId: input.postId,
          userId: ctx.user!.id,
          content: input.content,
        });

        // Get post owner and create notification
        const post = await db.select().from(posts).where(eq(posts.id, input.postId)).limit(1);
        if (post[0] && post[0].userId !== ctx.user!.id) {
          await createNotification(
            post[0].userId,
            "post_comment",
            "New Comment",
            `${ctx.user!.name} commented on your post`,
            ctx.user!.id,
            input.postId
          );
        }

        return { success: true };
      }),

    getComments: publicProcedure
      .input(z.object({ postId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];

        return await db.select().from(comments)
          .where(eq(comments.postId, input.postId));
      }),
  }),

  // QR Code Router
  qrCode: router({
    getDiscountLevel: protectedProcedure.query(async ({ ctx }) => {
      const user = await getUserById(ctx.user!.id);
      if (!user) throw new TRPCError({ code: "NOT_FOUND" });

      const level = await getQRCodeDiscountLevel(user.ecoSyncCoins);
      const percentage = await getDiscountPercentage(level);

      return { level, percentage, coins: user.ecoSyncCoins };
    }),

    generateQRCode: protectedProcedure
      .input(z.object({ scooterService: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const user = await getUserById(ctx.user!.id);
        if (!user) throw new TRPCError({ code: "NOT_FOUND" });

        const level = await getQRCodeDiscountLevel(user.ecoSyncCoins);
        if (!level) throw new TRPCError({ code: "BAD_REQUEST", message: "Not enough coins for discount" });

        const percentage = await getDiscountPercentage(level);

        // Generate QR code data
        const qrData = {
          type: "scooter_discount",
          userId: user.id,
          userName: user.name,
          discountLevel: level,
          discountPercentage: percentage,
          validUntil: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
          code: `SYA-${user.id}-${level.toUpperCase()}-${Date.now()}`,
        };

        return { success: true, qrData };
      }),

    recordUsage: protectedProcedure
      .input(z.object({
        scooterService: z.string(),
        savingsAmount: z.number(),
        co2Saved: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const user = await getUserById(ctx.user!.id);
        if (!user) throw new TRPCError({ code: "NOT_FOUND" });

        const level = await getQRCodeDiscountLevel(user.ecoSyncCoins);
        const percentage = await getDiscountPercentage(level);

        // Record usage
        await db.insert(qrCodeUsage).values({
          userId: ctx.user!.id,
          scooterService: input.scooterService,
          discountLevel: (level || "bronze") as "bronze" | "silver" | "gold" | "platinum",
          discountPercentage: percentage,
          coinSpent: percentage,
          savingsAmount: input.savingsAmount.toString(),
          co2Saved: input.co2Saved.toString(),
        });

        // Add bonus points
        await addUserPoints(ctx.user!.id, 10, `Scooter ride with ${input.scooterService}`);

        return { success: true };
      }),
  }),

  // Badges Router
  badges: router({
    getUserBadges: protectedProcedure.query(async ({ ctx }) => {
      return await getUserBadges(ctx.user!.id);
    }),

    checkAndUnlock: protectedProcedure
      .input(z.object({ badgeType: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const existingBadge = await db.select().from(badges)
          .where(and(eq(badges.userId, ctx.user!.id), eq(badges.badgeType, input.badgeType as any)))
          .limit(1);

        if (existingBadge[0]) {
          return { success: false, message: "Badge already unlocked" };
        }

        await db.insert(badges).values({
          userId: ctx.user!.id,
          badgeType: input.badgeType as any,
        });

        // Create notification
        await createNotification(
          ctx.user!.id,
          "badge_unlock",
          "Badge Unlocked!",
          `You unlocked the ${input.badgeType} badge`
        );

        return { success: true };
      }),
  }),

  // Messages Router
  messages: router({
    send: protectedProcedure
      .input(z.object({ receiverId: z.number(), content: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.insert(messages).values({
          senderId: ctx.user!.id,
          receiverId: input.receiverId,
          content: input.content,
        });

        // Create notification
        await createNotification(
          input.receiverId,
          "new_message",
          "New Message",
          `${ctx.user!.name} sent you a message`,
          ctx.user!.id
        );

        return { success: true };
      }),

    getConversation: protectedProcedure
      .input(z.object({ otherUserId: z.number() }))
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) return [];

        return await db.select().from(messages)
          .where(
            and(
              eq(messages.senderId, ctx.user!.id),
              eq(messages.receiverId, input.otherUserId)
            )
          );
      }),
  }),

  // Challenges Router
  challenges: router({
    create: protectedProcedure
      .input(z.object({ challengedId: z.number(), taskId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.insert(challenges).values({
          challengerId: ctx.user!.id,
          challengedId: input.challengedId,
          taskId: input.taskId,
        });

        // Create notification
        await createNotification(
          input.challengedId,
          "challenge_invite",
          "Challenge Invite",
          `${ctx.user!.name} challenged you to complete a task`,
          ctx.user!.id
        );

        return { success: true };
      }),
  }),

  // Eternal Seed Cup Router
  seeds: router({
    getUserSeeds: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      return await db.select().from(eternalSeedCup)
        .where(eq(eternalSeedCup.userId, ctx.user!.id));
    }),

    updateStage: protectedProcedure
      .input(z.object({ seedId: z.number(), newStage: z.enum(["sprouted", "growing", "blooming", "mature"]) }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.update(eternalSeedCup)
          .set({ currentStage: input.newStage })
          .where(eq(eternalSeedCup.id, input.seedId));

        // Create notification
        await createNotification(
          ctx.user!.id,
          "seed_update",
          "Seed Update",
          `Your Eternal Seed Cup has progressed to ${input.newStage}`
        );

        return { success: true };
      }),
  }),

  // Notifications Router
  notifications: router({
    getUnread: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      return await db.select().from(notifications)
        .where(and(
          eq(notifications.userId, ctx.user!.id),
          eq(notifications.isRead, false)
        ));
    }),

    markAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.update(notifications)
          .set({ isRead: true })
          .where(eq(notifications.id, input.notificationId));

        return { success: true };
      }),
  }),

  // Onboarding Router
  onboarding: router({
    submitSurvey: protectedProcedure
      .input(z.object({
        interests: z.array(z.string()),
        sustainabilityLevel: z.enum(["beginner", "intermediate", "advanced"]),
        motivations: z.array(z.string()),
        bio: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        await db.update(users)
          .set({ bio: input.bio })
          .where(eq(users.id, ctx.user!.id));

        return { success: true };
      }),
  }),

  // Leaderboard
  leaderboard: router({
    getWeekly: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        return await db.select().from(users).limit(10);
      }),
    getMonthly: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        return await db.select().from(users).limit(10);
      }),
  }),

  // Followers
  followers: router({
    getFollowers: protectedProcedure
      .input(z.object({ userId: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const targetUserId = input.userId || ctx.user!.id;
        const followers = await db.select().from(follows)
          .where(eq(follows.followingId, targetUserId));
        return followers;
      }),
    getFollowing: protectedProcedure
      .input(z.object({ userId: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const targetUserId = input.userId || ctx.user!.id;
        const following = await db.select().from(follows)
          .where(eq(follows.followerId, targetUserId));
        return following;
      }),
  }),

  // Notifications Router
  notifs: router({
    getAll: protectedProcedure
      .query(async ({ ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        return await db.select().from(notifications)
          .where(eq(notifications.userId, ctx.user!.id));
      }),
  }),

  // Task Verification (AI)
  verification: router({
    verifyTask: protectedProcedure
      .input(z.object({ taskId: z.number(), imageUrl: z.string() }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        
        // Simple verification - in production, use AI
        const verified = Math.random() > 0.3; // 70% success rate
        
        await db.insert(taskVerification).values({
          taskId: input.taskId,
          userId: ctx.user!.id,
          imageUrl: input.imageUrl,
          aiVerificationResult: verified ? "approved" : "rejected",
          verifiedAt: new Date(),
        });
        
        return { success: true, verified };
      }),
  }),

  // Download Router
  download: router({
    getAppZip: publicProcedure
      .query(async ({ ctx }) => {
        try {
          // Return a download URL or blob data
          // This will be handled by the frontend to create a ZIP
          return {
            success: true,
            message: "Ready to download",
            timestamp: new Date(),
          };
        } catch (error) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to prepare download",
          });
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
