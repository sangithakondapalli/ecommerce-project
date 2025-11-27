import express from "express";

import {
  placeOrder,
  placeOrderStripe,
  verifyStripe,
  userOrders,
  updateStatus,
  allOrders,
} from "../controllers/orderController.js";

import auth from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js";  // if you have admin middleware

const orderRouter = express.Router();

// ==================== USER ROUTES ==================== //

// 📌 Place Order (COD or general)
orderRouter.post("/place", auth, placeOrder);

// 📌 Place Order with Stripe
orderRouter.post("/stripe", auth, placeOrderStripe);

// 📌 Place Order with Razorpay
//orderRouter.post("/razorpay", auth, placeOrderRazorpay);

// 📌 Get all orders of logged-in user
orderRouter.get("/userorders", auth, userOrders);

// ==================== ADMIN ROUTES ==================== //

// 📌 Admin → Get all orders
orderRouter.get("/list", adminAuth, allOrders);
orderRouter.put("/update/:orderId", adminAuth, updateStatus);

// 📌 Admin → Update an order status
//verify payment
orderRouter.post('/verifyStripe',auth,verifyStripe)

export default orderRouter;
