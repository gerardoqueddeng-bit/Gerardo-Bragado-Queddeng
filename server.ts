import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Burger King Clone API is running" });
  });

  // Mock API for menu items (In a real app, this would use Firebase Admin SDK)
  app.get("/api/menu", (req, res) => {
    res.json([
      { id: '1', name: 'Whopper', category: 'Flame Grilled Burgers', price: 5.49, calories: 670 },
      { id: '2', name: 'Double Whopper', category: 'Flame Grilled Burgers', price: 6.89, calories: 900 },
      { id: '3', name: 'Original Chicken Sandwich', category: 'Chicken & More', price: 4.99, calories: 660 },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
