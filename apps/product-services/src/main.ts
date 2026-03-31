import express from 'express';
import "./jobs/product-crone.job";
import dotenv from "dotenv";
import path from "path";
import  cors from "cors";
import { errorMiddleware } from '../../../packages/error-handler/error-middleware';
import cookieParse from "cookie-parser";
import router from './routes/product.routes';
import prisma from "../../../packages/libs/prisma";

import swaggerUi from "swagger-ui-express";
const swaggerDocument = require("./swagger-output.json")

// Load shared env (.env at repo root)
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const app = express();

app.use(cors({
  origin: ["http://localhost:3000"],
  allowedHeaders: ["Authorization", "content-Type"],
  credentials:true,
})  
);

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ limit: "5mb", extended: true }));
app.use(cookieParse());


app.get('/', (req, res) => {
    res.send({ 'message': 'Hello product API'});
});

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerDocument));
app.get("/docs-json",(req,res) => {
res.json(swaggerDocument);
});

// Routes
app.use("/api",router);
app.use(errorMiddleware);

const port = process.env.PORT || 6002;
const server = app.listen(port, async () => {
  try {
    await prisma.$connect();
    console.log("Prisma connected to database");
  } catch (err) {
    console.error("Prisma connection error:", err);
  }

  console.log(`product service is running at http://localhost:${port}/api`);
  console.log(`Swagger Doc avaiable at http://localhost:${port}/docs`);
});
server.on("error",(err) =>
console.log("Server Error:",err));
