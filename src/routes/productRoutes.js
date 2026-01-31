const express = require("express");
const router = express.Router();
const productController = require("../controllers/productControllers");

// GET all products
router.get("/", productController.getProducts);

// GET product by ID
router.get("/:id", productController.getProductByID);

module.exports = router;
