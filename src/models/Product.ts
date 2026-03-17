import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: "Cà Phê" | "Trà" | "Bánh Mì" | "Ăn Vặt" | "Khác";
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: "/images/coffee-cup-vintage.png" },
    category: { 
      type: String, 
      enum: ["Cà Phê", "Trà", "Bánh Mì", "Ăn Vặt", "Khác"],
      default: "Cà Phê"
    },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
