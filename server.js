import express from "express";
import dotenv from 'dotenv';
import cors from "cors";
import routes from "./routes/index.js";
dotenv.config();
import { connectDB } from "./db.js";

const port = 3000;
const server = express();

connectDB();

server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(cors());

server.use("/api", routes);

server.get("/", (req, res) => {
  res.send("Server Running");
});

server.listen(port, () => {
  console.log(`Server Running On localhost:${port}`);
});
