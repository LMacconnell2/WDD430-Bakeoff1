const sessionTableSchema = `
    -- 1. Drop the table if it exists (CASCADE handles dependent indexes)
    DROP TABLE IF EXISTS sessions CASCADE;

    -- 2. Recreate the table with the foreign key
    CREATE TABLE sessions (
        "sid" varchar NOT NULL COLLATE "default",
        "sess" json NOT NULL,
        "expire" timestamp(6) NOT NULL,
        "user_id" INTEGER REFERENCES user_data(user_id) ON DELETE CASCADE,
        CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE
    ) WITH (OIDS=FALSE);

    -- 3. Create indexes for performance
    CREATE INDEX IF NOT EXISTS "idx_sessions_expire" ON sessions ("expire");
    CREATE INDEX IF NOT EXISTS "idx_sessions_user_id" ON sessions ("user_id");
`;

export default sessionTableSchema;