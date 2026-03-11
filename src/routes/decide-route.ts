import type { FastifyInstance } from "fastify";
import type { DecideRequest } from "../types/index.js";
import { decide } from "../services/decide-service.js";
import { decideBodySchema } from "../schemas/decide-schema.js";

export async function decideRoute(app: FastifyInstance): Promise<void> {
  app.post<{ Body: DecideRequest }>(
    "/decide",
    {
      schema: {
        body: decideBodySchema,
      },
    },
    async (request, reply) => {
      const result = decide(request.body);

      if (!result) {
        return reply.status(404).send({ error: "Site not found" });
      }

      return reply.send(result);
    },
  );
}
