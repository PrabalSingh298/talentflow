import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createAssessment,
  getAssessmentByJobId,
  listAssessments,
  submitAssessmentResponse,
  updateAssessmentByJobId,
} from "../controllers/assessments.controller.js";

const assessmentsRouter = Router();

assessmentsRouter.get("/", asyncHandler(listAssessments));
assessmentsRouter.post("/", asyncHandler(createAssessment));
assessmentsRouter.get("/:jobId", asyncHandler(getAssessmentByJobId));
assessmentsRouter.put("/:jobId", asyncHandler(updateAssessmentByJobId));
assessmentsRouter.post("/:jobId/submit", asyncHandler(submitAssessmentResponse));

export default assessmentsRouter;
