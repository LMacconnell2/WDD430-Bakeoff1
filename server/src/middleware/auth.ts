import { FastifyRequest, FastifyReply } from "fastify";
import { authorizeUser } from "../controllers/authController.js";

export function requireAuth(allowedRoles: string[] = []) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const session = request.session as any;

      if (!session?.user) {
        return reply.code(401).send({ message: "Not authenticated" });
      }

      const result = await authorizeUser(session.id, allowedRoles);

      if (!result.authorized) {
        return reply.code(403).send({ message: "Forbidden" });
      }

      (request as any).user = result.user;

    } catch (err) {
      reply.code(500).send({ message: "Internal server error" });
    }
  };
}