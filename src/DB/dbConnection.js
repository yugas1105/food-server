import mongoose from "mongoose";

// let DB_URL = "mongodb://localhost:27017/db-food";
// let DB_URL = "mongodb+srv://swatikamlakar2005_db_user:10oEBfKcJ9XMXFlw@fooddb.wqmkepx.mongodb.net/?appName=Fooddb"

async function connectToDatabase() {
    try {
        let connection = await mongoose.connect(
            process.env.MONGO_URI
        );
        console.log("DB CONNECTED", connection.connection.name);
    } catch (error) {
        console.error("Database connection failed: ",error);
        throw error;
    }
}

export { connectToDatabase }