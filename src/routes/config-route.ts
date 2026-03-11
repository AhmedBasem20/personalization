import type { FastifyInstance } from "fastify";
import { lookupConfig } from "../services/config-service.js";
import { configParamsSchema } from "../schemas/config-schema.js";

export async function configRoute(app: FastifyInstance): Promise<void> {
  app.get<{ Params: { siteId: string } }>(
    "/config/:siteId",
    {
      schema: {
        params: configParamsSchema,
      },
    },
    async (request, reply) => {
      const { siteId } = request.params;
      const result = lookupConfig(siteId);

      if (!result) {
        return reply.status(404).send({ error: "Site not found" });
      }

      const { config, etag } = result;

      // Handle conditional request
      const ifNoneMatch = request.headers["if-none-match"];
      if (ifNoneMatch === etag) {
        return reply.status(304).send();
      }

      return reply
        .header("ETag", etag)
        .header(
          "Cache-Control",
          "public, max-age=60, stale-while-revalidate=300",
        )
        .send(config);
    },
  );
}
