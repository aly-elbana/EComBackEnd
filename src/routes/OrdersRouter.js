const express = require("express");
const router = express.Router();
const ordersController = require("../controllers/ordersController");

router.route("/count").get(ordersController.getOrdersCount);
router.route("/myorders/:userId").get(ordersController.getMyOrders);

router.route("/").
    get(ordersController.getAllOrders).
    post(ordersController.createOrder)

router.route("/:id").
    put(ordersController.updateOrder).
    get(ordersController.getOrderById).
    delete(ordersController.deleteOrder);

module.exports = router;