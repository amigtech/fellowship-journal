import type { NextFunction, Request, Response } from "express";

// Middleware that records the method, path and time of each request.
export function logger(req: Request, _res: Response, next: NextFunction): void {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  // Pass control to the next middleware or route handler.
  next();
}
