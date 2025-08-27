
import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorHandler";

export const healthCheck = asyncHandler(async (req: Request, res: Response) => {
  const healthData = {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || "unknown",
  };

  res.status(200).json(healthData);
});
