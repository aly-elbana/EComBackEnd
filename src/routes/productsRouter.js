const express = require("express");
const router = express.Router();
const productsController = require("../controllers/productsController");


router.route("/count").
    get(productsController.getProductsCount)

router.route("/featured").
    get(productsController.getFeaturedProducts)

router.route("/").
    get(productsController.getAllProducts).
    post(productsController.createProduct)

router.route("/:id").
    get(productsController.getProductById).
    delete(productsController.deleteProduct).
    patch(productsController.updateProduct)


module.exports = router;