import mongoose, { Schema, Document } from "mongoose";

export interface IFeedback extends Document {
  authorName: string;
  jobTitle: string;
  content: string;
  imageStyle?: string; 
  rating: number;
  createdAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    authorName: { type: String, required: true },
    jobTitle: { type: String, default: "Khách quen" },
    content: { type: String, required: true },
    imageStyle: { type: String, default: "/images/polaroid1.png" },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
  },
  { timestamps: true }
);

export default mongoose.models.Feedback || mongoose.model<IFeedback>("Feedback", FeedbackSchema);
