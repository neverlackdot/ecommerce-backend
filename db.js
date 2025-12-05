import mongoose from "mongoose";

import dotenv from 'dotenv';
dotenv.config();

export async function connectDB() {
  mongoose.set("strictQuery", true);
    console.log("HELLOSOOS",process.env.MONGO_URI)
  await mongoose.connect(process.env.MONGO_URI
  );

  mongoose.connection.on("connected", () => {
    console.log("Mongo Connected");
  });

  mongoose.connection.on("error", (err) => {
    console.log(err, "Error while Mongo Connected");
  });
}
connectDB()