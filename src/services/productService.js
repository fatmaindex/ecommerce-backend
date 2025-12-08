const Product = require("../models/product");
// GET product by ID
exports.getProductByID = async (id) => {
    const productID = Number(id);
    const product = await Product.findOne({ id: productID });
    if (!product) throw new Error("Product not found");
    return product;
};

// GET products by category (case-insensitive) and handle "all" category
exports.getProducts = async ({ search, category, limit: reqLimit, sort: reqSort, page }) => {
    let pageNumber = parseInt(page) || 1;
    let limit = parseInt(reqLimit) || 12;
    if (limit > 12) limit = 12;
    const filter = {};
    // Category filter
    if (category && category.toLowerCase() !== "all") {
        filter.category = { $regex: `^${category}$`, $options: 'i' };
    }
    // Search (title or category)
    if (search) {
        filter.$or = [
            { title: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } }
        ];
    }
    // Sorting
    let sort = {};
    if (reqSort) {
        switch (reqSort) {
            case "price_asc": sort = { price: 1 }; break;
            case "price_desc": sort = { price: -1 }; break;
            case "date_desc": sort = { createdAt: -1 }; break;
            case "title_asc": sort = { title: 1 }; break;
            default: sort = { createdAt: -1 };
        }
    }
    console.log("Filter:", filter, "Sort:", sort);
    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limit);
    if (pageNumber > totalPages) pageNumber = totalPages;
    const skip = (pageNumber - 1) * limit;
    const products = await Product.find(filter).skip(skip).limit(limit).sort(sort);
    return { pageNumber, limit, totalPages, products };
};

// CREATE new product
exports.createProduct = async (productData) => {
    const product = new Product(productData);
    const newProduct = await product.save();
    return newProduct;
};
// UPDATE product by ID
exports.updateProduct = async (id, productData) => {
    const updatedProduct = await Product.findOneAndUpdate(
        { id: Number(id) },
        productData,
        { new: true }
    );
    if (!updatedProduct) throw new Error("Product not found");
    return updatedProduct;
};
// DELETE product by ID
exports.deleteProduct = async (id) => {
    const deletedProduct = await Product.findOneAndDelete({ id: Number(id) });
    if (!deletedProduct) throw new Error("Product not found");
    return { message: "Product deleted successfully" };
};
