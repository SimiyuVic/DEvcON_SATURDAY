import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import authRoutes from "./routes/user.routes.js";
import cors from "cors"
import cookieParser from "cookie-parser";

dotenv.config(); 

//create an instance
const app = express();

app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true
})); 

//parse data received
app.use(express.json());

//parse the cookie
app.use(cookieParser());

//access to our user api
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT; 
 
const startServer = async()=>{

    app.listen(PORT, ()=>{
        console.log(`Server running on PORT ${PORT}`)
    });

    await connectDB();
}
startServer(); 
