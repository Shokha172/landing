import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact message endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const result = insertContactMessageSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: validationError.message 
        });
      }

      const message = await storage.createContactMessage(result.data);
      
      res.status(201).json({
        success: true,
        message: "Xabar muvaffaqiyatli yuborildi",
        data: message,
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ 
        error: "Xabar yuborishda xatolik yuz berdi" 
      });
    }
  });

  // Get all contact messages (for future admin panel)
  app.get("/api/contact", async (_req, res) => {
    try {
      const messages = await storage.getAllContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Get contact messages error:", error);
      res.status(500).json({ 
        error: "Xabarlarni olishda xatolik yuz berdi" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
