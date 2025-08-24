import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes-sqlite";
import { setupVite, serveStatic, log } from "./vite";
import { initializeDatabase } from "./db-sqlite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Initialize SQLite database
initializeDatabase();

// Serve static files from client/public directory
app.use(express.static("client/public"));

// Serve static files from project directories
app.use("/ОБРАЗЦЫ ФОТО", express.static("ОБРАЗЦЫ ФОТО"));
app.use("/Обновление фото", express.static("Обновление фото"));
app.use("/Фотографии для главной странице", express.static("Фотографии для главной странице"));
app.use("/Дополненные фото галереи работ", express.static("Дополненные фото галереи работ"));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "localhost",
  }, () => {
    log(`serving on port ${port}`);
  });
})();
