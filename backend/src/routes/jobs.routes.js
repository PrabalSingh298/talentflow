import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createJob,
  deleteJob,
  getJobById,
  listJobs,
  reorderJob,
  updateJob,
} from "../controllers/jobs.controller.js";

const jobsRouter = Router();

jobsRouter.get("/", asyncHandler(listJobs));
jobsRouter.post("/", asyncHandler(createJob));
jobsRouter.get("/:id", asyncHandler(getJobById));
jobsRouter.put("/:id", asyncHandler(updateJob));
jobsRouter.delete("/:id", asyncHandler(deleteJob));
jobsRouter.patch("/:id/reorder", asyncHandler(reorderJob));

export default jobsRouter;
