import fastify from 'fastify';
import crypto from 'node:crypto';

type Course = {
  id?: string;
  title: string;
  duration: string;
};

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

const courses: Course[] = [
  { id: '1', title: 'Node.js Basics', duration: '3 hours' },
  { id: '2', title: 'Advanced Node.js', duration: '5 hours' },
  { id: '3', title: 'Node.js for Beginners', duration: '2 hours' },
];

server.get('/', async () => {
  return { message: 'Hello, World!' };
});

server.get('/courses', () => {
  return { courses };
});

server.get('/courses/:id', (request, reply) => {
  type Params = {
    id: string;
  };
  const { id } = request.params as Params;
  const course = courses.find(c => c.id === id);
  if (!course) {
    return reply.status(404).send({ error: 'Course not found' });
  }
  return { course };
});

server.post('/courses', (request, reply) => {
  const { title, duration } = request.body as Course;

  if (!title || !duration) {
    return reply
      .status(400)
      .send({ error: 'Título e duração são obrigatórios' });
  }
  const newCourse = {
    id: crypto.randomUUID(),
    title,
    duration,
  };
  courses.push(newCourse);
  reply.status(201).send({ newCourse });
});

server.listen({ port: 3333 }).then(() => {
  console.log('HTTP server running');
});
