import mongoose from "mongoose";

const stageEventSchema = new mongoose.Schema(
  {
    stage: {
      type: String,
      enum: ["applied", "screen", "tech", "offer", "hired", "rejected"],
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { _id: false }
);

const candidateSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    currentStage: {
      type: String,
      enum: ["applied", "screen", "tech", "offer", "hired", "rejected"],
      default: "applied",
      index: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: false,
      default: null,
      index: true,
    },
    timeline: {
      type: [stageEventSchema],
      default: [{ stage: "applied" }],
    },
  },
  { timestamps: true }
);

const Candidate = mongoose.model("Candidate", candidateSchema);
export default Candidate;
