import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
  title: string;
  company: string;
  location: string;
  remote: boolean;
  description: string;
  requirements: string[];
  salary?: { min: number; max: number; currency: string };
  sponsorship: boolean;
  h1bHistory?: { year: number; approvals: number }[];
  url: string;
  source: string;
  postedAt: Date;
  techStack: string[];
  experienceLevel: string;
  companySize?: string;
  industry?: string;
  isActive: boolean;
  createdAt: Date;
}

const jobSchema = new Schema<IJob>({
  title: { type: String, required: true, index: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  remote: { type: Boolean, default: false },
  description: { type: String, required: true },
  requirements: [String],
  salary: { min: Number, max: Number, currency: { type: String, default: "USD" } },
  sponsorship: { type: Boolean, default: false },
  h1bHistory: [{ year: Number, approvals: Number }],
  url: { type: String, required: true, unique: true },
  source: { type: String, required: true },
  postedAt: { type: Date, default: Date.now },
  techStack: [{ type: String, index: true }],
  experienceLevel: { type: String, enum: ["intern", "entry", "mid", "senior"], default: "entry" },
  companySize: String,
  industry: String,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

jobSchema.index({ title: "text", description: "text", company: "text" });
export default mongoose.model<IJob>("Job", jobSchema);
