import { db } from './db.js';
import userTableSchema from './schemas/userModel.js';
import permissionsTableSchema from './schemas/permissionsModel.js';
import sessionTableSchema from './schemas/sessionModel.js';
import messageSchema from './schemas/messagesModel.js';
import { categorySchema, styleSchema, allergenSchema, menuSchema, pizzaAllergensSchema } from './schemas/menuModel.js';
import cartSchema from './schemas/cartModel.js';
import { orderSchema, orderItemsSchema } from './schemas/orderModel.js';

const setupDatabase = async () => {
    const verbose = process.env.DISABLE_SQL_LOGGING !== 'true';
    console.log('Setting up database...');
    try {
        if (verbose) console.log('Setting up database...');
        
        // permissionTableSchema is the schema for permissions data. (User types)
        await db.query(permissionsTableSchema);

        // userTableSchema is the schema for user data.
        await db.query(userTableSchema);

        //sessionTableSchema is the schema for session data.
        await db.query(sessionTableSchema);

        //messageSchema is the schema for messages sent by users to the restaurant.
        await db.query(messageSchema);
 
        // categorySchema is the schema for food categories.
        await db.query(categorySchema);


        // styleSchema is the schema for food styles.
        await db.query(styleSchema);
        
        // menuSchema is the schema for the pizza menu.
        await db.query(menuSchema);

        // allergenSchema is the schema for allergens.
        await db.query(allergenSchema);

        // pizzaAllergensSchema is the schema for the many-to-many relationship between pizzas and allergens.
        await db.query(pizzaAllergensSchema);


        await db.query(cartSchema);
        await db.query(orderSchema);
        await db.query(orderItemsSchema);

        if (verbose) console.log('Database setup complete');
        return true;
    } catch (error: unknown) {
        // Narrow the type so you can access .message
        if (error instanceof Error) {
            console.error('Database connection failed:', error.message);
        } else {
            console.error('An unexpected error occurred:', error);
        }
        throw error;
    }
};
 
const testConnection = async () => {
    try {
        const result = await db.query('SELECT NOW() as current_time');
        console.log('Database connection successful:', result.rows[0].current_time);
        return true;
    } catch (error: unknown) {
        // Narrow the type so you can access .message
        if (error instanceof Error) {
            console.error('Database connection failed:', error.message);
        } else {
            console.error('An unexpected error occurred:', error);
        }
        throw error;
    }
};
 
export { setupDatabase, testConnection };