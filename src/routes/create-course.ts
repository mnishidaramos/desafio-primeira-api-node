import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { z } from 'zod';

export const createCourseRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/courses',
    {
      schema: {
        tags: ['courses'],
        summary: 'Criar um novo curso',
        body: z.object({
          title: z.string().min(3, 'Título deve ter pelo menos 3 caracteres'),
          duration: z
            .string()
            .min(3, 'Duração deve ter pelo menos 3 caracteres'),
        }),
        response: {
          201: z.object({
            newCourse: z
              .uuid()
              .describe(
                'Curso criado com sucesso, retornando o ID do novo curso'
              ),
          }),
        },
      },
    },
    async (request, reply) => {
      const { title, duration } = request.body;

      const result = await db
        .insert(courses)
        .values({
          title,
          duration,
        })
        .returning();

      reply.status(201).send({ newCourse: result[0].id });
    }
  );
};
