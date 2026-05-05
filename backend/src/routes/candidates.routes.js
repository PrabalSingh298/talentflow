import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createCandidate,
  getCandidateById,
  getCandidateTimeline,
  listCandidates,
  updateCandidateStage,
} from "../controllers/candidates.controller.js";

const candidatesRouter = Router();

candidatesRouter.get("/", asyncHandler(listCandidates));
candidatesRouter.post("/", asyncHandler(createCandidate));
candidatesRouter.get("/:id", asyncHandler(getCandidateById));
candidatesRouter.get("/:id/timeline", asyncHandler(getCandidateTimeline));
candidatesRouter.patch("/:id", asyncHandler(updateCandidateStage));

export default candidatesRouter;
