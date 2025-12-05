import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import Product from "./models/Product.js";
import Counter from "./models/Counter.js";

async function resetDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});
    await Counter.findByIdAndUpdate("product_id", { seq: 0 }, { upsert: true });
    await Counter.deleteMany({});
    console.log("✔ All products deleted.");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error resetting database:", error);
  }
}

resetDB();
