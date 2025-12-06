import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Branch options including new CSE specializations
export const BRANCH_OPTIONS = [
  "CSE",
  "CSE(AI & ML)",
  "CSE(CS)",
  "CSE(DS)",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "IT",
] as const;

export const DEGREE_OPTIONS = ["B.Tech", "M.Tech", "MBA", "MCA"] as const;
export const YEAR_OPTIONS = ["1", "2", "3", "4"] as const;
export const SEMESTER_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;
export const LANGUAGE_OPTIONS = ["English", "Hindi", "Telugu", "Urdu"] as const;

// Grade point mapping
export const GRADE_POINTS: Record<string, number> = {
  "O": 10,
  "A+": 9,
  "A": 8,
  "B+": 7,
  "B": 6,
  "C": 5,
  "D": 4,
  "F": 0,
  "Ab": 0,
};

// Users table with academic information
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  hallTicket: varchar("hall_ticket", { length: 20 }).notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  degree: text("degree").notNull(),
  branch: text("branch").notNull(),
  year: text("year").notNull(),
  semester: text("semester").notNull(),
  language: text("language").default("English"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Student results table
export const results = pgTable("results", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  hallTicket: varchar("hall_ticket", { length: 20 }).notNull(),
  semester: text("semester").notNull(),
  subjectCode: varchar("subject_code", { length: 20 }).notNull(),
  subjectName: text("subject_name").notNull(),
  credits: integer("credits").notNull(),
  grade: text("grade").notNull(),
  gradePoints: integer("grade_points").notNull(),
  isBacklog: boolean("is_backlog").default(false),
  attemptNumber: integer("attempt_number").default(1),
});

// Chat history table
export const chatHistory = pgTable("chat_history", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  language: text("language").default("English"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Study materials table
export const studyMaterials = pgTable("study_materials", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  degree: text("degree").notNull(),
  branch: text("branch").notNull(),
  semester: text("semester").notNull(),
  subjectCode: varchar("subject_code", { length: 20 }).notNull(),
  subjectName: text("subject_name").notNull(),
  syllabusUrl: text("syllabus_url"),
  notesUrl: text("notes_url"),
  papersUrl: text("papers_url"),
  linksUrl: text("links_url"),
});

// Hall ticket validation - flexible alphanumeric 6-20 chars
export const hallTicketSchema = z.string()
  .min(6, "Hall ticket must be at least 6 characters")
  .max(20, "Hall ticket must be at most 20 characters")
  .regex(/^[a-zA-Z0-9]+$/, "Hall ticket must contain only letters and numbers");

// User schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  hallTicket: hallTicketSchema,
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  degree: z.enum(DEGREE_OPTIONS),
  branch: z.enum(BRANCH_OPTIONS),
  year: z.enum(YEAR_OPTIONS),
  semester: z.enum(SEMESTER_OPTIONS),
});

export const loginSchema = z.object({
  hallTicket: hallTicketSchema,
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

// Result schemas
export const insertResultSchema = createInsertSchema(results).omit({
  id: true,
});

// Chat schemas
export const insertChatSchema = createInsertSchema(chatHistory).omit({
  id: true,
  createdAt: true,
});

export const chatMessageSchema = z.object({
  message: z.string().min(1, "Message is required"),
  language: z.enum(LANGUAGE_OPTIONS).optional(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LoginInput = z.infer<typeof loginSchema>;

export type InsertResult = z.infer<typeof insertResultSchema>;
export type Result = typeof results.$inferSelect;

export type InsertChat = z.infer<typeof insertChatSchema>;
export type ChatHistory = typeof chatHistory.$inferSelect;

export type StudyMaterial = typeof studyMaterials.$inferSelect;
