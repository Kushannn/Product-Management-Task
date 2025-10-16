import Product from "../models/Product.js";
import Category from "../models/Category.js";

export const createProduct = async (req, res) => {
  try {
    let { name, description, quantity, categories } = req.body;

    if (!name || !quantity) {
      return res.status(400).json({ message: "Name and Quantity are required" });
    }

    quantity = Number(quantity); 
    categories = Array.isArray(categories) ? categories : [];

    const existing = await Product.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Product name already exists" });
    }

    const newProduct = new Product({
      name,
      description,
      quantity,
      categories,
    });

    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating product" });
  }
};

export const getProducts = async (req, res) => {
  try {
    const { search = "", categories = "", page = 1 } = req.query;
    const pageSize = 8;

    const query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (categories) {
      const categoryIds = categories.split(",").map(c => c.trim());
      const categoryDocs = await Category.find({ _id: { $in: categoryIds } });
      const categoryNames = categoryDocs.map(cat => cat.name);

      query.categories = { $in: categoryNames };
    }

    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      products,
      currentPage: Number(page),
      totalPages: Math.ceil(total / pageSize),
      total,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching products" });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting product" });
  }
};
