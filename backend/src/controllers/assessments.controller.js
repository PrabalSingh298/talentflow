import Assessment from "../models/Assessment.js";
import AssessmentResponse from "../models/AssessmentResponse.js";

function toClientAssessment(doc) {
  if (!doc) return null;
  return {
    jobId: doc.jobId,
    sections: doc.sections || [],
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function listAssessments(req, res) {
  const assessments = await Assessment.find().sort({ createdAt: -1 }).lean();
  return res.status(200).json(assessments.map(toClientAssessment));
}

export async function getAssessmentByJobId(req, res) {
  const assessment = await Assessment.findOne({ jobId: req.params.jobId }).lean();
  if (!assessment) {
    return res.status(404).json({ message: "Assessment not found" });
  }
  return res.status(200).json(toClientAssessment(assessment));
}

export async function createAssessment(req, res) {
  const payload = req.body || {};
  if (!payload.jobId) {
    return res.status(400).json({ message: "jobId is required" });
  }

  const existing = await Assessment.findOne({ jobId: payload.jobId }).lean();
  if (existing) {
    const updated = await Assessment.findOneAndUpdate(
      { jobId: payload.jobId },
      { sections: payload.sections || [] },
      { new: true, runValidators: true }
    ).lean();
    return res.status(200).json(toClientAssessment(updated));
  }

  const assessment = await Assessment.create({
    jobId: payload.jobId,
    sections: payload.sections || [],
  });
  return res.status(201).json(toClientAssessment(assessment.toObject()));
}

export async function updateAssessmentByJobId(req, res) {
  const payload = req.body || {};
  const updated = await Assessment.findOneAndUpdate(
    { jobId: req.params.jobId },
    {
      jobId: payload.jobId || req.params.jobId,
      sections: payload.sections || [],
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();

  return res.status(200).json(toClientAssessment(updated));
}

export async function submitAssessmentResponse(req, res) {
  const { jobId } = req.params;
  const responseData = req.body || {};

  const assessmentExists = await Assessment.findOne({ jobId }).lean();
  if (!assessmentExists) {
    return res.status(404).json({ message: "Assessment not found for this jobId" });
  }

  const response = await AssessmentResponse.create({
    jobId,
    responseData,
  });

  return res.status(201).json({
    id: String(response._id),
    jobId: response.jobId,
    responseData: response.responseData,
    createdAt: response.createdAt,
  });
}
