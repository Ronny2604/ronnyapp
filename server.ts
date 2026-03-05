import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import dotenv from "dotenv";
import * as db from "./src/db";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Admin API: List Keys
  app.get("/api/admin/keys", (req, res) => {
    try {
      const keys = db.listKeys();
      res.json(keys);
    } catch (error) {
      res.status(500).json({ error: "Failed to list keys" });
    }
  });

  // Admin API: Generate Key
  app.post("/api/admin/keys/generate", (req, res) => {
    try {
      const { planType, durationDays } = req.body;
      const key = db.generateKey(planType || "PREMIUM PRO", durationDays || 30);
      res.json({ key });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate key" });
    }
  });

  // Admin API: Delete Key
  app.delete("/api/admin/keys/:id", (req, res) => {
    try {
      const { id } = req.params;
      db.deleteKey(parseInt(id));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete key" });
    }
  });

  // User API: Redeem Key
  app.post("/api/keys/redeem", (req, res) => {
    try {
      const { key, email } = req.body;
      const redeemed = db.redeemKey(key, email);
      if (redeemed) {
        res.json({ success: true, key: redeemed });
      } else {
        res.status(400).json({ error: "Chave inválida ou já utilizada" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to redeem key" });
    }
  });

  // API Proxy for The Odds API
  app.get("/api/odds", async (req, res) => {
    try {
      const apiKey = process.env.THE_ODDS_API_KEY || "b7928312052577f7932d9555700696a9";
      const { sport = "soccer_brazil_campeonato" } = req.query;
      
      const response = await axios.get(`https://api.the-odds-api.com/v4/sports/${sport}/odds/`, {
        params: {
          apiKey,
          regions: "us",
          markets: "h2h,totals",
          oddsFormat: "decimal"
        }
      });

      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching odds:", error.message);
      res.status(500).json({ error: "Failed to fetch odds" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
