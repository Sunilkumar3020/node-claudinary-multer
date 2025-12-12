import dotenv from "dotenv";
import app from "./src/app.js"
import connectDB from "./src/config/db.js";

dotenv.config({ path: "./.env" })

const PORT = process.env.PORT || 5000;
const MONGODB_KEY = process.env.MONGODB_URL;

async function start() {
    try {
        if (!MONGODB_KEY) throw new Error("Please provide MONGODB URL")
        await connectDB(MONGODB_KEY);
        app.listen(PORT, () => console.log(`App listening on ${PORT}`))
    } catch (error) {
        console.error('server error', error)
        process.exit(1)
    }
}

start()