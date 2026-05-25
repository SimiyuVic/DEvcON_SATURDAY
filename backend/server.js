import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import authRoutes from "./routes/user.routes.js"

dotenv.config(); 

//create an instance
const app = express();

//parse data received
app.use(express.json());

//access to our user api
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT; 
 
const startServer = async()=>{

    await connectDB();

    app.listen(PORT, ()=>{
        console.log(`Server running on PORT ${PORT}`)
    })
}
startServer();
