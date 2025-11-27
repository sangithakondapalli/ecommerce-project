import orderModel from "../models/orderModel.js";
import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import Stripe from "stripe";

const currency = "inr";
const deliveryCharge = 10;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ------------------ PLACE ORDER (COD / Online) ------------------
export const placeOrder = async (req, res) => {
  try {
    const userId = req.userId; // from middleware
    const { items, amount, address, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "No items to order" });
    }

    const order = new Order({
      userId,
      items,
      amount,
      address,
      paymentMethod,
      payment: paymentMethod === "cod" ? false : true,
      status: paymentMethod === "cod" ? "processing" : "pending",
      date: Date.now(),
    });

    await order.save();

    res.json({ success: true, message: "Order placed", orderId: order._id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------ PLACE ORDER — STRIPE PAYMENT ------------------
export const placeOrderStripe = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, amount, address } = req.body;
    const { origin } = req.headers;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "No items selected" });
    }

    const newOrder = new Order({
      userId,
      items,
      amount,
      address,
      paymentMethod: "stripe",
      payment: false,
      status: "processing", // match enum in schema
      date: Date.now(),
    });

    await newOrder.save();

    const line_items = items.map((item) => {
      if (!item.price || isNaN(item.price)) {
        throw new Error(`Invalid price for item: ${item.name}`);
      }
      return {
        price_data: {
          currency: currency,
          product_data: { name: item.name },
          unit_amount: Math.round(Number(item.price) * 100), // convert to smallest currency unit
        },
        quantity: item.quantity,
      };
    });

    // Add delivery fee
    line_items.push({
      price_data: {
        currency: currency,
        product_data: { name: "Delivery Fee" },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
//verify 
export const verifyStripe=async(req,res)=>{
  const {orderId,success,userId}=req.body;
  try{
    if(success==="true"){
      await Order.findByIdAndUpdate(orderId,{payment:true});
      await User.findByIdAndUpdate(userId,{cartData:{}})
      res.json({success:true});

    }
    else{
          await Order.findByIdAndDelete(orderId)
          res.json({success:false})
    }

  }
  catch(error){
     console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }

  
}

// ------------------ GET USER ORDERS ------------------
export const userOrders = async (req, res) => {
  try {
    const userId = req.userId;

    const orders = await Order.find({ userId }).populate("items.productId");

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ ADMIN: UPDATE ORDER STATUS ------------------
export const updateStatus = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const { status } = req.body;

    const validStatuses = ["processing", "completed", "cancelled", "pending"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    await Order.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Order status updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ ADMIN: GET ALL ORDERS ------------------
export const allOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "firstname lastname email")
      .populate("items.productId", "name price image");

    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
