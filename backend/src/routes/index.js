import { Router } from "express";
import healthRouter from "./health.routes.js";
import jobsRouter from "./jobs.routes.js";
import candidatesRouter from "./candidates.routes.js";
import notesRouter from "./notes.routes.js";
import assessmentsRouter from "./assessments.routes.js";

const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/jobs", jobsRouter);
apiRouter.use("/candidates", candidatesRouter);
apiRouter.use("/notes", notesRouter);
apiRouter.use("/assessments", assessmentsRouter);

export default apiRouter;
