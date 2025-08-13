import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { z } from 'zod';
import { eq } from 'drizzle-orm';

export const getCourseByIdRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/courses/:id',
    {
      schema: {
        tags: ['courses'],
        summary: 'Buscar curso por ID',
        params: z.object({
          id: z.uuid(),
        }),
        response: {
          200: z.object({
            course: z.object({
              id: z.uuid(),
              title: z.string(),
              duration: z.string(),
            }),
          }),
          404: z
            .object({
              error: z.string(),
            })
            .describe('Curso não encontrado'),
        },
      },
    },
    async (request, reply) => {
      type Params = {
        id: string;
      };
      const { id } = request.params as Params;
      const result = await db.select().from(courses).where(eq(courses.id, id));

      if (result.length > 0) {
        return { course: result[0] };
      }

      return reply.status(404).send({ error: 'Curso não encontrado' });
    }
  );
};
