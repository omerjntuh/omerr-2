import { drizzle } from "drizzle-orm/node-postgres";
import { eq, and, sql } from "drizzle-orm";
import pg from "pg";
import { 
  users, results, chatHistory, studyMaterials,
  type User, type InsertUser, type Result, type InsertResult,
  type ChatHistory, type InsertChat, type StudyMaterial
} from "@shared/schema";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByHallTicket(hallTicket: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  
  // Results operations
  getResultsByHallTicket(hallTicket: string): Promise<Result[]>;
  createResult(result: InsertResult): Promise<Result>;
  
  // Chat operations
  getChatHistory(userId: string): Promise<ChatHistory[]>;
  createChatMessage(chat: InsertChat): Promise<ChatHistory>;
  getChatCount(userId: string): Promise<number>;
  
  // Materials operations
  getMaterials(degree: string, branch: string, semester?: string): Promise<StudyMaterial[]>;
  
  // Stats
  getUserStats(userId: string, hallTicket: string): Promise<{
    cgpa: number;
    totalCredits: number;
    backlogs: number;
    questionsAsked: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByHallTicket(hallTicket: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.hallTicket, hallTicket));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id));
    return true;
  }

  async getResultsByHallTicket(hallTicket: string): Promise<Result[]> {
    return db.select().from(results).where(eq(results.hallTicket, hallTicket));
  }

  async createResult(result: InsertResult): Promise<Result> {
    const [newResult] = await db.insert(results).values(result).returning();
    return newResult;
  }

  async getChatHistory(userId: string): Promise<ChatHistory[]> {
    return db
      .select()
      .from(chatHistory)
      .where(eq(chatHistory.userId, userId))
      .orderBy(chatHistory.createdAt);
  }

  async createChatMessage(chat: InsertChat): Promise<ChatHistory> {
    const [newChat] = await db.insert(chatHistory).values(chat).returning();
    return newChat;
  }

  async getChatCount(userId: string): Promise<number> {
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(chatHistory)
      .where(eq(chatHistory.userId, userId));
    return Number(result[0]?.count || 0);
  }

  async getMaterials(degree: string, branch: string, semester?: string): Promise<StudyMaterial[]> {
    if (semester) {
      return db
        .select()
        .from(studyMaterials)
        .where(
          and(
            eq(studyMaterials.degree, degree),
            eq(studyMaterials.branch, branch),
            eq(studyMaterials.semester, semester)
          )
        );
    }
    return db
      .select()
      .from(studyMaterials)
      .where(and(eq(studyMaterials.degree, degree), eq(studyMaterials.branch, branch)));
  }

  async getUserStats(userId: string, hallTicket: string): Promise<{
    cgpa: number;
    totalCredits: number;
    backlogs: number;
    questionsAsked: number;
  }> {
    const userResults = await this.getResultsByHallTicket(hallTicket);
    const questionsAsked = await this.getChatCount(userId);

    let totalCredits = 0;
    let totalPoints = 0;
    let backlogs = 0;

    for (const result of userResults) {
      if (result.isBacklog) {
        backlogs++;
      } else {
        totalCredits += result.credits;
        totalPoints += result.credits * result.gradePoints;
      }
    }

    const cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    return {
      cgpa,
      totalCredits,
      backlogs,
      questionsAsked,
    };
  }
}

export const storage = new DatabaseStorage();
