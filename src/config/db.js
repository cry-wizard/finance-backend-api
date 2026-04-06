import mongoose from "mongoose";
import "dotenv/config"

const MONGO_URI = process.env.MONGO_URI
const connectDB = async ()=>{
    try {
        await mongoose.connect(MONGO_URI)
        console.log("DB connected")
    } catch (error) {
        console.log("DB error:",error)
        process.exit(1)
    }
}
export default connectDB