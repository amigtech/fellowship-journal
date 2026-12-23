import express from "express";
import { logger } from "./middleware/logger.js";
import contactRoutes from "./routes/contact.routes.js";

const app = express();

app.use(express.json());
app.use(logger);
app.use("/contacts", contactRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
