const Product = require("../models/Product");
const Category = require("../models/Category");

// Get all products
module.exports.getAllProducts = async (req, res) => {
    try {
        let filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }
        const products = await Product.find(filter).populate("category");

        if (products.length === 0) {
            return res.status(404).json({ message: "No products found" });
        }

        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching products",
            error: err.message
        });
    }
};

// Get Featured Products
module.exports.getFeaturedProducts = async (req, res) => {
    try {
        const products = await Product.find({ isFeatured: true }).populate("category");
        res.status(200).send(products);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching featured products",
            error: err.message
        });
    }
};

// Get products count
module.exports.getProductsCount = async (req, res) => {
    try {
        const count = await Product.countDocuments();
        res.status(200).json({ count });
    } catch (err) {
        res.status(500).json({
            sucess: false,
            message: "Error fetching products count",
            error: err.message
        });
    }
};

// Get single product by ID
module.exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("category");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching product",
            error: err.message
        });
    }
};

// Create new product
module.exports.createProduct = async (req, res) => {
    try {
        const category = await Category.findById(req.body.category);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        const newProduct = new Product({
            name: req.body.name,
            description: req.body.description,
            image: req.body.image,
            price: req.body.price,
            category: req.body.category,
            stock: req.body.stock,
            isFeatured: req.body.isFeatured,
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(500).json({
            message: "Error creating product",
            error: err.message
        });
    }
};

// Delete product by ID
module.exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({
            message: "Error deleting product",
            error: err.message
        });
    }
};

// Update product by ID
module.exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } catch (err) {
        res.status(500).json({
            message: "Error updating product",
            error: err.message
        });
    }
};
