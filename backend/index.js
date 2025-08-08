
import express from 'express';
import mongoose from "mongoose";
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = process.env.PORT || 5000;

import {connectionDB} from "./database/mongo.js";

import propertyRoutes from "./routes/propertyRoutes.js";


app.use(cors());
app.use(bodyParser.json());

connectionDB('mongodb://AdminAnkit:admin2024@localhost:27017/Blogdb?authSource=admin');

app.use("/api",propertyRoutes);

app.listen(PORT,()=> console.log(`Server running on port ${PORT}`));




