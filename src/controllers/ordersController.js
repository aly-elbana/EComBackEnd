const Order = require("../models/Order");
const OrderItems = require("../models/OrderItems");

module.exports.getAllOrders = async (req, res) => {
    const orders = await Order.find().populate("user").populate({
        path: "orderItems",
        populate: {
            path: "product",
        }
    })
    res.status(200).json(orders);
}
module.exports.createOrder = async (req, res) => {
    const orderItems = await Promise.all(req.body.orderItems.map(async orderItem => {
        const newOrderItem = new OrderItems({
            quantity: orderItem.quantity,
            product: orderItem.product,
        })
        const savedOrderItem = await newOrderItem.save()
        return savedOrderItem._id
    }))

    const newOrder = await new Order({
        orderItems: orderItems,
        address: req.body.address,
        city: req.body.city,
        phone: req.body.phone,
        totalPrice: req.body.totalPrice,
        user: req.body.user,
        dateOrdered: Date.now(),
    })
    newOrder.save().then((order) => {
        res.status(201).json(order);
    })

}
module.exports.getOrdersCount = async (req, res) => {
    try {
        const count = await Order.countDocuments();
        res.status(200).json({ count });
    } catch (err) {
        res.status(500).json({
            sucess: false,
            message: "Error fetching orders count",
            error: err.message
        });
    }
};

// Get order by ID
module.exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.status(200).json(order);
    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};

module.exports.updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(order);
    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};

module.exports.deleteOrder = async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);
        if (!deletedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }
        await deletedOrder.orderItems.map(async (orderItem) => {
            await OrderItems.findByIdAndDelete(orderItem);
        })

        res.status(200).json({ message: "Order deleted successfully" });
    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};

module.exports.getMyOrders = async (req, res) => {
    try {
        const myOrders = await Order.find({ user: req.params.userId })
            .populate({
                path: "orderItems",
                populate: {
                    path: "product",
                }
            })
            .sort({ dateOrdered: -1 });

        res.status(200).json(myOrders);
    } catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};
