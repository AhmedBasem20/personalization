import type { FastifyInstance } from "fastify";
import { configRoute } from "./config-route.js";
import { decideRoute } from "./decide-route.js";

export async function registerRoutes(app: FastifyInstance): Promise<void> {
  await app.register(configRoute);
  await app.register(decideRoute);
}
