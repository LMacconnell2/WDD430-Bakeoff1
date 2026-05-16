import { FastifyRequest, FastifyReply } from "fastify";
import { db } from "../models/db.js";

export const getCart = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const user = (request.session as any).user;

    if (!user) {
      return reply.code(401).send({ message: "Unauthorized" });
    }

    const userId = user.user_id;

    const { rows } = await db.query(
      `
      SELECT
        c.cart_item_id,
        p.pizza_id,
        p.name,
        p.price_medium::float AS price,
        c.quantity
      FROM cart_items c
      JOIN pizza_menu p ON c.pizza_id = p.pizza_id
      WHERE c.user_id = $1
      ORDER BY c.created_at
      `,
      [userId]
    );

    return reply.send(rows);

  } catch (error) {
    console.error("Error fetching cart:", error);
    return reply.code(500).send({ message: "Internal server error" });
  }
};

export const addToCart = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const user = (request.session as any).user;

    if (!user) {
      return reply.code(401).send({ message: "Unauthorized" });
    }

    const userId = user.user_id;
    const { pizza_id, quantity = 1 } = request.body as any;

    const { rows } = await db.query(
      `
      INSERT INTO cart_items (user_id, pizza_id, quantity)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [userId, pizza_id, quantity]
    );

    return reply.code(201).send(rows[0]);

  } catch (error) {
    console.error("Error adding to cart:", error);
    return reply.code(500).send({ message: "Internal server error" });
  }
};

export const removeCartItem = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const user = (request.session as any).user;

    if (!user) {
      return reply.code(401).send({ message: "Unauthorized" });
    }

    const userId = user.user_id;
    const { id } = request.params as { id: string };

    const result = await db.query(
      `
      DELETE FROM cart_items
      WHERE cart_item_id = $1
      AND user_id = $2
      `,
      [id, userId]
    );

    if (result.rowCount === 0) {
      return reply.code(404).send({ message: "Item not found" });
    }

    return reply.send({ message: "Item removed" });

  } catch (error) {
    console.error("Error removing cart item:", error);
    return reply.code(500).send({ message: "Internal server error" });
  }
};