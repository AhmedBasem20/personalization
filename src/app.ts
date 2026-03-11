import Fastify from "fastify";
import cors from "@fastify/cors";
import { registerRoutes } from "./routes/index.js";
import { seedConfigs } from "./config/seed.js";

export async function buildApp() {
  const app = Fastify({ logger: false });

  await app.register(cors, {
    origin: "http://localhost:3001",
  });

  seedConfigs();
  await registerRoutes(app);

  return app;
}
