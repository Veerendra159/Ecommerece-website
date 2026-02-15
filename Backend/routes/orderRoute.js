import { protect } from "../middlewares/authmiddleware.js";
import { admin_protect } from "../middlewares/adminMiddleware.js";
import { CreateOrders, getOrder, single_orders, update_orders, delete_order } from "../controllers/ordercontroller.js";
import express from "express"
import { get } from "mongoose";

const router = express();

router.post("/AddOrders", protect, CreateOrders);
router.get("/GetORders", protect, getOrder);
router.get("/GetOrders/:id", protect, single_orders);
router.patch("/updateOrders/:id", protect, update_orders);
router.delete("/deleteorders/:id", protect, delete_order);

export default router;