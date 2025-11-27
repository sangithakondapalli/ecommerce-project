import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
      size: { type: String, required: true },
      quantity: { type: Number, required: true, min: 0 },
    },
  ],
  amount: { type: Number, required: true },
  address: {
    firstname: { type: String, default: "" },
    lastname: { type: String, default: "" },
    email: { type: String, default: "" },
    street: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    zipcode: { type: String, default: "" },
    country: { type: String, default: "" },
    phone: { type: String, default: "" },
  },
  status: { 
  type: String, 
  enum: ["processing", "shipped", "delivered", "canceled"],
  default: "processing"
},

  paymentMethod: { type: String, required: true },
  payment: { type: Boolean, default: false },
  date: { type: Number, default: Date.now },
});


const orderModel=mongoose.models.order||mongoose.model("order",orderSchema);
export default orderModel;