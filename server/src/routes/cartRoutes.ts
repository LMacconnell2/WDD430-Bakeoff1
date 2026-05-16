// routes/cartRoutes.ts
import { FastifyInstance } from "fastify";
import { getCart, addToCart, removeCartItem } from "../controllers/cartController.js";
import { requireAuth } from "../middleware/auth.js";

export default async function cartRoutes(fastify: FastifyInstance) {

  fastify.get("/", {
    preHandler: requireAuth(),
  }, getCart);

  fastify.post("/", {
    preHandler: requireAuth(),
  }, addToCart);

  fastify.delete("/:id", {
    preHandler: requireAuth(),
  }, removeCartItem);
}