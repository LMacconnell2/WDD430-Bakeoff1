// routes/authRoutes.ts
import { FastifyInstance } from "fastify";
import { login, logout, register, me } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

export default async function authRoutes(fastify: FastifyInstance) {

  fastify.get("/me", {
    preHandler: requireAuth(),
  }, async (request, reply) => {
    return {
      loggedIn: true,
      user: request.session.user,
    };
  });

  fastify.post("/logout", logout);

  fastify.post("/login", login);

  fastify.post("/register", register);
}