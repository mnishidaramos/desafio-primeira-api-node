import { eq } from 'drizzle-orm';
import fastify from 'fastify';
import { db } from './src/database/client.ts';
import { courses } from './src/database/schema.ts';

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});

server.get('/', async () => {
  return { message: 'Hello, World!' };
});

server.get('/courses', async () => {
  const result = await db
    .select({
      id: courses.id,
      title: courses.title,
      duration: courses.duration,
    })
    .from(courses);
  return { courses: result };
});

server.get('/courses/:id', async (request, reply) => {
  type Params = {
    id: string;
  };
  const { id } = request.params as Params;
  const result = await db.select().from(courses).where(eq(courses.id, id));

  if (result.length > 0) {
    return { course: result[0] };
  }

  return reply.status(404).send({ error: 'Curso não encontrado' });
});

server.post('/courses', async (request, reply) => {
  type Body = {
    title: string;
    duration: string;
  };
  const { title, duration } = request.body as Body;

  if (!title || !duration) {
    return reply
      .status(400)
      .send({ error: 'Título e duração são obrigatórios' });
  }

  const result = await db
    .insert(courses)
    .values({
      title,
      duration,
    })
    .returning();

  reply.status(201).send({ newCourse: result[0].id });
});

server.listen({ port: 3333 }).then(() => {
  console.log('HTTP server running');
});
