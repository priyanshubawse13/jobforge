import mongoose, { Schema, Document } from "mongoose";

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  status: string;
  matchScore: number;
  notes: string;
  appliedAt: Date;
  updatedAt: Date;
  autoApplied: boolean;
  interviewDate?: Date;
  followUpDate?: Date;
  resumeSnapshot?: string;
}

const applicationSchema = new Schema<IApplication>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
  status: {
    type: String,
    enum: ["saved", "applied", "screening", "interview", "offer", "rejected", "withdrawn"],
    default: "saved",
  },
  matchScore: { type: Number, default: 0 },
  notes: { type: String, default: "" },
  appliedAt: { type: Date, default: Date.now },
  autoApplied: { type: Boolean, default: false },
  interviewDate: Date,
  followUpDate: Date,
  resumeSnapshot: String,
}, { timestamps: true });

applicationSchema.index({ userId: 1, status: 1 });
applicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });
export default mongoose.model<IApplication>("Application", applicationSchema);
