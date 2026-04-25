import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import memoryRoutes from "./routes/memories.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/memories", memoryRoutes);

const CONNECTION_URL = "mongodb://localhost:27017/memoriesDB";
const PORT = 5000;

mongoose
  .connect(CONNECTION_URL)
  .then(() =>
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  )
  .catch((err) => console.log(err));
  