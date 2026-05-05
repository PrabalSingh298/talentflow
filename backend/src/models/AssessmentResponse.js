import mongoose from "mongoose";

const assessmentResponseSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    responseData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },
  },
  { timestamps: true }
);

const AssessmentResponse = mongoose.model(
  "AssessmentResponse",
  assessmentResponseSchema
);

export default AssessmentResponse;
