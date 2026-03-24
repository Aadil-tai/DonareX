import mongoose, { Schema, Document, Model } from "mongoose";

export interface IContribution extends Document {
  name: string;
  email: string;
  phone: string;
  address: string;
  anonymous: boolean;
  amount: number;
  tip: number;
  totalAmount: number;
  razorpayOrderId: string;
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: Date;
  updatedAt: Date;
}

const contributionSchema = new Schema<IContribution>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String },
    anonymous: { type: Boolean, default: false },
    amount: { type: Number, required: true },
    tip: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    razorpayOrderId: { type: String },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Contribution: Model<IContribution> =
  mongoose.models.Contribution ||
  mongoose.model<IContribution>("Contribution", contributionSchema);

export default Contribution;
