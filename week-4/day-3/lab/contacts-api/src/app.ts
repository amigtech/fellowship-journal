import express from "express";
import { logger } from "./middleware/logger.js";
import contactRoutes from "./routes/contact.routes.js";

// Create the main Express application.
const app = express();

// Allow the server to read JSON data sent in request bodies.
app.use(express.json());
// Log information about every incoming request.
app.use(logger);
// Send all requests beginning with /contacts to the contact routes.
app.use("/contacts", contactRoutes);

// Return a 404 error when a requested route does not exist.
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Handle errors that occur while processing requests.
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
