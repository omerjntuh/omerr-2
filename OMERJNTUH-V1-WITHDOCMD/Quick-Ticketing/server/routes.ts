import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import MemoryStore from "memorystore";
import { hash, compare } from "bcryptjs";
import OpenAI from "openai";
import { storage } from "./storage";
import { insertUserSchema, loginSchema, chatMessageSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

declare module "express-session" {
  interface SessionData {
    userId?: string;
    user?: {
      id: string;
      hallTicket: string;
      name: string;
      email: string;
      degree: string;
      branch: string;
      year: string;
      semester: string;
      language: string | null;
    };
  }
}

const MemoryStoreSession = MemoryStore(session);

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Authentication required" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session middleware
  app.use(
    session({
      store: new MemoryStoreSession({
        checkPeriod: 86400000,
      }),
      secret: process.env.SESSION_SECRET || "jntu-eduassist-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
    })
  );

  // Auth routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);

      // Check if hall ticket already exists
      const existingHallTicket = await storage.getUserByHallTicket(data.hallTicket);
      if (existingHallTicket) {
        return res.status(400).json({ message: "Hall ticket number already registered" });
      }

      // Check if email already exists
      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await hash(data.password, 12);

      // Create user
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      // Set session
      const sessionUser = {
        id: user.id,
        hallTicket: user.hallTicket,
        name: user.name,
        email: user.email,
        degree: user.degree,
        branch: user.branch,
        year: user.year,
        semester: user.semester,
        language: user.language,
      };

      req.session.userId = user.id;
      req.session.user = sessionUser;

      res.status(201).json({ user: sessionUser });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ message: validationError.message });
      }
      console.error("Signup error:", error);
      res.status(500).json({ message: "Failed to create account" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);

      const user = await storage.getUserByHallTicket(data.hallTicket);
      if (!user) {
        return res.status(401).json({ message: "Invalid hall ticket or password" });
      }

      const validPassword = await compare(data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid hall ticket or password" });
      }

      // Set session
      const sessionUser = {
        id: user.id,
        hallTicket: user.hallTicket,
        name: user.name,
        email: user.email,
        degree: user.degree,
        branch: user.branch,
        year: user.year,
        semester: user.semester,
        language: user.language,
      };

      req.session.userId = user.id;
      req.session.user = sessionUser;

      // Extend session if remember me
      if (data.rememberMe) {
        req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000; // 30 days
      }

      res.json({ user: sessionUser });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ message: validationError.message });
      }
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/session", (req, res) => {
    if (req.session.user) {
      res.json({ user: req.session.user });
    } else {
      res.json({ user: null });
    }
  });

  // User routes
  app.get("/api/user/stats", requireAuth, async (req, res) => {
    try {
      const user = req.session.user!;
      const stats = await storage.getUserStats(user.id, user.hallTicket);
      res.json(stats);
    } catch (error) {
      console.error("Stats error:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.post("/api/user/password", requireAuth, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = await storage.getUser(req.session.userId!);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const validPassword = await compare(currentPassword, user.password);
      if (!validPassword) {
        return res.status(400).json({ message: "Current password is incorrect" });
      }

      const hashedPassword = await hash(newPassword, 12);
      await storage.updateUser(user.id, { password: hashedPassword });

      res.json({ message: "Password updated successfully" });
    } catch (error) {
      console.error("Password update error:", error);
      res.status(500).json({ message: "Failed to update password" });
    }
  });

  app.patch("/api/user/email", requireAuth, async (req, res) => {
    try {
      const { email } = req.body;

      // Check if email already exists
      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail && existingEmail.id !== req.session.userId) {
        return res.status(400).json({ message: "Email already in use" });
      }

      await storage.updateUser(req.session.userId!, { email });
      req.session.user!.email = email;

      res.json({ message: "Email updated successfully" });
    } catch (error) {
      console.error("Email update error:", error);
      res.status(500).json({ message: "Failed to update email" });
    }
  });

  app.patch("/api/user/language", requireAuth, async (req, res) => {
    try {
      const { language } = req.body;

      await storage.updateUser(req.session.userId!, { language });
      req.session.user!.language = language;

      res.json({ message: "Language updated successfully" });
    } catch (error) {
      console.error("Language update error:", error);
      res.status(500).json({ message: "Failed to update language" });
    }
  });

  app.delete("/api/user/account", requireAuth, async (req, res) => {
    try {
      await storage.deleteUser(req.session.userId!);
      req.session.destroy(() => {});
      res.json({ message: "Account deleted successfully" });
    } catch (error) {
      console.error("Account delete error:", error);
      res.status(500).json({ message: "Failed to delete account" });
    }
  });

  // Results routes
  app.get("/api/results/:hallTicket", async (req, res) => {
    try {
      const { hallTicket } = req.params;
      const results = await storage.getResultsByHallTicket(hallTicket);
      res.json(results);
    } catch (error) {
      console.error("Results error:", error);
      res.status(500).json({ message: "Failed to fetch results" });
    }
  });

  // AI Chat route
  app.post("/api/ai/chat", requireAuth, async (req, res) => {
    try {
      const data = chatMessageSchema.parse(req.body);
      const user = req.session.user!;

      const systemPrompt = `You are an AI tutor for JNTU (Jawaharlal Nehru Technological University) students. You help with academic questions related to engineering and technology subjects.

Current student info:
- Degree: ${user.degree}
- Branch: ${user.branch}
- Year: ${user.year}
- Semester: ${user.semester}

Please respond in ${data.language || user.language || "English"}. Be helpful, clear, and educational in your explanations. If asked about topics outside academics, politely redirect to academic topics.`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: data.message },
        ],
        max_completion_tokens: 1024,
      });

      const aiResponse = response.choices[0].message.content || "I apologize, but I couldn't generate a response. Please try again.";

      // Save chat history
      await storage.createChatMessage({
        userId: user.id,
        question: data.message,
        answer: aiResponse,
        language: data.language || user.language || "English",
      });

      res.json({ response: aiResponse });
    } catch (error) {
      console.error("AI chat error:", error);
      res.status(500).json({ message: "Failed to get AI response" });
    }
  });

  // Materials routes
  app.get("/api/materials", async (req, res) => {
    try {
      const { degree, branch, semester } = req.query;
      const materials = await storage.getMaterials(
        degree as string || "B.Tech",
        branch as string || "CSE",
        semester as string | undefined
      );
      res.json(materials);
    } catch (error) {
      console.error("Materials error:", error);
      res.status(500).json({ message: "Failed to fetch materials" });
    }
  });

  return httpServer;
}
