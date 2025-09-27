import express from "express";
import { PORT } from "./config/env.js";
import connectToDatabase  from "./db.js";
import errorMiddleware from "./middlewares/error.middlewares.js";
import { urlRouter } from "./routes/url.routes.js";
const app = express();
app.use(express.json())
app.use("/api/v1/url",urlRouter)
app.use(errorMiddleware)
app.get("/", (req, res) => {
  res.send("Hello to Short-it");
});
app.listen(PORT, (req, res) => {
  console.log("App running");
  connectToDatabase();
});
