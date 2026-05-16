const tableSchema = `
CREATE TABLE IF NOT EXISTS tableData (
    table_id SERIAL PRIMARY KEY,
    table_desc VARCHAR(255) NOT NULL,
    table_capacity INT NOT NULL
);
`;

export default tableSchema;