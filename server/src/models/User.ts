import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  phone?: string;
  skills: string[];
  experience: Array<{ title: string; company: string; duration: string; location: string; bullets: string[] }>;
  education: Array<{ degree: string; school: string; year: string; gpa?: string }>;
  preferences: {
    locations: string[];
    remote: boolean;
    sponsorship: boolean;
    minSalary?: number;
    autoApplyThreshold: number;
  };
  visa: {
    status: string;
    optStartDate?: Date;
    stemExtensionEnd?: Date;
    h1bLotteryYear?: number;
    eadExpiry?: Date;
    notes: string;
  };
  resumeSections: {
    summary?: string;
    projects: Array<{ name: string; techStack: string; description: string; bullets: string[] }>;
  };
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  name: { type: String, required: true },
  phone: String,
  skills: [String],
  experience: [{
    title: String, company: String, duration: String, location: String, bullets: [String],
  }],
  education: [{
    degree: String, school: String, year: String, gpa: String,
  }],
  preferences: {
    locations: [String],
    remote: { type: Boolean, default: true },
    sponsorship: { type: Boolean, default: true },
    minSalary: Number,
    autoApplyThreshold: { type: Number, default: 70 },
  },
  visa: {
    status: { type: String, default: "F-1", enum: ["F-1", "OPT", "STEM OPT", "H-1B", "H-4 EAD", "L-1", "Green Card", "Citizen", "Other"] },
    optStartDate: Date,
    stemExtensionEnd: Date,
    h1bLotteryYear: Number,
    eadExpiry: Date,
    notes: { type: String, default: "" },
  },
  resumeSections: {
    summary: String,
    projects: [{
      name: String, techStack: String, description: String, bullets: [String],
    }],
  },
  createdAt: { type: Date, default: Date.now },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>("User", userSchema);
