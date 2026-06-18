const router = require("express").Router();
const productController = require("../controllers/productController");

router.get("/", productController.getAllProducts);
router.post("/create", productController.createProduct);
router.patch("/:_id/edit", productController.editProductById);
router.put("/:_id/deactivate", productController.triggerActivationById);
router.delete("/:_id", productController.deleteProductById);

module.exports = router;
