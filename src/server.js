import { app } from "./app.js";
import connectDB from "./config/db.js";
import "dotenv/config"

const PORT = process.env.PORT ;

// DB
connectDB()


// Server
app.listen(PORT,()=>{
    console.log(`Server is running ${PORT}`);
})