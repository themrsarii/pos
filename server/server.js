import express from "express";
import dotenv from "dotenv";
import colors from "colors"
import { userRouter } from "./apis/userApi.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";
import { connectDB } from "./config/connectDB.js";
import cors from "cors";
dotenv.config();

const app = express();
connectDB()

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json())
app.use(express.urlencoded())

app.use('/api/user',userRouter)


app.use(errorHandler)
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on ${process.env.PORT.blue}  `)
})