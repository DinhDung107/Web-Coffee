import mongoose, { Schema, Document } from "mongoose";

export interface IOrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface IOrder extends Document {
  userId?: string; // Liên kết với tài khoản khách quen (nếu có)
  customerName: string;
  phone: string;
  address: string;
  items: IOrderItem[];
  totalPrice: number;
  note?: string;
  status: "Pending" | "Delivered" | "Cancelled";
  createdAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
});

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: { type: [OrderItemSchema], required: true },
    totalPrice: { type: Number, required: true },
    note: { type: String, default: "" },
    status: { 
      type: String, 
      enum: ["Pending", "Delivered", "Cancelled"],
      default: "Pending" 
    },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
