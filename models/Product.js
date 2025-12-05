import mongoose from "mongoose";
import Counter from "./Counter.js";

const productSchema = new mongoose.Schema(
  {
    product_id: { type: Number, unique: true }, // auto increment
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    category: { type: String },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

// Auto-increment product_id before saving
productSchema.pre("save", async function () {
  if (this.isNew && !this.product_id) {
    const counter = await Counter.findByIdAndUpdate(
      "product_id",            // counter _id
      { $inc: { seq: 1 } },    // increment
      { new: true, upsert: true } // create if missing
    );
    this.product_id = counter.seq;
  }
});

const Product = mongoose.model("Product", productSchema);
export default Product;
