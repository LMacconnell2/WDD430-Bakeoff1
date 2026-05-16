import type { FastifyInstance } from 'fastify';
import { restaurantRoutes } from './restaurant/restaurant.routes.js';

export async function registerRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    return { status: 'ok' };
  });

  await app.register(restaurantRoutes, { prefix: '/restaurants' });
}