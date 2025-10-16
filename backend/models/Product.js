import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  quantity: { type: Number, required: true },
  categories: [String],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Product", productSchema);
