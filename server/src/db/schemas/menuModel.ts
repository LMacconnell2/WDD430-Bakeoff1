export const categorySchema = `
    CREATE TABLE IF NOT EXISTS categories (
        category_id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL
    );
`;

export const styleSchema = `
    CREATE TABLE IF NOT EXISTS styles (
        style_id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL
    );
`;

export const allergenSchema = `
    CREATE TABLE IF NOT EXISTS allergens (
        allergen_id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL
    );
`;

export const pizzaAllergensSchema = `
    CREATE TABLE IF NOT EXISTS pizza_allergens (
        pizza_id INT NOT NULL,
        allergen_id INT NOT NULL,

        PRIMARY KEY (pizza_id, allergen_id),

        FOREIGN KEY (pizza_id)
            REFERENCES pizza_menu(pizza_id)
            ON DELETE CASCADE,

        FOREIGN KEY (allergen_id)
            REFERENCES allergens(allergen_id)
            ON DELETE CASCADE
    );
`;

export const menuSchema = `
    CREATE TABLE IF NOT EXISTS pizza_menu (
        pizza_id SERIAL PRIMARY KEY,

        name VARCHAR(255) NOT NULL,

        style_id INT NOT NULL,
        category_id INT NOT NULL,

        description TEXT,
        main_toppings TEXT,
        ingredients TEXT NOT NULL,

        price_small NUMERIC(6,2),
        price_medium NUMERIC(6,2),
        price_large NUMERIC(6,2),

        image_url TEXT,

        is_available BOOLEAN DEFAULT TRUE,

        display_order INT DEFAULT 0,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT fk_style
            FOREIGN KEY (style_id)
            REFERENCES styles(style_id),

        CONSTRAINT fk_category
            FOREIGN KEY (category_id)
            REFERENCES categories(category_id)
    );
`;