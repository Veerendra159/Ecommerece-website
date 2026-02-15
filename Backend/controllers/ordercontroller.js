import { orders_model } from "../models/order.js";

// add order from customer
export const CreateOrders = async (req, res) => {
    try {
        const { products, totalAmount } = req.body;
        const userID = req.user._id;
        if (!products || !totalAmount) {
            return res.status(400).json({
                message: "required all fields to place a order"
            })
        }
        const create_order = await orders_model.create({
            user: userID,
            products,
            totalAmount,
            // createdBy: userID
        })
        return res.status(201).json({
            create_order,
            message: "order created successfully"
        })
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            message: error.message
        })
    }

}

// get user order
export const getOrder = async (req, res) => {
    try {
        const userID = req.user._id;
        const findUser = await orders_model.findOne({ user: userID }).populate("products.productId")
        if (!findUser) {
            return res.status(400).json({
                message: "your order are not found"
            })
        }
        return res.status(200).json({
            findUser,
            message: "your orders"
        })
    } catch (error) {
        console.log("error", error.message);
        return res.status(500).json({
            message: error.message
        })
    }
}

// get user single order details
export const single_orders = async (req, res) => {
    try {
        const orderId = req.params.id;
        if (!orderId) {
            return res.status(400).json({
                message: "required orderId"
            })
        }
        const match = await orders_model.findOne({ _id: orderId });
        if (!match) {
            return res.status(400).json({
                message: "order details not found"
            })
        }
        return res.status(200).json({
            match,
            message: "your order details"
        })
    } catch (err) {
        console.log("error", err.message);
        return res.status(500).json({
            message: err.message
        })
    }

}

// update order details
export const update_orders = async (req, res) => {
    try {
        const userID = req.user._id;
        const orderId = req.params.id;
        if (!orderId) {
            return res.status(400).json({
                message: "productId not found"
            })
        }
        const { products, totalAmount, status } = req.body;
        // const requested_details = {
        //     products,
        //     totalAmount,
        //     status
        // }
        const updatedOrders = await orders_model.findOneAndUpdate({ _id: orderId, user: userID },
            { $set: { products, totalAmount, status } },
            // requested_details,
            { new: true })
        if (!updatedOrders) {
            console.log("order details not found");
            return res.status(400).json({
                message: "order details not found"
            })
        }
        return res.status(201).json({
            updatedOrders,
            message: "orders details are updated"
        })
    } catch (err) {
        console.log("error", err.message);
        return res.status(500).json({
            message: err.message
        })
    }
}

// delete order details
export const delete_order = async (req, res) => {
    try {
        const userID = req.user._id;
        const orderId = req.params.id;
        if(!orderId){
            return res.status(400).json({
                message: "required orderid"
            })
        }
        const order_details = await orders_model.findOneAndDelete({ _id: orderId, user: userID });
        if(!order_details){
            return res.status(400).json({
                message: "order details not found"
            })
        }
        return res.status(200).json({
            message: "order is deleted successfully"
        })
    } catch (err) {
        console.log("error", err.message);
        return res.status(500).json({
            message: err.message
        })
    }
}