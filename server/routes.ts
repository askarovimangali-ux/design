import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

async function seedDatabase() {
  try {
    const existingItems = await storage.getPortfolioItems();
    if (existingItems.length === 0) {
      // Seed initial portfolio items
      const seedData = [
        {
          title: "Косметика - Увлажняющий крем",
          category: "Косметика",
          imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600&h=800",
        },
        {
          title: "Электроника - Беспроводные наушники",
          category: "Электроника",
          imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600&h=800",
        },
        {
          title: "Одежда - Спортивный костюм",
          category: "Одежда",
          imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600&h=800",
        },
        {
          title: "Обувь - Кроссовки для бега",
          category: "Обувь",
          imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600&h=800",
        }
      ];

      for (const item of seedData) {
        await storage.createPortfolioItem(item);
      }
      console.log("Database seeded with portfolio items");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.portfolio.list.path, async (req, res) => {
    try {
      const items = await storage.getPortfolioItems();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Call seed database
  seedDatabase();

  return httpServer;
}
