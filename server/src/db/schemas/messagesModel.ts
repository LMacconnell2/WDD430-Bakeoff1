const messageSchema = `
CREATE TABLE IF NOT EXISTS message_data (
    message_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES user_data(user_id),
    message_content TEXT NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE message_data
ADD COLUMN IF NOT EXISTS subject VARCHAR(255),
ADD COLUMN IF NOT EXISTS is_read BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS is_important BOOLEAN DEFAULT FALSE;
`;

export default messageSchema;