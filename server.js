import express from 'express';
import dotenv from "dotenv";
import mongoose from 'mongoose';
import  Schema1  from './storage/structure.js';
import router from './routes/routes.js';
import cors from "cors";

const app=express();
dotenv.config();
mongoose.connect(process.env.MONGO_URL);
app.use(express.json());
app.use(cors());
app.listen(process.env.PORT ,()=>
{
    console.log(`server running succesfully on `+process.env.port);
})
app.use("/api/",router);
app.post("/",async (req,res)=>
{
    // const {title,description}=req.body;
    const data=await Schema1.create(req.body);
    res.json(data);
})
