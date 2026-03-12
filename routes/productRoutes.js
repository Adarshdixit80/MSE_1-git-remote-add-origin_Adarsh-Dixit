const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");

router.post("/", controller.addProduct);
router.get("/", controller.getProducts);

// SEARCH routes must come BEFORE :id
router.get("/search", controller.searchProduct);
router.get("/category", controller.filterCategory);

router.get("/:id", controller.getProductById);
router.put("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;