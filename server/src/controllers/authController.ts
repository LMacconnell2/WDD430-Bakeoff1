import bcrypt from "bcrypt";
import { db } from "../models/db.js";
import { FastifyRequest, FastifyReply } from "fastify";

export const login = async (request: FastifyRequest, reply: FastifyReply) => {
  const { email, password } = request.body as any;

  try {
    const { rows } = await db.query(
      `SELECT * FROM user_data WHERE user_email = $1`,
      [email]
    );

    if (rows.length === 0) {
      return reply.code(401).send({ message: "Invalid credentials" });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return reply.code(401).send({ message: "Invalid credentials" });
    }

    request.session.user = {
      user_id: user.user_id,
      user_email: user.user_email,
      user_type: user.user_type,
    };

    await request.session.save();

    return reply.send({
      loggedIn: true,
      user: request.session.user,
    });

  } catch (err) {
    return reply.code(500).send({ message: "Internal server error" });
  }
};

export const logout = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    await request.session.destroy();
    reply.clearCookie("sessionId"); // depends on plugin config
    return reply.send({ loggedOut: true });
  } catch {
    return reply.code(500).send({ message: "Logout failed" });
  }
};

export const register = async (request: FastifyRequest, reply: FastifyReply) => {
  const { email, password, user_type } = request.body as any;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const { rows } = await db.query(
      `
      INSERT INTO user_data (user_email, password_hash, user_type)
      VALUES ($1, $2, $3)
      RETURNING user_id, user_email, user_type
      `,
      [email, hashedPassword, user_type || 1]
    );

    return reply.code(201).send({
      message: "User created successfully",
      user: rows[0],
    });

  } catch (error: any) {
    if (error.code === "23505") {
      return reply.code(400).send({ message: "Email already exists" });
    }

    return reply.code(500).send({ message: "Internal server error" });
  }
};