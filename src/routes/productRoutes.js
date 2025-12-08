const express = require("express");
const router = express.Router();
const productController = require("../controllers/productControllers");

// Search products
// router.get("/search", productController.searchProduct);

// GET all products
router.get("/", productController.getProducts);

// GET product by ID
router.get("/:id", productController.getProductByID);

// CREATE product
// router.post("/", productController.createProduct);

// UPDATE product
// router.put("/:id", productController.updateProduct);

// DELETE product
// router.delete("/:id", productController.deleteProduct);

module.exports = router;
