import { FastifyPluginAsync } from "fastify";
import {
  getMenu,
  getMenuItem,
  createMenuItem,
  deleteMenuItem,
  getFullMenu,
  updateMenuItem
} from "../controllers/menuController.js";

import { requireAuth } from "../middleware/auth.js";

const menuRoutes: FastifyPluginAsync = async (fastify) => {

  fastify.get("/", getMenu);
  fastify.get("/full", getFullMenu);
  fastify.get("/:id", getMenuItem);

  fastify.post("/", { preHandler: requireAuth([]) }, createMenuItem);
  fastify.delete("/:id", { preHandler: requireAuth([]) }, deleteMenuItem);
  fastify.put("/:id", { preHandler: requireAuth([]) }, updateMenuItem);
};

export default menuRoutes;