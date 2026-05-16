const userTableSchema = `
    CREATE TABLE IF NOT EXISTS user_data (
        user_id SERIAL PRIMARY KEY,
        user_email VARCHAR(255) NOT NULL UNIQUE,
        user_type INT NOT NULL REFERENCES permissions(permission_id),
        password_hash TEXT NOT NULL,
        
        -- Profile Information
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        phone_number VARCHAR(20),
        
        -- Delivery Details (Crucial for Pizza Paulista!)
        street_address TEXT,
        apartment_suite VARCHAR(50),
        city VARCHAR(100) DEFAULT 'São Paulo',
        postal_code VARCHAR(20),
        
        -- Metadata
        is_active BOOLEAN DEFAULT TRUE,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

export default userTableSchema;