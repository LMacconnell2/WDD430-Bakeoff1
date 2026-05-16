import Fastify from "fastify";
import dotenv from "dotenv";

import cors from "@fastify/cors";
import session from "@fastify/session";
import cookie from "@fastify/cookie";

import { connectDB, db } from "./models/db.js";
import { setupDatabase } from "./models/setup.js";

// routes
import authRoutes from "./routes/authRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import pgSession from "connect-pg-simple";

dotenv.config();

const fastify = Fastify({
  logger: true,
});

const PostgresStore = pgSession(session);

/* ---------------- DB CONNECTION ---------------- */

connectDB();

/* ---------------- PLUGINS ---------------- */

// cookies (required for session support)
await fastify.register(cookie);

// CORS
await fastify.register(cors, {
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});

// session (Postgres-backed)
await fastify.register(session, {
  secret: "pizza-secret-key",
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
    sameSite: "lax",
  },
  store: new PostgresStore({
    pool: db,
    tableName: "sessions",
    createTableIfMissing: false,
  }),
});

/* ---------------- ROUTES ---------------- */

fastify.register(authRoutes, { prefix: "/api/auth" });
fastify.register(messageRoutes, { prefix: "/api/messages" });
fastify.register(menuRoutes, { prefix: "/api/menu" });
fastify.register(cartRoutes, { prefix: "/api/cart" });
fastify.register(orderRoutes, { prefix: "/api/order" });
fastify.register(userRoutes, { prefix: "/api/user" });

/* ---------------- START SERVER ---------------- */

async function initialize() {
  try {
    await setupDatabase();

    const PORT = Number(process.env.PORT) || 5000;

    await fastify.listen({
      port: PORT,
      host: "0.0.0.0",
    });

    console.log(`Server running on port ${PORT}`);
  } catch (error) {
    console.error("Failed to initialize the server:", error);
    process.exit(1);
  }
}

initialize();