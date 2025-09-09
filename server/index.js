import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import route from "./routes/userRoute.js";


const app = express();
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = 8000;

mongoose.connect("mongodb://127.0.0.1:27017/crud-app")
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log("Mongo Error", err)
);

app.use("/api",route)

app.listen(PORT, () => {
    console.log(`Server Running on PORT: ${PORT}`);
});