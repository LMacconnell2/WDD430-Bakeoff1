import { db } from "../models/db.js";

// GET /api/menu
export const getMenu = async (request, reply) => {
  const { category, search, page = "1", limit = "10" } = request.query;

  const pageNumber = parseInt(page);
  const limitNumber = parseInt(limit);
  const offset = (pageNumber - 1) * limitNumber;

  let conditions = [];
  let values = [];
  let index = 1;

  if (category) {
    conditions.push(`c.name ILIKE $${index++}`);
    values.push(category);
  }

  if (search) {
    conditions.push(`p.name ILIKE $${index++}`);
    values.push(`%${search}%`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const query = `
    SELECT
      p.pizza_id,
      p.name,
      s.name AS style,
      c.name AS category,
      p.description,
      p.price_small,
      p.price_medium,
      p.price_large,
      p.image_url,
      array_remove(array_agg(a.name), NULL) AS allergens
    FROM pizza_menu p
    JOIN styles s ON p.style_id = s.style_id
    JOIN categories c ON p.category_id = c.category_id
    LEFT JOIN pizza_allergens pa ON p.pizza_id = pa.pizza_id
    LEFT JOIN allergens a ON pa.allergen_id = a.allergen_id
    ${whereClause}
    GROUP BY p.pizza_id, s.name, c.name
    ORDER BY p.name
    LIMIT $${index++} OFFSET $${index}
  `;

  values.push(limitNumber, offset);

  try {
    const { rows } = await db.query(query, values);
    return rows;
  } catch (error) {
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};

// GET /api/menu/:id
export const getMenuItem = async (request, reply) => {
  const { id } = request.params;

  const query = `
    SELECT
      p.pizza_id,
      p.name,
      s.name AS style,
      c.name AS category,
      p.description,
      p.ingredients,
      p.price_small,
      p.price_medium,
      p.price_large,
      p.image_url,
      array_remove(array_agg(a.name), NULL) AS allergens
    FROM pizza_menu p
    JOIN styles s ON p.style_id = s.style_id
    JOIN categories c ON p.category_id = c.category_id
    LEFT JOIN pizza_allergens pa ON p.pizza_id = pa.pizza_id
    LEFT JOIN allergens a ON pa.allergen_id = a.allergen_id
    WHERE p.pizza_id = $1
    GROUP BY p.pizza_id, s.name, c.name
  `;

  try {
    const { rows } = await db.query(query, [id]);

    if (rows.length === 0) {
      reply.code(404);
      return { message: "Menu item not found" };
    }

    return rows[0];
  } catch (error) {
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};

// POST /api/menu
export const createMenuItem = async (request, reply) => {
  const {
    name,
    style_id,
    category_id,
    description,
    ingredients,
    price_small,
    price_medium,
    price_large,
    image_url,
    allergens
  } = request.body;

  try {
    const cleanPriceSmall = price_small === "" ? 0 : parseFloat(price_small);
    const cleanPriceMedium = price_medium === "" ? 0 : parseFloat(price_medium);
    const cleanPriceLarge = price_large === "" ? 0 : parseFloat(price_large);

    const insertQuery = `
      INSERT INTO pizza_menu
      (name, style_id, category_id, description, ingredients,
       price_small, price_medium, price_large, image_url)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING pizza_id
    `;

    const { rows } = await db.query(insertQuery, [
      name,
      style_id,
      category_id,
      description,
      ingredients,
      cleanPriceSmall,
      cleanPriceMedium,
      cleanPriceLarge,
      image_url
    ]);

    const pizzaId = rows[0].pizza_id;

    if (allergens && allergens.length > 0) {
      for (const allergenId of allergens) {
        await db.query(
          `INSERT INTO pizza_allergens (pizza_id, allergen_id)
           VALUES ($1,$2)`,
          [pizzaId, allergenId]
        );
      }
    }

    reply.code(201);
    return { message: "Menu item created", pizzaId };
  } catch (error) {
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};

// DELETE /api/menu/:id
export const deleteMenuItem = async (request, reply) => {
  const { id } = request.params;

  try {
    const result = await db.query(
      `DELETE FROM pizza_menu WHERE pizza_id = $1`,
      [id]
    );

    if (result.rowCount === 0) {
      reply.code(404);
      return { message: "Menu item not found" };
    }

    return { message: "Menu item deleted" };
  } catch (error) {
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};

// GET /api/menu/full
export const getFullMenu = async (request, reply) => {
  const query = `
    SELECT
      p.pizza_id,
      p.name,
      s.name AS style,
      c.name AS category,
      p.description,
      p.price_small,
      p.price_medium,
      p.price_large,
      p.image_url,
      array_remove(array_agg(a.name), NULL) AS allergens
    FROM pizza_menu p
    JOIN styles s ON p.style_id = s.style_id
    JOIN categories c ON p.category_id = c.category_id
    LEFT JOIN pizza_allergens pa ON p.pizza_id = pa.pizza_id
    LEFT JOIN allergens a ON pa.allergen_id = a.allergen_id
    GROUP BY p.pizza_id, s.name, c.name
    ORDER BY c.name, p.name
  `;

  try {
    const { rows } = await db.query(query);

    const groupedMenu = {};

    for (const item of rows) {
      if (!groupedMenu[item.category]) {
        groupedMenu[item.category] = [];
      }
      groupedMenu[item.category].push(item);
    }

    return groupedMenu;
  } catch (error) {
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};

// UPDATE /api/menu/:id
export const updateMenuItem = async (request, reply) => {
  const { id } = request.params;
  const {
    name,
    style_id,
    category_id,
    description,
    ingredients,
    price_small,
    price_medium,
    price_large,
    image_url,
    allergens
  } = request.body;

  if (!style_id || !category_id) {
    reply.code(400);
    return { message: "style_id and category_id are required fields." };
  }

  try {
    await db.query("BEGIN");

    const updateQuery = `
      UPDATE pizza_menu
      SET 
        name = $1, 
        style_id = $2, 
        category_id = $3, 
        description = $4, 
        ingredients = $5,
        price_small = $6, 
        price_medium = $7, 
        price_large = $8, 
        image_url = $9
      WHERE pizza_id = $10
      RETURNING *;
    `;

    const result = await db.query(updateQuery, [
      name,
      style_id,
      category_id,
      description,
      ingredients,
      price_small,
      price_medium,
      price_large,
      image_url,
      id
    ]);

    if (result.rowCount === 0) {
      await db.query("ROLLBACK");
      reply.code(404);
      return { message: "Menu item not found" };
    }

    if (allergens !== undefined) {
      await db.query(
        `DELETE FROM pizza_allergens WHERE pizza_id = $1`,
        [id]
      );

      if (allergens.length > 0) {
        for (const allergenId of allergens) {
          await db.query(
            `INSERT INTO pizza_allergens (pizza_id, allergen_id) VALUES ($1, $2)`,
            [id, allergenId]
          );
        }
      }
    }

    await db.query("COMMIT");

    return { message: "Menu item updated successfully" };
  } catch (error) {
    await db.query("ROLLBACK");
    request.log.error(error);
    reply.code(500);
    return { message: "Internal server error" };
  }
};