import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db/connect.js";
import { globalError, notFoundHandler } from "./utils/globalError.js";
import { logger, httpLogger } from "./services/logger.service.js";
import { security } from "./services/security.service.js";

const app = express();

app.use(security);
app.use(httpLogger);
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(notFoundHandler);
app.use(globalError);

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
} catch (err) {
  logger.error({ err }, "Failed to start server");
  process.exit(1);
}
