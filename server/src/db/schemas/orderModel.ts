export const orderSchema = `
    CREATE TABLE IF NOT EXISTS orders (
        order_id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES user_data(user_id),
        total_price NUMERIC(10,2) NOT NULL,
        status VARCHAR(50) DEFAULT 'placed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

export const orderItemsSchema = `
    CREATE TABLE IF NOT EXISTS order_items (
        order_item_id SERIAL PRIMARY KEY,
        order_id INT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
        pizza_id INT NOT NULL REFERENCES pizza_menu(pizza_id),
        quantity INT NOT NULL,
        price NUMERIC(10,2) NOT NULL
    );
`;