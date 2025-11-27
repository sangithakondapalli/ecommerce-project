import userModel from "../models/userModel.js";

// ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const userId = req.userId;    // from middleware
    const { itemId, size } = req.body;

    if (!itemId || !size)
      return res.json({ success: false, message: "Missing fields" });

    const user = await userModel.findById(userId);
    if (!user)
      return res.json({ success: false, message: "User not found" });

    let cartData = user.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};
    if (!cartData[itemId][size]) cartData[itemId][size] = 0;

    cartData[itemId][size] += 1;

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added To Cart" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// UPDATE CART
export const updateCart = async (req, res) => {
  try {
    const userId = req.userId;   // from middleware
    const { itemId, size, quantity } = req.body;

    if (!itemId || !size)
      return res.json({ success: false, message: "Missing fields" });

    const user = await userModel.findById(userId);
    if (!user)
      return res.json({ success: false, message: "User not found" });

    let cartData = user.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Cart Updated" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// GET USER CART
export const getUserCart = async (req, res) => {
  try {
    const userId = req.userId;   // from middleware

    const user = await userModel.findById(userId);
    if (!user)
      return res.json({ success: false, message: "User not found" });

    res.json({
      success: true,
      cartData: user.cartData || {},
    });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};
export const removeCartItem = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size } = req.body;

    if (!itemId || !size) return res.json({ success: false, message: "Missing fields" });

    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    let cartData = user.cartData || {};

    if (cartData[itemId] && cartData[itemId][size]) {
      delete cartData[itemId][size];
      // If no sizes left, remove the itemId key entirely
      if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId];
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Item removed from cart" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

