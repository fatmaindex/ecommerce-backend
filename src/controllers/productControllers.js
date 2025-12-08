const productService = require("../services/productService");
// GET product by ID
exports.getProductByID = async (req, res) => {
  try {
    const product = await productService.getProductByID(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET products with filters, pagination, and sorting
exports.getProducts = async (req, res) => {
  try {
    //delegate to service layer
    const { search, category, limit, sort, page } = req.query;
    const productsData = await productService.getProducts({ search, category, limit, sort, page });
    //send response like { pageNumber, limit, totalPages, products }
    res.json(productsData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE new product
exports.createProduct = async (req, res) => {
  try {
    const newProduct = await productService.createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE product by ID
exports.updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productService.updateProduct(req.params.id, req.body);
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE product by ID
exports.deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
