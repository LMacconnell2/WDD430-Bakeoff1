const cartSchema = `
    CREATE TABLE IF NOT EXISTS cart_items (
        cart_item_id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES user_data(user_id) ON DELETE CASCADE,
        pizza_id INT NOT NULL REFERENCES pizza_menu(pizza_id) ON DELETE CASCADE,
        quantity INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

export default cartSchema;